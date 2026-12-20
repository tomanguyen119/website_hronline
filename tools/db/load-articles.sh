#!/usr/bin/env bash
# Regenerates api/database/seed/articles.sql from web/src/content/articles/*.json and applies it with sqlcmd.
# Usage: SQL_SERVER=host,port SQL_DB=HrOnlineWeb SQL_USER=sa SQL_PASSWORD=... tools/db/load-articles.sh
#        (set ALLOW_PENDING=1 only for an interim load while articles are still being written)
# Optional SQLCMD="docker exec <container> /opt/mssql-tools18/bin/sqlcmd" to run sqlcmd inside a container.
set -euo pipefail
repo="$(cd "$(dirname "$0")/../.." && pwd)"
(cd "$repo/web" && node scripts/export-articles-sql.mjs)
sql="$repo/api/database/seed/articles.sql"
: "${SQL_SERVER:?}" "${SQL_DB:=HrOnlineWeb}" "${SQL_USER:?}" "${SQL_PASSWORD:?}"
if [[ -n "${SQL_CONTAINER:-}" ]]; then
  docker cp "$sql" "$SQL_CONTAINER:/tmp/articles.sql"
  run=(docker exec "$SQL_CONTAINER" /opt/mssql-tools18/bin/sqlcmd -C); file=/tmp/articles.sql
else
  run=(sqlcmd -C); file="$sql"
fi
"${run[@]}" -S "$SQL_SERVER" -d "$SQL_DB" -U "$SQL_USER" -P "$SQL_PASSWORD" -b -i "$file"
"${run[@]}" -S "$SQL_SERVER" -d "$SQL_DB" -U "$SQL_USER" -P "$SQL_PASSWORD" -Q "SET NOCOUNT ON; SELECT Locale, COUNT(*) AS Articles, SUM(CAST(IsPublished AS int)) AS Published FROM web.Article GROUP BY Locale"
