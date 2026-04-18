# Changelog

## 2026-04-18 15:56 (UTC-07:00)

- Updated favicon configuration to use the favicon.io asset set.
- Added a `public/` directory and copied favicon assets (`favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png`, `site.webmanifest`) into it so Next.js serves them.
- Updated `src/app/layout.tsx` metadata to reference the new favicon assets and web manifest.
- Renamed `src/app/favicon.ico` to `src/app/favicon.old.ico` to prevent it overriding the new favicon.
