#!/usr/bin/env bash
# Updates the Lead API to the latest commit of main: backs up the database, publishes, restarts,
# checks /api/health and rolls back to the previous build if the check fails.
# Run as root:  sudo /srv/hronline/repo/deploy/update-api.sh
set -euo pipefail
ROOT=${HRONLINE_ROOT:-/srv/hronline}
BRANCH=${HRONLINE_BRANCH:-main}
as_hronline() { runuser -u hronline -- "$@"; }

as_hronline git -C "$ROOT/repo" fetch --quiet origin "$BRANCH"
as_hronline git -C "$ROOT/repo" reset --quiet --hard "origin/$BRANCH"
if systemctl is-active --quiet hronline-api; then
  echo "backing up the database first"; systemctl start hronline-backup
fi
rm -rf "$ROOT/api/new"
as_hronline env DOTNET_CLI_TELEMETRY_OPTOUT=1 HOME=/var/lib/hronline \
  dotnet publish "$ROOT/repo/api/src/HrOnlineWeb.Api" -c Release -o "$ROOT/api/new" --nologo -v quiet

systemctl stop hronline-api || true
rm -rf "$ROOT/api/previous"
[ -d "$ROOT/api/current" ] && mv "$ROOT/api/current" "$ROOT/api/previous"
mv "$ROOT/api/new" "$ROOT/api/current"
systemctl start hronline-api           # new migrations (if any) run here; they only add, never drop data

for i in $(seq 1 30); do curl -fsS http://127.0.0.1:5090/api/health > /dev/null && { echo "API is healthy"; exit 0; }; sleep 2; done
echo "API did not become healthy – rolling back" >&2
journalctl -u hronline-api -n 40 --no-pager >&2 || true
if [ -d "$ROOT/api/previous" ]; then
  systemctl stop hronline-api; rm -rf "$ROOT/api/failed"; mv "$ROOT/api/current" "$ROOT/api/failed"; mv "$ROOT/api/previous" "$ROOT/api/current"; systemctl start hronline-api
fi
exit 1
