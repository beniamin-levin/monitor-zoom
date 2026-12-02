// Monitor Zoom: gives every tab the zoom set for the monitor its window is on.
// Zoom is per tab (Chrome resets per-tab zoom on navigation, so it is applied again after each page load).
const DEFAULTS = { builtIn: 1.0, external: 0.8 };
const lastWindowDisplay = new Map();   // windowId -> display id last applied

async function settings() {
  return { ...DEFAULTS, ...(await chrome.storage.sync.get(DEFAULTS)) };
}

// The display that holds the largest part of the window (center as tie-breaker).
function displayFor(win, displays) {
  let best = null, bestArea = -1;
  for (const d of displays) {
    const b = d.bounds;
    const w = Math.min(win.left + win.width, b.left + b.width) - Math.max(win.left, b.left);
    const h = Math.min(win.top + win.height, b.top + b.height) - Math.max(win.top, b.top);
    const area = Math.max(0, w) * Math.max(0, h);
    if (area > bestArea) { best = d; bestArea = area; }
  }
  return best || displays.find(d => d.isPrimary) || displays[0];
}

async function zoomForWindow(win) {
  if (win.left === undefined || win.state === "minimized") return null;
  const [displays, s] = await Promise.all([chrome.system.display.getInfo(), settings()]);
  const d = displayFor(win, displays);
  if (!d) return null;
  return { displayId: d.id, zoom: d.isInternal ? s.builtIn : s.external };
}

async function applyToTab(tab, zoom) {
  try {
    await chrome.tabs.setZoomSettings(tab.id, { mode: "automatic", scope: "per-tab" });
    const cur = await chrome.tabs.getZoom(tab.id);
    if (Math.abs(cur - zoom) > 0.001) await chrome.tabs.setZoom(tab.id, zoom);
  } catch (e) { /* chrome:// pages, the Web Store and closed tabs cannot be zoomed by extensions */ }
}

async function applyToWindow(windowId, force = false) {
  let win;
  try { win = await chrome.windows.get(windowId, { populate: true }); } catch { return; }
  if (win.type !== "normal" && win.type !== "popup") return;
  const target = await zoomForWindow(win);
  if (!target) return;
  if (!force && lastWindowDisplay.get(windowId) === target.displayId) return;
  lastWindowDisplay.set(windowId, target.displayId);
  await Promise.all(win.tabs.map(t => applyToTab(t, target.zoom)));
}

async function applyToTabById(tabId) {
  let tab;
  try { tab = await chrome.tabs.get(tabId); } catch { return; }
  let win;
  try { win = await chrome.windows.get(tab.windowId); } catch { return; }
  const target = await zoomForWindow(win);
  if (target) await applyToTab(tab, target.zoom);
}

async function applyAll() {
  lastWindowDisplay.clear();
  const wins = await chrome.windows.getAll();
  await Promise.all(wins.map(w => applyToWindow(w.id, true)));
}

chrome.windows.onBoundsChanged.addListener(w => applyToWindow(w.id));
chrome.windows.onCreated.addListener(w => applyToWindow(w.id, true));
chrome.windows.onRemoved.addListener(id => lastWindowDisplay.delete(id));
chrome.tabs.onCreated.addListener(t => applyToTabById(t.id));
chrome.tabs.onAttached.addListener(id => applyToTabById(id));
chrome.tabs.onUpdated.addListener((id, info) => { if (info.status === "loading" || info.status === "complete") applyToTabById(id); });
chrome.system.display.onDisplayChanged.addListener(applyAll);
chrome.storage.onChanged.addListener(applyAll);
chrome.runtime.onStartup.addListener(applyAll);
chrome.runtime.onInstalled.addListener(applyAll);
