// Weather Station Flex Card (Ltek)
// A weather-station dashboard in one card: a 12-column grid of panels (hero,
// bulletin, metric tiles, graphs, wind, radar/maps, forecasts, sun & moon,
// any Weather Flex sections, any Home Assistant card). Panel buttons toggle
// panels or open them as pop-ups. Scales from a normal card to a full-screen
// dashboard.
import { LitElement, html, css, nothing } from "lit";
import { CARD_VERSION, CARD_TYPE, CARD_NAME } from "./constants.js";
import { chipStyles, tileStyles } from "../panels/shared.js";
import { panelMeta, rowsOf, inBarOf, normalizePanels, layoutOf, opensPopup } from "./panels.js";
import { watchForecast } from "./forecast.js";
import { isUnsaved, isLive } from "./unsaved.js";
import { setDetected } from "./detected.js";
import { extraMetricEntity } from "./air.js";
import { WeatherForecastCard } from "../../vendor/weather-forecast-card/src/weather-forecast-card";
import "../../vendor/weather-forecast-card/src/components/animation/wfc-animation-provider";
import { fitMode } from "./config.js";
import { arrange, readingOrder, toTracks } from "./layout.js";
import { animSpeedVars, LOW_POWER_VARS } from "./animation-speed.js";
import { planFlash, boltPath, LIGHTNING_COLORS, cloudPuffs } from "./animation-extra.js";
globalThis.__wsfcStorm = { planFlash, boltPath, LIGHTNING_COLORS, cloudPuffs };
import { trackerConfig } from "../panels/flex.js";
import { resolveWfc } from "./core.js";
globalThis.__wsfcTracker = { trackerConfig, resolveWfc };
import { stationCondition, shownCondition, notFog, deriveHass, clearSkyRadiation, skyClearness, ensureSolarScale, conditionSummary, resetSolarScale, sunElevation } from "./condition.js";
import { metricEntity } from "./metrics.js";
globalThis.__wsfcCondition = { stationCondition, shownCondition, notFog, clearSkyRadiation, skyClearness, metricEntity, conditionSummary, resetSolarScale, sunElevation };
import "../panels/flex.js";
import { foldInfo } from "./fold-info.js";
import { OPEN_ICONS_SMALL, OPEN_ICONS_FULL, openIcon } from "./icons.js";
import { activeAlerts, alertsBar, alertStyles } from "./alerts.js";
import { svEntities } from "./sunlight.js";
import { metricValue } from "./resolve.js";
import { openMeteoNow } from "./climate.js";
import { COMPACT_TYPES, NEEDS_PANEL, compactTiles, compactRow, compactStyles } from "./compact.js";
// The editor is its own file (dist/wsfc-editor.js), loaded when the editor opens;
// it takes the card's modules from the host table.
import "./host.generated.js";
import { lazyLib } from "./lazy.js";
import { ensurePanel, loadPanels } from "./panel-loader.js";

const NARROW_PX = 720;
// Panels with a title header, which can fold down to it.
// Panels that can be placed inside the hero.
export const EMBED_TYPES = new Set(["sky_tracker", "daily", "hourly", "forecast"]);
// A filling panel's box and its natural (content) height, as the fill watcher sees them.
function fillMeasure(el) {
  const box = el.getBoundingClientRect().height;
  const prev = [el.style.flex, el.style.height, el.style.minHeight];
  el.style.flex = "none"; el.style.height = "auto"; el.style.minHeight = "0";
  const nat = el.getBoundingClientRect().height;
  [el.style.flex, el.style.height, el.style.minHeight] = prev;
  return { box, nat };
}

export const canCollapseType = (t) => !["hero", "metric", "stack", "clock", "chips", "heading"].includes(t);
const MEDIUM_PX = 1100;

// Weather Flex metrics (sub-header, chips) also look in air-quality sources.
WeatherForecastCard.__wsfcExtraEntity = extraMetricEntity;

/** Classes that turn off the Appearance shadow / border / glow for one panel. */
export const tileFx = (p) => [p.tile_shadow === false ? "no-shadow" : "", p.tile_border === false ? "no-border" : "", p.tile_glow === false ? "no-glow" : ""].filter(Boolean).join(" ");

/** CSS variables for the Appearance → Panels settings (only those that are set). */
export function panelStyleVars(c) {
  const out = [];
  if (c.panel_radius != null) out.push(`--wsfc-radius:${Number(c.panel_radius)}px`);
  const shadows = { soft: "0 2px 6px rgba(0,0,0,.25)", medium: "0 4px 14px rgba(0,0,0,.35)", strong: "0 8px 28px rgba(0,0,0,.5)" };
  // Shadow and glow are separate layers so a panel can turn either off.
  if (shadows[c.panel_shadow]) out.push(`--wsfc-tile-drop:${shadows[c.panel_shadow]}`);
  if (c.panel_glow) {
    const col = c.panel_glow_color || c.panel_border_color || "var(--primary-color)";
    out.push(`--wsfc-tile-glow:0 0 ${Number(c.panel_glow_size ?? 10)}px ${col}`);
  }
  if (c.panel_border_width != null || c.panel_border_color) {
    out.push(`--wsfc-tile-border:${Number(c.panel_border_width ?? 1)}px solid ${c.panel_border_color || "var(--divider-color, rgba(127,127,127,.3))"}`);
  }
  return out;
}

// Card-wide text and icon sizes (Appearance → Text & icons) as factors of the
// designed sizes (14 px text, 24 px icons), and the panel title sizes in px (0 = follow).
export function baseSizes(c = {}) {
  const n = (v, d) => (Number(v) > 0 ? Number(v) : d);
  return { text: n(c.text_size, 14) / 14, icon: n(c.icon_size, 24) / 24, title: Number(c.title_size) > 0 ? Number(c.title_size) : 0, titleIcon: Number(c.title_icon_size) > 0 ? Number(c.title_icon_size) : 0 };
}

// Text contrast: a halo behind text and icons, opposite to the text so it reads
// on any background (dark halo in a dark theme, light in a light one).
//   auto: soft halo; strong: an outline-like halo.
export function contrastVars(mode, dark) {
  if (mode !== "auto" && mode !== "strong") return "";
  const c = dark ? "0, 0, 0" : "255, 255, 255";
  const t = mode === "strong"
    ? `0 0 1px rgba(${c}, 0.95), 0 0 2px rgba(${c}, 0.9), 0 0 4px rgba(${c}, 0.7)`
    : `0 0 2px rgba(${c}, 0.6), 0 0 6px rgba(${c}, 0.45)`;
  const i = mode === "strong" ? `drop-shadow(0 0 1px rgba(${c}, 0.95)) drop-shadow(0 0 3px rgba(${c}, 0.7))` : `drop-shadow(0 0 3px rgba(${c}, 0.55))`;
  return `--wsfc-text-shadow:${t};--wsfc-icon-shadow:${i};`;
}

// A folded (or compact) panel takes half a row, or a quarter row when its height is set to 0.25.
const foldTracks = (rows) => (Number(rows) > 0 ? Math.min(2, toTracks(rows)) : 2);
// Fill: the scale up to which a chart / arc / bar gives up height for the text.
const ELASTIC_UPTO = 1.25;
// Fill: the elastic part's height while it gives up room (see _elastic).
const ELASTIC_CSS = new CSSStyleSheet();
ELASTIC_CSS.replaceSync(`
  :host([elastic]) .wsfc-forecast-chart { height: var(--wsfc-elastic-c) !important; }
  :host([elastic]) .wsfc-sunarc-svg-wrap { height: var(--wsfc-elastic-a) !important; }
  :host([elastic]) .wsfc-sunpos-bar { height: var(--wsfc-elastic-b) !important; }
`);

class WeatherStationFlexCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    // Set by Home Assistant: preview in the card editor, editMode while the dashboard is edited.
    preview: { type: Boolean },
    editMode: { type: Boolean },
    _config: { state: true },
    _hidden: { state: true }, // Set of panel keys toggled off
    _popup: { state: true }, // index of the open pop-up panel, or null
    _focus: { state: true }, // index of an expanded grid panel, or null
    _size: { state: true }, // "wide" | "medium" | "narrow"
    _collapsed: { state: true }, // Set of panel keys collapsed to their header
    _overlay: { state: true }, // path of a folded panel open over the others, or null
    // Editor layout probe: the card's height on the target screen (px).
    screenHeight: { attribute: false },
    screenWidth: { attribute: false },
  };

  /** Load the card editor (dist/wsfc-editor.js) once. */
  /** Load every panel type's code (tests, and anything that needs them all now). */
  static loadPanels(tags) {
    return loadPanels(tags);
  }

  // A panel's code arrived: draw again and refit (its size is known now).
  _panelLoaded() {
    clearTimeout(this._plT);
    this._plT = setTimeout(() => { this._fitKey = null; this.requestUpdate(); }, 30);
  }

  static loadEditor() {
    return customElements.get("weather-station-flex-card-editor") ? Promise.resolve() : lazyLib("wsfc-editor.js");
  }

  static async getConfigElement() {
    await WeatherStationFlexCard.loadEditor();
    return document.createElement("weather-station-flex-card-editor");
  }

  static getStubConfig(hass) {
    const weather = Object.keys(hass?.states || {}).find((e) => e.startsWith("weather."));
    const dev = Object.values(hass?.devices || {}).find((d) => /ecowitt/i.test(d.manufacturer || ""));
    const sources = [];
    if (dev) sources.push({ ref: `device:${dev.id}` });
    if (weather) sources.push({ ref: weather });
    return { entity: weather || "weather.home", metric_sources: { sources } };
  }

  setConfig(config) {
    if (!config?.entity || !String(config.entity).startsWith("weather.")) {
      throw new Error("entity is required: the weather entity that supplies the forecast and condition (e.g. weather.openweathermap)");
    }
    const panels = normalizePanels(config);
    // Screen fit: one setting (screen_fit) for what fit_height / fit_strict / auto_fit did.
    const mode = fitMode(config);
    this._config = { ...config, panels, screen_fit: mode, fit_height: mode !== "none", fit_strict: mode === "strict", auto_fit: mode === "scale" };
    this._popup = null;
    this._focus = null;
    this._hidden = this._loadHidden(panels);
    this._collapsed = this._loadCollapsed(panels);
  }

  // Strict fit: full screen with fit on and "Strict fit to screen dimensions".
  get _strict() {
    return this._full && this._config.fit_height !== false && (!!this._config.fit_strict || !!this._config.auto_fit);
  }

  /** The phone layout's entries when it applies (narrow screen and one is set), else null. */
  _phoneLayout() {
    const l = this._config?.phone_layout;
    return this._layoutSize === "narrow" && Array.isArray(l) && l.length ? l : null;
  }

  // Auto-fit: the layout and sizes are the design (for the Screen guide's
  // size); every screen shows that design scaled to fit it.
  get _autoFit() {
    return !!this._config?.auto_fit;
  }

  /** The design screen [w, h] (Screen guide), or null. */
  _designScreen() {
    const m = /^(\d{3,5})\s*[x×]\s*(\d{3,5})$/.exec(String(this._config?.layout_screen || ""));
    return m ? [Number(m[1]), Number(m[2])] : null;
  }

  // Overall content scale for this screen: actual / design size, within limits.
  _autoBase() {
    const c = this._config, d = this._designScreen();
    const min = (Number(c.auto_fit_min) || 60) / 100, max = (Number(c.auto_fit_max) || 150) / 100;
    if (!d || !this._full) return 1;
    const w = this.screenWidth || window.innerWidth, h = this.screenHeight ? this.screenHeight + 72 : window.innerHeight;
    return Math.max(min, Math.min(max, Math.min(w / d[0], h / d[1])));
  }

  // Fill the panel: contents scale up or down to the largest size that fits
  // the panel's box (panel `fill`, else the card's `panel_fill`). Only for panels
  // with a set height that don't size their own contents.
  _fillOn(p, rows = rowsOf(p)) {
    if (!p || !(rows > 0) || this._ownFit(p) || ["stack", "heading", "clock"].includes(p.type) || panelMeta(p)?.bare) return false;
    const own = p.fill;
    return own === "on" || own === true ? true : own === "off" || own === false ? false : !!this._config?.panel_fill;
  }

  // The part of a filling panel that gives up height first: { core, share }.
  // share = its height as a part of the panel when the text and icons need the room
  // (Chart height / Arc height scale it). The core's stylesheet applies the height.
  _elastic(p, el) {
    const forecast = ["daily", "hourly", "forecast"].includes(p.type), sky = p.type === "sky_tracker";
    if (!forecast && !sky) return null;
    const core = el.shadowRoot?.querySelector(".core > *");
    if (!core?.shadowRoot) return null;
    const parts = forecast ? [[".wsfc-forecast-chart", "--wsfc-elastic-c"]] : [[".wsfc-sunarc-svg-wrap", "--wsfc-elastic-a"], [".wsfc-sunpos-bar", "--wsfc-elastic-b"]];
    if (!parts.some(([sel]) => core.shadowRoot.querySelector(sel))) return null;
    if (!core.shadowRoot.adoptedStyleSheets.includes(ELASTIC_CSS)) core.shadowRoot.adoptedStyleSheets = [...core.shadowRoot.adoptedStyleSheets, ELASTIC_CSS];
    const pct = (n) => (Number(p[n]) || 100) / 100;
    const share = forecast ? 0.35 * pct("chart_scale") : 0.3 * Math.sqrt(pct("arc_scale") * pct("bar_scale"));
    return { core, parts, share: Math.max(0.1, Math.min(0.8, share)) };
  }

  // Panels that size their own content (or can't be scaled: live maps).
  _ownFit(p) {
    return p.type === "hero" || p.type === "rainviewer" || p.type === "windy_map" || p.type === "sunlight" || (p.type === "wind" && p.fit !== false);
  }

  /**
   * Scale each panel's content: the overall scale, then smaller where it
   * still doesn't fit its box (down to the minimum; below that it scrolls).
   */
  // Compact panels with a height: their tiles grow or shrink (same size in every
  // such row, 0.5–2.5×) to fill it, like a stack's compact rows.
  _fitCompactTiles(grid) {
    const rows = [...grid.querySelectorAll(":scope > section.tile.compact-tile.sized .compact")];
    if (!rows.length) return;
    const fits = (r, k) => {
      r.style.setProperty("--ck", k);
      const box = r.closest("section.tile"), cs = getComputedStyle(box);
      const h = box.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      return r.scrollHeight <= h + 1 && r.scrollWidth <= r.clientWidth + 1;
    };
    let k = 2.5;
    for (const r of rows) {
      if (fits(r, k)) continue;
      // Down to half size when a row is shorter than the tiles (a quarter row on a small screen).
      let lo = 0.5, hi = k;
      for (let n = 0; n < 7; n++) { const m = (lo + hi) / 2; if (fits(r, m)) lo = m; else hi = m; }
      k = lo;
    }
    k = Math.floor(k * 20) / 20;
    rows.forEach((r) => r.style.setProperty("--ck", k));
  }

  _autoFitPanels() {
    const grid = this.renderRoot?.querySelector(".grid");
    if (!grid) return;
    const unpin = this._pinFrames(grid);
    try { this._autoFitPass(grid); } finally { unpin(); }
  }

  _autoFitPass(grid) {
    this._fitCompactTiles(grid);
    if (!this._autoFit && !grid.querySelector(":scope > section.tile.fill")) { this._watchAutoFit(grid); return; }
    // Our own zoom changes resize the panels: don't let those re-trigger a pass.
    this._afBusy = true;
    requestAnimationFrame(() => requestAnimationFrame(() => (this._afBusy = false)));
    this._watchAutoFit(grid);
    const c = this._config;
    const base = this._autoFit ? this._autoBase() : 1;
    const min = (Number(c.auto_fit_min) || 60) / 100, max = (Number(c.auto_fit_max) || 150) / 100;
    for (const tile of grid.querySelectorAll(":scope > section.tile[data-i]")) {
      const p = this._at(Number(tile.dataset.i));
      const el = [...tile.children].find((x) => x.tagName?.startsWith("WSFC-") || x.__wsfcPanel);
      if (!p || !el || this._ownFit(p) || tile.classList.contains("compact-tile")) continue;
      const manual = Math.max(0.4, Math.min(2, (Number(p.content_scale) || 100) / 100));
      if (tile.classList.contains("fill") && !tile.classList.contains("collapsed")) {
        // Largest scale where the contents fit their box (both ways), then the
        // panel's own Scale all Panel Contents as a share of it (100% at most).
        // Fits: the contents' natural height (the panel released from its box, so
        // stretchy parts like charts drop to their minimum) is no taller than the
        // box, and nothing runs off the side. Natural height grows with the zoom.
        el.style.zoom = "1";
        const boxH = el.getBoundingClientRect().height, boxW = el.getBoundingClientRect().width;
        const prev = [el.style.flex, el.style.height, el.style.minHeight];
        const fits = (k) => {
          el.style.zoom = String(k);
          el.style.flex = "none"; el.style.height = "auto"; el.style.minHeight = "0";
          const h = el.getBoundingClientRect().height;
          const wide = el.scrollWidth - el.clientWidth > 6 || el.getBoundingClientRect().width > boxW + 1;
          return h <= boxH + 1 && !wide;
        };
        // Elastic parts (a forecast chart; the sun arc and the sky bar): they give
        // up height first. Text and icons get as large as fits with the elastic
        // parts at their share of the panel (Chart / Arc / Bar height), then any
        // height left goes back to them. Each keeps at least 30% of its height.
        const ela = this._elastic(p, el);
        let E = 0;
        const parts = [];
        if (ela) {
          ela.core.removeAttribute("elastic");
          el.style.zoom = "1"; el.style.flex = "none"; el.style.height = "auto"; el.style.minHeight = "0";
          const n0 = el.getBoundingClientRect().height;
          for (const [sel, v] of ela.parts) { const n = ela.core.shadowRoot.querySelector(sel); if (n) parts.push({ v, h: n.getBoundingClientRect().height }); }
          ela.core.setAttribute("elastic", "");
          for (const q of parts) ela.core.style.setProperty(q.v, "0px");
          E = Math.max(0, n0 - el.getBoundingClientRect().height);
          if (E < 8) { ela.core.removeAttribute("elastic"); E = 0; }
        }
        const setF = (f) => { for (const q of parts) ela.core.style.setProperty(q.v, `${Math.max(0, Math.floor(q.h * f))}px`); };
        // At zoom k the elastic parts take share × box on screen: factor share × box / (k × E).
        const fOf = (k) => Math.max(0.3, Math.min(1, ((ela?.share || 0) * boxH) / (k * Math.max(1, E))));
        const search = (test) => {
          let lo = min, hi = max;
          if (test(hi)) return { k: hi, over: false };
          if (!test(lo)) return { k: lo, over: true };
          for (let n = 0; n < 8; n++) { const m = (lo + hi) / 2; if (test(m)) lo = m; else hi = m; }
          return { k: lo, over: false };
        };
        // First with the elastic parts at full height. They only give up height
        // when that leaves text and icons under ELASTIC_UPTO (1.25×): then the
        // scale goes up to that (or as far as fits), and no further.
        let { k, over } = search((k) => { if (E) setF(1); return fits(k); });
        if (E && k < ELASTIC_UPTO) {
          const e = search((k) => { setF(fOf(k)); return fits(k); });
          if (e.k > k) { k = Math.min(e.k, ELASTIC_UPTO); over = e.over && k <= min; }
        }
        k = Math.floor(k * 100) / 100;
        if (E) {
          // Give the leftover height back to the elastic parts (up to their own height).
          let fa = fOf(k), fb = 1;
          setF(fa); fits(k);
          setF(1);
          if (fits(k)) fa = 1;
          else for (let n = 0; n < 7; n++) { const m = (fa + fb) / 2; setF(m); if (fits(k)) fa = m; else fb = m; }
          setF(fa);
          if (fa >= 0.995) ela.core.removeAttribute("elastic");
        }
        [el.style.flex, el.style.height, el.style.minHeight] = prev;
        // Still too much at the smallest scale: scroll inside the panel instead of clipping.
        tile.classList.toggle("fill-over", over);
        el.style.zoom = String(k * Math.min(1, manual));
        el.__wsfcAuto = k * Math.min(1, manual);
        el.__wsfcFill = k;
        // What the panel measured right after this fit: the watcher refits only
        // when that changes (new content), not every time it isn't a perfect fit
        // (a panel held back by its width, or already at the smallest scale).
        el.__wsfcFit = fillMeasure(el);
        continue;
      }
      if (!this._autoFit) continue;
      const z1 = (v) => (Math.abs(v - 1) < 1e-6 ? "" : String(v));
      if (tile.classList.contains("collapsed")) { el.__wsfcAuto = base; el.style.zoom = z1(manual * base); continue; }
      let k = base;
      el.style.zoom = z1(manual * k);
      // Fixed-height panels shrink until their content fits (reading the size forces layout).
      if (tile.classList.contains("strict") || tile.classList.contains("fit")) {
        for (let n = 0; n < 6; n++) {
          const r = Math.min(el.clientHeight / Math.max(1, el.scrollHeight), el.clientWidth / Math.max(1, el.scrollWidth));
          if (!(r < 0.995) || k <= min) break;
          k = Math.max(min, k * r * 0.99);
          el.style.zoom = String(manual * k);
        }
      }
      el.__wsfcAuto = k;
    }
    // Scaling changes the height of folded and content-sized panels: solve the
    // rows once more if the page no longer matches the screen.
    const sc = this.renderRoot.querySelector(".scroller");
    if (this._strict && sc && !this._afRefit && Math.abs(grid.offsetHeight - sc.clientHeight) > 2) {
      this._afRefit = true;
      try { this._fit(); } finally { this._afRefit = false; }
    }
  }

  // Content can change size after it loads (history, forecasts): watch the
  // panels and look again at most once a second — not on every state update.
  // Filling panels: their box doesn't change when their contents do (a forecast
  // arriving, a chart redrawing), so look again now and then and refit when a
  // panel no longer fills its box or overflows it: every 2 s for the first
  // 20 s after a fit, then every 10 s. One measurement per filling panel.
  _watchFill(grid) {
    clearTimeout(this._fillT);
    if (!grid.querySelector(":scope > section.tile.fill") || !this.isConnected) return;
    const started = (this._fillFrom = this._fillFrom || Date.now());
    const check = () => {
      if (!this.isConnected) return;
      const g = this.renderRoot?.querySelector(".grid");
      if (!g) return;
      let refit = false;
      if (typeof document === "undefined" || !document.hidden) {
        for (const tile of g.querySelectorAll(":scope > section.tile.fill:not(.collapsed)")) {
          const el = [...tile.children].find((x) => x.tagName?.startsWith("WSFC-"));
          if (!el || el.__wsfcFill == null) continue;
          const now = fillMeasure(el), was = el.__wsfcFit;
          if (!now.box) continue;
          // Changed since its fit: its box (a new row height) or its contents (a forecast arriving).
          if (!was || Math.abs(now.box - was.box) > 2 || Math.abs(now.nat - was.nat) > 4) { refit = true; break; }
        }
      }
      if (refit) this._autoFitPanels();
      else this._fillT = setTimeout(check, Date.now() - started < 20e3 ? 2000 : 10000);
    };
    this._fillT = setTimeout(check, 2000);
  }

  _watchAutoFit(grid) {
    this._watchFill(grid);
    if (!this._autoFit && !grid.querySelector(":scope > section.tile.fill")) { this._afRo?.disconnect(); this._afRo = null; this._afSeen = null; return; }
    this._afRo ||= new ResizeObserver(() => {
      if (this._afBusy || this._afT) return;
      this._afT = setTimeout(() => { this._afT = null; requestAnimationFrame(() => this._autoFitPanels()); }, 1000);
    });
    const els = [...grid.querySelectorAll(":scope > section.tile > *")].filter((x) => x.tagName?.startsWith("WSFC-"));
    const seen = (this._afSeen ||= new WeakSet());
    for (const el of els) if (!seen.has(el)) { seen.add(el); this._afRo.observe(el); }
  }

  // Collapse to the title header: panels with a header, in the grid.
  _canCollapse(p) {
    const m = panelMeta(p);
    return !!(p.collapsible || this._compactAlways(p)) && canCollapseType(p.type) && !m?.bare && (p.show_title !== false || this._viewOf(p) === "compact");
  }

  // Collapse / title-tap settings: the panel's own, else the card's Appearance defaults.
  _collapseOpt(p, key, def) {
    // Per-panel drop-downs: "on" / "off", or "default" = the card's setting.
    const own = p[key] === "on" ? true : p[key] === "off" ? false : p[key] === "default" ? undefined : p[key];
    return own ?? this._config[key] ?? def;
  }

  // Tapping a panel's title header folds / unfolds it (not its buttons or controls).
  _titleTap(e, p, i) {
    if (!this._canCollapse(p) || this._focus != null || !this._collapseOpt(p, "collapse_title_tap", true)) return false;
    const path = e.composedPath();
    const hi = path.findIndex((n) => n.classList?.contains?.("head"));
    if (hi < 0) return false;
    const ctl = path.slice(0, hi).some((n) => /^(BUTTON|A|SELECT|INPUT|TEXTAREA|HA-ICON-BUTTON|HA-SWITCH)$/.test(n.tagName || "") || n.getAttribute?.("role") === "button" || n.classList?.contains?.("seg"));
    if (ctl) return false;
    e.stopPropagation();
    this._toggleCollapse(p, i);
    return true;
  }

  // What a folded panel shows: "minimal" (its title and a line of info) or
  // "compact" (one row of tiles, for panels that have one). Panel setting,
  // else the card's Default view when collapsed. (`compact: true` from v70 = compact.)
  // Compact view as the panel's own look (Size and Scaling → Compact view, or
  // Air quality's Compact layout): a row of tiles that opens when tapped.
  _compactAlways(p) {
    return COMPACT_TYPES.has(p.type) && (!!p.compact || (p.type === "air_quality" && p.layout === "compact"));
  }

  // How a folded panel opens: in place, over the other panels, or as a pop-up.
  _openMode(p) {
    const v = p.collapsed_open && p.collapsed_open !== "default" ? p.collapsed_open : this._config.collapsed_open && this._config.collapsed_open !== "auto" ? this._config.collapsed_open : null;
    if (v === "inplace" || v === "overlay" || v === "popup") return v;
    return this._full || this._autoFit ? "overlay" : "inplace";
  }

  _viewOf(p) {
    if (!COMPACT_TYPES.has(p.type)) return "minimal";
    if (this._compactAlways(p) && (!p.collapsed_view || p.collapsed_view === "default")) return "compact";
    const v = p.collapsed_view && p.collapsed_view !== "default" ? p.collapsed_view : this._config.collapsed_view || "minimal";
    return v === "compact" ? "compact" : "minimal";
  }

  _renderCompact(p, i, span, cls, place = `grid-column: span ${span};grid-row: span 2;`) {
    const el = NEEDS_PANEL.has(p.type) ? this._panelEl(p, i) : null;
    const tiles = compactTiles(p, this.hass, this._station, el);
    // Data loaded by the hidden panel shows up a moment later.
    if (el && !tiles.length && !this._compactRetry) { this._compactRetry = setTimeout(() => { this._compactRetry = null; this.requestUpdate(); }, 1200); }
    const z = Math.max(0.4, Math.min(2, (Number(p.content_scale) || 100) / 100));
    const meta = panelMeta(p);
    const title = p.title || this._autoTitle(p);
    const showTitle = p.compact_title !== false;
    // Tiles that open their sensors: the fold button opens the full panel.
    const ownBtn = p.compact_expand === false;
    return html`<section class="tile ${p.type} compact-tile ${ownBtn ? "own-btn" : ""} ${cls}" style=${`${place}${this._foldColors(p, true)}`} data-i=${i}>
      ${ownBtn ? html`<button class="collapse" type="button" @click=${() => this._toggleCollapse(p, i)} aria-label=${`Expand ${title}`} title="Show"><ha-icon icon=${this._foldIcon(p, true)}></ha-icon></button>` : nothing}
      <div class="cwrap" style=${z !== 1 ? `zoom:${z}` : ""}>${compactRow(tiles, {
        icon: p.show_icon === false || p.compact_icon === false ? null : p.icon || meta.icon,
        title: showTitle ? title : "",
        onTap: p.compact_expand !== false ? () => this._toggleCollapse(p, i) : null,
        onTile: (eid) => this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: eid }, bubbles: true, composed: true })),
      })}</div>
      ${el ? html`<div class="chide" aria-hidden="true">${el}</div>` : nothing}
    </section>`;
  }

  /** Fold attributes on a panel element (grid or stacked): paused, title tap, hint, colours. */
  _foldDecorate(el, p, i, folded, inGrid = true) {
    el.lite = this._lite || folded;
    el.toggleAttribute("collapsed", folded);
    el.toggleAttribute("title-tap", inGrid && this._canCollapse(p) && this._focus == null && !!this._collapseOpt(p, "collapse_title_tap", true));
    // Hint under the title while folded ("Tap title to show").
    const tap = this._collapseOpt(p, "collapse_title_tap", true);
    const tip = folded && this._collapseOpt(p, "show_collapse_hint", false) ? String(this._collapseOpt(p, "collapse_hint", "") || (tap ? "Tap title to show" : "Collapsed — tap the arrow to show")) : "";
    // Info in the folded header (e.g. strikes today), before the hint.
    const info = folded ? foldInfo(p, p.collapsed_info && p.collapsed_info !== "default" ? p.collapsed_info : this._config.collapsed_info || "summary", this.hass, this._station, el) : "";
    const hint = [info, tip].filter(Boolean).join(" · ");
    if (hint) el.style.setProperty("--wsfc-collapse-hint", JSON.stringify(hint));
    else el.style.removeProperty("--wsfc-collapse-hint");
  }

  /** Title colours for a foldable panel (style string). */
  _foldColors(p, collapsed) {
    // Folded and open look the same unless colours are set (folded falls back to
    // the open colours, then the theme), so a folded title stays easy to read.
    const C = (k) => this._collapseOpt(p, k, "");
    const icon = (collapsed && C("collapsed_icon_color")) || C("expanded_icon_color");
    const text = (collapsed && C("collapsed_text_color")) || C("expanded_text_color");
    return `${icon ? `--wsfc-head-icon:${icon};` : ""}${text ? `--wsfc-head-text:${text};` : ""}`;
  }

  // Icons: the small pop-over (a folded panel opening over the others) and the
  // full-size one (expand to the whole card / pop-up), chosen in Panel View Defaults.
  get _iconSmall() {
    return openIcon(this._config, "open_icon_small", OPEN_ICONS_SMALL);
  }

  get _iconFull() {
    return openIcon(this._config, "open_icon_full", OPEN_ICONS_FULL);
  }

  /** The fold button's icon: how the folded panel opens, or chevron-up to fold an open one. */
  _foldIcon(p, folded) {
    if (!folded) return "mdi:chevron-up";
    const m = this._openMode(p);
    return m === "overlay" ? this._iconSmall : m === "popup" ? this._iconFull : "mdi:chevron-down";
  }

  _isCollapsed(p, i) {
    return this._collapsed.has(this._key(p, i));
  }

  _toggleCollapse(p, i) {
    // A folded panel opening over the others or as a pop-up stays folded in the grid.
    if (this._overlay != null && String(this._overlay) === String(i)) { this._overlay = null; return; }
    if (this._isCollapsed(p, i) && this._focus == null) {
      const mode = this._openMode(p);
      if (mode === "popup") { this._overlay = null; this._popup = i; return; }
      if (mode === "overlay") { this._overlay = i; return; }
    }
    const s = new Set(this._collapsed);
    const k = this._key(p, i);
    s.has(k) ? s.delete(k) : s.add(k);
    this._collapsed = s;
    if (this._config.remember !== false) {
      try {
        localStorage.setItem(`${this._storageKey()}:collapsed`, JSON.stringify({ sig: this._sig(this._config.panels), collapsed: [...s] }));
      } catch (_e) { /* ignore */ }
    }
    this.requestUpdate();
    this._scheduleFit?.();
  }

  // Start collapsed (per panel), or as left last time when remembering is on.
  _loadCollapsed(panels) {
    const always = (p) => COMPACT_TYPES.has(p.type) && (!!p.compact || (p.type === "air_quality" && p.layout === "compact"));
    const def = new Set(this._entries(panels).map(([p, i]) => ((p.collapsible && p.collapsed) || (always(p) && p.collapsed !== false) ? this._key(p, i) : null)).filter(Boolean));
    if (this._config.remember === false || this.preview) return def;
    try {
      const saved = JSON.parse(localStorage.getItem(`${this._storageKey()}:collapsed`) || "null");
      if (saved?.sig === this._sig(panels)) return new Set(saved.collapsed);
    } catch (_e) { /* ignore */ }
    return def;
  }

  // A panel's identity for remembering its toggle: explicit id, else type +
  // position. `i` is its path: an index, or "stack.child" for a panel in a stack.
  _key(p, i) {
    return p.id || `${i}:${p.type}`;
  }

  /** Every panel with its path: top-level panels, then each stack's children after it. */
  _entries(panels = this._config.panels) {
    const out = [];
    panels.forEach((p, i) => {
      out.push([p, i]);
      if (p.type === "stack") (p.panels || []).forEach((c, j) => c && out.push([c, `${i}.${j}`]));
    });
    return out;
  }

  /** Panel at a path (index or "i.j"). */
  _at(path) {
    const panels = this._config.panels;
    if (typeof path === "number") return panels[path];
    const [a, b] = String(path).split(".").map(Number);
    return b == null ? panels[a] : panels[a]?.panels?.[b];
  }

  _storageKey() {
    const c = this._config;
    return `wsfc:${c.storage_key || `${location.pathname}|${c.entity}|${c.title || ""}`}`;
  }

  _loadHidden(panels) {
    const def = new Set(this._entries(panels).map(([p, i]) => (p.show === false ? this._key(p, i) : null)).filter(Boolean));
    if (this._config?.remember === false) return def;
    try {
      const saved = JSON.parse(localStorage.getItem(this._storageKey()) || "null");
      if (saved && Array.isArray(saved.hidden) && saved.sig === this._sig(panels)) return new Set(saved.hidden);
    } catch (_e) {
      /* private mode etc. */
    }
    return def;
  }

  // Saved toggles only apply while the panel list is unchanged.
  _sig(panels) {
    return this._entries(panels).map(([p, i]) => this._key(p, i)).join(",");
  }

  _saveHidden() {
    if (this._config?.remember === false) return;
    try {
      localStorage.setItem(this._storageKey(), JSON.stringify({ sig: this._sig(this._config.panels), hidden: [...this._hidden] }));
    } catch (_e) {
      /* ignore */
    }
  }

  getCardSize() {
    return 12;
  }

  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 6 };
  }

  connectedCallback() {
    this._onUnsaved ||= () => this.preview && this.requestUpdate();
    window.addEventListener("wsfc-unsaved", this._onUnsaved);
    this._onLive ||= () => this.requestUpdate();
    window.addEventListener("wsfc-live", this._onLive);
    super.connectedCallback();
    this._ro = new ResizeObserver(([e]) => {
      const w = e.contentRect.width;
      const c = this._config || {};
      const size = w < (c.narrow_width || NARROW_PX) ? "narrow" : w < (c.medium_width || MEDIUM_PX) ? "medium" : "wide";
      if (size !== this._size) this._size = size;
      // Refit when the width changes, or the height in full screen (there it's the
      // screen's). A content-sized card's own height follows its panels: refitting
      // on that made every update re-measure and re-zoom the panels (the editor's
      // preview looked like it kept refreshing).
      const h = e.contentRect.height;
      const widthChanged = Math.abs(w - (this._width ?? -1)) > 0.5;
      const heightChanged = this._full && Math.abs(h - (this._roH ?? -1)) > 0.5;
      this._width = w;
      this._roH = h;
      if (widthChanged || heightChanged) this._scheduleFit();
    });
    this._ro.observe(this);
    this._onKey = (e) => {
      if (e.key !== "Escape") return;
      if (this._overlay != null) this._overlay = null;
      else if (this._popup != null) this._popup = null;
      else if (this._focus != null) this._focus = null;
    };
    window.addEventListener("keydown", this._onKey);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearTimeout(this._fillT);
    window.removeEventListener("wsfc-unsaved", this._onUnsaved);
    window.removeEventListener("wsfc-live", this._onLive);
    this._unwatchHourly?.();
    this._unwatchHourly = null;
    this._hourlyFor = null;
    this._ro?.disconnect();
    this._afRo?.disconnect();
    this._afRo = null;
    this._afSeen = null;
    window.removeEventListener("keydown", this._onKey);
  }

  /** Layout size: forced by `layout_size`, else from the card's width. */
  get _layoutSize() {
    const f = this._config?.layout_size;
    if (["wide", "medium", "narrow"].includes(f)) return f;
    // Auto-fit keeps the designed layout until the screen is phone-narrow.
    if (this._autoFit && this._size === "medium") return "wide";
    return this._size || "wide";
  }

  // Full screen = the card fills the view below the header. Explicit-height
  // panels share the height: the row unit is solved so the grid's content
  // height matches the space available (content still scrolls if it can't fit).
  get _full() {
    return this._config?.layout === "fullscreen" && this._layoutSize !== "narrow";
  }

  willUpdate(changed) {
    // Current condition from the station: the weather entity's state is replaced
    // in the hass every panel sees (changes here don't start another update).
    // The fog check applies either way: an entity "fog" with low station humidity is haze or smoke.
    if ((changed.has("hass") || changed.has("_config")) && this.hass && this._config) {
      const station = this._config.condition_source === "station";
      if (station || this._config.fog_check !== false) ensureSolarScale(this.hass, this._station, this._config, () => this.requestUpdate());
      const cond = shownCondition(this.hass, this._station, this._config);
      this.hass = deriveHass(this.hass, this._config.entity, cond, (this._condCache ||= {}), station ? "station" : "fog_check");
    }
  }

  updated() {
    // Re-fit when the layout inputs change, and once more after panels have
    // loaded their content (charts, forecasts).
    const key = JSON.stringify([this._config?.panels, [...(this._hidden || [])], [...(this._collapsed || [])], this._focus, this._layoutSize, this._config?.layout, this._config?.auto_fit, this._config?.layout_screen, this._config?.auto_fit_min, this._config?.auto_fit_max, this._config?.screen_fit, this._config?.panel_fill, this._config?.row_height, this._config?.gap]);
    if (key === this._fitKey) return;
    this._fitKey = key;
    this._fillFrom = 0;
    this._scheduleFit();
    clearTimeout(this._fitLate);
    this._fitLate = setTimeout(() => this._scheduleFit(), 1500);
  }

  _scheduleFit() {
    if (this._fitRaf) return;
    this._fitRaf = requestAnimationFrame(() => {
      this._fitRaf = null;
      this._fit();
    });
  }

  // Report what Auto resolved to (for the editor's readouts).
  _reportDetected() {
    const grid = this.renderRoot?.querySelector(".grid");
    const tile = grid?.querySelector("section.tile:not(.bare):not(.stack):not(.hero)") || grid?.querySelector("section.tile");
    if (!grid || !tile) return;
    const cs = getComputedStyle(grid);
    const px = (v) => (v ? `${Math.round(parseFloat(v))}px` : "");
    setDetected(this.preview ? "preview" : "dashboard", {
      radius: px(getComputedStyle(tile).borderTopLeftRadius),
      row: px(grid.style.getPropertyValue("--wsfc-row") || cs.getPropertyValue("--wsfc-row")),
      gap: px(cs.rowGap),
      theme: this.hass?.themes?.theme || "",
    });
  }

  // Embedded pages (Windy maps, an iframe card) run in their own browser process
  // and are told about every size change at once, even ones undone in the same
  // step. While the card tries out row heights and zooms, hold them at their size,
  // so they don't redraw at each trial size (a map flickering short and back).
  _pinFrames(grid) {
    const frames = [];
    const walk = (root, d) => { if (!root || d > 4) return; for (const n of root.querySelectorAll("iframe, *")) { if (n.localName === "iframe") frames.push(n); else if (n.shadowRoot) walk(n.shadowRoot, d + 1); } };
    walk(grid, 0);
    const saved = frames.map((f) => { const s = [f, f.style.width, f.style.height]; if (f.offsetWidth && f.offsetHeight) { f.style.width = `${f.offsetWidth}px`; f.style.height = `${f.offsetHeight}px`; } return s; });
    return () => { for (const [f, w, h] of saved) { f.style.width = w; f.style.height = h; } };
  }

  _fit() {
    queueMicrotask(() => this._reportDetected());
    const grid = this.renderRoot?.querySelector(".grid");
    const scroller = this.renderRoot?.querySelector(".scroller");
    if (!grid || !scroller) return;
    const unpin = this._pinFrames(grid);
    try { this._fitRows(grid, scroller); } finally { unpin(); }
  }

  _fitRows(grid, scroller) {
    const c = this._config;
    if (!this._full || c.fit_height === false || this._focus != null) {
      if (grid.style.getPropertyValue("--wsfc-row")) grid.style.removeProperty("--wsfc-row");
      this._autoFitPanels();
      return;
    }
    const min = c.min_row_height || 60;
    const max = c.max_row_height || 400;
    const avail = scroller.clientHeight;
    if (!avail) return;
    // Explicit-height panels grow linearly with the row unit: measure the
    // grid at two row heights to get the slope, then solve for a fit.
    const at = (x) => {
      grid.style.setProperty("--wsfc-row", `${x}px`);
      // Layout height (offsetHeight), like clientHeight above: unchanged by a
      // CSS transform around the card (the designer shows it scaled down).
      return grid.offsetHeight;
    };
    const x0 = min, x1 = min + 40;
    const h0 = at(x0), h1 = at(x1);
    const slope = (h1 - h0) / (x1 - x0);
    let x = c.row_height || 110;
    if (slope > 0.5) {
      x = Math.max(min, Math.min(max, x0 + (avail - h0) / slope));
      // The height isn't quite linear (fixed-height folded panels, small rows):
      // refine with a few secant steps.
      let xa = x1, ha = h1;
      for (let n = 0; n < 4; n++) {
        const hx = at(x);
        if (Math.abs(hx - avail) < 1.5 || Math.abs(x - xa) < 0.5) break;
        const sl = (hx - ha) / (x - xa);
        xa = x; ha = hx;
        if (!(sl > 0.5)) break;
        x = Math.max(min, Math.min(max, x + (avail - hx) / sl));
      }
      if (at(Math.floor(x)) > avail + 1) x -= 1;
    }
    grid.style.setProperty("--wsfc-row", `${Math.floor(x)}px`);
    this._autoFitPanels();
  }

  // Shared "station" config handed to every panel: entity + Weather Sources.
  // The same object while the sources are unchanged, so panels can tell that
  // nothing but hass changed (and skip redraws for other entities).
  get _station() {
    const c = this._config;
    if (!this.__station || this.__station.entity !== c.entity || this.__station.metric_sources !== c.metric_sources) this.__station = { entity: c.entity, metric_sources: c.metric_sources };
    return this.__station;
  }

  render() {
    if (!this._config || !this.hass) return nothing;
    const c = this._config;
    const full = this._full;
    const bg = this._animatedBg;
    const lite = this._lite;
    const style = [
      c.row_height ? `--wsfc-row:${c.row_height}px` : "",
      c.gap != null ? `--wsfc-gap:${c.gap}px` : "",
      bg ? `--wsfc-panel-opacity:${c.panel_opacity ?? 0.55}` : "",
      bg ? `--wsfc-panel-blur:${c.anim_low_power ? 0 : c.panel_blur ?? 6}px` : "",
      c.anim_low_power ? LOW_POWER_VARS : "",
      ...panelStyleVars(c),
      ...animSpeedVars(c),
    ].join(";");
    const barInHeading = c.panels.some((p) => p.type === "heading" && p.show_bar);
    return html`
      <ha-card class=${`wsfc ${full ? "full" : ""} ${this._strict ? "strict" : ""} ${this._layoutSize} ${bg ? "animated" : ""} ${lite ? "lite" : ""}`} style=${style + (this.screenHeight ? `;height:${this.screenHeight}px` : "")}>
        ${this.preview && isUnsaved() ? html`<div class="unsaved" role="status">✎ Unsaved changes — press Save in the editor to keep them</div>` : nothing}
        ${c.background === "image" ? this._renderImage() : bg && !lite ? this._renderBackground() : nothing}
        ${c.title ? this._renderTitle() : nothing}
        ${c.panel_bar === false || barInHeading ? nothing : html`<div class="topbar">${this._renderBar()}</div>`}
        ${this._renderAlerts()}
        <div class="scroller"><div class="grid">${this._renderPanels()}${this._overlay != null ? this._renderOverlay() : nothing}</div></div>
        ${this._popup != null ? this._renderPopup() : nothing}
      </ha-card>
    `;
  }

  // Editing (card editor preview or dashboard edit mode): Home Assistant
  // rebuilds the card on every change, so skip the animated background, blur
  // and live maps. Dashboard edit mode adds ?edit=1 to the URL.
  get _lite() {
    // Always paused while editing, unless the editor's Live preview is ticked.
    if (isLive()) return false;
    return !!(this.preview || this.editMode || /[?&]edit=1(&|$)/.test(globalThis.location?.search || ""));
  }

  // True for any card-wide background (animated weather or an image): panels
  // turn see-through and the hero stops drawing its own background.
  get _animatedBg() {
    const b = this._config?.background;
    return b === "animated" || (b === "image" && !!this._bgSource());
  }

  // Background image source: a typed URL wins, else the uploaded / media-browser
  // image (a media-source id or an /api/image/serve URL).
  _bgSource() {
    const c = this._config || {};
    if (c.background_image_url) return String(c.background_image_url);
    const m = c.background_image;
    return (typeof m === "object" ? m?.media_content_id : m) || "";
  }

  // Custom background image, with an optional dim layer.
  _renderImage() {
    const c = this._config;
    let src = this._bgSource();
    if (!src) return nothing;
    if (src.startsWith("media-source://")) {
      // Resolve once per id; resolved URLs are signed for 24 h.
      const hit = this._bgResolved;
      if (hit?.id === src && Date.now() - hit.at < 23 * 3600e3) src = hit.url;
      else {
        if (this._bgPending !== src) {
          this._bgPending = src;
          const id = src;
          this.hass.callWS({ type: "media_source/resolve_media", media_content_id: id })
            .then((r) => { this._bgResolved = { id, url: r.url, at: Date.now() }; this.requestUpdate(); })
            .catch(() => {})
            .finally(() => { if (this._bgPending === id) this._bgPending = null; });
        }
        return nothing;
      }
    }
    if (src.startsWith("/") && this.hass?.hassUrl) src = this.hass.hassUrl(src);
    const url = src.replace(/["\\()]/g, (ch) => encodeURIComponent(ch));
    const fit = c.background_image_fit || "cover";
    const dim = Number(c.background_dim ?? 0.25);
    return html`<div class="bg bgimg" style="background-image:url(&quot;${url}&quot;);background-size:${fit === "tile" ? "auto" : fit};background-repeat:${fit === "tile" ? "repeat" : "no-repeat"};--dim:${dim}"></div>`;
  }

  _renderBackground() {
    const c = this._config;
    const stateObj = this.hass.states[c.entity];
    if (!stateObj) return nothing;
    this._watchHourly();
    const fx = c.background_effects ?? true;
    return html`<wsfc-animation-provider class="bg"
      .hass=${this.hass}
      .weatherEntity=${stateObj}
      .config=${{ entity: c.entity, show_condition_effects: fx, show_moon_phase: c.background_moon_phase ?? true, forecast: { show_sun_times: true }, fog_density: c.fog_density, wind_density: c.wind_density, lightning_interval: c.lightning_interval, lightning_intensity: c.lightning_intensity, lightning_bolts: c.lightning_bolts }}
      .currentForecast=${this._hourlyNow}
    ></wsfc-animation-provider>`;
  }

  _watchHourly() {
    const eid = this._config.entity;
    if (this._hourlyFor === eid) return;
    this._unwatchHourly?.();
    this._hourlyFor = eid;
    this._unwatchHourly = watchForecast(this.hass, eid, "hourly", (f) => {
      this._hourlyNow = f?.[0];
      this._hourly = f;
      this.requestUpdate();
    });
  }

  // Tonight's low (°F) from the hourly forecast, for the alerts bar.
  _lowF() {
    const now = Date.now();
    const u = this.hass.states[this._config.entity]?.attributes?.temperature_unit;
    const t = (this._hourly || []).filter((f) => { const x = Date.parse(f.datetime); return x > now && x < now + 18 * 3600e3; }).map((f) => Number(f.temperature)).filter(Number.isFinite);
    if (!t.length) return null;
    const m = Math.min(...t);
    return u === "°C" ? (m * 9) / 5 + 32 : m;
  }

  _renderAlerts() {
    const c = this._config;
    if (!c.alerts_bar) return nothing;
    this._watchHourly();
    // Sun on the house: the card's own Open-Meteo reading when no sunlight sensor is found.
    if (c.alerts_sun === true) this._watchOmNow();
    this._alertCtx ||= {};
    this._alertCtx.om = this._omNow || null;
    const list = activeAlerts(this.hass, this._station, c, this._lowF(), this._alertCtx);
    return html`<div class="alertrow">${alertsBar(list, (a) => {
      if (a.entity) return this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: a.entity }, bubbles: true, composed: true }));
      const i = c.panels.findIndex((p) => p.type === a.type);
      if (i >= 0) this._focus = i;
    })}</div>`;
  }

  // Open-Meteo "now" (cached 30 min by openMeteoNow), only while the Sun on the house alert needs it.
  _watchOmNow() {
    if (Date.now() - (this._omAt || 0) < 15 * 60e3) return;
    const sv = svEntities(this.hass);
    const m = metricValue(this._station, this.hass, "solar_radiation");
    const hasSensor = (m && !String(m.entity).startsWith("weather.")) || (sv?.shortwave && this.hass.states[sv.shortwave]);
    this._omAt = Date.now();
    if (hasSensor) return;
    openMeteoNow(this.hass, this._config).then((d) => { if (d) { this._omNow = d; this.requestUpdate(); } }).catch(() => {});
  }

  _renderTitle() {
    const c = this._config;
    return html`<div class="title-row">
      <ha-icon icon=${c.icon || "mdi:weather-windy"}></ha-icon>
      <span class="title">${c.title}</span>
      ${c.subtitle ? html`<span class="subtitle">${c.subtitle}</span>` : nothing}
    </div>`;
  }

  _renderBar() {
    const panels = this._config.panels;
    // Panels inside stacks get buttons too (same default per type).
    const items = this._entries(panels).filter(([p]) => inBarOf(p));
    if (!items.length) return nothing;
    return items.map(([p, i]) => {
      const meta = panelMeta(p);
      // A panel hiding itself (e.g. pollen out of season) opens as a pop-up from its button.
      const popup = p.display === "popup" || this._isEmpty(p);
      const active = popup ? this._popup === i : !this._hidden.has(this._key(p, i));
      // tile_popup panels toggle like grid panels; their tile opens the pop-up.
      return html`<button
        type="button"
        class="chip ${active ? "on" : ""} ${popup ? "popup" : ""}"
        aria-pressed=${popup ? nothing : String(active)}
        aria-haspopup=${popup ? "dialog" : nothing}
        @click=${() => this._toggle(p, i)}
      >
        <ha-icon icon=${p.icon || meta.icon}></ha-icon><span>${p.title || this._autoTitle(p)}</span>${popup ? html`<ha-icon class="open" icon="mdi:open-in-new"></ha-icon>` : nothing}
      </button>`;
    });
  }

  _autoTitle(p) {
    if (p.type === "metric") return p.label || p.metric || "Metric";
    if (p.type === "day") return Number(p.day_offset ?? 1) === 0 ? "Today" : Number(p.day_offset ?? 1) === 1 ? "Tomorrow" : `Day +${p.day_offset}`;
    if (p.type === "rainviewer" && p.radar === false) return "Map";
    if (p.type === "windy_map") return "Windy map";
    if (p.type === "statistics") return p.title || ({ temps: "Temps", wind: "Wind graph", pressure_humidity: "Pressure", solar_uv: "Solar & UV", rain: "Rain", temperature_range: "Temp range" }[p.preset] || "Graph");
    return panelMeta(p).label.replace(/ \(.*\)$/, "");
  }

  _toggle(p, i) {
    if (p.display === "popup" || this._isEmpty(p)) {
      this._popup = this._popup === i ? null : i;
      return;
    }
    this._focus = null;
    const h = new Set(this._hidden);
    const k = this._key(p, i);
    h.has(k) ? h.delete(k) : h.add(k);
    this._hidden = h;
    this._saveHidden();
  }

  // A panel with a button follows its toggle; one without a button can't be
  // toggled, so a remembered "off" from before the button was removed is ignored.
  _isHidden(p, i) {
    if (!inBarOf(p) || this._config.panel_bar === false) return p.show === false;
    return this._hidden.has(this._key(p, i));
  }

  // Panels that hide themselves when they have nothing to show (e.g. pollen
  // out of season). A stack is empty when every child is hidden or empty.
  _isEmpty(p, path) {
    if (p.type === "stack" && path != null && typeof path === "number") {
      const kids = (p.panels || []).filter(Boolean);
      return kids.length > 0 && kids.every((c, j) => this._isHidden(c, `${path}.${j}`) || this._isEmpty(c));
    }
    const fn = panelMeta(p)?.hideWhen;
    try {
      return !!(fn && fn(p, this.hass, this._station));
    } catch (_e) {
      return false;
    }
  }

  /**
   * Grid positions for the shown panels: { pos: Map i → { x, y, w, h }, order }.
   * Null when no panel has a position in this layout (plain flow, as before).
   */
  _placement(idx, size, phone) {
    const panels = this._config.panels;
    const ph = (i) => phone?.find((e) => Number(e.i) === i);
    const own = (i) => (phone ? ph(i) : size === "wide" ? panels[i] : null);
    const hasPos = (o) => o && o.x != null && o.y != null;
    const anyWide = idx.some((i) => hasPos(panels[i]));
    if (!idx.some((i) => hasPos(own(i)))) {
      // Medium (and a phone layout without positions): flow in the wide layout's reading order.
      if (!anyWide || size === "wide" || phone) return null;
      const wide = arrange(idx.map((i) => ({ key: i, w: layoutOf(panels[i], "wide").span, h: toTracks(rowsOf(panels[i])), x: panels[i].x, y: panels[i].y == null ? null : panels[i].y * 4 })), { gravity: this._config.layout_gaps !== "keep" });
      return { pos: null, order: readingOrder(wide).filter((i) => idx.includes(i)) };
    }
    const items = idx.map((i) => {
      const o = own(i), lay = phone ? { span: Math.max(1, Math.min(12, Number(o?.span ?? 12))), rows: Math.max(0, Number(o?.rows ?? rowsOf(panels[i]))) } : layoutOf(panels[i], size);
      const collapsed = this._canCollapse(panels[i]) && this._isCollapsed(panels[i], i);
      // A compact panel with a height keeps it (its tiles fill it); other collapsed panels take half a row.
      const compactSized = collapsed && this._viewOf(panels[i]) === "compact" && lay.rows > 0;
      return { key: i, w: lay.span, h: collapsed && !compactSized ? foldTracks(lay.rows) : toTracks(lay.rows), x: hasPos(o) ? Number(o.x) : null, y: hasPos(o) ? Number(o.y) * 4 : null };
    });
    const pos = arrange(items, { gravity: this._config.layout_gaps !== "keep" });
    return { pos, order: readingOrder(pos) };
  }

  _renderPanels() {
    const panels = this._config.panels;
    let idx = panels.map((p, i) => i).filter((i) => panels[i].display !== "popup" && !this._isHidden(panels[i], i) && !this._isEmpty(panels[i], i) && !this._inHero(i));
    // Phone layout (narrow screens): its own order, widths and heights.
    const phone = this._phoneLayout();
    if (phone) {
      const pos = new Map(phone.map((e, k) => [Number(e.i), k]));
      idx = idx.filter((i) => phone.find((e) => Number(e.i) === i)?.show !== false)
        .sort((a, b) => (pos.has(a) ? pos.get(a) : 1e3 + a) - (pos.has(b) ? pos.get(b) : 1e3 + b));
    }
    if (this._focus != null) idx = [this._focus];
    if (!idx.length) return html`<div class="empty">All panels are hidden — use the panel buttons to show one.</div>`;
    const size = this._layoutSize;
    // Placement: panels with a position (x, y) in this layout keep it, the rest
    // flow in reading order; hidden panels leave no gap (panels below move up).
    // Wide uses the panels' own positions, the phone layout its own; medium
    // flows in the wide layout's reading order.
    const placed = this._focus == null ? this._placement(idx, size, phone) : null;
    if (placed?.order) idx = placed.order;
    return idx.map((i) => {
      const p = panels[i];
      const meta = panelMeta(p);
      const ph = phone?.find((e) => Number(e.i) === i);
      const lay = ph ? { span: Math.max(1, Math.min(12, Number(ph.span ?? 12))), rows: Math.max(0, Number(ph.rows ?? rowsOf(p))) } : layoutOf(p, size);
      const span = this._focus != null ? 12 : lay.span;
      const rows = this._focus != null ? Math.max(rowsOf(p), 5) : lay.rows;
      // Tracks are content-sized; a panel spanning N rows gets the height of N row units.
      // Grid tracks are half a row unit, so heights can be 0.5, 1, 1.5 …; a
      // half row is (row − gap) / 2, so two half panels plus their gap fill one row.
      // Panels that fit their content to the panel (Wind) get a fixed height, so
      // a tall rose shrinks instead of stretching the row and its neighbours.
      const fill = this._fillOn(p, rows) && this._focus == null;
      const fit = ((!!meta.fit || (p.type === "hero" && !!p.auto_scale)) && rows > 0 && p.fit !== false && this._focus == null) || fill;
      // Strict fit: every panel is exactly its rows tall; taller content scrolls inside it.
      // Locked size: Strict fit, else the panel's own choice, else the card's.
      const over = p.overflow && p.overflow !== "default" ? p.overflow : this._strict ? "scroll" : this._config.panel_overflow || "grow";
      // Strict fit locks every panel with a height; Scroll (card or panel) needs at least a row.
      const strict = over === "scroll" && (this._strict ? rows > 0 : rows >= 1) && this._focus == null;
      const collapsible = this._canCollapse(p) && this._focus == null;
      const collapsed = collapsible && this._isCollapsed(p, i);
      const titleTap = collapsible && this._collapseOpt(p, "collapse_title_tap", true);
      // Title colours: collapsed and expanded each have an icon and a text colour.
      const contrast = p.text_contrast && p.text_contrast !== "default" ? p.text_contrast : this._config.text_contrast;
      // Title colours apply to every panel; collapsed ones only to collapsible panels.
      const heads = this._foldColors(p, collapsible && collapsed) + contrastVars(contrast, !!this.hass?.themes?.darkMode);
      const h = `calc(${rows} * var(--wsfc-row) + ${rows - 1} * var(--wsfc-gap))`;
      // Tracks are quarter rows: a 1-row panel spans 4, a folded one 2 (half a row).
      const at = placed?.pos?.get(i);
      const col = at ? `${at.x + 1} / span ${at.w}` : `span ${span}`;
      const compactSized = collapsed && this._viewOf(p) === "compact" && rows > 0;
      const tr = collapsed && !compactSized ? foldTracks(rows) : toTracks(rows);
      const row = at ? `${at.y + 1} / span ${at.h}` : `span ${tr}`;
      const style = heads + (collapsed
        ? `grid-column: ${col};grid-row: ${row};`
        : `grid-column: ${col};grid-row: ${row};${rows ? `min-height:${h};` : ""}${strict ? `height:${h};` : ""}`);
      const bare = meta.bare || p.type === "hero";
      const tapToOpen = p.display === "tile_popup";
      const expandable = !bare && !tapToOpen && !["metric", "stack", "clock", "chips"].includes(p.type) && size !== "narrow";
      const bg = p.tile_background && p.tile_background !== "default" ? `bg-${p.tile_background}` : "";
      // A compact panel with a height fills it: its tiles grow (see _fitCompactTiles).
      if (collapsed && this._viewOf(p) === "compact") return this._renderCompact(p, i, span, `${bg} ${tileFx(p)} ${rows > 0 ? "sized" : ""}`, `grid-column: ${col};grid-row: ${row};${rows > 0 ? `min-height:${h};height:${h};` : ""}`);
      return html`<section class="tile ${p.type} ${meta.bare ? "bare" : ""} ${bg} ${tileFx(p)} ${rows ? "" : "auto"} ${(fit || strict) && !collapsed ? "fit" : ""} ${strict && !fit && !collapsed ? "strict" : ""} ${fill && !collapsed ? "fill" : ""} ${collapsed ? "collapsed" : ""} ${tapToOpen && !collapsed ? "tap" : ""} ${collapsible ? "can-collapse" : ""} ${titleTap ? "title-tap" : ""}" style=${style} data-i=${i}
          @click=${titleTap ? (e) => this._titleTap(e, p, i) : nothing}>
        ${collapsible
          ? html`<button class="collapse" type="button" @click=${() => this._toggleCollapse(p, i)} aria-expanded=${String(!collapsed)}
              aria-label=${`${collapsed ? "Expand" : "Collapse"} ${p.title || this._autoTitle(p)}`} title=${collapsed ? "Expand" : "Collapse to its title"}>
              <ha-icon icon=${this._foldIcon(p, collapsed)}></ha-icon></button>`
          : nothing}
        ${tapToOpen && !collapsed
          ? html`<button class="tap-open" type="button" aria-haspopup="dialog" aria-label=${`Open ${p.title || this._autoTitle(p)}`}
              @click=${(e) => {
                // The preview takes no pointer, so the title is found by position.
                if (titleTap && e.offsetY < 52) { e.stopPropagation(); this._toggleCollapse(p, i); return; }
                this._popup = i;
              }}><span><ha-icon icon=${this._iconFull}></ha-icon></span></button>`
          : nothing}
        ${expandable
          ? html`<button class="expand" type="button" @click=${() => (this._focus = this._focus == null ? i : null)}
              aria-label=${this._focus == null ? `Expand ${p.title || this._autoTitle(p)}` : "Back to all panels"}>
              <ha-icon icon=${this._focus == null ? this._iconFull : "mdi:arrow-collapse"}></ha-icon>
            </button>`
          : nothing}
        ${this._panelEl(p, i, false, fill && !collapsed)}
      </section>`;
    });
  }

  // The section a panel sits in (top level, or inside a stack).
  _tileFor(path) {
    const [a, b] = String(path).split(".");
    const t = this.renderRoot?.querySelector(`.grid > section.tile[data-i="${a}"]`);
    if (b == null || !t) return t;
    return t.querySelector("wsfc-panel-stack")?.shadowRoot?.querySelector(`section.tile[data-j="${b}"]`) || t;
  }

  // A folded panel open over the others, anchored to its own place.
  _renderOverlay() {
    const i = this._overlay, p = this._at(i), t = this._tileFor(i);
    const grid = this.renderRoot?.querySelector(".grid"), sc = this.renderRoot?.querySelector(".scroller");
    if (!p || !t || !grid) { queueMicrotask(() => (this._overlay = null)); return nothing; }
    const close = () => (this._overlay = null);
    const gr = grid.getBoundingClientRect(), tr = t.getBoundingClientRect(), sr = sc.getBoundingClientRect();
    const w = Math.min(gr.width, Math.max(tr.width, 360));
    const left = Math.max(0, Math.min(gr.width - w, tr.left - gr.left));
    const visTop = Math.max(sr.top, 0), visBot = Math.min(sr.bottom, window.innerHeight);
    const below = visBot - tr.top, above = tr.bottom - visTop;
    const down = below >= above || below >= (visBot - visTop) * 0.55;
    const pos = down
      ? `top:${tr.top - gr.top}px;max-height:${Math.max(160, below - 6)}px`
      : `bottom:${gr.bottom - tr.bottom}px;max-height:${Math.max(160, above - 6)}px`;
    return html`<div class="ov-scrim" @click=${close}></div>
      <div class="ov tile ${p.type}" role="dialog" aria-label=${p.title || this._autoTitle(p)} style=${`left:${left}px;width:${w}px;${pos}`}>
        <button class="expand close" type="button" @click=${close} aria-label="Close"><ha-icon icon="mdi:close"></ha-icon></button>
        ${this._panelEl(p, i, true)}
      </div>`;
  }

  _renderPopup() {
    const i = this._popup;
    const p = this._at(i);
    if (!p) return nothing;
    const close = () => (this._popup = null);
    return html`<div class="scrim" @click=${(e) => e.target === e.currentTarget && close()}>
      <div class="dialog tile ${p.type}" role="dialog" aria-modal="true" aria-label=${p.title || this._autoTitle(p)}>
        <button class="expand close" type="button" @click=${close} aria-label="Close"><ha-icon icon="mdi:close"></ha-icon></button>
        ${this._panelEl(p, i, true)}
      </div>
    </div>`;
  }

  // Panel elements are cached by position + config, so toggling or a hass
  // update never rebuilds charts/maps, while an edited panel is rebuilt.
  // fill: whether the tile fills (decided by the grid from the panel's rows in the current layout).
  // The hero shown in the grid (index), for panels placed inside it.
  get _heroIndex() {
    const panels = this._config.panels || [];
    return panels.findIndex((p, i) => p?.type === "hero" && p.display !== "popup" && !this._isHidden(p, i));
  }

  // A forecast or Sky Tracker panel drawn inside the hero (Place: Inside the hero).
  _inHero(i) {
    const p = this._config.panels?.[i];
    return !!p && EMBED_TYPES.has(p.type) && p.place === "hero" && this._heroIndex >= 0 && this._focus == null;
  }

  // The panels placed inside the hero, with their elements and positions.
  _heroEmbeds() {
    const panels = this._config.panels || [];
    return panels.map((p, j) => [p, j]).filter(([p, j]) => this._inHero(j) && !this._isHidden(p, j) && !this._isEmpty(p, j))
      .map(([p, j]) => {
        // Inside the hero they have no title unless one is asked for.
        const q = { ...p, show_title: p.show_title ?? false };
        return { p: q, i: j, at: ["top", "after_current", "bottom"].includes(p.hero_position) ? p.hero_position : "after_current", el: this._panelEl(q, j) };
      });
  }

  _panelEl(p, i, popup = false, fill = false) {
    this._els ||= new Map();
    // Most panels get a fresh element when their settings change. Wind keeps
    // its element, so a hosted Wind Rose Card stays drawn while it reloads.
    const key = `${popup ? "pop" : "grid"}:${i}:${p.type === "wind" ? "wind" : JSON.stringify(p)}`;
    let el = this._els.get(key);
    if (!el) {
      el = document.createElement(panelMeta(p).tag);
      // Its code may still be on the way: draw and fit again once it's there.
      ensurePanel(panelMeta(p).tag)?.then(() => this._panelLoaded());
      this._els.set(key, el);
      // Drop stale elements from earlier configs of this slot.
      for (const k of this._els.keys()) if (k !== key && k.startsWith(`${popup ? "pop" : "grid"}:${i}:`)) this._els.delete(k);
    }
    el.config = p;
    el.station = this._station;
    el.cardBg = this._animatedBg;
    if (p.type === "hero" && !popup) {
      el.embeds = this._heroEmbeds();
      // With panels inside it, the hero draws the animated background behind all of them.
      el.bgLayer = el.embeds.length && !this._animatedBg ? this._renderBackground() : null;
    }
    // A collapsed panel is paused too (a folded map stops loading and animating).
    const folded = !popup && this._canCollapse(p) && this._focus == null && this._isCollapsed(p, i);
    // A foldable panel only shows when the user opens it: start its animation then.
    el.autostart = this._canCollapse(p);
    this._foldDecorate(el, p, i, folded, !popup);
    // Content size (zoom) and, for panels that use them, horizontal / vertical spacing.
    const z = Number(p.content_scale) || 100;
    const fillNow = !popup && fill;
    const zm = fillNow ? el.__wsfcAuto || 1 : Math.max(0.4, Math.min(2, z / 100)) * (this._autoFit && !popup && !this._ownFit(p) ? el.__wsfcAuto || this._autoBase() : 1);
    el.style.zoom = zm !== 1 ? String(zm) : "";
    const sx = Number(p.content_width) || 100, sy = Number(p.content_height) || 100;
    // Forecast panels: text, icon and chart sizes on their own (CSS variables the
    // vendored forecast chart reads), on top of the overall scale.
    // (The hero's icon_scale is its Auto scale condition icon; its group icon size is icon_scale_all.)
    const heroAuto = p.type === "hero" && !!p.auto_scale;
    // The panel's own Text / Icon size (%) scales the card-wide sizes (Appearance → Text & icons, in px).
    const tsP = heroAuto ? 100 : Number(p.text_scale) || 100, isP = p.type === "hero" ? (heroAuto ? 100 : Number(p.icon_scale_all) || 100) : Number(p.icon_scale) || 100;
    const g = baseSizes(this._config), gT = heroAuto ? 1 : g.text, gI = heroAuto ? 1 : g.icon;
    const ts = Math.round(tsP * gT * 100) / 100, is = Math.round(isP * gI * 100) / 100, cs = Number(p.chart_scale) || 100;
    el.sizeBase = { text: gT, icon: gI };
    // Panel titles: their own px sizes when set, else they follow the text / icon sizes.
    el.style.setProperty("--wsfc-title-px", g.title ? `${(g.title * tsP) / 100}px` : "");
    el.style.setProperty("--wsfc-title-ipx", g.titleIcon ? `${(g.titleIcon * isP) / 100}px` : "");
    el.style.setProperty("--ha-font-size-s", ts !== 100 ? `${(12 * ts) / 100}px` : "");
    el.style.setProperty("--ha-font-size-m", ts !== 100 ? `${(14 * ts) / 100}px` : "");
    el.style.setProperty("--ha-font-size-l", ts !== 100 ? `${(16 * ts) / 100}px` : "");
    el.style.setProperty("--ha-font-size-xl", ts !== 100 ? `${(20 * ts) / 100}px` : "");
    el.style.setProperty("--ha-font-size-2xl", ts !== 100 ? `${(24 * ts) / 100}px` : "");
    el.style.setProperty("--ha-font-size-3xl", ts !== 100 ? `${(28 * ts) / 100}px` : "");
    el.style.setProperty("--weather-forecast-card-current-conditions-icon-size", p.type === "hero" && is !== 100 ? `${(64 * is) / 100}px` : "");
    el.style.setProperty("--weather-forecast-card-chart-font-size", ts !== 100 ? `${(12 * ts) / 100}px` : "");
    el.style.setProperty("--weather-forecast-card-forecast-conditions-icon-size", is !== 100 ? `${(36 * is) / 100}px` : "");
    el.style.setProperty("--wsfc-chart-scale", cs !== 100 ? String(cs / 100) : "");
    // Every panel: text, icon and chart sizes for its own styles.
    el.style.setProperty("--wsfc-ts", ts !== 100 ? String(ts / 100) : "");
    el.style.setProperty("--wsfc-is", is !== 100 ? String(is / 100) : "");
    el.style.setProperty("--wsfc-cs", cs !== 100 ? String(cs / 100) : "");
    el.style.setProperty("--wsfc-sx", String(sx / 100));
    el.style.setProperty("--wsfc-sy", String(sy / 100));
    el.fit = !popup && (!!panelMeta(p)?.fit || (p.type === "hero" && !!p.auto_scale)) && rowsOf(p) > 0 && p.fit !== false && this._focus == null;
    // Whether the panel's height comes from its rows or from its content.
    el.setAttribute("sized", !popup && rowsOf(p) > 0 ? "rows" : "content");
    el.hass = this.hass;
    if (p.type === "heading") el.bar = p.show_bar && this._config.panel_bar !== false ? this._renderBar() : null;
    // A stack skips children that are toggled off or hiding themselves; the others fill the space.
    if (p.type === "stack") {
      // Stacked panels fold too: the stack asks the card (state, views, tiles).
      el.card = popup ? null : this;
      el.path = i;
      el.foldKids = popup ? "" : (p.panels || []).map((c, j) => (c && this._canCollapse(c) && this._isCollapsed(c, `${i}.${j}`) ? 1 : 0)).join(",");
    }
    if (p.type === "stack" && !popup) {
      el.hiddenKids = (p.panels || []).map((c, j) => !!c && (this._isHidden(c, `${i}.${j}`) || this._isEmpty(c))).join(",");
    }
    return el;
  }

  static styles = [chipStyles, tileStyles, compactStyles, alertStyles, css`
    .alertrow:empty { display: none; }
    /* Compact view: one row of tiles; the panel's own element stays hidden for its data. */
    /* A folded panel open over the others. */
    .grid { position: relative; }
    .ov-scrim { position: absolute; inset: 0; z-index: 7; background: transparent; }
    .ov { position: absolute; z-index: 8; overflow: auto; box-sizing: border-box; display: flex; flex-direction: column;
      background: var(--ha-card-background, var(--card-background-color, #1c1c1c)) !important; backdrop-filter: none !important;
      box-shadow: 0 10px 32px rgba(0, 0, 0, 0.55); border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35)); padding: 12px 14px; }
    .ov > .close { position: sticky; top: 0; margin-left: auto; margin-bottom: -32px; }
    /* Text contrast: text-shadow is inherited into every panel. */
    .tile { text-shadow: var(--wsfc-text-shadow, none); }
    .tile .compact ha-icon, .tile .head ha-icon, .tile .collapse ha-icon { filter: var(--wsfc-icon-shadow, none); }
    .tile.compact-tile { min-height: 0; height: auto; padding-top: 8px; padding-bottom: 8px; justify-content: center; }
    .tile.compact-tile.sized { padding-top: 4px; padding-bottom: 4px; overflow: hidden; }
    .tile.compact-tile.sized .compact { flex-wrap: wrap; overflow: hidden; row-gap: calc(6px * var(--ck, 1)); }
    /* The tiles row is centred in the panel's height (the wrapper fills the panel). */
    .tile.compact-tile .cwrap { min-width: 0; display: flex; flex-direction: column; justify-content: center; }
    .tile.compact-tile .chide { display: none; }
    .tile.compact-tile.own-btn .cwrap { padding-right: 36px; }
    :host {
      display: block;
      --wsfc-gap: 12px;
      --wsfc-row: 110px;
      --wsfc-radius: var(--ha-card-border-radius, 16px);
      --wsfc-tile-bg: var(--wsfc-panel-background, rgba(127, 127, 127, 0.08));
    }
    ha-card.wsfc {
      display: flex;
      flex-direction: column;
      gap: var(--wsfc-gap);
      padding: var(--wsfc-gap);
      box-sizing: border-box;
      position: relative;
    }
    ha-card.full {
      /* Fill the view below the dashboard header; the grid scrolls inside. */
      height: calc(100vh - var(--header-height, 56px) - 16px);
      height: calc(100dvh - var(--header-height, 56px) - 16px);
      min-height: 480px;
    }
    /* The grid keeps its natural height (a definite-height grid would let
       Chrome shrink multi-row tiles below their content); the scroller fills
       the card and scrolls. */
    .scroller { min-height: 0; }
    .full .scroller { flex: 1; overflow: auto; }

    /* Animated card background: panels float over it, semi-transparent. */
    ha-card.animated { overflow: hidden; isolation: isolate; }
    ha-card.animated > :not(.bg) { position: relative; z-index: 1; }
    ha-card.animated { --wsfc-tile-bg: rgba(var(--rgb-card-background-color, 28, 28, 28), var(--wsfc-panel-opacity, 0.55)); }
    ha-card.animated .tile:not(.bare):not(.hero):not(.stack) { backdrop-filter: blur(var(--wsfc-panel-blur, 6px)); -webkit-backdrop-filter: blur(var(--wsfc-panel-blur, 6px)); }
    /* Editing: a still gradient instead of the animation, and no blur. */
    ha-card.animated.lite { background: linear-gradient(180deg, #24425f 0%, #172a3c 55%, #10202e 100%); }
    ha-card.animated.lite .tile:not(.bare):not(.hero):not(.stack) { backdrop-filter: none; -webkit-backdrop-filter: none; }
    /* Per-panel background: see-through (panel opacity), solid, or none. */
    .tile.bg-translucent { background: var(--wsfc-tile-bg); padding: 12px 14px; }
    ha-card.animated:not(.lite) .tile.bg-translucent { backdrop-filter: blur(var(--wsfc-panel-blur, 6px)); -webkit-backdrop-filter: blur(var(--wsfc-panel-blur, 6px)); }
    .tile.bg-solid { background: var(--ha-card-background, var(--card-background-color, #1c1c1c)); padding: 12px 14px; }
    .tile.bg-none { background: transparent; }
    ha-card .tile.bg-solid, ha-card .tile.bg-none { backdrop-filter: none; -webkit-backdrop-filter: none; }
    ha-card.animated .dialog { --wsfc-tile-bg: var(--ha-card-background, var(--card-background-color, #1c1c1c)); }
    .bg { z-index: 0; border-radius: inherit; }
    /* Editor preview only (like AlertTicker's test-mode banner). */
    .unsaved { order: -1; align-self: center; position: relative; z-index: 2; margin: calc(-1 * var(--wsfc-gap)) 0 0; padding: 3px 12px;
      background: rgba(255, 165, 0, 0.92); color: #000; font-size: 12px; font-weight: 700; letter-spacing: 0.03em;
      border-radius: 0 0 10px 10px; pointer-events: none; }
    .bgimg { position: absolute; inset: 0; background-position: center; pointer-events: none; }
    .bgimg::after { content: ""; position: absolute; inset: 0; background: rgba(0, 0, 0, var(--dim, 0.25)); border-radius: inherit; }

    /* "Tap to open larger": the tile is a live preview; one tap opens the pop-up. */
    /* Fit-to-panel tiles: their content doesn't size the rows (contain: size);
       the tile fills its rows (at least its own height) and the panel shrinks
       its content to fit. */
    .tile.fit { overflow: hidden; contain: size; }
    .tile.fit > :not(.expand):not(.tap-open):not(.collapse) { flex: 1 1 0; min-height: 0; }
    /* Strict fit: content taller than the panel scrolls inside it. */
    .tile.strict > :not(.expand):not(.tap-open):not(.collapse),
    .tile.fill-over > :not(.expand):not(.tap-open):not(.collapse) { overflow: auto; scrollbar-width: thin; }
    /* Collapsed to the title header. */
    .tile.collapsed { min-height: 0 !important; height: auto !important; max-height: 80px; overflow: hidden; contain: none; }
    .tile.collapsed > :not(.expand):not(.tap-open):not(.collapse) { max-height: 48px; overflow: hidden; flex: 0 0 auto; }
    /* The fold button: a 36 px target, in the title's icon colour. */
    .collapse {
      position: absolute; top: 4px; right: 34px; z-index: 5;
      border: 0; background: transparent; color: var(--wsfc-head-icon, var(--secondary-text-color));
      cursor: pointer; padding: 6px; border-radius: 50%; line-height: 0;
    }
    .tile:not(:has(.expand)) .collapse { right: 4px; }
    .collapse ha-icon { --mdc-icon-size: 24px; }
    .collapse:hover { background: rgba(127, 127, 127, 0.18); }
    .collapse:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    .tile.can-collapse .collapse ~ * { --wsfc-head-pad: 70px; }
    .tile.can-collapse:not(:has(.expand)) .collapse ~ * { --wsfc-head-pad: 40px; }
    .tile.tap { cursor: pointer; }
    /* The live preview never takes the pointer (a map would swallow taps), and
       its own stacking (Leaflet panes) stays under the open button. */
    .tile.tap > :not(.tap-open) { pointer-events: none; position: relative; z-index: 0; }
    .tap-open {
      position: absolute; inset: 0; z-index: 4;
      border: 0; padding: 0; margin: 0; background: transparent; cursor: pointer;
      border-radius: inherit; display: flex; align-items: flex-start; justify-content: flex-end;
    }
    /* Same corner icon as the expand button on other panels. */
    .tap-open span {
      display: inline-flex; margin: 8px; padding: 4px; border-radius: 50%; line-height: 0;
      color: var(--secondary-text-color);
    }
    .tap-open:hover span { color: var(--primary-text-color); }
    .tap-open ha-icon { --mdc-icon-size: 18px; }
    .tile .tap-open ~ * { --wsfc-head-pad: 28px; }
    .tap-open:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }

    .title-row { display: flex; align-items: center; gap: 10px; }
    .title-row ha-icon { --mdc-icon-size: 30px; color: var(--primary-color); }
    .title-row .title { font-size: 26px; font-weight: 700; }
    .title-row .subtitle { font-size: 13px; color: var(--secondary-text-color); }

    .topbar { display: flex; gap: 8px; flex-wrap: wrap; flex: 0 0 auto; }
    .narrow .topbar { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; }

    .grid {
      display: grid;
      gap: var(--wsfc-gap);
      grid-template-columns: repeat(12, minmax(0, 1fr));
      grid-auto-rows: auto;
      align-content: start;
    }
    .expand {
      position: absolute; top: 8px; right: 8px; z-index: 3;
      border: 0; background: transparent; color: var(--secondary-text-color);
      cursor: pointer; padding: 4px; border-radius: 50%; line-height: 0;
    }
    .expand ha-icon { --mdc-icon-size: 18px; }
    .tile .expand ~ * { --wsfc-head-pad: 28px; }
    .empty { color: var(--secondary-text-color); padding: 24px; text-align: center; grid-column: 1 / -1; }

    .scrim {
      position: fixed; inset: 0; z-index: 10;
      background: rgba(0, 0, 0, 0.55);
      display: flex; align-items: center; justify-content: center;
      padding: 16px; box-sizing: border-box;
    }
    .dialog {
      width: min(1100px, 100%);
      height: min(760px, 100%);
      background: var(--ha-card-background, var(--card-background-color, #1c1c1c));
      box-shadow: 0 8px 40px rgba(0, 0, 0, 0.5);
    }
  `];
}

if (!customElements.get(CARD_TYPE)) customElements.define(CARD_TYPE, WeatherStationFlexCard);

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === CARD_TYPE)) {
  window.customCards.push({
    type: CARD_TYPE,
    name: `${CARD_NAME} (Ltek)`,
    description: "Weather station dashboard: animated hero, metric tiles, graphs, wind, radar and maps, forecasts, sun & moon — in a resizable panel grid.",
    preview: false,
  });
}
console.info(`%c${CARD_NAME.toUpperCase()}%c ${CARD_VERSION}`, "color: orange; font-weight: bold; background: black", "color: white; font-weight: bold; background: dimgray");
