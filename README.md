# Monitor Zoom

A Chrome extension that sets page zoom by monitor: one zoom level on a laptop's built-in screen and another on external monitors. Move a window from one screen to the other and its tabs switch zoom by themselves.

Useful when an external monitor runs at a scaled resolution where text looks bigger than on the laptop screen.

## How it works

- Finds the display that holds the largest part of each Chrome window (`chrome.system.display`).
- Sets the zoom of every tab in that window with `chrome.tabs.setZoom`, per tab, so other windows are not affected.
- Applies it again when a window moves or resizes, a tab loads a page, displays change, or the settings change.

Permissions: `system.display` (screen layout) and `storage` (your two zoom levels). It does not read page contents, URLs or browsing history, and it sends nothing anywhere.

## Install

1. Download or clone this repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose the repository folder.

## Settings

Click the extension's toolbar icon (or open its options) and pick a zoom for the built-in screen and for external monitors. The defaults are 100% and 80%.

## Limits

- Chrome does not let extensions zoom `chrome://` pages or the Chrome Web Store.
- "Built-in" is what Chrome reports as an internal display; on a desktop with no internal screen every monitor uses the external setting.

## License

MIT
