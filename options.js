const LEVELS = [0.5, 0.67, 0.75, 0.8, 0.9, 1, 1.1, 1.25, 1.5];
const DEFAULTS = { builtIn: 1.0, external: 0.8 };
(async () => {
  const s = { ...DEFAULTS, ...(await chrome.storage.sync.get(DEFAULTS)) };
  for (const key of ["builtIn", "external"]) {
    const sel = document.getElementById(key);
    for (const v of LEVELS) sel.add(new Option(Math.round(v * 100) + "%", v, false, Math.abs(v - s[key]) < 0.001));
    sel.onchange = async () => {
      await chrome.storage.sync.set({ [key]: Number(sel.value) });
      document.getElementById("status").textContent = "Saved.";
    };
  }
})();
