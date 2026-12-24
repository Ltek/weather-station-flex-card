// Panels that render Weather Flex sections: hero, chips, forecast, hourly,
// daily and sky_tracker. A panel's `flex:` holds Weather Flex config
// (exactly what Weather Flex Card takes) deep-merged over the type's base.
import { LitElement, html, css, nothing } from "lit";
import { panelStyles, head, stationPanelChanged } from "./shared.js";
import { CoreSlot, deepMerge, resolveWfc } from "../card/core.js";
import { renderFacts, factStyles } from "./astro-facts.js";

// Bases per panel type. The editor diffs against these, so changing a base
// changes what existing configs look like — treat them like defaults.
export const FLEX_BASES = {
  hero: {
    // Weather Flex shows the weather entity's name (e.g. "OpenWeatherMap")
    // under the condition. In a station dashboard the readings come from the
    // station, so that label misleads; a blank name hides it (Weather Flex's
    // documented way). Set a Name in the hero editor to show one.
    name: " ",
    show_condition_effects: true,
    show_moon_phase: true,
    // The animation switches to its night sky (moon, dark) after sunset only
    // when sun times are on.
    forecast: { show_sun_times: true },
    wfc: {
      order: ["current", "details"],
      current: {
        show: true,
        clock_show_time: true,
        clock_show_date: true,
        clock_placement: "right",
        // Auto (0): the clock and date size themselves from the hero panel.
        clock_font_size: 0,
        clock_date_font_size: 0,
        clock_contrast: "auto",
        clock_date_contrast: "auto",
      },
      details: {
        show: true,
        chips: true,
        chip_hide_when_off: true,
        chip_show_name: true,
        items: [
          { key: "apparent_temperature", show: true },
          { key: "humidity", show: true },
          { key: "dew_point", show: true },
          { key: "wind_speed", show: true },
          { key: "pressure", show: true },
          { key: "uv_index", show: true },
        ],
      },
      sun_position: { show: false },
      hourly: { show: false },
      daily: { show: false },
      sun_arc: { show: false },
    },
  },
  forecast: {
    forecast: { mode: "chart", show_sun_times: true, use_color_thresholds: true },
    wfc: {
      order: ["hourly", "daily"],
      current: { show: false },
      details: { show: false },
      hourly: { show: true },
      daily: { show: true },
      sun_position: { show: false },
      sun_arc: { show: false },
    },
  },
  hourly: {
    forecast: { mode: "chart", show_sun_times: true, use_color_thresholds: true },
    wfc: {
      order: ["hourly"],
      current: { show: false }, details: { show: false }, hourly: { show: true }, daily: { show: false },
      sun_position: { show: false }, sun_arc: { show: false },
    },
  },
  daily: {
    forecast: { mode: "chart", use_color_thresholds: true },
    wfc: {
      order: ["daily"],
      current: { show: false }, details: { show: false }, hourly: { show: false }, daily: { show: true },
      sun_position: { show: false }, sun_arc: { show: false },
    },
  },
  // Sky Tracker: the Sun Position arc with the full Sky Bar (gradient, time
  // labels, forecast row) as its baseline. trackerConfig() applies the
  // panel's own options (layers, timeframe, moon) on top.
  sky_tracker: {
    wfc: {
      order: ["sun_arc"],
      current: { show: false }, details: { show: false }, hourly: { show: false }, daily: { show: false },
      sun_arc: {
        show: true, height: 50, baseline_mode: "sky",
        night_moon: true, moon_icon: "phase", sun_icon: "mdi:white-balance-sunny",
        labels_position: 74, show_ss_icons: true, show_captions: false, show_base_ticks: true,
        time_font_size: 11, ss_icon_size: 20,
      },
      sun_position: {
        show: false, height: 40,
        timeframe_mode: "hours", timeframe_hours: 24, timeframe_anchor: "now_center",
        times_position: "above", ticks_position: "overlay", ticks_every: 4,
        weather_adjust: true, ss_markers_position: "overlay",
        forecast_every: "midticks", forecast_font_size: 11, forecast_icon_size: 18,
        forecast_metric_detail_icons: true,
        forecast_metric_order: ["temps", "icons", "precipitation_probability", "wind_speed", "humidity", "cloud_coverage", "uv_index", "wind_bearing"],
        forecast_metric_pos: { temps: "below", icons: "overlay", wind_speed: "below", humidity: "below", cloud_coverage: "below" },
      },
    },
  },
};
// Current Weather Metrics (type chips): the hero's metrics section on its own.
FLEX_BASES.chips = {
  wfc: {
    order: ["details"],
    current: { show: false },
    details: { ...FLEX_BASES.hero.wfc.details, items: FLEX_BASES.hero.wfc.details.items.map((x) => ({ ...x })) },
    hourly: { show: false }, daily: { show: false }, sun_position: { show: false }, sun_arc: { show: false },
  },
};

// Hero size presets by tile width (applied under the user's own settings).
const HERO_LARGE = {
  wfc: { current: { header_temp_size: 72, header_state_size: 24, header_icon_size: 96 } },
};
// Narrow: the clock moves under the conditions so the condition, icon and
// temperature keep the top-left corner.
const HERO_NARROW = {
  wfc: { current: { clock_placement: "below-right" } },
};

/**
 * Hero sizes (px) for a tile of width w and height h (0 = sized to content),
 * times `scale` (1 = 100 %). The temperature leads; everything else follows it.
 */
export function heroAutoSizes(w, h, scale = 1) {
  let temp = Math.max(30, Math.min(120, w * 0.07));
  if (h > 0) temp = Math.min(temp, Math.max(30, h * 0.36));
  temp *= scale;
  const r = (x) => Math.round(x);
  return {
    header_temp_size: r(temp),
    header_state_size: r(Math.max(12, temp * 0.33)),
    header_icon_size: r(temp * 1.3),
    clock: r(temp * 0.78),
    date: r(Math.max(10, temp * 0.25)),
    secondary: r(Math.max(11, temp * 0.2)),
    chip_scale: Math.round(Math.max(0.6, Math.min(2.5, (temp / 64) * 1.05)) * 100) / 100,
  };
}

// Weather Flex sizes its ha-card to its sections (height:auto !important).
// In a hero tile the card should fill the tile so its animated background
// does too. Adopted sheets come after the card's own <style> in cascade order.
let fillSheet;
function fillTile(core) {
  const root = core?.shadowRoot;
  if (!root || root.__wsfcFill) return;
  if (!fillSheet) {
    fillSheet = new CSSStyleSheet();
    fillSheet.replaceSync("ha-card { min-height: 100% !important; box-sizing: border-box; }");
  }
  root.adoptedStyleSheets = [...root.adoptedStyleSheets, fillSheet];
  root.__wsfcFill = true;
}

// Readability (the card's Text contrast): icons inside the Weather Flex sections
// get the halo set on the tile (--wsfc-icon-shadow); text inherits text-shadow.
let contrastSheet;
export function adoptContrast(core) {
  const root = core?.shadowRoot;
  if (!root || root.__wsfcContrast) return;
  if (!contrastSheet) {
    contrastSheet = new CSSStyleSheet();
    contrastSheet.replaceSync("ha-icon, ha-state-icon, .wsfc-weather-condition-icon-slot, .wsfc-current-icon { filter: var(--wsfc-icon-shadow, none); }");
  }
  root.adoptedStyleSheets = [...root.adoptedStyleSheets, contrastSheet];
  root.__wsfcContrast = true;
}

/** Base config (with the station's entity/sources) for a flex-based panel. */
// A deep copy: panels adjust the merged config in place (timeframe, scaling),
// which must never change the shared bases.
export function flexBase(type, station) {
  return { ...structuredClone(FLEX_BASES[type] || {}), entity: station?.entity, metric_sources: station?.metric_sources };
}

const coreStyles = css`
  .core { margin: 0 -4px; flex: 1 0 auto; }
  .core > * { --ha-card-background: transparent; --card-padding: 4px; --ha-card-box-shadow: none; --ha-card-border-width: 0; }
  .err { color: var(--error-color, #db4437); font-size: calc(12px * var(--wsfc-ts, 1)); }
`;

class WsfcFlexPanel extends LitElement {
  static properties = { hass: { attribute: false }, config: { attribute: false }, station: { attribute: false }, _size: { state: true } };
  static styles = [panelStyles, coreStyles];
  type = "";
  defaultTitle = "Weather";
  defaultIcon = "mdi:weather-partly-cloudy";

  constructor() {
    super();
    this._slot = new CoreSlot();
  }

  _coreConfig() {
    return deepMerge(flexBase(this.type, this.station), this.config?.flex || {});
  }

  // Redraw only when the station's or the panel's own entities change (the
  // clock and forecasts update themselves).
  shouldUpdate(changed) {
    return stationPanelChanged(this, changed);
  }

  render() {
    if (!this.hass || !this.station?.entity) return nothing;
    const core = this._slot.update(this._coreConfig(), this.hass);
    // Generic flex panels show a title only when one is set.
    // Chips show a title only when one is set (or show_title is on).
    const showHead = this.config?.show_title ?? (this.titleOnlyWhenSet ? !!this.config?.title : true);
    return html`
      ${showHead ? head(this.config, this.defaultIcon, this.defaultTitle) : nothing}
      <div class="core">${core}</div>
      ${this._slot.error ? html`<div class="err">${this._slot.error}</div>` : nothing}
      ${this.extra()}
    `;
  }

  extra() {
    return nothing;
  }

  updated(changed) {
    super.updated?.(changed);
    adoptContrast(this._slot.el);
  }
}

// Step buttons (Sky Tracker, and a hero showing the sun arc): ◀ / Now / ▶ move
// the time window by `step_hours`, up to `max_ahead` hours, back to now after
// `return_after` seconds. `el._offset` holds the shift in hours.
function stepBy(el, dir) {
  const c = el.config || {};
  const step = Number(c.step_hours) || 12;
  const max = Number(c.max_ahead ?? 48);
  const next = dir === 0 ? 0 : Math.max(0, Math.min(max, (el._offset || 0) + dir * step));
  el._offset = next;
  clearTimeout(el._back);
  const after = Number(c.return_after ?? 60);
  if (next && after > 0) el._back = setTimeout(() => (el._offset = 0), after * 1000);
}

function stepButtons(el, { timeframe = "hours", hours = 24, anchor = "now_center" } = {}) {
  const c = el.config || {};
  const off = el._offset || 0;
  const step = Number(c.step_hours) || 12;
  const max = Number(c.max_ahead ?? 48);
  let label = "";
  if (off) {
    const lang = el.hass?.locale?.language;
    const t0 = Date.now() + off * 3600e3 - (anchor === "now_center" && timeframe === "hours" ? (hours / 2) * 3600e3 : 0);
    const d = new Date(t0), today = new Date();
    const days = Math.round((new Date(d).setHours(0, 0, 0, 0) - new Date(today).setHours(0, 0, 0, 0)) / 864e5);
    const day = days === 0 ? "Today" : days === 1 ? "Tomorrow" : new Intl.DateTimeFormat(lang, { weekday: "long" }).format(d);
    label = timeframe === "hours" ? `${day} ${new Intl.DateTimeFormat(lang, { hour: "numeric" }).format(d)} onward` : day;
  }
  return html`<span class="steps">
    ${label ? html`<span class="when">${label}</span>` : nothing}
    <button type="button" ?disabled=${off <= 0} @click=${() => stepBy(el, -1)} aria-label="Earlier" title="Earlier"><ha-icon icon="mdi:chevron-left"></ha-icon></button>
    <button type="button" class="now" ?disabled=${off === 0} @click=${() => stepBy(el, 0)} title="Back to now">Now</button>
    <button type="button" ?disabled=${off + step > max} @click=${() => stepBy(el, 1)} aria-label="Later" title="Later"><ha-icon icon="mdi:chevron-right"></ha-icon></button>
  </span>`;
}

const stepCss = css`
  .steps { display: inline-flex; align-items: center; gap: 4px; flex: 0 0 auto; }
  .steps .when { font-size: calc(12px * var(--wsfc-ts, 1)); color: var(--secondary-text-color); margin-right: 6px; white-space: nowrap; }
  .steps button { display: inline-grid; place-items: center; min-width: 28px; height: 28px; padding: 0 8px; border-radius: 999px; cursor: pointer; font: inherit; font-size: calc(12px * var(--wsfc-ts, 1));
    border: 1px solid var(--divider-color, rgba(127,127,127,.35)); background: transparent; color: var(--primary-text-color); }
  .steps button ha-icon { --mdc-icon-size: calc(18px * var(--wsfc-is, 1)); }
  .steps button:disabled { opacity: 0.35; cursor: default; }
  .steps button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
`;


class WsfcHeroPanel extends WsfcFlexPanel {
  type = "hero";
  static properties = { ...WsfcFlexPanel.properties, cardBg: { attribute: false }, lite: { attribute: false }, fit: { attribute: false }, _k: { state: true }, embeds: { attribute: false }, bgLayer: { attribute: false } };
  static styles = [
    panelStyles,
    coreStyles,
    factStyles,
    css`
      :host { position: relative; }
      /* Panels inside the hero, over its animated background. */
      .hero-bg { position: absolute; inset: 0; z-index: 0; border-radius: inherit; overflow: hidden; pointer-events: none; }
      .hero-bg > * { position: absolute; inset: 0; }
      .hero-embed, .core, .hero-facts { position: relative; z-index: 1; }
      .hero-embed { flex: 0 0 auto; padding: 0 12px; }
      .hero-embed > * { --wsfc-head-pad: 0; background: transparent; }
      :host([has-embeds]) .core { flex: 0 0 auto; }
      :host([has-embeds]) .core > * { height: auto; }

      /* Sun & moon facts along the bottom (or top) of the hero: in the flow, so the
         hero's content fits above (below) them, and on one line, scaled to fit it. */
      .hero-facts { flex: 0 0 auto; margin: 0 16px 10px; pointer-events: none; min-width: 0; overflow: hidden; }
      .hero-facts.top { order: -1; margin: 10px 16px 0; }
      .hero-facts .facts { margin: 0; display: flex; flex-wrap: nowrap; align-items: flex-start; column-gap: var(--f-gap, 14px); justify-content: space-between; width: max-content; min-width: 100%; box-sizing: border-box; }
      .hero-facts .facts.packed { justify-content: flex-start; }
      .hero-facts .facts.packed.al-center { justify-content: center; }
      .hero-facts .facts.packed.al-right { justify-content: flex-end; }
      .hero-facts .fact { flex: 0 0 auto; }
      .hero-facts .fact.moon { grid-column: auto; }
      .core { margin: 0; display: flex; }
      /* Fit to the panel: the hero takes the panel's height, its content scales to it. */
      :host([fit]) .core { flex: 1 1 0; min-height: 0; overflow: hidden; }
      .core > * { flex: 1; height: 100%; --ha-card-border-radius: var(--wsfc-radius, 16px); --card-padding: var(--wsfc-hero-pad, 16px); }
    `,
  ];

  connectedCallback() {
    super.connectedCallback();
    this._ro = new ResizeObserver(([e]) => {
      const w = e.contentRect.width;
      const size = w >= 900 ? "large" : w < 560 ? "narrow" : "normal";
      if (size !== this._size) this._size = size;
      // Auto sizes follow the tile; re-render only when they change.
      const h = this.parentElement?.classList.contains("auto") ? 0 : e.contentRect.height;
      const key = `${Math.round(w / 8)}:${Math.round(h / 8)}`;
      if (key !== this._dimKey) { this._dimKey = key; this._dims = { w, h }; this.requestUpdate(); }
    });
    this._ro.observe(this);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    this._ro?.disconnect();
    this._cro?.disconnect(); this._cro = null; this._croSeen = null;
    clearTimeout(this._croT);
  }

  // Fit to the panel (Auto scale with a set height): everything is scaled by
  // _k, measured so the content fills the panel's height without overflowing.
  get _fitting() {
    return !!(this.fit && this.config?.auto_scale);
  }

  get _auto() {
    const { w = 0, h = 0 } = this._dims || {};
    const c = this.config || {};
    const fitK = this._fitting ? this._k || 1 : 1;
    const a = heroAutoSizes(w || 700, this._fitting ? 0 : h, Math.max(0.3, Math.min(3, Number(c.scale ?? 100) / 100)) * fitK);
    // Per-item scale on top of the auto size (100 % = as computed).
    const k = (key) => Math.max(0.3, Math.min(3, Number(c[key] ?? 100) / 100));
    const r = (x) => Math.round(x);
    return {
      header_temp_size: r(a.header_temp_size * k("temp_scale")),
      header_state_size: r(a.header_state_size * k("condition_scale")),
      header_icon_size: r(a.header_icon_size * k("icon_scale")),
      clock: r(a.clock * k("clock_scale")),
      date: r(a.date * k("date_scale")),
      secondary: r(a.secondary * k("secondary_scale")),
      chip_scale: Math.round(a.chip_scale * k("chips_scale") * 100) / 100,
    };
  }

  _coreConfig() {
    let cfg = flexBase("hero", this.station);
    if (this._size === "large") cfg = deepMerge(cfg, HERO_LARGE);
    if (this._size === "narrow") cfg = deepMerge(cfg, HERO_NARROW);
    cfg = deepMerge(cfg, this.config?.flex || {});
    // "Set scale to Auto": every size follows the tile (and the scale %), over
    // any size set in the sections editor.
    if (this.config?.auto_scale) {
      const a = this._auto;
      cfg = deepMerge(cfg, { wfc: {
        current: { header_temp_size: a.header_temp_size, header_state_size: a.header_state_size, header_icon_size: a.header_icon_size, header_secondary_size: a.secondary, clock_font_size: 0, clock_date_font_size: 0 },
        details: { chip_scale: a.chip_scale, chip_text_size: "", chip_icon_size: "", global_icon_size: Math.round(22 * a.chip_scale), global_text_size: Math.round(14 * a.chip_scale) },
      } });
    }
    // Auto scale off: Text size and Icon size multiply the pixel sizes set in
    // Text & icons (sizes left at automatic follow the theme sizes, which the
    // card scales with the same sliders).
    else {
      const sc = scaledSizes(this.config, this.sizeBase);
      const ts = (Number(sc.text_scale) || 100) / 100, is = (Number(sc.icon_scale_all) || 100) / 100;
      if (ts !== 1 || is !== 1) {
        const r = resolveWfc(cfg) || {}, cur = (cfg.wfc.current ||= {}), det = (cfg.wfc.details ||= {});
        const mul = (o, from, key, f) => { const v = Number(o[key] ?? from[key]); if (v > 0 && f !== 1) o[key] = Math.round(v * f * 10) / 10; };
        mul(cur, r.current || {}, "header_temp_size", ts); mul(cur, r.current || {}, "header_state_size", ts);
        mul(cur, r.current || {}, "header_secondary_size", ts); mul(cur, r.current || {}, "header_icon_size", is);
        mul(det, r.details || {}, "chip_text_size", ts); mul(det, r.details || {}, "global_text_size", ts); mul(det, r.details || {}, "global_icon_size", is);
        cfg = chipIcons(cfg, { text_scale: ts * 100, icon_scale: is * 100 });
      }
    }
    // Main temperature: Feels like in place of the temperature.
    if (this.config?.main_temperature === "feels_like") cfg = deepMerge(cfg, { wfc: { current: { main_temperature: "feels_like" } } });
    // The card draws the animated background behind every panel: the hero
    // becomes transparent and stops animating on its own.
    if (this.cardBg) cfg = deepMerge(cfg, { show_condition_effects: false, wfc: { card: { bg_color: "transparent" } } });
    // While editing, the hero's own animation is paused too.
    else if (this.lite) cfg = deepMerge(cfg, { show_condition_effects: false });
    return cfg;
  }

  updated(changed) {
    fillTile(this._slot.el);
    adoptContrast(this._slot.el);
    this.toggleAttribute("has-embeds", !!this.embeds?.length);
    if (this._slot2?.el) { adoptContrast(this._slot2.el); }
    this.toggleAttribute("fit", this._fitting);
    this._watchContent();
    if (!this._fitting) { this._k = undefined; requestAnimationFrame(() => this._fitFacts()); return; }
    // A new size or config: measure again (a few passes until it settles).
    const key = `${this._dimKey}|${JSON.stringify(this.config)}`;
    if (key !== this._fitKey) { this._fitKey = key; this._fitPass = 0; }
    if (this._fitPass >= 8) return;
    cancelAnimationFrame(this._fitRaf);
    this._fitRaf = requestAnimationFrame(() => setTimeout(() => this._refit(), 60));
  }

  // Content that changes size on its own (fonts and icons loading, forecast and
  // sensor data arriving, the facts row): measure again when it does, so the
  // weather info and the facts never overlap. Our own scaling settles in a few passes.
  _watchContent() {
    const card = this._slot.el?.shadowRoot?.querySelector("ha-card");
    const facts = this.renderRoot?.querySelector(".hero-facts .facts");
    this._cro ||= new ResizeObserver(() => {
      clearTimeout(this._croT);
      this._croT = setTimeout(() => {
        if (Date.now() - (this._croAt || 0) < 400) return; // our own refit just ran
        this._fitPass = 0;
        this._refit();
      }, 120);
    });
    for (const n of [card, facts]) if (n && !(this._croSeen ||= new WeakSet()).has(n)) { this._croSeen.add(n); this._cro.observe(n); }
  }

  // Natural height of the hero's content (the Weather Flex card's sections).
  _contentHeight() {
    const card = this._slot.el?.shadowRoot?.querySelector("ha-card");
    if (!card) return 0;
    const top = card.getBoundingClientRect().top;
    const kids = [...card.children].filter((k) => { const cs = getComputedStyle(k); return cs.position !== "absolute" && cs.position !== "fixed" && cs.display !== "none"; });
    if (!kids.length) return 0;
    const bottom = Math.max(...kids.map((k) => k.getBoundingClientRect().bottom));
    // In layout px (screen boxes are scaled inside a scaled view, like the designer's).
    const k = (card.offsetHeight && card.getBoundingClientRect().height / card.offsetHeight) || 1;
    return (bottom - top) / k + (parseFloat(getComputedStyle(card).paddingBottom) || 0);
  }

  // Facts on one line: scaled down to the hero's width (and with the hero's own
  // scale when it fits its panel, up to 1.6×).
  _fitFacts() {
    const box = this.renderRoot?.querySelector(".hero-facts");
    const row = box?.querySelector(".facts");
    if (!row) return;
    box.style.zoom = "1";
    const room = box.clientWidth, need = row.scrollWidth;
    const want = this._fitting ? Math.max(0.6, Math.min(1.6, this._k || 1)) : 1;
    const z = Math.max(0.4, Math.min(want, need > 0 ? room / need : want));
    box.style.zoom = Math.abs(z - 1) < 0.005 ? "" : String(Math.floor(z * 100) / 100);
  }

  _refit() {
    if (!this.isConnected) return;
    this._croAt = Date.now();
    this._fitFacts();
    if (!this._fitting) return;
    this._fitPass = (this._fitPass || 0) + 1;
    // The content's room: the hero less the facts row (the core takes what's left).
    const avail = this.renderRoot.querySelector(".core")?.clientHeight || this.clientHeight, need = this._contentHeight();
    if (!avail || !need) return;
    const card = this._slot.el?.shadowRoot?.querySelector("ha-card");
    const wide = card && card.scrollWidth > card.clientWidth + 2 ? card.clientWidth / card.scrollWidth : 1;
    const ratio = Math.min(avail / need, wide < 1 ? wide : Infinity);
    if (Math.abs(ratio - 1) < 0.03) return;
    const k = Math.max(0.15, Math.min(2.5, (this._k || 1) * Math.pow(ratio, 0.9)));
    if (Math.abs(k - (this._k || 1)) > 0.01) this._k = k;
  }

  render() {
    if (!this.hass || !this.station?.entity) return nothing;
    // Values for sizes left at Auto (0) in the sections editor, e.g. the clock and date.
    const a = this._auto;
    const facts = renderFacts(this.hass, this.config || {});
    const top = (this.config?.fact_position || "bottom") === "top";
    // A tight fit also tightens the card's padding (16 px down to 6 px).
    const pad = this._fitting && (this._k || 1) < 1 ? `;--wsfc-hero-pad:${Math.round(Math.max(6, 16 * (this._k || 1)))}px` : "";
    const vars = `--wfc-clock-auto:${a.clock}px;--wfc-clock-date-auto:${a.date}px${pad}`;
    const embeds = this.embeds || [];
    if (!embeds.length) {
      return html`<div class="core" style=${vars}>${this._slot.update(this._coreConfig(), this.hass)}</div>
        ${facts === nothing ? nothing : html`<div class="hero-facts ${top ? "top" : ""}">${facts}</div>`}
        ${this._slot.error ? html`<div class="err">${this._slot.error}</div>` : nothing}`;
    }
    // Panels placed inside the hero (Sky Tracker, forecasts): at the top, after the
    // current conditions, or at the bottom. "After the current conditions" splits the
    // hero's own Weather Flex sections in two around them.
    let cfg = this._coreConfig();
    // The animated background goes behind the whole hero (the card draws it when it has one).
    if (this.bgLayer || this.cardBg) cfg = deepMerge(cfg, { show_condition_effects: false, wfc: { card: { bg_color: "transparent" } } });
    const order = (cfg.wfc?.order || ["current", "details"]).filter((k) => cfg.wfc?.[k]?.show !== false);
    const head = [], rest = [];
    for (const k of order) (rest.length || !["current", "details"].includes(k) ? rest : head).push(k);
    const at = (pos) => embeds.filter((e) => e.at === pos).map((e) => html`<div class="hero-embed">${e.el}</div>`);
    const mid = at("after_current");
    const split = mid.length && rest.length;
    const coreA = split ? deepMerge(cfg, { wfc: { order: head } }) : cfg;
    const coreB = split ? deepMerge(cfg, { wfc: { order: rest }, show_condition_effects: false }) : null;
    this._slot2 ||= new CoreSlot();
    return html`${this.bgLayer ? html`<div class="hero-bg">${this.bgLayer}</div>` : nothing}
      ${at("top")}
      <div class="core" style=${vars}>${this._slot.update(coreA, this.hass)}</div>
      ${mid}
      ${split ? html`<div class="core core2" style=${vars}>${this._slot2.update(coreB, this.hass)}</div>` : nothing}
      ${at("bottom")}
      ${facts === nothing ? nothing : html`<div class="hero-facts ${top ? "top" : ""}">${facts}</div>`}
      ${this._slot.error ? html`<div class="err">${this._slot.error}</div>` : nothing}`;
  }
}

class WsfcForecastPanel extends WsfcFlexPanel {
  type = "forecast";
  defaultTitle = "Forecast";
  defaultIcon = "mdi:calendar-week";
}
class WsfcHourlyPanel extends WsfcFlexPanel {
  type = "hourly";
  defaultTitle = "Hourly forecast";
  defaultIcon = "mdi:clock-outline";
}
class WsfcDailyPanel extends WsfcFlexPanel {
  type = "daily";
  defaultTitle = "Daily forecast";
  defaultIcon = "mdi:calendar-week";
}
/**
 * Weather Flex config for a Sky Tracker panel: base + the panel's flex:
 * override, then the panel's own options, which always win:
 *   show_arc / show_sky  layers (both = arc over the sky)
 *   timeframe            hours | day | sunrise_sunset (one window for both)
 *   hours, anchor        for "hours": span and now_left | now_center
 *   moon, moon_phase     moon marker at night, drawn in its current phase
 */
/**
 * Sky Tracker group sizes (percent, 100 = as set): text_scale, icon_scale,
 * bar_scale, arc_scale multiply every text / icon size and the two heights,
 * whether set in the Text & icons section or left at their defaults. Per-metric
 * sizes are scaled too, so a metric's own size keeps its proportion.
 */
export function scaleTracker(cfg, p = {}) {
  const k = (n) => { const v = Number(p[n]); return v > 0 && v !== 100 ? Math.max(0.3, Math.min(3, v / 100)) : 1; };
  const ts = k("text_scale"), is = k("icon_scale"), bs = k("bar_scale"), as = k("arc_scale");
  if (ts === 1 && is === 1 && bs === 1 && as === 1) return cfg;
  const r = resolveWfc(cfg) || {};
  const w = cfg.wfc;
  const sp = (w.sun_position ||= {}), sa = (w.sun_arc ||= {});
  const R = r.sun_position || {}, A = r.sun_arc || {};
  const mul = (o, key, from, f) => { const v = Number(o[key] ?? from[key]); if (v > 0 && f !== 1) o[key] = Math.round(v * f * 10) / 10; };
  mul(sp, "times_font_size", R, ts); mul(sp, "forecast_font_size", R, ts); mul(sp, "forecast_icon_size", R, is); mul(sp, "height", R, bs);
  mul(sa, "time_font_size", A, ts); mul(sa, "caption_font_size", A, ts); mul(sa, "ss_icon_size", A, is); mul(sa, "height", A, as);
  // The arc's own bar (Sky baseline) follows the bar height too.
  const ms = sp.forecast_metric_style || R.forecast_metric_style;
  if (ms && (ts !== 1 || is !== 1)) {
    sp.forecast_metric_style = Object.fromEntries(Object.entries(ms).map(([key, st]) => {
      const o = { ...st };
      if (o.text_size) o.text_size = Math.round(o.text_size * ts * 10) / 10;
      if (o.icon_size) o.icon_size = Math.round(o.icon_size * is * 10) / 10;
      return [key, o];
    }));
  }
  return cfg;
}

export function trackerConfig(p, station, offsetHours = 0) {
  const cfg = deepMerge(flexBase("sky_tracker", station), p?.flex || {});
  const w = cfg.wfc;
  const sa = (w.sun_arc ||= {}), sp = (w.sun_position ||= {});
  const arc = p?.show_arc !== false, sky = p?.show_sky !== false;
  const tf = p?.timeframe || "hours";
  const hours = Number(p?.hours ?? 24), anchor = p?.anchor || "now_center";
  sa.timeframe_mode = tf;
  sp.timeframe_mode = tf === "sunrise_sunset" ? "match_arc" : tf;
  sa.timeframe_hours = sp.timeframe_hours = hours;
  sa.timeframe_anchor = sp.timeframe_anchor = anchor;
  sa.night_moon = p?.moon !== false;
  // Step buttons: the window moved into the future by this many hours.
  if (offsetHours) sa.timeframe_offset_hours = sp.timeframe_offset_hours = offsetHours;
  if (p?.moon_phase === false) { if (sa.moon_icon === "phase") sa.moon_icon = "mdi:weather-night"; }
  else sa.moon_icon = "phase";
  scaleTracker(cfg, p);
  if (arc) {
    w.order = ["sun_arc"];
    sa.show = true;
    sa.baseline_mode = sky ? "sky" : "line";
    sp.show = false; // drawn by the arc as its baseline
  } else {
    w.order = ["sun_position"];
    sa.show = false;
    sp.show = sky;
  }
  return cfg;
}

// The panel's Text / Icon size (%) times the card-wide sizes (Appearance → Text & icons;
// `base` = { text, icon } factors set by the card).
export function scaledSizes(c = {}, base) {
  if (!base || (base.text === 1 && base.icon === 1)) return c;
  const m = (v, f) => Math.round((Number(v) || 100) * f * 100) / 100;
  return { ...c, text_scale: m(c.text_scale, base.text), icon_scale: m(c.icon_scale, base.icon), icon_scale_all: m(c.icon_scale_all, base.icon) };
}

// Chip icons follow the chip text unless they have their own size: with Icon
// size set, give them one (the text-derived default × the icon scale).
function chipIcons(cfg, p) {
  const is = Number(p?.icon_scale) || 100, ts = Number(p?.text_scale) || 100;
  if (is === 100) return cfg;
  const d = (cfg.wfc.details ||= {});
  const r = resolveWfc(cfg)?.details || {};
  const scale = Number(d.chip_scale ?? r.chip_scale) || 1;
  const own = Number(d.chip_icon_size ?? r.chip_icon_size);
  d.chip_icon_size = Math.round((own > 0 ? own : 14 * (ts / 100) * 1.1 * scale) * (is / 100) * 10) / 10;
  return cfg;
}

class WsfcChipsPanel extends WsfcFlexPanel {
  type = "chips";
  _coreConfig() {
    return chipIcons(super._coreConfig(), scaledSizes(this.config, this.sizeBase));
  }
  defaultTitle = "Current Weather Metrics";
  defaultIcon = "mdi:format-list-bulleted-square";
  titleOnlyWhenSet = true;
}

class WsfcSkyTracker extends WsfcFlexPanel {
  type = "sky_tracker";
  defaultTitle = "Sky Tracker";
  defaultIcon = "mdi:sun-clock-outline";
  static styles = [...WsfcFlexPanel.styles, factStyles, stepCss, css`
    .headfacts { flex: 1; min-width: 0; margin-right: 8px; }
    .head:has(.headfacts) .steps { margin-left: auto; }
    .headfacts .facts { margin: 0; }
  `];
  static properties = { ...WsfcFlexPanel.properties, _offset: { state: true } };

  _coreConfig() {
    return trackerConfig(scaledSizes(this.config, this.sizeBase), this.station, this._offset || 0);
  }

  _step(dir) { stepBy(this, dir); }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearTimeout(this._back);
  }

  _steps() {
    const c = this.config || {};
    return stepButtons(this, { timeframe: c.timeframe || "hours", hours: Number(c.hours) || 24, anchor: c.anchor || "now_center" });
  }

  render() {
    if (!this.hass || !this.station?.entity) return nothing;
    const c = this.config || {};
    if (c.show_arc === false && c.show_sky === false) return html`${head(c, this.defaultIcon, this.defaultTitle)}<div class="note">Turn on the sun arc or the sky gradient.</div>`;
    const showHead = c.show_title ?? !!c.title;
    const pos = c.fact_position || "below";
    const facts = renderFacts(this.hass, c);
    // "header": the facts share the header row with the title and step buttons.
    const right = pos === "header" && facts !== nothing
      ? html`<span class="headfacts">${facts}</span>${c.show_steps ? this._steps() : nothing}`
      : c.show_steps ? this._steps() : nothing;
    const withHead = showHead || c.show_steps || (pos === "header" && facts !== nothing);
    return html`${withHead ? head(showHead ? c : { ...c, show_title: false }, this.defaultIcon, this.defaultTitle, right) : nothing}
      ${pos === "above" ? facts : nothing}
      <div class="core">${this._slot.update(this._coreConfig(), this.hass)}</div>
      ${this._slot.error ? html`<div class="err">${this._slot.error}</div>` : nothing}
      ${pos === "below" ? facts : nothing}`;
  }

}

customElements.get("wsfc-panel-chips") || customElements.define("wsfc-panel-chips", WsfcChipsPanel);
customElements.get("wsfc-panel-hero") || customElements.define("wsfc-panel-hero", WsfcHeroPanel);
customElements.get("wsfc-panel-forecast") || customElements.define("wsfc-panel-forecast", WsfcForecastPanel);
customElements.get("wsfc-panel-hourly") || customElements.define("wsfc-panel-hourly", WsfcHourlyPanel);
customElements.get("wsfc-panel-daily") || customElements.define("wsfc-panel-daily", WsfcDailyPanel);
customElements.get("wsfc-panel-sky-tracker") || customElements.define("wsfc-panel-sky-tracker", WsfcSkyTracker);

export { WsfcFlexPanel };
