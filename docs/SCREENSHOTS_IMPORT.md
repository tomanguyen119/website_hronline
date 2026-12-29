# Module screenshots: import

The module pages (`/tinh-nang-*`, `/en/features/*`) show a "Giao diện thực tế / The real interface" gallery once a module has real screenshots. Until then the gallery is hidden, and the hero keeps its code-built illustration ("Minh hoạ · dữ liệu mẫu").

## 1. Drop the files

Put the files in `shots/` at the repo root, next to `web/`:

```
shots/
  manifest.json
  payroll/payslip/01-phieu-luong-desktop.png
  payroll/payslip/01-phieu-luong-mobile.png
  …
```

The path pattern is `shots/<module>/<feature>/<nn>-<slug>-{desktop|mobile}.png`.
- `<module>` is a module key from `solutionKeys` in `web/src/i18n/routes.ts`, for example `core-hr`, `payroll` or `esign`.
- Use only sample data. Never use real names, ID numbers or salaries.

`manifest.json` is an array. Each entry looks like this:

```json
{ "module": "payroll", "feature": "payslip", "order": 1,
  "title_vi": "Phiếu lương", "title_en": "Payslip",
  "caption_vi": "…", "caption_en": "…",
  "desktop": "payroll/payslip/01-phieu-luong-desktop.png",
  "mobile": "payroll/payslip/01-phieu-luong-mobile.png",
  "status": "ready" }
```

- `desktop` and `mobile` are each optional, but every entry needs at least one of them.
- Only entries with `"status": "ready"` are shown. Use `"draft"` to hold one back.

## 2. Run the import

```
cd web
node scripts/import-shots.mjs            # default --src ../shots
node scripts/import-shots.mjs --dry      # validate only, print the manifest
```

The script does four things:
1. It validates every entry: module key, required fields and file existence. On any error it stops without writing.
2. It converts each PNG to WebP in `web/public/images/shots/<module>/<feature>/`. Desktop images are capped at 1600 px wide and phone images at 780 px. The quality is `--quality 82`.
   - It uses `sharp` if installed, and headless Chromium (Playwright) otherwise.
3. It records the pixel sizes, so images do not cause layout shift.
4. It regenerates `web/src/content/shots-manifest.ts`. Do not edit that file by hand.

## 3. What the page does

`ScreenshotGallery` lives in `web/src/components/gallery/` and renders on the module page after the workflow band.
- **Device toggle:** "Máy tính / Điện thoại" appears only when the module has both kinds of image.
- **Thumbnails:** lazy-loaded WebP, each with its title and caption.
- **Lightbox:** ← → move between images, Esc closes it, and focus returns to the thumbnail.

Afterwards, run `npx tsc --noEmit -p .` and the build as usual.
