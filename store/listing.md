# Chrome Web Store listing: Monitor Zoom 1.0.1

Upload: monitor-zoom-1.0.1.zip (manifest.json, background.js, options.html, options.js, icons/)

## Store listing tab
- Description:

  Monitor Zoom sets page zoom by monitor: one zoom level on your laptop's built-in screen and another on external monitors.

  Move a browser window from one screen to the other and every tab in it switches to that screen's zoom by itself. Useful when an external monitor runs at a scaled resolution where text looks bigger (or smaller) than on the laptop.

  How to use: click the toolbar icon and pick a zoom for the laptop screen and for external monitors (defaults: 100% and 80%).

  - Zoom is set per tab, so other windows are not affected.
  - Applied again when a window moves, a page loads, monitors are connected or disconnected, or you change the settings.
  - Uses only the screen layout and its own two settings. It does not read pages, URLs or history, sends nothing anywhere and has no analytics.

  Limits: browser pages such as settings and the Web Store itself cannot be zoomed by extensions. On a desktop with no built-in screen, every monitor uses the external setting.

  Source code: https://github.com/beniamin-levin/monitor-zoom
- Category: Tools
- Language: English
- Store icon: icons/icon128.png
- Screenshot: store/screenshot-1280x800.png
- Small promo tile: store/promo-440x280.png
- Homepage URL: https://github.com/beniamin-levin/monitor-zoom
- Support URL: https://github.com/beniamin-levin/monitor-zoom/issues

## Privacy practices tab
- Single purpose: Sets each tab's page zoom according to the monitor its window is on: one zoom level for the built-in laptop screen, another for external monitors.
- Permission justification, system.display: Needed to find which monitor each browser window is on and whether that monitor is the built-in screen or an external one, so the right zoom level can be applied.
- Permission justification, storage: Saves the user's two zoom settings (built-in screen and external monitor).
- Remote code: No, I am not using remote code.
- Data usage: no data types collected (all boxes unticked); tick the three certifications (no selling/transfer to third parties, no use unrelated to the single purpose, no use for creditworthiness or lending).
- Privacy policy URL: https://github.com/beniamin-levin/monitor-zoom/blob/main/PRIVACY.md

## Distribution tab
- Payments: Free. Visibility: Public. Regions: all regions.
