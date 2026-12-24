// Full-screen layout designer (experimental; shown with `experimental_designer: true`).
// Built into dist/wsfc-designer.js and loaded by the editor when it opens.
//
// The canvas is the real card, drawn at the chosen screen size (paused, like the
// editor preview) and scaled to fit. An overlay on top of it holds the handles:
//   - drag a panel to move it: panels in its way move down; dropped on a panel
//     of the same size, the two swap places
//   - drag its right edge, bottom edge or corner to resize it (quarter rows)
//   - drag a panel type from the palette onto the grid, or tap it to add it at the end
//   - arrows move the selected panel, Shift+arrows resize it, Delete removes it,
//     Ctrl+Z undoes, Escape deselects
// The selected panel's settings are the editor's own, on the right.
// Positions are the same `x` / `y` / `span` / `rows` keys as the Layout Map.
import { LitElement, html, css, nothing, adoptStyles } from "lit";
import { PANEL_TYPES, panelMeta, spanOf, rowsOf, normalizePanels } from "../card/panels.js";
import { METRICS } from "../card/metrics.js";
import { arrange, pushDown, readingOrder, toTracks, toRows, Q, COLS } from "../card/layout.js";
import { SCREEN_GROUPS, sizeLabel, parseSize, isPreset, ownSizes, saveOwnSize, removeOwnSize, frameOf, TOP_BAR, SIDEBAR } from "../editor/screens.js";
import { TEMPLATES } from "./templates.js";

const MARGIN = 16; // the full-screen card's own margin (as the layout probe)
const MAX_ROWS = 10;
const HYST = 0.68; // cells past the middle before a dragged panel jumps to the next cell
const HISTORY = 80;
const ZOOMS = [["fit", "Fit"], ["0.5", "50 %"], ["0.75", "75 %"], ["1", "100 %"], ["1.25", "125 %"]];
const EMBED = ["sky_tracker", "daily", "hourly", "forecast"];

export const nameOf = (p) => {
  if (p.title) return p.title;
  if (p.type === "metric") return METRICS[p.metric]?.label || p.label || "Metric";
  if (p.type === "stack") return `Stack · ${(p.panels || []).length}`;
  return (panelMeta(p)?.label || p.type).replace(/ \(.*\)$/, "");
};
const iconOf = (p) => p.icon || (p.type === "metric" && METRICS[p.metric]?.icon) || panelMeta(p)?.icon || "mdi:square-outline";
const overlaps = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/** A new panel of a type, with the editor's defaults. */
export function newPanel(type) {
  const p = { type };
  if (type === "metric") p.metric = "temperature";
  if (type === "stack") p.panels = [{ type: "metric", metric: "temperature" }, { type: "metric", metric: "humidity" }];
  return p;
}

/** Same-size swap: `key` and `other` change places, everything else stays. */
export function swapPlaces(items, key, other, gravity) {
  const pos = arrange(items, { gravity });
  const a = pos.get(key), b = pos.get(other);
  const fixed = items.map((it) => {
    const r = it.key === key ? b : it.key === other ? a : pos.get(it.key);
    return { ...it, x: r.x, y: r.y };
  });
  return arrange(fixed, { gravity });
}

/** The panel of the same size that a move to `to` lands on (half or more of it covered), or null. */
export function swapTarget(pos, key, to) {
  const me = pos.get(key);
  if (!me) return null;
  const next = { ...me, x: to.x, y: to.y };
  const hits = [...pos.values()].filter((r) => r.key !== key && overlaps(r, next));
  if (hits.length !== 1) return null;
  const o = hits[0];
  if (o.w !== me.w || o.h !== me.h) return null;
  const cover = Math.max(0, Math.min(o.x + o.w, next.x + next.w) - Math.max(o.x, next.x)) * Math.max(0, Math.min(o.y + o.h, next.y + next.h) - Math.max(o.y, next.y));
  return cover * 2 >= o.w * o.h ? o.key : null;
}

/** Snap a fractional cell to a whole one, staying put until it's well past the middle. */
export const snap = (raw, prev) => (prev != null && Math.abs(raw - prev) < HYST ? prev : Math.round(raw));

/** Every grid panel's place, written back in reading order (other panels keep their slots). */
export function commitPlaces(panels, pos, inGrid, sizes = {}) {
  const order = readingOrder(pos);
  const queue = order.map((i) => {
    const r = pos.get(i);
    const p = { ...panels[i], x: r.x, y: toRows(r.y) };
    if (sizes[i]) Object.assign(p, sizes[i]);
    const m = panelMeta(p) || {};
    if (p.span === m.span) delete p.span;
    if (p.rows != null && p.rows === (m.rows ?? 0)) delete p.rows;
    return p;
  });
  const slots = panels.map((p, k) => k).filter((k) => inGrid(panels[k]));
  const next = panels.map((p, k) => (inGrid(panels[k]) ? queue.shift() : p));
  return { panels: next, moved: new Map(order.map((i, n) => [i, slots[n]])) };
}

class WsfcDesigner extends LitElement {
  static properties = {
    _sel: { state: true },
    _preview: { state: true },
    _ghost: { state: true },
    _geo: { state: true },
    _zoom: { state: true },
    _menu: { state: true },
    _hint: { state: true },
    _k: { state: true },
  };

  constructor() {
    super();
    this._sel = null;
    this._hist = [];
    try { this._zoom = localStorage.getItem("wsfc-designer-zoom") || "fit"; } catch (_e) { this._zoom = "fit"; }
    this._onWinMove = (e) => this._winMove(e);
    this._onKey = (e) => this._key(e);
    this._onWinUp = (e) => this._winUp(e);
  }

  /* ------------------------------------------------------------ editor link */
  get _cfg() { return this.editor?._config || {}; }
  get _panels() { return normalizePanels(this._cfg); }
  get _gravity() { return this._cfg.layout_gaps !== "keep"; }

  _hasHero(panels) { return panels.some((q) => q.type === "hero" && q.display !== "popup"); }
  _inHero(p, panels = this._panels) { return p.place === "hero" && EMBED.includes(p.type) && this._hasHero(panels); }
  _inGrid(p, panels = this._panels) { return p.display !== "popup" && p.show !== false && !this._inHero(p, panels); }

  _items(panels = this._panels) {
    return panels.map((p, i) => [p, i]).filter(([p]) => this._inGrid(p, panels)).map(([p, i]) => ({
      key: i, w: spanOf(p), h: toTracks(rowsOf(p)), x: p.x ?? null, y: p.y == null ? null : Number(p.y) * Q,
    }));
  }

  /** The editor's config changed (or its hass): redraw, keep the history, update the card. */
  refresh() {
    const json = JSON.stringify(this._cfg);
    if (this._lastJson && json !== this._lastJson && !this._undoing) {
      this._hist.push(this._lastJson);
      if (this._hist.length > HISTORY) this._hist.shift();
    }
    this._undoing = false;
    const changed = json !== this._lastJson;
    this._lastJson = json;
    if (this._sel != null && !this._panels[this._sel]) this._sel = null;
    this._syncCard(changed);
    this.requestUpdate();
  }

  _set(config) {
    this.editor._flexEds?.clear?.();
    this.editor._emit(config);
  }

  _setPanels(panels, extra) {
    this.editor._flexEds?.clear?.();
    this.editor._setPanels(panels, extra);
  }

  _patch(patch) {
    const next = { ...this._cfg, ...patch };
    for (const k of Object.keys(patch)) if (patch[k] == null || patch[k] === "") delete next[k];
    this._set(next);
  }

  /* -------------------------------------------------------------- lifecycle */
  connectedCallback() {
    super.connectedCallback();
    // The editor's styles (its fields and panel settings render here) and ours.
    adoptStyles(this.renderRoot, [...(this.editor?.constructor.elementStyles || []), ...WsfcDesigner.elementStyles]);
    this._lastJson = JSON.stringify(this._cfg);
    this._timer = setInterval(() => this._measure(), 400);
    this._ro = new ResizeObserver(() => this.requestUpdate());
    this._ro.observe(document.documentElement);
    // Keys anywhere while the designer is open (focus may be on the page after a menu closes).
    window.addEventListener("keydown", this._onKey, true);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._timer);
    window.removeEventListener("keydown", this._onKey, true);
    this._ro?.disconnect();
    window.removeEventListener("pointermove", this._onWinMove);
    window.removeEventListener("pointerup", this._onWinUp);
  }

  firstUpdated() {
    const d = this.renderRoot.querySelector("dialog");
    d.showModal();
    this._syncCard(true);
  }

  close() {
    if (this.editor) this.editor._designer = null;
    this.remove();
  }

  /* ----------------------------------------------------------------- screen */
  // The browser window being designed for, and the dashboard area inside it.
  _screen() {
    const c = this._cfg;
    const s = c.layout_screen === "window" ? [window.innerWidth, window.innerHeight] : parseSize(c.layout_screen) || [1280, 800];
    const fr = frameOf(c);
    return { w: s[0], h: s[1], top: fr.top, side: fr.side, aw: Math.max(240, s[0] - fr.side), ah: Math.max(200, s[1] - fr.top) };
  }

  _scale(sc) {
    if (this._zoom !== "fit") return Number(this._zoom) || 1;
    const cv = this.renderRoot?.querySelector(".d-canvas");
    const cw = (cv?.clientWidth || window.innerWidth - 560) - 32, ch = (cv?.clientHeight || window.innerHeight - 160) - 32;
    return Math.max(0.15, Math.min(1.5, cw / sc.w, ch / sc.h));
  }

  _syncCard(fresh) {
    const host = this.renderRoot?.querySelector(".d-cardhost");
    if (!host || !this.editor?.hass) return;
    if (!this._card) {
      this._card = document.createElement("weather-station-flex-card");
      this._card.editMode = true; // paused: no animation, live maps or blur
      host.append(this._card);
    }
    const sc = this._screen();
    const key = `${sc.aw}x${sc.ah}x${this._cfg.layout}`;
    if (fresh || this._cardKey !== key) {
      this._cardKey = key;
      try { this._card.setConfig({ ...this._cfg, remember: false }); } catch (_e) { return; }
      // Full screen fills the screen; a card in a view is as tall as its content.
      this._card.screenHeight = this._cfg.layout === "fullscreen" ? sc.ah - MARGIN : undefined;
      this._card.screenWidth = sc.aw;
      clearTimeout(this._fitT);
      this._fitT = setTimeout(() => { try { this._card._fit?.(); this._card._autoFitPanels?.(); } catch (_e) { /* ignore */ } }, 700);
    }
    if (this._card.hass !== this.editor.hass) this._card.hass = this.editor.hass;
  }

  /* ---------------------------------------------------------------- measure */
  // Where the card's grid and panels are, in unscaled screen-area pixels.
  _measure() {
    const area = this.renderRoot?.querySelector(".d-area");
    const root = this._card?.shadowRoot, grid = root?.querySelector(".grid");
    if (!area || !grid) return;
    const k = this._k || 1;
    const ar = area.getBoundingClientRect(), gr = grid.getBoundingClientRect();
    const cs = getComputedStyle(grid);
    const gap = parseFloat(cs.columnGap) || 12, rgap = parseFloat(cs.rowGap) || gap;
    const tracks = cs.gridTemplateRows.split(/\s+/).map(parseFloat).filter((n) => !Number.isNaN(n));
    const row = parseFloat(cs.getPropertyValue("--wsfc-row")) || 110;
    const tiles = [...grid.querySelectorAll(":scope > section.tile[data-i]")].map((t) => {
      const r = t.getBoundingClientRect();
      return { i: Number(t.dataset.i), x: (r.left - ar.left) / k, y: (r.top - ar.top) / k, w: r.width / k, h: r.height / k };
    });
    const geo = {
      gx: (gr.left - ar.left) / k, gy: (gr.top - ar.top) / k, gw: gr.width / k, gap, rgap, tracks,
      unit: Math.max(4, (row - 3 * rgap) / Q), tiles, size: this._card._layoutSize,
    };
    const key = JSON.stringify(geo);
    if (key !== this._geoKey) { this._geoKey = key; this._geo = geo; }
  }

  _colW(g) { return (g.gw - (COLS - 1) * g.gap) / COLS; }

  // Top of track n (unscaled px); past the last track, tracks of one row unit.
  _top(g, n) {
    let y = g.gy;
    for (let t = 0; t < n; t++) y += (t < g.tracks.length ? g.tracks[t] : g.unit) + g.rgap;
    return y;
  }

  _rect(g, r) {
    const cw = this._colW(g);
    const top = this._top(g, r.y);
    return { left: g.gx + r.x * (cw + g.gap), top, width: r.w * cw + (r.w - 1) * g.gap, height: this._top(g, r.y + r.h) - top - g.rgap };
  }

  // Fractional cell (column, track) under a point.
  _cellRaw(e) {
    const g = this._geo, area = this.renderRoot.querySelector(".d-area");
    if (!g || !area) return null;
    const ar = area.getBoundingClientRect(), k = this._k || 1;
    const px = (e.clientX - ar.left) / k, py = (e.clientY - ar.top) / k;
    const x = (px - g.gx) / (this._colW(g) + g.gap);
    let y = 0, top = g.gy;
    for (let t = 0; t < 400; t++) {
      const h = (t < g.tracks.length ? g.tracks[t] : g.unit) + g.rgap;
      if (py < top + h || t === 399) { y = t + Math.max(0, (py - top) / h); break; }
      top += h;
    }
    return { x, y, inside: px >= g.gx - 20 && px <= g.gx + g.gw + 20 && py >= g.gy - 20 };
  }

  get _canEdit() { return !this._geo || this._geo.size === "wide"; }

  /* ------------------------------------------------------------------- move */
  _down(e, i) {
    if (e.button !== 0 || e.target.classList.contains("d-rz")) return;
    e.preventDefault();
    e.stopPropagation();
    this._sel = i;
    if (this.editor) this.editor._openPanel = String(i);
    this.renderRoot.querySelector(".d-canvas")?.focus({ preventScroll: true });
    if (!this._canEdit) return;
    const pos = arrange(this._items(), { gravity: this._gravity }), at = pos.get(i), c = this._cellRaw(e);
    if (!at || !c) return;
    this._drag = { kind: "move", i, x0: e.clientX, y0: e.clientY, moved: false, dx: c.x - at.x, dy: c.y - at.y, cur: { x: at.x, y: at.y }, at: { x: at.x, y: at.y } };
    this._listen();
  }

  _size(e, i, axis) {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    const g = this._geo;
    if (!g) return;
    const p = this._panels[i], at = arrange(this._items(), { gravity: this._gravity }).get(i);
    this._drag = { kind: "size", i, axis, x0: e.clientX, y0: e.clientY, moved: false, s0: spanOf(p), r0: rowsOf(p), at, span: spanOf(p), rows: rowsOf(p) };
    this._listen();
  }

  _listen() {
    window.addEventListener("pointermove", this._onWinMove);
    window.addEventListener("pointerup", this._onWinUp);
    window.addEventListener("pointercancel", this._onWinUp);
  }

  _autoScroll(e) {
    const cv = this.renderRoot.querySelector(".d-canvas");
    if (!cv) return;
    const r = cv.getBoundingClientRect();
    if (e.clientY < r.top + 40) cv.scrollTop -= 16;
    else if (e.clientY > r.bottom - 40) cv.scrollTop += 16;
  }

  _winMove(e) {
    const d = this._drag;
    if (!d) return;
    if (!d.moved && Math.hypot(e.clientX - d.x0, e.clientY - d.y0) < 5) {
      if (d.kind === "palette") this._ghost = null;
      return;
    }
    d.moved = true;
    this._autoScroll(e);
    const items = this._items();
    if (d.kind === "move") {
      const c = this._cellRaw(e);
      if (!c) return;
      const pos = arrange(items, { gravity: this._gravity }), me = pos.get(d.i);
      const to = { x: Math.max(0, Math.min(COLS - me.w, snap(c.x - d.dx, d.cur.x))), y: Math.max(0, snap(c.y - d.dy, d.cur.y)) };
      if (d.last && d.last.x === to.x && d.last.y === to.y) return;
      d.cur = to;
      d.last = to;
      const other = swapTarget(pos, d.i, to);
      d.swap = other;
      this._preview = other != null ? swapPlaces(items, d.i, other, this._gravity) : pushDown(items, d.i, to, { gravity: this._gravity });
      this._hint = other != null ? `Drop to swap with ${nameOf(this._panels[other])}` : "Panels in the way move down";
    } else if (d.kind === "size") {
      const g = this._geo, k = this._k || 1;
      const colW = (this._colW(g) + g.gap) * k, trackH = (g.unit + g.rgap) * k;
      const span = d.axis === "y" ? d.s0 : Math.max(1, Math.min(COLS - d.at.x, d.s0 + Math.round((e.clientX - d.x0) / colW)));
      const base = d.r0 || 1;
      let rows = d.axis === "x" ? d.r0 : Math.max(0.25, Math.min(MAX_ROWS, toRows(toTracks(base) + Math.round((e.clientY - d.y0) / trackH))));
      if (d.axis !== "x" && d.r0 === 0 && rows === 1 && Math.abs(e.clientY - d.y0) < trackH / 2) rows = 0;
      if (span === d.span && rows === d.rows && this._preview) return;
      d.span = span;
      d.rows = rows;
      this._preview = pushDown(items, d.i, { x: d.at.x, y: d.at.y, w: span, h: toTracks(rows) }, { gravity: this._gravity });
      this._hint = `${span} of 12 columns × ${rows || "fit content"}${rows ? " rows" : ""}`;
    } else if (d.kind === "palette") {
      const c = this._cellRaw(e);
      this._ghost = { type: d.type, x: e.clientX, y: e.clientY, over: !!c?.inside };
      if (!c?.inside || !this._canEdit) {
        if (this._preview) this._preview = null;
        d.at = null;
        return;
      }
      const w = Math.min(COLS, d.w);
      const to = { x: Math.max(0, Math.min(COLS - w, Math.floor(c.x - w / 2 + 0.5))), y: Math.max(0, Math.floor(c.y)) };
      if (d.at && d.at.x === to.x && d.at.y === to.y) return;
      d.at = to;
      this._preview = pushDown([...items, { key: "new", w, h: d.h, x: null, y: null }], "new", to, { gravity: this._gravity });
      this._hint = "Drop to add the panel here";
    }
  }

  _winUp() {
    window.removeEventListener("pointermove", this._onWinMove);
    window.removeEventListener("pointerup", this._onWinUp);
    window.removeEventListener("pointercancel", this._onWinUp);
    const d = this._drag, pv = this._preview;
    this._drag = null;
    this._preview = null;
    this._ghost = null;
    this._hint = null;
    if (!d) return;
    if (d.kind === "palette") {
      if (!d.moved) this._add(d.type);
      else if (pv && d.at) this._add(d.type, pv);
      return;
    }
    if (!d.moved || !pv) return;
    if (d.kind === "move" && d.cur.x === d.at.x && d.cur.y === d.at.y) return;
    this._commit(pv, d.kind === "size" ? { [d.i]: { span: d.span, rows: d.rows } } : {}, d.i);
  }

  _commit(pos, sizes, keep, panels = this._panels) {
    const { panels: next, moved } = commitPlaces(panels, pos, (p) => this._inGrid(p, panels), sizes);
    this._sel = keep != null ? moved.get(keep) ?? keep : this._sel;
    if (this.editor) this.editor._openPanel = this._sel == null ? null : String(this._sel);
    this._setPanels(next);
  }

  /* ---------------------------------------------------------------- palette */
  _paletteDown(e, type) {
    if (e.button !== 0) return;
    e.preventDefault();
    const m = PANEL_TYPES[type] || {};
    this._drag = { kind: "palette", type, x0: e.clientX, y0: e.clientY, moved: false, w: m.span || 6, h: toTracks(m.rows ?? 0) };
    this._listen();
  }

  // Add a panel: at the end, or where a palette drag dropped it (pos has key "new").
  _add(type, pos) {
    const panels = this._panels, p = newPanel(type), n = panels.length;
    const list = [...panels, p];
    if (!pos) {
      this._sel = n;
      if (this.editor) this.editor._openPanel = String(n);
      this._setPanels(list);
      return;
    }
    const placed = new Map([...pos].map(([k, r]) => [k === "new" ? n : k, { ...r, key: k === "new" ? n : k }]));
    this._commit(placed, {}, n, list);
  }

  _delete(i) {
    const panels = this._panels;
    if (!panels[i]) return;
    this._sel = null;
    if (this.editor) this.editor._openPanel = null;
    this._setPanels(panels.filter((_p, k) => k !== i));
  }

  /* --------------------------------------------------------------- keyboard */
  _key(e) {
    const t = e.composedPath()[0];
    const text = t && (["INPUT", "TEXTAREA"].includes(t.tagName) || t.isContentEditable);
    const typing = text || t?.tagName === "SELECT";
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && !text) { e.preventDefault(); e.stopPropagation(); this._undo(); return; }
    if (typing) return;
    const i = this._sel;
    if (e.key === "Escape" && i != null) { e.preventDefault(); this._sel = null; return; }
    if (i == null || !this._inGrid(this._panels[i] || {})) return;
    if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); this._delete(i); return; }
    const dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!dir || !this._canEdit) return;
    e.preventDefault();
    const items = this._items(), pos = arrange(items, { gravity: this._gravity }), at = pos.get(i), p = this._panels[i];
    if (e.shiftKey) {
      const span = Math.max(1, Math.min(COLS - at.x, spanOf(p) + dir[0]));
      let rows = Math.max(0, Math.min(MAX_ROWS, toRows(toTracks(rowsOf(p) || 1) + dir[1])));
      if (rowsOf(p) === 0 && dir[1] < 0) rows = 0.75;
      if (!dir[1]) rows = rowsOf(p);
      this._commit(pushDown(items, i, { x: at.x, y: at.y, w: span, h: toTracks(rows) }, { gravity: this._gravity }), { [i]: { span, rows } }, i);
    } else {
      const to = { x: Math.max(0, Math.min(COLS - at.w, at.x + dir[0])), y: Math.max(0, at.y + dir[1]) };
      let next = pushDown(items, i, to, { gravity: this._gravity });
      // Up into a gap that gravity would close again: jump over the panel above.
      if (dir[1] < 0 && next.get(i).y >= at.y) {
        const above = [...pos.values()].filter((r) => r.key !== i && r.y + r.h <= at.y && r.x < at.x + at.w && at.x < r.x + r.w).sort((a, b) => b.y + b.h - (a.y + a.h))[0];
        if (above) next = pushDown(items, i, { x: at.x, y: above.y }, { gravity: this._gravity });
      }
      this._commit(next, {}, i);
    }
  }

  _undo() {
    const prev = this._hist.pop();
    if (!prev) return;
    this._undoing = true;
    this._sel = null;
    if (this.editor) this.editor._openPanel = null;
    this._set(JSON.parse(prev));
  }

  /* ------------------------------------------------------------- templates */
  _applyTemplate(t) {
    const keep = {};
    for (const k of ["type", "entity", "metric_sources", "experimental_designer", "layout_top_bar", "layout_sidebar"]) if (this._cfg[k] !== undefined) keep[k] = this._cfg[k];
    this._menu = null;
    this._sel = null;
    if (this.editor) this.editor._openPanel = null;
    this._set({ ...keep, ...JSON.parse(JSON.stringify(t.config)) });
    this.updateComplete.then(() => this.renderRoot.querySelector(".d-canvas")?.focus({ preventScroll: true }));
  }

  /* ----------------------------------------------------------------- render */
  render() {
    const sc = this._screen();
    const k = this._scale(sc);
    this._k = k;
    return html`<dialog @cancel=${(e) => { e.preventDefault(); if (this._sel != null) this._sel = null; else this.close(); }}>
      <div class="d-frame">
        ${this._header(sc)}
        <div class="d-work">
          <aside class="d-palette">${this._palette()}</aside>
          <section class="d-canvas" tabindex="0" @pointerdown=${(e) => { if (e.target === e.currentTarget || e.target.classList?.contains("d-stagewrap")) this._sel = null; }}>
            <div class="d-stagewrap" style=${`width:${sc.w * k}px;height:${sc.h * k}px`}>
              <div class="d-screen" style=${`width:${sc.w}px;height:${sc.h}px;transform:scale(${k})`}>
                ${sc.top ? html`<div class="d-habar" style=${`left:${sc.side}px;height:${sc.top}px`}><ha-icon icon="mdi:menu"></ha-icon>Home Assistant top bar</div>` : nothing}
                ${sc.side ? html`<div class="d-haside" style=${`width:${sc.side}px`}>${sc.side > 100 ? "Sidebar" : ""}</div>` : nothing}
                <div class="d-area" style=${`left:${sc.side}px;top:${sc.top}px;width:${sc.aw}px;height:${sc.ah}px`}>
                  <div class="d-cardhost" style=${`width:${sc.aw - MARGIN}px`}></div>
                  <div class="d-overlay" style=${`--k:${k}`}>${this._overlay()}</div>
                </div>
              </div>
            </div>
          </section>
          <aside class="d-props">${this._props()}</aside>
        </div>
        <div class="d-hintbar"><ha-icon icon="mdi:information-outline"></ha-icon><span>${this._hint || this._defaultHint()}</span></div>
      </div>
      ${this._ghost ? html`<div class="d-dghost ${this._ghost.over ? "d-over" : ""}" style=${`left:${this._ghost.x}px;top:${this._ghost.y}px`}>
        <ha-icon icon=${PANEL_TYPES[this._ghost.type]?.icon || "mdi:square-outline"}></ha-icon>${(PANEL_TYPES[this._ghost.type]?.label || this._ghost.type).replace(/ \(.*\)$/, "")}</div>` : nothing}
    </dialog>`;
  }

  updated() {
    this._syncCard(false);
    if (this._zoom === "fit") {
      const k = this._scale(this._screen());
      if (Math.abs(k - (this._k || 1)) > 0.002) this.requestUpdate();
    }
  }

  _defaultHint() {
    if (this._geo && this._geo.size !== "wide") return `At this width the card uses its ${this._geo.size === "narrow" ? "phone" : "medium"} layout, which follows the main layout's order. Pick a wider screen to move and resize panels.`;
    return this._sel != null
      ? "Drag to move · drag an edge or the corner to resize · arrows move, Shift+arrows resize · Delete removes · Ctrl+Z undoes"
      : "Select a panel to change it · drag panel types from the left onto the grid, or tap one to add it at the end";
  }

  _header(sc) {
    const c = this._cfg, cur = c.layout_screen || "1280x800";
    const own = ownSizes();
    const known = cur === "window" || isPreset(cur) || own.some((e) => e.size === cur);
    const ownCur = own.find((e) => e.size === cur);
    return html`<header>
      <div class="d-title"><ha-icon icon="mdi:view-dashboard-edit-outline"></ha-icon>Layout designer <span class="d-tag">experimental</span></div>
      <div class="d-tools">
        <label class="d-lbl" for="d-size">Screen</label>
        <select id="d-size" class="sel" @change=${(e) => { const v = e.target.value; if (v === "__add") { e.target.value = cur; this._saveSize(); } else this._patch({ layout_screen: v }); }}>
          <option value="window" ?selected=${cur === "window"}>This browser window (${window.innerWidth}×${window.innerHeight})</option>
          ${own.length ? html`<optgroup label="Your screens">${own.map((e) => html`<option value=${e.size} ?selected=${e.size === cur}>${e.name} (${sizeLabel(e.size)})</option>`)}</optgroup>` : nothing}
          ${SCREEN_GROUPS.map(([g, list]) => html`<optgroup label=${g}>${list.map(([v, l]) => html`<option value=${v} ?selected=${v === cur && !ownCur}>${sizeLabel(v)} (${l})</option>`)}</optgroup>`)}
          ${known ? nothing : html`<option value=${cur} selected>${sizeLabel(cur)}</option>`}
          <option value="__add">Add your own size…</option>
        </select>
        <button class="ib" title="Turn the screen (portrait / landscape)" @click=${() => this._patch({ layout_screen: `${sc.h}x${sc.w}` })}><ha-icon icon="mdi:phone-rotate-landscape"></ha-icon></button>
        ${ownCur ? html`<button class="ib" title=${`Remove “${ownCur.name}” from your screens`} @click=${() => { removeOwnSize(ownCur.name); this.requestUpdate(); }}><ha-icon icon="mdi:delete-outline"></ha-icon></button>` : nothing}
        <label class="chk"><input type="checkbox" .checked=${c.layout_top_bar !== false} @change=${(e) => this._patch({ layout_top_bar: e.target.checked ? undefined : false })} />Top bar (${TOP_BAR} px)</label>
        <label class="d-lbl" for="d-side">Sidebar</label>
        <select id="d-side" class="sel" @change=${(e) => this._patch({ layout_sidebar: e.target.value || undefined })}>
          ${[["", "Not shown"], ["collapsed", `Collapsed (${SIDEBAR.collapsed} px)`], ["open", `Open (${SIDEBAR.open} px)`]].map(([v, l]) => html`<option value=${v} ?selected=${(c.layout_sidebar || "") === v}>${l}</option>`)}
        </select>
        <label class="d-lbl" for="d-zoom">Zoom</label>
        <select id="d-zoom" class="sel" @change=${(e) => { this._zoom = e.target.value; try { localStorage.setItem("wsfc-designer-zoom", this._zoom); } catch (_e) { /* no storage */ } }}>
          ${ZOOMS.map(([v, l]) => html`<option value=${v} ?selected=${this._zoom === v}>${v === "fit" && this._zoom === "fit" ? `Fit (${Math.round((this._k || 1) * 100)} %)` : l}</option>`)}
        </select>
      </div>
      <div class="d-acts">
        <div class="d-menuwrap">
          <button class="btn ghost" @click=${() => { this._menu = this._menu ? null : "templates"; }}><ha-icon icon="mdi:view-dashboard-variant-outline"></ha-icon>Templates</button>
          ${this._menu === "templates" ? html`<div class="d-menu">
            <div class="d-mh">Start from a template. It replaces the panels and the look; the weather entity and Weather Sources stay. Undo brings back what you had.</div>
            ${TEMPLATES.map((t) => html`<button class="d-mi" @click=${() => this._applyTemplate(t)}><ha-icon icon=${t.icon}></ha-icon><span><b>${t.name}</b><small>${t.about}</small></span></button>`)}
          </div>` : nothing}
        </div>
        <button class="btn ghost" ?disabled=${!this._hist.length} @click=${() => this._undo()} title="Undo (Ctrl+Z)"><ha-icon icon="mdi:undo"></ha-icon>Undo</button>
        <button class="btn" @click=${() => this.close()}><ha-icon icon="mdi:check"></ha-icon>Done</button>
      </div>
    </header>`;
  }

  _saveSize() {
    const size = prompt("Width × height of the screen's browser window, in CSS pixels (for example 1280x800):", "1280x800");
    const s = parseSize(size);
    if (!s) return;
    const name = (prompt("A name for this screen (for example Wall tablet):", "My screen") || "").trim();
    if (!name) return;
    saveOwnSize(name, `${s[0]}x${s[1]}`);
    this._patch({ layout_screen: `${s[0]}x${s[1]}` });
  }

  _palette() {
    const types = Object.entries(PANEL_TYPES).sort(([a, x], [b, y]) => (a === "hero" ? -1 : b === "hero" ? 1 : x.label.localeCompare(y.label)));
    return html`<div class="d-pt">Add a panel</div>
      <div class="d-plist">${types.map(([k, m]) => html`<button class="d-pi" title=${`Drag onto the grid, or tap to add at the end`} @pointerdown=${(e) => this._paletteDown(e, k)}>
        <ha-icon icon=${m.icon}></ha-icon><span>${m.label.replace(/ \(.*\)$/, "")}</span></button>`)}</div>`;
  }

  _overlay() {
    const g = this._geo;
    if (!g) return nothing;
    const panels = this._panels;
    if (this._preview) {
      const dragKey = this._drag?.kind === "palette" ? "new" : this._drag?.i;
      return [...this._preview.values()].map((r) => {
        const b = this._rect(g, r), p = r.key === "new" ? { type: this._drag.type } : panels[r.key] || {};
        return html`<div class="d-gb ${r.key === dragKey ? "d-drag" : ""} ${r.key === this._drag?.swap ? "d-swap" : ""}" style=${this._box(b)}>
          <span class="d-nm"><ha-icon icon=${iconOf(p)}></ha-icon>${nameOf(p)}</span><span class="d-dim">${r.w}×${toRows(r.h)}</span></div>`;
      });
    }
    return g.tiles.map((t) => {
      const p = panels[t.i];
      if (!p) return nothing;
      const sel = this._sel === t.i;
      return html`<div class="d-ob ${sel ? "d-dsel" : ""} ${this._canEdit ? "" : "d-ro"}" style=${this._box(t)} @pointerdown=${(e) => this._down(e, t.i)}>
        <span class="d-nm"><ha-icon icon=${iconOf(p)}></ha-icon>${nameOf(p)}<span class="d-dim">${spanOf(p)}×${rowsOf(p) || "a"}</span></span>
        ${sel && this._canEdit ? html`<span class="d-rz d-x" title="Width" @pointerdown=${(e) => this._size(e, t.i, "x")}></span>
          <span class="d-rz d-y" title="Height" @pointerdown=${(e) => this._size(e, t.i, "y")}></span>
          <span class="d-rz d-xy" title="Width and height" @pointerdown=${(e) => this._size(e, t.i, "xy")}></span>` : nothing}
      </div>`;
    });
  }

  _box(b) {
    return `left:${b.x ?? b.left}px;top:${b.y ?? b.top}px;width:${b.w ?? b.width}px;height:${Math.max(8, b.h ?? b.height)}px`;
  }

  _props() {
    const panels = this._panels, i = this._sel, p = i != null ? panels[i] : null;
    if (p && this.editor?._panelRow) {
      const key = String(i);
      if (this.editor._openPanel == null) this.editor._openPanel = key;
      return html`<div class="d-pt">${nameOf(p)}<a class="d-link" @click=${() => { this._sel = null; }}>← Card</a></div>
        <div class="d-pbtns">
          ${this._inGrid(p) ? html`<span class="d-pos">Column ${(arrange(this._items(), { gravity: this._gravity }).get(i)?.x ?? 0) + 1}, ${spanOf(p)} wide, ${rowsOf(p) || "fit-content"} ${rowsOf(p) ? "rows" : ""}</span>` : nothing}
          <button class="btn sm ghost" @click=${() => this._delete(i)}><ha-icon icon="mdi:delete-outline"></ha-icon>Delete</button>
        </div>
        <div class="rows">${this.editor._panelRow(p, i, panels, (list, extra) => this._setPanels(list, extra), key, false)}</div>`;
    }
    const off = panels.map((q, k) => [q, k]).filter(([q]) => !this._inGrid(q, panels));
    const label = (q) => (q.display === "popup" ? "pop-up" : this._inHero(q, panels) ? "in the hero" : "hidden on load");
    return html`<div class="d-pt">Card</div>
      <p class="d-hint">${panels.length} panels. Select one on the grid to change its settings, or use the editor's sections for the card's own settings.</p>
      ${off.length ? html`<div class="d-pt d-sub">Not on the grid</div>
        ${off.map(([q, k]) => html`<button class="d-offp" @click=${() => { this._sel = k; if (this.editor) this.editor._openPanel = String(k); }}>
          <ha-icon icon=${iconOf(q)}></ha-icon><span>${nameOf(q)}</span><small>${label(q)}</small></button>`)}` : nothing}`;
  }

  static styles = css`
    :host { position: fixed; inset: 0; z-index: 9; }
    dialog { position: fixed; inset: 0; width: 100vw; height: 100vh; max-width: none; max-height: none; margin: 0; padding: 0; border: 0;
      background: var(--primary-background-color, #111); color: var(--primary-text-color, #e1e1e1); }
    dialog::backdrop { background: rgba(0, 0, 0, 0.6); }
    .d-frame { display: flex; flex-direction: column; height: 100%; }
    header { display: flex; align-items: center; gap: 12px; padding: 8px 14px; border-bottom: 1px solid var(--divider-color, #333); flex-wrap: nowrap; background: var(--card-background-color, #1c1c1c); }
    .d-title { display: flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 600; }
    .d-tag { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: var(--warning-color, #ffa600); border: 1px solid currentColor; border-radius: 4px; padding: 1px 5px; }
    .d-tools { display: flex; align-items: center; gap: 8px; flex: 1 1 auto; flex-wrap: wrap; min-width: 0; }
    .d-acts { display: flex; align-items: center; gap: 8px; flex: none; margin-left: auto; }
    .d-tools .sel { width: auto; max-width: 240px; min-width: 0; }
    .d-title { flex: none; }
    .d-tools .chk { margin: 0; white-space: nowrap; }
    .d-lbl { font-size: 12px; opacity: .75; }
    .d-sp { flex: 1; }
    .d-work { flex: 1; display: grid; grid-template-columns: 200px 1fr 380px; min-height: 0; }
    .d-palette, .d-props { overflow: auto; background: var(--card-background-color, #1c1c1c); padding: 10px; }
    .d-palette { border-right: 1px solid var(--divider-color, #333); }
    .d-props { border-left: 1px solid var(--divider-color, #333); }
    .d-pt { display: flex; justify-content: space-between; align-items: center; font-size: 14px; font-weight: 600; margin: 2px 0 8px; }
    .d-pt.d-sub { margin-top: 14px; font-size: 13px; }
    .d-link { font-size: 12px; font-weight: 500; color: var(--primary-color); cursor: pointer; }
    .d-plist { display: flex; flex-direction: column; gap: 2px; }
    .d-pi, .d-offp { display: flex; align-items: center; gap: 8px; width: 100%; text-align: left; background: none; border: 1px solid transparent; border-radius: 8px;
      color: inherit; font: inherit; font-size: 13px; padding: 6px 8px; cursor: grab; touch-action: none; }
    .d-pi:hover, .d-offp:hover { background: color-mix(in srgb, var(--primary-color) 12%, transparent); border-color: color-mix(in srgb, var(--primary-color) 35%, transparent); }
    .d-pi ha-icon, .d-offp ha-icon { --mdc-icon-size: 18px; color: var(--primary-color); flex: none; }
    .d-offp { cursor: pointer; }
    .d-offp small { margin-left: auto; opacity: .6; font-size: 11px; }
    .d-canvas { overflow: auto; padding: 16px; outline: none; display: flex; }
    .d-stagewrap { margin: auto; flex: none; position: relative; }
    .d-screen { position: absolute; left: 0; top: 0; transform-origin: 0 0; background: var(--primary-background-color, #111); box-shadow: 0 0 0 1px var(--divider-color, #444), 0 8px 30px rgba(0,0,0,.5); overflow: hidden; }
    .d-habar { position: absolute; top: 0; right: 0; display: flex; align-items: center; gap: 10px; padding: 0 16px; font-size: 14px; opacity: .8;
      background: var(--app-header-background-color, var(--primary-color, #03a9f4)); color: var(--app-header-text-color, #fff); }
    .d-haside { position: absolute; left: 0; top: 0; bottom: 0; background: var(--sidebar-background-color, #1d1d1d); border-right: 1px solid var(--divider-color, #333);
      font-size: 13px; opacity: .8; padding: 18px 12px; box-sizing: border-box; }
    .d-area { position: absolute; overflow: hidden; }
    .d-cardhost { position: absolute; left: 0; top: 0; }
    .d-overlay { position: absolute; inset: 0; }
    .d-ob, .d-gb { position: absolute; box-sizing: border-box; border-radius: 10px; border-width: calc(2px / var(--k, 1)) !important; }
    .d-ob { border: 2px solid transparent; cursor: grab; touch-action: none; }
    .d-ob:hover { border-color: color-mix(in srgb, var(--primary-color) 60%, transparent); background: color-mix(in srgb, var(--primary-color) 6%, transparent); }
    .d-ob.d-ro { cursor: pointer; }
    .d-ob.d-dsel { border-color: var(--primary-color); background: color-mix(in srgb, var(--primary-color) 10%, transparent); }
    /* Labels and handles keep their size on screen whatever the zoom (--k). */
    .d-nm { position: absolute; left: calc(6px / var(--k, 1)); top: calc(6px / var(--k, 1)); display: none; align-items: center; gap: calc(4px / var(--k, 1)); font-size: calc(12px / var(--k, 1)); font-weight: 600;
      padding: calc(2px / var(--k, 1)) calc(6px / var(--k, 1)); border-radius: calc(6px / var(--k, 1));
      background: var(--primary-color); color: var(--text-primary-color, #fff); white-space: nowrap; max-width: calc(100% - 12px); overflow: hidden; }
    .d-nm ha-icon { --mdc-icon-size: calc(14px / var(--k, 1)); }
    .d-nm .d-dim { font-weight: 400; opacity: .85; margin-left: 4px; }
    .d-ob:hover .d-nm, .d-ob.d-dsel .d-nm, .d-gb .d-nm { display: inline-flex; }
    .d-gb { border: 2px dashed color-mix(in srgb, var(--primary-text-color) 45%, transparent); background: color-mix(in srgb, var(--primary-background-color) 55%, transparent); }
    .d-gb .d-nm { background: color-mix(in srgb, var(--primary-text-color) 25%, transparent); color: inherit; }
    .d-gb .d-dim { position: absolute; right: calc(8px / var(--k, 1)); bottom: calc(6px / var(--k, 1)); font-size: calc(12px / var(--k, 1)); opacity: .8; }
    .d-gb.d-drag { border: 2px solid var(--primary-color); background: color-mix(in srgb, var(--primary-color) 25%, transparent); }
    .d-gb.d-drag .d-nm { background: var(--primary-color); color: var(--text-primary-color, #fff); }
    .d-gb.d-swap { border-color: var(--warning-color, #ffa600); }
    .d-rz { position: absolute; background: var(--primary-color); border-radius: 4px; touch-action: none; }
    .d-rz { --u: calc(1px / var(--k, 1)); }
    .d-rz.d-x { right: calc(-5 * var(--u)); top: 50%; width: calc(10 * var(--u)); height: calc(34 * var(--u)); margin-top: calc(-17 * var(--u)); cursor: ew-resize; }
    .d-rz.d-y { bottom: calc(-5 * var(--u)); left: 50%; height: calc(10 * var(--u)); width: calc(34 * var(--u)); margin-left: calc(-17 * var(--u)); cursor: ns-resize; }
    .d-rz.d-xy { right: calc(-7 * var(--u)); bottom: calc(-7 * var(--u)); width: calc(14 * var(--u)); height: calc(14 * var(--u)); cursor: nwse-resize; border-radius: 50%; }
    .d-hintbar { display: flex; align-items: center; gap: 8px; padding: 6px 14px; font-size: 12px; opacity: .85; border-top: 1px solid var(--divider-color, #333); background: var(--card-background-color, #1c1c1c); }
    .d-hintbar ha-icon { --mdc-icon-size: 16px; }
    .d-dghost { position: fixed; z-index: 10; pointer-events: none; transform: translate(-50%, -120%); display: flex; align-items: center; gap: 6px; font-size: 13px; padding: 6px 10px;
      border-radius: 8px; background: var(--card-background-color, #1c1c1c); border: 1px solid var(--divider-color, #444); box-shadow: 0 6px 18px rgba(0,0,0,.4); opacity: .85; }
    .d-dghost.d-over { border-color: var(--primary-color); opacity: 1; }
    .d-dghost ha-icon { --mdc-icon-size: 18px; color: var(--primary-color); }
    .d-menuwrap { position: relative; }
    .d-menu { position: absolute; right: 0; top: calc(100% + 6px); z-index: 5; width: 360px; padding: 8px; border-radius: 10px; background: var(--card-background-color, #1c1c1c);
      border: 1px solid var(--divider-color, #444); box-shadow: 0 10px 30px rgba(0,0,0,.5); }
    .d-mh { font-size: 12px; opacity: .75; padding: 4px 6px 8px; }
    .d-mi { display: flex; gap: 10px; align-items: flex-start; width: 100%; text-align: left; background: none; border: 0; border-radius: 8px; color: inherit; font: inherit; padding: 8px; cursor: pointer; }
    .d-mi:hover { background: color-mix(in srgb, var(--primary-color) 12%, transparent); }
    .d-mi ha-icon { color: var(--primary-color); flex: none; }
    .d-mi span { display: flex; flex-direction: column; gap: 2px; }
    .d-mi small { font-size: 12px; opacity: .75; }
    .d-pbtns { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
    .d-pos { font-size: 12px; opacity: .75; flex: 1; }
    .d-hint { font-size: 12px; opacity: .8; }
  `;
}

customElements.get("wsfc-designer") || customElements.define("wsfc-designer", WsfcDesigner);

/** Open the designer for an editor (weather-station-flex-card-editor). */
export function openDesigner(editor) {
  if (editor._designer?.isConnected) return editor._designer;
  const d = document.createElement("wsfc-designer");
  d.editor = editor;
  editor._designer = d;
  document.body.append(d);
  return d;
}
