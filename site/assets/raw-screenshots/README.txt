ZANGETSU — RAW SCREENSHOTS
==========================

Drop your untouched screenshots into THIS folder (assets/raw-screenshots/),
then run:

    npm run screenshots:prep

The script never modifies or deletes anything in this folder. It only trims
OS-level clutter (status bar, gesture/nav bar, window chrome, letterbox bars)
and writes crisp .webp files (quality 92) to public/screenshots/.

Expected filenames (JPG preferred; PNG or WebP with the same base name also work):

  Hero Showcase
    hero-phone-home.jpg        Android phone home screen (portrait, 9:20)
    hero-tv-home.jpg           Android TV 10-foot home screen (landscape, 16:9)

  Surface Switcher
    surface-android-phone.jpg  Android phone UI (portrait, 9:20)
    surface-android-tv.jpg     Android TV 10-foot D-pad UI (landscape, 16:9)
    mobile-overview.jpg        Title overview with cast (portrait, 9:20)
    mobile-search.jpg          Search results (portrait, 9:20)
    mobile-manga.jpg           Manga home (portrait, 9:20)
    mobile-novels.jpg          Light novel home (portrait, 9:20)
    surface-windows.jpg        Zangetsu Desktop beta window (landscape, 16:10)

  Key Feature Highlights
    feature-player.jpg         Video player in playback (landscape, 20:9)
    feature-manga.jpg          Manga reader (portrait, 9:20)
    feature-light-novel.jpg    Light novel reader (portrait, 9:20)
    feature-sources.jpg        Settings -> Sources screen (portrait, 9:20)

Notes
- You can reuse the same capture for two slots (for example hero-phone-home
  and surface-android-phone) by saving it twice under both names.
- Default crops:
    phone (portrait)  trims ~4.5% from the top and ~4% from the bottom
    phone (landscape) no default crop (keeps player controls intact)
    tv                auto-trims uniform letterbox black bars (capped at 6%/side)
    desktop           no default crop (window chrome is cropped only if configured)
- Per-image overrides live in src/config/screenshots.ts, e.g.
      crop: { top: '3%', bottom: 96, left: 0, right: 0 }
  Values are pixels or percent strings of the source dimension.
- The website shows a minimal missing-asset frame with the exact filename
  until the processed .webp exists in public/screenshots/.
