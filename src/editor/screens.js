// Screen sizes for the Screen guide and the designer (browser window sizes in
// CSS pixels), the user's own named sizes (kept in this browser), and how much
// of the screen Home Assistant's own frame takes.
//   layout_screen: "1280x800" | "window"
//   layout_top_bar: false     — no top bar (kiosk mode); default: 56 px off the height
//   layout_sidebar: "collapsed" | "open" — the sidebar's width off the screen; default none

export const SCREEN_GROUPS = [
  ["Phone", [["360x800", "Android phone"], ["390x844", "iPhone"], ["412x915", "Pixel"]]],
  ["Tablet", [
    ["1280x800", "Lenovo Tab M10, Fire HD 10, 16:10 tablets"], ["800x1280", "16:10 tablet, portrait"],
    ["1024x768", "iPad (older), landscape"], ["1180x820", "iPad, landscape"], ["820x1180", "iPad, portrait"],
  ]],
  ["Laptop", [["1366x768", "laptop"], ["1440x900", "laptop"], ["1536x864", "laptop"]]],
  ["Desktop and TV", [["1920x1080", "16:9 desktop or TV"], ["2560x1440", "16:9"], ["3440x1440", "21:9"], ["1080x1920", "portrait panel"]]],
];

export const TOP_BAR = 56; // Home Assistant's top bar
export const SIDEBAR = { collapsed: 56, open: 256 };

export const sizeLabel = (v) => String(v).replace("x", "×");
export const parseSize = (v) => {
  const m = /^(\d{3,5})\s*[x×]\s*(\d{3,5})$/.exec(String(v || "").trim());
  return m ? [Number(m[1]), Number(m[2])] : null;
};
export const isPreset = (v) => SCREEN_GROUPS.some(([, list]) => list.some(([s]) => s === v));

// The user's own sizes: [{ name, size }] in this browser.
const KEY = "wsfc-screens";
export function ownSizes() {
  try {
    const l = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(l) ? l.filter((e) => e && parseSize(e.size) && e.name) : [];
  } catch (_e) {
    return [];
  }
}
export function saveOwnSize(name, size) {
  const l = ownSizes().filter((e) => e.name !== name);
  l.push({ name, size });
  try { localStorage.setItem(KEY, JSON.stringify(l)); } catch (_e) { /* no storage */ }
}
export function removeOwnSize(name) {
  try { localStorage.setItem(KEY, JSON.stringify(ownSizes().filter((e) => e.name !== name))); } catch (_e) { /* no storage */ }
}

/** The chosen screen [w, h], or null ("window" = this browser window). */
export function screenOf(c) {
  if (c?.layout_screen === "window") return [window.innerWidth, window.innerHeight];
  return parseSize(c?.layout_screen);
}

/** Home Assistant's frame on that screen: { top, side } in px. */
export const frameOf = (c) => ({ top: c?.layout_top_bar === false ? 0 : TOP_BAR, side: SIDEBAR[c?.layout_sidebar] || 0 });
