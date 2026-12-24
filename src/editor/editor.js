// Visual editor for Weather Station Flex Card.
//
//   Weather station    the weather entity and Weather Sources
//   Appearance         title, background, panel style, layout & behaviour
//   Panel buttons      the button menu
//   Layout             drag-and-drop layout map
//   Panels             ordered list (stack children indented): reorder,
//                      show/hide, duplicate, delete, add; each opens Layout and
//                      its type's options, and flex-based panels (hero,
//                      chips, forecasts, sky tracker) embed Weather Flex
//                      Card's editor for their sections.
//
// Weather Flex's editor emits a full resolved config; flexOverride() diffs it
// against the panel's base so only the user's changes are saved under `flex:`.
// Its entity/metric_sources edits are global and go to the card's top level.
import { LitElement, html, css, nothing } from "lit";
import "./core-editor.js";
import { CARD_VERSION, CARD_NAME, CARD_TYPE } from "../card/constants.js";
import { PANEL_TYPES, COMMON_SCHEMA, COLLAPSE_COLORS, TITLE_COLORS, STACK_CHILD_SCHEMA, NO_TITLE, TITLE_WHEN_SET, panelMeta, spanOf, rowsOf, inBarOf, normalizePanels } from "../card/panels.js";
import { CORE_EDITOR_TAG, flexOverride, deepMerge } from "../card/core.js";
import { flexBase, trackerConfig } from "../panels/flex.js";
import { prune, clone, fitMode } from "../card/config.js";
import { METRICS, metricEntity } from "../card/metrics.js";
import "./layout-map.js";
import "./layout-probe.js";
import { lazyLib } from "../card/lazy.js";
import { SCREEN_GROUPS, TOP_BAR, SIDEBAR, sizeLabel, isPreset, ownSizes, screenOf, frameOf } from "./screens.js";
import { renderFields, fieldStyles } from "./fields.js";
import { openConfigDialog } from "./config-io.js";
import { setUnsaved, isLive, setLive } from "../card/unsaved.js";
import { detected } from "../card/detected.js";
import { ANIM_SPEEDS } from "../card/animation-speed.js";
import { canCollapseType } from "../card/weather-station-flex-card.js";
import { viewOptions, readView, writeView, viewKind, VIEW_KEYS } from "./panel-view.js";
import { alertSources, alertsEntity } from "../card/alerts.js";
import { pollenModel } from "../card/pollen.js";
import { svEntities } from "../card/sunlight.js";
import { OPEN_ICONS_SMALL, OPEN_ICONS_FULL } from "../card/icons.js";
import { COMPACT_TYPES } from "../card/compact.js";
import { metricSensor, entityValue, integrationOf } from "../card/resolve.js";
import "./sources.js";
import "./series-editor.js";
import { CONDITIONS } from "./bg-preview.js";
import { conditionSummary } from "../card/condition.js";
import { arrange, toTracks, toRows } from "../card/layout.js";

const MAP_KEYS = ["temperature", "apparent_temperature", "dew_point", "humidity", "pressure", "wind_speed", "wind_gust_speed", "wind_bearing", "uv_index", "solar_radiation", "illuminance", "precipitation"];
const MAP_LABELS = { wind_bearing: "Wind direction", precipitation: "Rain rate" };

// Weather station section: settings below the sources.
const STATION_FIELDS = [
  { name: "condition_source", label: "Current condition from", selector: { select: { options: [{ value: "entity", label: "The weather entity" }, { value: "station", label: "Your station's readings (the entity fills in the rest)" }] } }, default: "entity",
    helper: "With the station: rain rate, solar radiation (or light), humidity, wind, temperature and the lightning sensor decide sunny, partly cloudy, cloudy, rain, snow, fog, windy and lightning. The hero, bulletin and background follow it. At night, and when the sun is low, the entity's view of the sky is used." },
  { name: "fog_check", label: "Fog check", selector: { boolean: {} }, default: true, helper: "Weather services report haze, smoke, dust and mist as fog. When the entity says fog but your station's humidity is below the limit, the card shows the sky your station sees (or the entity's cloud cover) instead." },
  { name: "fog_check_humidity", label: "Real fog from", when: (d) => d.fog_check !== false, selector: { number: { min: 70, max: 100, step: 1, mode: "slider", unit_of_measurement: "%" } }, default: 90, helper: "Humidity at or above this lets the entity's fog stand." },
  { name: "station_solar_scale", label: "Clear-sky calibration", when: (d) => d.condition_source === "station", selector: { number: { min: 20, max: 160, step: 5, mode: "slider", unit_of_measurement: "%" } },
    helper: "Auto (not set): learned from the sensor's last 10 days against the clear-sky model, so it's judged against its own clear days. Set it to force a value: lower if clear days read as cloudy, higher if cloudy days read as sunny." },
  { name: "station_windy_mph", label: "Windy from", when: (d) => d.condition_source === "station", selector: { number: { min: 10, max: 60, step: 1, mode: "slider", unit_of_measurement: "mph" } }, default: 25 },
  { name: "station_pouring_inh", label: "Pouring from", when: (d) => d.condition_source === "station", selector: { number: { min: 0.1, max: 1, step: 0.05, mode: "slider", unit_of_measurement: "in/h" } }, default: 0.3 },
];

// Background section (its own area in the editor), in groups.
const BACKGROUND_GROUPS = [
  ["Background", [
    { name: "background", selector: { select: { options: [{ value: "none", label: "None (theme)" }, { value: "animated", label: "Animated weather — the hero's animation behind the whole card" }, { value: "image", label: "Image — upload one or use a URL" }] } }, helper: "With an animated or image background, panels become see-through and the hero stops drawing its own." },
  ]],
  ["Animation", [
    { name: "background_effects", label: "Animation effects", when: (d) => d.background === "animated", selector: { select: { multiple: true, options: [["rain", "Rain"], ["snow", "Snow"], ["lightning", "Lightning"], ["sky", "Sky"], ["moon", "Moon"], ["sun", "Sun"], ["cloud", "Clouds"], ["fog", "Fog"], ["hail", "Hail"], ["wind", "Wind gusts"], ["exceptional", "Unusual weather glow"]].map(([value, label]) => ({ value, label })) } }, default: ["rain", "snow", "lightning", "sky", "moon", "sun", "cloud", "fog", "hail", "wind", "exceptional"], helper: "Which effects the weather animation draws. At night it shows the dark sky and the moon instead of the sun. Rain, snow and storms get an overcast sky and cloud deck (Sky, Clouds)." },
    { name: "background_moon_phase", label: "Show moon phase", when: (d) => d.background === "animated", selector: { boolean: {} }, default: true, helper: "Shade the night-time moon to the current lunar phase (off: a full moon)." },
    { name: "anim_low_power", label: "Low-power animation", when: (d) => d.background !== "image", selector: { boolean: {} }, default: false, helper: "For tablets and other low-powered screens: no panel blur while the background animates, each cloud drawn once on its own, and simpler cloud edges. Smoother drift; clouds look a little softer." },
    { name: "anim_speed", label: "Overall speed", when: (d) => d.background !== "image", selector: { number: { min: 10, max: 150, step: 5, mode: "slider", unit_of_measurement: "%" } }, default: 100,
      helper: "Every animation at once (100% = normal, 50% = half as fast), for the card background and the hero's own animation. Per-effect speeds below multiply it." },
    ...ANIM_SPEEDS.map(([name, , label]) => ({ name, label, sub: "Per-effect speeds", subIcon: "mdi:speedometer", when: (d) => d.background !== "image", selector: { number: { min: 10, max: 150, step: 5, mode: "slider", unit_of_measurement: "%" } }, default: 100 })),
    { name: "fog_density", label: "Fog density", when: (d) => d.background === "animated" && (d.background_effects ?? ["fog"]).includes("fog"), selector: { number: { min: 30, max: 200, step: 10, mode: "slider", unit_of_measurement: "%" } }, default: 100, helper: "How thick the fog is: the number of mist banks and how much they hide." },
    { name: "lightning_interval", label: "Time between strikes", when: (d) => d.background === "animated" && (d.background_effects ?? ["lightning"]).includes("lightning"), selector: { number: { min: 2, max: 90, step: 1, mode: "slider", unit_of_measurement: "s" } }, default: 12, helper: "In storms: roughly how often the clouds light up (each strike comes at its own irregular time around this)." },
    { name: "lightning_bolts", label: "Lightning bolts", when: (d) => d.background === "animated" && (d.background_effects ?? ["lightning"]).includes("lightning"), selector: { number: { min: 0, max: 100, step: 5, mode: "slider", unit_of_measurement: "%" } }, default: 20, helper: "How many of the flashes drop a visible bolt from the cloud (the others light the clouds from inside)." },
    { name: "lightning_intensity", label: "Lightning intensity", when: (d) => d.background === "animated" && (d.background_effects ?? ["lightning"]).includes("lightning"), selector: { number: { min: 10, max: 200, step: 10, mode: "slider", unit_of_measurement: "%" } }, default: 100, helper: "How brightly the clouds and the sky light up." },
    { name: "wind_density", label: "Wind density", when: (d) => d.background === "animated" && (d.background_effects ?? ["wind"]).includes("wind"), selector: { number: { min: 30, max: 200, step: 10, mode: "slider", unit_of_measurement: "%" } }, default: 100, helper: "How many wisps of air blow across in windy weather." },
  ]],
  ["Image", [
    { name: "background_image", when: (d) => d.background === "image", selector: { media: { accept: ["image/*"], image_upload: true } }, helper: "Image background: upload a PNG, JPG, WEBP… or pick one from your media." },
    { name: "background_image_url", when: (d) => d.background === "image", selector: { text: { type: "url" } }, helper: "Image background: or an image URL (wins over the upload), e.g. /local/images/sky.jpg." },
    { name: "background_image_fit", when: (d) => d.background === "image", selector: { select: { options: [{ value: "cover", label: "Fill (crop to fit)" }, { value: "contain", label: "Fit (whole image)" }, { value: "tile", label: "Tile" }] } }, default: "cover" },
    { name: "background_dim", when: (d) => d.background === "image", selector: { number: { min: 0, max: 0.9, step: 0.05, mode: "slider" } }, default: 0.25, helper: "Image background: darken it so text stays readable (0 = off)." },
  ]],
];

// Appearance section, in groups. GENERAL_SCHEMA is all of them (for reading and writing).
const APPEARANCE_GROUPS = [
  ["Card", [
    { name: "title", selector: { text: {} }, helper: "Optional title row above the panels." },
    { name: "subtitle", selector: { text: {} } },
    { name: "icon", selector: { icon: {} } },
  ]],
  ["Text & icons", [
    { name: "text_size", label: "Text size", selector: { number: { min: 8, max: 32, step: 1, mode: "slider", unit_of_measurement: "px" } }, default: 14, helper: "Base text size for every panel (designed at 14 px): all their text grows or shrinks with it. A panel's own Text size (%) scales this." },
    { name: "icon_size", label: "Icon size", selector: { number: { min: 12, max: 64, step: 1, mode: "slider", unit_of_measurement: "px" } }, default: 24, helper: "Base icon size for every panel (designed at 24 px). A panel's own Icon size (%) scales this." },
    { name: "_reset_sizes", kind: "action", label: "Every panel uses these sizes", helper: "Clears the Text size and Icon size set on single panels." },
  ]],
  ["Panel titles", [
    { name: "title_size", label: "Title text size", selector: { number: { min: 8, max: 40, step: 1, mode: "slider", unit_of_measurement: "px" } }, helper: "Not set: follows Text size (15 px at the default)." },
    { name: "title_icon_size", label: "Title icon size", selector: { number: { min: 10, max: 64, step: 1, mode: "slider", unit_of_measurement: "px" } }, helper: "Not set: follows Icon size (20 px at the default)." },
    ...TITLE_COLORS,
    { name: "_reset_titles", kind: "action", label: "Every panel uses these title colours", helper: "Clears the title colours set on single panels." },
  ]],
  ["Panels", [
    { name: "text_contrast", label: "Text contrast", selector: { select: { options: [{ value: "off", label: "Off" }, { value: "auto", label: "Auto — a soft halo behind text and icons" }, { value: "strong", label: "Strong — an outline around text and icons" }] } }, default: "off",
      helper: "Makes text and icons readable on any background (the animated sky, see-through panels): the halo is dark in a dark theme and light in a light one. Each panel can override it (Default Overrides)." },
    { name: "_reset_contrast", kind: "action", label: "Every panel uses this setting", helper: "Clears Text contrast set on single panels." },
    { name: "panel_opacity", selector: { number: { min: 0, max: 1, step: 0.05, mode: "slider" } }, helper: "With a card background: panel opacity (0 = fully transparent, 1 = solid). Default 0.55." },
    { name: "panel_blur", selector: { number: { min: 0, max: 30, step: 1, mode: "slider", unit_of_measurement: "px" } }, when: (d) => !d.anim_low_power, helper: "With a card background: blur behind panels. Default 6 (off with Low-power animation)." },
    { name: "panel_radius", selector: { number: { min: 0, max: 40, step: 1, mode: "slider", unit_of_measurement: "px" } }, helper: "Auto: your theme's card corner radius (shown above). Move the slider to set your own; × goes back to Auto." },
    { name: "panel_shadow", selector: { select: { options: [{ value: "none", label: "None" }, { value: "soft", label: "Soft" }, { value: "medium", label: "Medium" }, { value: "strong", label: "Strong" }] } }, default: "none" },
    { name: "panel_border_width", selector: { number: { min: 0, max: 6, step: 0.5, mode: "slider", unit_of_measurement: "px" } }, helper: "Border (default none)." },
    { name: "panel_border_color", selector: { text: {} }, helper: "Not set: the theme's divider color." },
    { name: "panel_glow", selector: { boolean: {} }, default: false, helper: "A soft glow around each panel." },
    { name: "panel_glow_color", when: (d) => !!d.panel_glow, selector: { text: {} }, helper: "Not set: the border color, else the theme's primary color." },
    { name: "panel_glow_size", when: (d) => !!d.panel_glow, selector: { number: { min: 2, max: 40, step: 1, mode: "slider", unit_of_measurement: "px" } }, default: 10 },
  ]],
];
// Alerts Bar section.
const ALERTS_GROUPS = [
  ["Alerts bar", [
    { name: "alerts_bar", label: "Show the Alerts bar", selector: { boolean: {} }, default: false, helper: "A thin row at the top of the card. It appears only while something needs attention and is hidden the rest of the time. Tap an alert to open its panel (Frost & heat watch, Lightning) or the alert's details." },
    { name: "_alerts_sources", kind: "info", when: (d) => !!d.alerts_bar },
  ]],
  ["What it shows", [
    { name: "alerts_watch", label: "Heat and frost", when: (d) => !!d.alerts_bar, selector: { boolean: {} }, default: true, helper: "From your station's temperature, feels-like, dew point and wind, and tonight's forecast low." },
    { name: "alerts_lightning", label: "Lightning nearby", when: (d) => !!d.alerts_bar, selector: { boolean: {} }, default: true, helper: "From your station's lightning sensor (e.g. Ecowitt WH57): strikes within 10 mi in the last 30 minutes." },
    { name: "alerts_weather", label: "Weather alerts", when: (d) => !!d.alerts_bar, selector: { boolean: {} }, default: true, helper: "Official watches and warnings from an alerts sensor, such as the NWS Alerts integration's." },
    { name: "alerts_sun", label: "Sun on the house", when: (d) => !!d.alerts_bar, selector: { boolean: {} }, default: false, helper: "Strong direct sun on a side of the house while it's hot, e.g. \"West side: strong direct sun, 88 °F\". Needs the Sunlight Visualizer integration (which walls face the sun); the sun's strength comes from your station's solar sensor first." },
    { name: "alerts_sun_alignment", label: "Wall faces the sun at least", when: (d) => !!d.alerts_bar && d.alerts_sun === true, selector: { number: { min: 10, max: 100, step: 5, mode: "slider", unit_of_measurement: "%" } }, default: 50, helper: "Sunlight Visualizer's sun alignment for that wall: 100 % = the sun straight in front of it." },
    { name: "alerts_sun_solar", label: "Sun at least", when: (d) => !!d.alerts_bar && d.alerts_sun === true, selector: { number: { min: 100, max: 1000, step: 50, mode: "slider", unit_of_measurement: "W/m²" } }, default: 600, helper: "Sunlight on flat ground: about 1000 W/m² on a clear summer noon, under 200 when overcast." },
    { name: "alerts_sun_temp", label: "Temperature at least", when: (d) => !!d.alerts_bar && d.alerts_sun === true, selector: { number: { min: 10, max: 120, step: 1, mode: "slider" } }, helper: "In your temperature unit. Not set: 80 °F (27 °C)." },
    { name: "alerts_entity", label: "Weather alerts sensor", when: (d) => !!d.alerts_bar && d.alerts_weather !== false, selector: { entity: { domain: "sensor" } }, helper: "Not set: the card uses the alerts sensor it finds (shown above). Choose one to use a different sensor." },
  ]],
];
// "Every panel uses …" buttons: the panel settings each one clears.
const RESET_ACTIONS = {
  _reset_contrast: ["text_contrast"],
  _reset_sizes: ["text_scale", "icon_scale", "icon_scale_all"],
  _reset_titles: ["expanded_icon_color", "expanded_text_color"],
};
// An icon choice: the listed icons or "Custom icon…", which shows an icon picker.
function openIconFields(name, label, list, helper) {
  return [
    { name, label, selector: { select: { options: [...list.map((v, k) => ({ value: v, label: `mdi:${v}${k ? "" : " (default)"}` })), { value: "custom", label: "Custom icon…" }] } }, default: list[0], helper },
    { name: `${name}_custom`, label: "Custom icon", when: (d) => d[name] === "custom", selector: { icon: {} }, helper: "Any Home Assistant icon, e.g. mdi:arrow-expand-down." },
  ];
}

// Screen fit & layout section.
const LAYOUT_GROUPS = [
  ["Screen fit & sizing", [
    { name: "layout", selector: { select: { options: [{ value: "auto", label: "Size to content" }, { value: "fullscreen", label: "Full screen (fills the view below the header)" }] } } },
    { name: "screen_fit", label: "Screen fit", selector: { select: { options: [
        { value: "none", label: "Off — panels are their set heights; the page scrolls" },
        { value: "rows", label: "Share the screen height — panels grow to fit their content" },
        { value: "strict", label: "Exact heights — content scrolls inside its panel" },
        { value: "scale", label: "Auto-fit — exact heights, and the contents scale to the screen" },
      ] } }, default: "rows",
      helper: "Share and Exact apply in Full screen. Auto-fit takes the layout and sizes you set as the design for the Screen guide's size (Layout Map → Screen guide) and scales each panel's contents to every other screen, smaller where they'd still overflow." },
    { name: "panel_fill", label: "Panels fill their space", selector: { boolean: {} }, default: false,
      helper: "Each panel with a set height scales its contents up or down to the largest size that fits the panel, between Smallest and Largest content scale. Text size, Icon size and the other size sliders then change the proportions, and the panel still fits. Each panel can turn it on or off (Size and Scaling → Fill the panel). The hero and Wind fit themselves; maps aren't scaled." },
    { name: "auto_fit_min", label: "Smallest content scale", when: (d) => d.screen_fit === "scale" || !!d.panel_fill, selector: { number: { min: 30, max: 100, step: 5, mode: "slider", unit_of_measurement: "%" } }, default: 60, helper: "Below this a panel scrolls instead, so text stays readable." },
    { name: "auto_fit_max", label: "Largest content scale", when: (d) => d.screen_fit === "scale" || !!d.panel_fill, selector: { number: { min: 100, max: 250, step: 5, mode: "slider", unit_of_measurement: "%" } }, default: 150, helper: "On screens bigger than the design." },
    { name: "panel_overflow", label: "When a panel's content doesn't fit", when: (d) => !(d.layout === "fullscreen" && ["strict", "scale"].includes(d.screen_fit)), selector: { select: { options: [{ value: "grow", label: "Grow — the panel gets taller (and its row with it)" }, { value: "scroll", label: "Scroll — the panel keeps its height, with a scroll bar inside" }] } }, default: "grow", helper: "For panels with a set height (Height above 0); each panel can override this. Scroll locks every panel to its size in any layout; Strict fit does the same in full screen." },
    { name: "layout_gaps", label: "Gaps between panels", selector: { select: { options: [{ value: "close", label: "Close up — panels move up into empty space" }, { value: "keep", label: "Keep — panels stay where they're placed" }] } }, default: "close",
      helper: "After you move a panel in the Layout Map, or when one is hidden (by its button, or when it has nothing to show)." },
    { name: "layout_size", selector: { select: { options: [{ value: "auto", label: "Automatic (from the card's width)" }, { value: "wide", label: "Wide — desktop layout" }, { value: "medium", label: "Medium — tablet layout" }, { value: "narrow", label: "Narrow — phone layout (stacked)" }] } }, helper: "In a Sections view the card is only as wide as its section; widen the section or use a Panel view for the desktop layout." },
    { name: "row_height", selector: { number: { min: 40, max: 300, mode: "box", unit_of_measurement: "px" } }, helper: "Height of one row unit (default 110)." },
    { name: "gap", selector: { number: { min: 0, max: 32, mode: "box", unit_of_measurement: "px" } }, helper: "Space between panels (default 12)." },
  ]],
];

// Panel View Defaults section: how panels collapse and open (each panel can override).
const PANEL_GROUPS = [
  ["Collapsing and opening", [
    { name: "collapsed_view", label: "Panels set up with a collapse button collapse to", selector: { select: { options: [{ value: "minimal", label: "Minimal — the title and a line of info (e.g. 7 strikes today)" }, { value: "compact", label: "Compact — one row of tiles with all the data" }] } }, default: "minimal", helper: "For panels whose YAML has collapsible: true without a view of their own. Panels set with Panel View don't use this." },
    { name: "collapsed_open", label: "Collapsed panels open (card default)", selector: { select: { options: [{ value: "auto", label: "Automatic — over the other panels in full screen or Auto-fit, else in place" }, { value: "inplace", label: "In place — the panel grows, the others move" }, { value: "overlay", label: "Over the other panels — nothing moves; tap outside or Esc to close" }, { value: "popup", label: "As a pop-up" }] } }, default: "auto", helper: "Each panel can override this (Collapse → Opens)." },
    ...openIconFields("open_icon_small", "Small pop-over icon", OPEN_ICONS_SMALL, "On a collapsed panel that opens over the others."),
    ...openIconFields("open_icon_full", "Full-size icon", OPEN_ICONS_FULL, "Expand to the whole card, tap-to-open tiles and panels that open as a pop-up."),
    { name: "collapse_title_tap", label: "Tap the title to collapse / expand", selector: { boolean: {} }, default: true, helper: "For panels with Collapse button on (each panel can override this)." },
    { name: "show_collapse_hint", label: "Hint under the title while collapsed", selector: { boolean: {} }, default: false, helper: "e.g. \"Tap title to show\" (off by default: the open button already says it)." },
    { name: "collapse_hint", label: "Hint text", when: (d) => !!d.show_collapse_hint, selector: { text: {} }, helper: "Default \"Tap title to show\"." },
    { name: "collapsed_info", label: "Info in the header while collapsed", selector: { select: { options: [{ value: "summary", label: "The panel's summary (e.g. strikes today, rain today)" }, { value: "off", label: "None" }] } }, default: "summary" },
    ...COLLAPSE_COLORS,
  ]],
];
// In the Button Menu section.
const REMEMBER = [{ name: "remember", selector: { boolean: {} }, default: true, helper: "Keep which panels were shown or hidden with the panel buttons after a refresh, in each browser. Off: every load starts from the panels' Shown setting (the eye icon)." }];
const GENERAL_SCHEMA = [...STATION_FIELDS, ...[...BACKGROUND_GROUPS, ...APPEARANCE_GROUPS, ...ALERTS_GROUPS, ...LAYOUT_GROUPS, ...PANEL_GROUPS].flatMap(([, f]) => f)].filter((f) => !f.kind);
const GENERAL_DEFAULTS = { layout: "auto", panel_bar: true, remember: true, screen_fit: "rows", layout_size: "auto", background: "none", panel_opacity: 0.55, panel_blur: 6 };

const LABELS = {
  entity: "Weather entity", title: "Title", subtitle: "Subtitle", icon: "Icon", layout: "Layout", panel_bar: "Panel buttons",
  remember: "Remember Panel Button States", station_device: "Weather station device", layout_size: "Layout size", fit_strict: "Strict fit to screen dimensions", row_height: "Row height", gap: "Gap", span: "Width", rows: "Height", display: "Display",
  in_bar: "Panel button", tile_background: "Panel background", show: "Shown", metric: "Metric", label: "Label", color: "Color", digits: "Decimals", chart: "Sparkline",
  hours: "Sparkline hours", show_minmax: "Show today's min/max", series: "Series", ranges: "Range buttons", range: "Default range",
  show_readings: "Show current readings", left_min: "Left axis min", left_max: "Left axis max", right_min: "Right axis min",
  right_max: "Right axis max", "entities.temperature": "Temperature sensor", "entities.dew_point": "Dew point sensor",
  "entities.humidity": "Humidity sensor", "entities.wind_speed": "Wind speed sensor", "entities.wind_gust_speed": "Gust sensor",
  "entities.wind_bearing": "Wind direction sensor", view: "Default view", show_chart: "Show speed/gust chart", rose_bins: "Rose speed bins",
  radar: "Radar loop", base_map: "Base map", zoom: "Zoom", latitude: "Latitude", longitude: "Longitude", radar_opacity: "Radar opacity",
  owm_api_key: "OpenWeatherMap API key", owm_layers: "OpenWeatherMap layers", owm_default: "Layer shown first", owm_opacity: "Layer opacity",
  base_map_url: "Custom tile URL", base_map_attribution: "Custom tile attribution", day_offset: "Day", icon_size: "Icon size",
  show_moon: "Show moon", show_sun: "Show sun", attribute: "Text attribute", alerts_entity: "Alerts sensor", card: "Card configuration",
  show_status: "Show station status", show_devices: "Show device names", overlay: "Layer", model: "Forecast model", level: "Altitude", wind_unit: "Wind unit", marker: "Location pin", preset: "Graph", engine: "Graph card", days_to_show: "Days", period: "Resolution", chart_type: "Chart type", stat_types: "Values", show_arc: "Sun arc", show_sky: "Sky gradient & forecast row", timeframe: "Time window", anchor: "Now is", moon: "Moon at night", moon_phase: "Draw the moon phase", background: "Card background", panel_opacity: "Panel opacity", panel_blur: "Panel blur", sky_bar: "Sky Bar in the hero", show_facts: "Show sun times", moon_size: "Moon size", direction: "Direction", min_width: "Minimum width", grow: "Grow", show_bar: "Panel buttons here", background_image: "Background image", background_image_url: "Background image URL", background_image_fit: "Image fit", background_dim: "Darken image",
  panel_radius: "Corner radius", panel_shadow: "Shadow", panel_border_width: "Border width", panel_border_color: "Border color", panel_glow: "Glow", panel_glow_color: "Glow color", panel_glow_size: "Glow size",
  rose_engine: "Wind rose", fit: "Fit to the panel", show_view_buttons: "View buttons", readings_position: "Readings", chart_position: "Chart position", show_legend: "Rose legend", wr_bars: "Speed bars", wr_corners: "Corner info", wr_stats: "Min / avg / max", wr_buttons: "Buttons", wr_buttons_position: "Button position", wr_period: "Default period", wr_beaufort: "Bar scale", wr_arrow: "Direction arrow", windrose_chart: "Chart with the Wind Rose Card", compass_arrow_size: "Pointer size", compass_arrow_color: "Pointer color", wr_arrow_size: "Arrow size", wr_arrow_color: "Arrow color", wr_speed_arrows: "Speed arrows", wr_speed_arrow_size: "Speed arrow size", stats_items: "Show", stats_align: "Alignment", chart_legend: "Chart legend", dial_scale: "Size", wr_scale: "Size", corner_speed: "Speed", corner_direction: "Direction", corner_gust: "Gust", corner_label_size: "Label size", corner_value_size: "Value size", corner_color: "Text color", stats_size: "Text size", stats_weight: "Text weight", stats_color: "Text color", windrose_preset: "Wind Rose Card preset", windrose: "Wind Rose Card options", auto_scale: "Set scale to Auto", show_time: "Show the time", show_seconds: "Seconds", time_format: "Time format", show_date: "Show the date", date_format: "Date format", align: "Alignment", auto_size: "Auto size", time_size: "Time size", date_size: "Date size", time_weight: "Time weight", date_color: "Date color", scale: "Auto scaling", device: "Pollen location", hide_off_season: "Hide out-of-season species", hide_when_off_season: "Hide the panel out of season", hide_when_none: "Hide the panel when all are None", species: "Species", max_rows: "Rows", show_tomorrow: "Tomorrow's trend", show_season: "Season strip", location: "Town / area text",
  seasons: "Season months", entities: "Sensors", pollutants: "Pollutants", show_scale: "AQI scale", show_aqi: "Show the AQI", extra: "More readings", bar_height: "Bar height", source: "Source text", show_source: "Show the source", show_location: "Show the town / area", hide_none: "Hide species at None", show_nothing: "Show the \"nothing in the air\" text", nothing_text: "\"Nothing in the air\" text", "entities.aqi": "AQI sensor",
  "entities.pm2_5": "PM2.5 sensor", "entities.pm10": "PM10 sensor", "entities.ozone": "Ozone sensor", "entities.co2": "CO₂ sensor",
};

const getPath = (o, path) => path.split(".").reduce((a, k) => (a == null ? a : a[k]), o);
function setPath(o, path, v) {
  const keys = path.split(".");
  let cur = o;
  keys.slice(0, -1).forEach((k) => (cur = cur[k] = cur[k] && typeof cur[k] === "object" ? { ...cur[k] } : {}));
  const last = keys[keys.length - 1];
  if (v === undefined || v === "" || v === null || (Array.isArray(v) && !v.length)) delete cur[last];
  else cur[last] = v;
}

/** Form data for a schema: stored value, else the field's (or computed) default. */
function formData(obj, schema, defaults = {}) {
  const d = {};
  for (const f of schema) {
    const v = getPath(obj, f.name);
    d[f.name] = v !== undefined ? v : defaults[f.name] !== undefined ? defaults[f.name] : f.default;
  }
  return d;
}

/** Write form values back; values equal to their default are not stored. */
function applyForm(obj, schema, data, defaults = {}) {
  const out = clone(obj);
  for (const f of schema) {
    let v = data[f.name];
    const def = defaults[f.name] !== undefined ? defaults[f.name] : f.default;
    if (def !== undefined && JSON.stringify(v) === JSON.stringify(def)) v = undefined;
    setPath(out, f.name, v);
  }
  return prune(out);
}

// One-tap presets per panel type (null = back to the default).
const PANEL_PRESETS = {
  air_quality: [["Tablet compact", { layout: "tiles", show_scale: false, show_location: false, show_source: false, content_scale: 85, content_width: 70, content_height: 60, compact: null }], ["Tiles row", { compact: true }], ["Full detail", { layout: "scale", show_scale: null, show_location: null, show_source: null, content_scale: null, content_width: null, content_height: null, compact: null }]],
  pollen: [["Tablet compact", { hide_when_off_season: true, hide_when_none: true, show_season: false, show_source: false, show_location: false, content_height: 60, compact: null }], ["Tiles row", { compact: true }], ["Full detail", { show_season: null, show_source: null, show_location: null, content_height: null, compact: null }]],
  rain: [["Essentials", { show_rows: ["rain_rate", "rain_today", "rain_24h", "rain_event"], show_normal: false, compact: null }], ["Everything", { show_rows: ["rain_rate", "rain_hour", "rain_today", "rain_24h", "rain_event", "rain_week", "rain_month", "rain_year", "last_rain"], show_normal: null, compact: null }], ["Tiles row", { compact: true }]],
  garden: [["Frost only", { show_soil: false, show_water: false, show_gdd: false }], ["Everything", { show_outlook: null, show_season: null, show_gdd: null, show_soil: null, show_water: null }]],
  records: [["Area only", { show_station: false }], ["Today only", { show_month: false, show_all_time: false }], ["Everything", { show_station: null, show_today: null, show_month: null, show_all_time: null }]],
  lightning: [["Quiet", { hide_when_zero: true, show_battery: false, show_note: false }], ["Everything", { hide_when_zero: null, show_battery: null, show_note: null }]],
  wind: [["Rose, chart on demand", { view: "rose", chart_mode: "popover" }], ["Compass and chart", { view: "compass", chart_mode: null }]],
  rainviewer: [["Light on tablets", { start_paused: true, collapsible: true, collapsed: true }], ["Live", { start_paused: null, collapsed: null }]],
  windy_map: [["Light on tablets", { start_paused: true, collapsible: true, collapsed: true }], ["Live", { start_paused: null, collapsed: null }]],
  frost_watch: [["Tiles row", { compact: true }], ["Full", { compact: null }]],
  vpd: [["Number only", { show_plant: false, show_scale: false, show_note: false }], ["Full", { show_plant: null, show_scale: null, show_note: null, show_advice: null }]],
};

/** A panel's name in lists (its title, else its type's label). */
const nameOfPanel = (p) => (p.type === "metric" ? METRICS[p.metric]?.label || "Metric" : (panelMeta(p)?.label || p.type).replace(/ \(.*\)$/, ""));

/** True when a field has a stored value other than its default. */
function isChanged(obj, f, defaults = {}) {
  const v = getPath(obj, f.name);
  if (v === undefined) return false;
  const def = defaults[f.name] !== undefined ? defaults[f.name] : f.default;
  return def === undefined || JSON.stringify(v) !== JSON.stringify(def);
}

// Layout fields a panel loses when it goes into a stack (the stack has the place and size).
const GRID_ONLY = ["span", "rows", "display", "span_medium", "span_narrow", "rows_compact"];

/**
 * Put panels[i] and panels[i + 1] in a vertical stack at i's place. If the next
 * panel is already a vertical stack, panel i joins it at the top. The stack
 * gets the wider span and the two heights added up.
 */
export function stackWithNext(panels, i) {
  const a = panels[i], b = panels[i + 1];
  const child = (p) => {
    const c = { ...p };
    for (const k of GRID_ONLY) delete c[k];
    return c;
  };
  const list = panels.slice();
  if (b.type === "stack" && b.direction === "vertical") {
    const rows = rowsOf(a) + rowsOf(b);
    list.splice(i, 2, prune({ ...b, span: Math.max(spanOf(a), spanOf(b)), rows: rows || undefined, panels: [child(a), ...(b.panels || [])] }));
    return list;
  }
  const rows = rowsOf(a) + rowsOf(b);
  // Two half-height panels make one row (their gap is inside the stack now).
  list.splice(i, 2, prune({ type: "stack", direction: "vertical", span: Math.max(spanOf(a), spanOf(b)), rows: rows || undefined, panels: [child(a), child(b)] }));
  return list;
}

/** Move top-level panel `from` into the stack at index s (at the end). */
export function moveIntoStack(panels, s, from) {
  const c = { ...panels[from] };
  for (const k of GRID_ONLY) delete c[k];
  const list = panels.slice();
  list[s] = { ...list[s], panels: [...(list[s].panels || []), c] };
  list.splice(from, 1);
  return list;
}

/** Move child j out of the stack at top-level index s, placing it after the stack. */
export function unstack(panels, s, j) {
  const st = panels[s];
  const kids = (st.panels || []).slice();
  const [c] = kids.splice(j, 1);
  const list = panels.slice();
  const out = prune({ ...c, span: spanOf(st), rows: undefined });
  if (kids.length) list.splice(s, 1, { ...st, panels: kids }, out);
  else list.splice(s, 1, out);
  return list;
}

function panelDefaults(p) {
  const m = panelMeta(p);
  return { span: m.span, rows: m.rows, display: "grid", in_bar: inBarOf({ ...p, in_bar: undefined }), show_title: TITLE_WHEN_SET.has(p.type) ? !!p.title : true };
}

function panelName(p) {
  const m = panelMeta(p);
  if (p.title) return p.title;
  if (p.type === "metric") return METRICS[p.metric]?.label || p.label || "Metric tile";
  if (p.type === "day") return ["Today", "Tomorrow"][Number(p.day_offset ?? 1)] || `Day +${p.day_offset}`;
  return m.label;
}

class WeatherStationFlexCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _open: { state: true }, // open top-level section id
    _openPanel: { state: true }, // index of the expanded panel row
    _addType: { state: true },
  };

  constructor() {
    super();
    this._open = null;
    this._openPanel = null;
    this._addType = "metric";
    this._flexEds = new Map();
  }

  setConfig(config) {
    this._config = config;
    // The config the editor opened with: anything else is unsaved (shown as a
    // banner on the editor preview until the dialog is saved or closed).
    if (this._savedJson == null) this._savedJson = JSON.stringify(config);
    setUnsaved(JSON.stringify(config) !== this._savedJson);
  }

  // Home Assistant passes the editor a new `hass` on every state change —
  // several times a second with a live weather station. Re-rendering then
  // rebuilds every open Home Assistant form (entity pickers filter all
  // entities) and the embedded Weather Flex editors, which made the editor
  // slow and could reset a control while it was in use. Only re-render for
  // hass when something the forms depend on changed (entity/device registry,
  // theme, language) or, for live values, at most every 15 s.
  shouldUpdate(changed) {
    if (changed.size === 1 && changed.has("hass")) {
      const old = changed.get("hass"), h = this.hass;
      const same = old && h && old.entities === h.entities && old.devices === h.devices && old.areas === h.areas &&
        old.themes === h.themes && old.locale === h.locale && old.language === h.language;
      if (same && Date.now() - (this._renderedAt || 0) < 15000) {
        if (!this._hassTimer) this._hassTimer = setTimeout(() => { this._hassTimer = null; this.requestUpdate(); }, 15000);
        return false;
      }
    }
    return true;
  }

  updated() {
    this._renderedAt = Date.now();
    // The full-screen designer shows this editor's config and panel settings.
    if (this._designer?.isConnected) this._designer.refresh();
  }

  // Experimental: the full-screen layout designer (dist/wsfc-designer.js, loaded on first use).
  _designerButton() {
    if (this._config.experimental_designer !== true) return nothing;
    return html`<div class="presets"><button class="btn" ?disabled=${this._designerLoading} @click=${async () => {
      this._designerLoading = true;
      this.requestUpdate();
      try {
        const m = await lazyLib("wsfc-designer.js");
        m.openDesigner(this);
      } catch (e) {
        console.error(e);
        alert(e.message || e);
      } finally {
        this._designerLoading = false;
        this.requestUpdate();
      }
    }}><ha-icon icon="mdi:view-dashboard-edit-outline"></ha-icon>${this._designerLoading ? "Opening…" : "Open full-screen designer"}</button>
    <span class="tag">experimental</span></div>`;
  }

  connectedCallback() {
    super.connectedCallback();
    // Redraw when the cards report what Auto resolved to.
    this._onDetected ||= () => (this._open === "general" || this._open === "behavior") && this.requestUpdate();
    window.addEventListener("wsfc-detected", this._onDetected);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._designer?.close();
    window.removeEventListener("wsfc-detected", this._onDetected);
    clearTimeout(this._hassTimer);
    this._hassTimer = null;
    // Dialog closed (saved or cancelled): the next editor starts clean and paused.
    this._savedJson = null;
    setUnsaved(false);
    setLive(false);
  }

  get _panels() {
    return normalizePanels(this._config);
  }

  get _station() {
    return { entity: this._config.entity, metric_sources: this._config.metric_sources };
  }

  _emit(config) {
    this._config = config;
    setUnsaved(JSON.stringify(config) !== this._savedJson);
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }

  // Panels are materialized on the first panel edit; the legacy top-level
  // `hero:` moves into the hero panel's `flex:` at that point.
  _setPanels(panels, extra) {
    const next = { ...this._withoutLegacyHero(), panels };
    for (const [k, v] of Object.entries(extra || {})) {
      if (v === undefined) delete next[k];
      else next[k] = v;
    }
    this._emit(next);
  }

  // `hero: false` (no implied hero) must survive; a legacy `hero: {...}` has
  // been moved into the hero panel by normalizePanels and is dropped.
  _withoutLegacyHero() {
    const { hero, ...rest } = this._config;
    return hero === false ? { ...rest, hero } : rest;
  }

  render() {
    if (!this.hass || !this._config) return nothing;
    return html`
      <div class="ed">
        <div class="hdr"><span class="name">${CARD_NAME}</span><span class="ver">v${CARD_VERSION}</span>
          <span class="io">
            <button class="btn sm ghost" title="Copy the whole card's settings as YAML" @click=${() => openConfigDialog({ mode: "export", config: this._config, cardType: `custom:${CARD_TYPE}` })}><ha-icon icon="mdi:export"></ha-icon>Export</button>
            <button class="btn sm ghost" title="Replace the settings with pasted YAML or JSON" @click=${() => openConfigDialog({ mode: "import", cardType: `custom:${CARD_TYPE}`, onImport: (cfg) => { this._flexEds.clear(); this._openPanel = null; this._emit(cfg); this.requestUpdate(); } })}><ha-icon icon="mdi:import"></ha-icon>Import</button>
          </span></div>
        <label class="live" title="While editing, the animated background, blur and the radar and Windy maps are paused to keep the editor fast. Tick to see them running (not saved).">
          <input type="checkbox" .checked=${isLive()} @change=${(e) => { setLive(e.target.checked); this.requestUpdate(); }} />
          <ha-icon icon="mdi:play-circle-outline"></ha-icon><span>Live preview</span>
          <span class="live-hint">${isLive() ? "animations and maps running" : "animations and maps paused while editing"}</span>
        </label>
        <div class="findbar">
          <ha-icon icon="mdi:magnify"></ha-icon>
          <input class="ftext find" type="search" placeholder="Find a setting (e.g. compact, blur, rain)" .value=${this._q || ""} aria-label="Find a setting"
            @input=${(e) => { this._q = e.target.value; this.requestUpdate(); }} @keydown=${(e) => e.key === "Escape" && ((this._q = ""), this.requestUpdate())} />
          <label class="onlychg" title="Show only the settings you've changed from their defaults"><input type="checkbox" .checked=${!!this._onlyChanged} @change=${(e) => { this._onlyChanged = e.target.checked; this.requestUpdate(); }} />Only changed</label>
        </div>
        ${this._q && this._q.trim().length >= 2 ? this._searchResults(this._q.trim()) : nothing}
        ${this._section("station", "mdi:database-outline", "Data Sources", () => this._stationEditor())}
        ${this._section("background", "mdi:image-filter-hdr", "Background", () => this._general(BACKGROUND_GROUPS), (this._config.background || "none") === "animated" ? this._bgPreviewButton() : nothing)}
        ${this._section("general", "mdi:palette-outline", "Appearance", () => this._general(APPEARANCE_GROUPS))}
        ${this._section("alerts", "mdi:alert-outline", "Alerts Bar", () => this._general(ALERTS_GROUPS))}
        ${this._section("behavior", "mdi:fit-to-screen-outline", "Screen fit & layout", () => this._general(LAYOUT_GROUPS))}
        ${this._section("buttons", "mdi:gesture-tap-button", "Button Menu", () => this._buttonsEditor())}
        ${this._section("collapse", "mdi:view-agenda-outline", "Panel View Defaults", () => html`${this._general(PANEL_GROUPS)}${this._convertBar()}`)}
        ${this._section("layout", "mdi:view-dashboard-edit-outline", "Layout Map", () => this._layoutEditor())}
        ${this._section("panels", "mdi:view-list-outline", `Panels (${this._panels.length})`, () => this._panelList())}
      </div>
    `;
  }

  // Every setting the editor can show: where it lives and how to get there.
  _searchIndex() {
    const out = [];
    const label = (f) => f.label || LABELS[f.name] || f.name.replace(/[._]/g, " ");
    for (const [area, title, groups] of [["station", "Data Sources", [["Current condition", STATION_FIELDS]]], ["background", "Background", BACKGROUND_GROUPS], ["general", "Appearance", APPEARANCE_GROUPS], ["alerts", "Alerts Bar", ALERTS_GROUPS], ["behavior", "Screen fit & layout", LAYOUT_GROUPS], ["collapse", "Panel View Defaults", PANEL_GROUPS]])
      for (const [g, fields] of groups) for (const f of fields.filter((x) => !x.kind)) out.push({ label: label(f), help: f.helper || "", where: `${title} › ${g}`, go: { open: area }, f });
    for (const f of REMEMBER) out.push({ label: label(f), help: f.helper || "", where: "Button Menu", go: { open: "buttons" }, f });
    const add = (p, key, nested) => {
      const m = panelMeta(p);
      if (!m) return;
      const name = p.title || nameOfPanel(p);
      const common = (nested ? STACK_CHILD_SCHEMA : COMMON_SCHEMA).map((f) => ({ f, sec: f.section || "Size and Scaling" }));
      const own = m.groups
        ? m.groups.flatMap(([t, fs], i) => fs.map((f) => ({ f, sec: `${m.label} options`, sub: i ? t : null })))
        : (m.schema || []).map((f) => ({ f, sec: f.section || (["content_width", "content_height"].includes(f.name) ? "Size and Scaling" : `${m.label} options`) }));
      for (const { f, sec, sub } of [...common, ...own]) out.push({ label: label(f), help: f.helper || "", where: `Panels › ${name} › ${sec}${sub ? ` › ${sub}` : ""}`, go: { open: "panels", panel: key, type: p.type, sec, sub }, f });
    };
    this._panels.forEach((p, i) => { add(p, `${i}`, false); if (p.type === "stack") (p.panels || []).forEach((c, j) => c && add(c, `${i}.${j}`, true)); });
    return out;
  }

  _searchResults(q) {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = this._searchIndex().filter((x) => { const t = `${x.label} ${x.help} ${x.where} ${x.f.name}`.toLowerCase(); return words.every((w) => t.includes(w)); });
    hits.sort((a, b) => (b.label.toLowerCase().includes(words[0]) ? 1 : 0) - (a.label.toLowerCase().includes(words[0]) ? 1 : 0));
    return html`<div class="finds" role="listbox" aria-label="Matching settings">
      ${hits.length ? hits.slice(0, 40).map((x) => html`<button class="find-hit" role="option" @click=${() => this._goTo(x)}><b>${x.label}</b><span>${x.where}</span></button>`) : html`<div class="fhelp">No setting matches "${q}".</div>`}
      ${hits.length > 40 ? html`<div class="fhelp">${hits.length - 40} more — type more of the name.</div>` : nothing}
    </div>`;
  }

  // Open the area / panel / section that holds a setting and point at it.
  async _goTo(x) {
    const g = x.go;
    this._q = "";
    this._open = g.open;
    if (g.panel != null) {
      this._openPanel = g.panel;
      this._flatOpen ||= new Map();
      for (const k of this._flatOpen.keys()) if (k.startsWith(`${g.type}|`)) this._flatOpen.set(k, false);
      this._flatOpen.set(`${g.type}|${g.sec}`, true);
      if (g.sub) { this._subOpen ||= new Set(); this._subOpen.add(`${g.type}:${g.sub}`); }
    }
    this.requestUpdate();
    await this.updateComplete;
    await new Promise((r) => requestAnimationFrame(r));
    const el = [...this.renderRoot.querySelectorAll(".fld, .frow, .fchk, label")].find((n) => n.textContent.trim().startsWith(x.label));
    if (el) {
      el.scrollIntoView({ block: "center", behavior: "smooth" });
      el.classList.add("flash");
      setTimeout(() => el.classList.remove("flash"), 1600);
    }
  }

  _section(id, icon, title, body, extra = nothing) {
    const open = this._open === id;
    return html`<details class="panel" ?open=${open} @toggle=${(e) => {
      if (e.target.open) this._open = id;
      else if (this._open === id) this._open = null;
    }}>
      <summary><ha-icon icon=${icon}></ha-icon><span>${title}</span>${extra}</summary>
      ${open ? html`<div class="body">${body()}</div>` : nothing}
    </details>`;
  }

  // Design-system fields (checkboxes, drop-downs, sliders, color control);
  // ha-form only for selectors we don't draw (entity, device, icon, object …).
  _form(data, schema, onChange, whenData, isSet) {
    return renderFields({
      data, schema, onChange, whenData, isSet, action: (f) => (f.kind === "info" ? this._infoBlock(f) : this._resetAction(f)),
      label: (f) => f.label || LABELS[f.name] || f.name,
      helper: (f) => f.helper,
      haForm: (d, sch, cb) => this._haForm(d, sch, cb),
      auto: (f) => this._autoText(f),
    });
  }

  // What an Auto setting resolves to, from the preview card and the dashboard
  // card (they can differ: the dashboard can have its own theme).
  _autoText(f) {
    const key = { panel_radius: "radius", row_height: "row", gap: "gap" }[f.name];
    if (!key) return null;
    const { preview, dashboard } = detected();
    const here = preview?.[key], live = dashboard?.[key];
    const src = key === "radius" ? " (from the theme's card corner radius)" : key === "row" && this._config.layout === "fullscreen" && fitMode(this._config) !== "none" ? " (calculated to fit the screen)" : "";
    if (here && live && here !== live) return `${here} in this preview, ${live} on the dashboard${src}`;
    if (here || live) return `${here || live}${src}`;
    return null;
  }

  _haForm(data, schema, onChange) {
    return html`<ha-form
      .hass=${this.hass}
      .data=${data}
      .schema=${schema}
      .computeLabel=${(f) => f.label || LABELS[f.name] || f.name}
      .computeHelper=${(f) => f.helper}
      @value-changed=${(e) => {
        e.stopPropagation();
        onChange(e.detail.value);
      }}
    ></ha-form>`;
  }


  // "Set every panel's view": one Panel View for every panel (and stacked panel)
  // that has it; tiles views only go to panels with a tiles row.
  _convertBar() {
    const card = { ...this._config, screen_fit: fitMode(this._config) };
    const can = (p) => p && canCollapseType(p.type) && !panelMeta(p)?.bare;
    const opts = viewOptions({ type: "uv_solar" }, card, true);
    const pick = this._allView || "full_title";
    const fits = (p) => can(p) && viewOptions(p, card, true).some(([v]) => v === pick);
    const all = this._panels.flatMap((p) => [p, ...(p.type === "stack" ? p.panels || [] : [])]).filter(can);
    const n = all.filter(fits).length, change = all.filter((p) => fits(p) && readView(p, this._config) !== pick).length;
    const apply = () => {
      const set = (p) => (fits(p) ? writeView(p, pick, this._config) : p);
      this._flexEds.clear();
      this._setPanels(this._panels.map((p) => (p.type === "stack" ? { ...p, panels: (p.panels || []).map(set) } : set(p))));
    };
    return html`<div class="convert">
      <div class="fld"><div class="frow"><label for="allview">Set every panel's view</label>
        <select id="allview" class="sel" @change=${(e) => { this._allView = e.target.value; this.requestUpdate(); }}>
          ${opts.map(([v, l]) => html`<option value=${v} ?selected=${v === pick}>${l}</option>`)}
        </select>
        <button class="btn sm" ?disabled=${!change} @click=${apply}><ha-icon icon="mdi:format-paint"></ha-icon>Apply</button></div>
      <span class="fhelp">${change ? `Changes ${change} of the ${n} panel${n === 1 ? "" : "s"} that can use it.` : n ? `All ${n} panel${n === 1 ? "" : "s"} that can use it already do.` : "No panel can use this view."}${n < all.length ? ` Tiles views skip panels without a tiles row.` : ""}</span></div>
    </div>`;
  }

  _general(groups = APPEARANCE_GROUPS) {
    // Conditions (`when`) see the whole card's settings, since the groups split them up.
    const view = { ...this._config, screen_fit: fitMode(this._config) };
    const whole = formData(view, GENERAL_SCHEMA, GENERAL_DEFAULTS);
    const bg = this._config.background || "none";
    return groups.map(([title, fields]) => {
      const f = this._onlyChanged ? fields.filter((x) => isChanged(this._config, x, GENERAL_DEFAULTS)) : fields;
      // A group whose every setting is hidden (e.g. Image without an image background) isn't shown.
      if (!f.length || !f.some((x) => typeof x.when !== "function" || x.when(whole))) return nothing;
      const dot = fields.some((x) => isChanged(this._config, x, GENERAL_DEFAULTS));
      const prev = groups === BACKGROUND_GROUPS && title === "Background" && bg === "animated" && this._bgPrev?.open;
      const form = (ff) => this._form(formData(view, ff, GENERAL_DEFAULTS), ff, (v) => {
        const { panels: _p, ...rest } = this._config;
        const next = applyForm(rest, ff, v, GENERAL_DEFAULTS);
        // Screen fit replaces three older settings: drop them once it's written.
        if (ff.some((x) => x.name === "screen_fit")) { delete next.fit_height; delete next.fit_strict; delete next.auto_fit; }
        if (this._config.panels) next.panels = this._config.panels;
        this._emit(next);
      }, whole, (x) => isChanged(this._config, x, GENERAL_DEFAULTS));
      // Fields marked `sub` go in a closed sub-panel at the end of the group.
      const main = f.filter((x) => !x.sub), subs = [...new Set(f.filter((x) => x.sub).map((x) => x.sub))];
      const sub = (name) => {
        const sf = f.filter((x) => x.sub === name);
        if (!sf.some((x) => typeof x.when !== "function" || x.when(whole))) return nothing;
        const id = `card:${name}`, open = (this._subOpen ||= new Set()).has(id);
        const sdot = sf.some((x) => isChanged(this._config, x, GENERAL_DEFAULTS));
        return html`<details class="sub psub" ?open=${open} @toggle=${(e) => {
          if (e.target !== e.currentTarget || e.target.open === this._subOpen.has(id)) return;
          if (e.target.open) this._subOpen.add(id); else this._subOpen.delete(id);
          this.requestUpdate();
        }}><summary><ha-icon icon=${sf[0].subIcon || "mdi:tune"}></ha-icon><span>${name}</span>${sdot ? html`<i class="chg" title="Has changed settings"></i>` : nothing}</summary>
          ${open ? html`<div class="psub-body">${form(sf)}</div>` : nothing}</details>`;
      };
      return html`${prev ? this._bgPreview() : nothing}<div class="agrp"><div class="agrp-t">${title}${dot ? html`<i class="chg" title="Has changed settings"></i>` : nothing}</div>${form(main)}${subs.map(sub)}</div>`;
    });
  }

  // "Every panel uses …": clears the listed settings on every panel (and stacked panel),
  // so they all follow the card-wide value. Disabled when none sets them.
  _overrideCount(keys) {
    let n = 0;
    const walk = (list) => { for (const p of list || []) { if (keys.some((k) => p?.[k] !== undefined)) n++; if (Array.isArray(p?.panels)) walk(p.panels); } };
    walk(this._config.panels);
    return n;
  }

  // Information blocks inside a settings group.
  _infoBlock(f) {
    if (f.name !== "_alerts_sources") return nothing;
    const rows = alertSources(this.hass, this._station, this._config);
    const HOW = { found: ["Auto", "mdi:auto-fix"], chosen: ["Your choice", "mdi:account-check-outline"], missing: ["Not found", "mdi:help-circle-outline"] };
    const name = (e) => this.hass?.states?.[e]?.attributes?.friendly_name;
    return html`<div class="asrc">
      <div class="fhelp">What each alert reads. <b>Auto</b> entities were found on your station; the rest you chose.</div>
      ${rows.map((r) => html`<div class="asrc-g ${r.on ? "" : "off"}">
        <div class="asrc-t">${r.title}${r.on ? "" : html` <span class="asrc-off">(off)</span>`}</div>
        <div class="fhelp">${r.rule}</div>
        <table><tbody>${r.items.map((it) => html`<tr class=${it.how}>
          <td>${it.label}</td>
          <td>${it.entity ? html`<span class="asrc-e" title=${it.entity}>${name(it.entity) || it.entity}</span><span class="asrc-id">${it.entity}</span>` : html`<span class="asrc-miss">—</span>`}${it.note ? html`<div class="fhelp">${it.note}</div>` : nothing}</td>
          <td><span class="asrc-how ${it.how}"><ha-icon icon=${HOW[it.how][1]}></ha-icon>${HOW[it.how][0]}</span></td>
        </tr>`)}</tbody></table>
      </div>`)}
    </div>`;
  }

  _resetAction(f) {
    const keys = RESET_ACTIONS[f.name] || [];
    const n = this._overrideCount(keys);
    const go = () => {
      const strip = (list) => list.map((p) => {
        const q = { ...p };
        for (const k of keys) delete q[k];
        if (Array.isArray(q.panels)) q.panels = strip(q.panels);
        return q;
      });
      this._emit({ ...this._config, panels: strip(this._config.panels || []) });
    };
    return html`<div class="fact-btn" data-action=${f.name}><button type="button" ?disabled=${!n} @click=${go}><ha-icon icon="mdi:format-paint"></ha-icon>${f.label}</button>
      <span class="fhelp">${n ? `${f.helper} ${n === 1 ? "1 panel sets its own." : `${n} panels set their own.`}` : "No panel sets its own."}</span></div>`;
  }

  // Background preview (on demand): the animated background for any condition.
  _bgPreviewButton() {
    const open = !!this._bgPrev?.open;
    return html`<button class="bgprev-btn ${open ? "on" : ""}" type="button" aria-pressed=${String(open)}
      title=${open ? "Hide the background preview" : "Preview the background"} aria-label="Preview the background"
      @click=${(e) => { e.preventDefault(); e.stopPropagation(); this._bgPrev = { ...(this._bgPrev || {}), open: !open }; if (!open) this._open = "background"; this.requestUpdate(); }}><ha-icon icon="mdi:magnify"></ha-icon></button>`;
  }

  _bgPreview() {
    const st = this._bgPrev || {};
    const now = this.hass?.states?.[this._config.entity]?.state;
    const nowLabel = (CONDITIONS.find(([v]) => v === now) || [, now])[1];
    const schema = [
      { name: "condition", label: "Condition", selector: { select: { options: [{ value: "", label: now ? `Now — ${nowLabel}` : "Now" }, ...CONDITIONS.map(([value, label]) => ({ value, label }))] } } },
      { name: "time", label: "Time of day", selector: { select: { options: [{ value: "", label: "Day (night for Clear night)" }, { value: "day", label: "Day" }, { value: "night", label: "Night" }] } } },
    ];
    return html`<div class="bgprev">
      <wsfc-bg-preview .hass=${this.hass} .config=${this._config} .condition=${st.condition || ""} .time=${st.time || ""}></wsfc-bg-preview>
      ${this._form({ condition: st.condition || "", time: st.time || "" }, schema, (v) => { this._bgPrev = { ...st, open: true, condition: v.condition || "", time: v.time || "" }; this.requestUpdate(); })}
    </div>`;
  }

  // Stack → its panels placed on the grid where the stack was: one above the
  // other (vertical) or side by side (horizontal), sharing the stack's size.
  _breakStack(key) {
    let panels = this._panels;
    const i = Number(key);
    if (!panels[i] || panels[i].type !== "stack") return;
    // A layout without positions: give every grid panel the place it has now, so
    // the stack's panels can go one above the other where the stack was.
    if (panels[i].x == null || panels[i].y == null) {
      const grid = panels.map((p, n) => n).filter((n) => panels[n].display !== "popup");
      const pos = arrange(grid.map((n) => ({ key: n, w: spanOf(panels[n]), h: toTracks(rowsOf(panels[n])) })), { gravity: this._config.layout_gaps !== "keep" });
      panels = panels.map((p, n) => (pos.has(n) ? { ...p, x: pos.get(n).x, y: toRows(pos.get(n).y) } : p));
    }
    const st = panels[i];
    const kids = (st.panels || []).filter(Boolean).map((k) => ({ ...k }));
    if (!kids.length) return;
    const span = spanOf(st), rows = rowsOf(st) || kids.length * 0.5;
    const vertical = st.direction === "vertical";
    const q = (v) => Math.max(0.25, Math.round(v * 4) / 4), qy = (v) => Math.max(0, Math.round(v * 4) / 4);
    const grow = (k) => Number(k.grow ?? 1) || 1;
    const tot = kids.reduce((a, k) => a + grow(k), 0);
    let off = 0, used = 0;
    const out = kids.map((k, n) => {
      const { grow: _g, min_width: _m, ...c } = k;
      if (vertical) {
        const h = n === kids.length - 1 ? q(rows - used) : q((rows * grow(k)) / tot);
        const r = { ...c, span, rows: Math.max(0.25, h), ...(st.x != null ? { x: st.x, y: qy(Number(st.y) + used) } : {}) };
        used += h;
        return r;
      }
      const w = n === kids.length - 1 ? span - off : Math.max(1, Math.round((span * grow(k)) / tot));
      const r = { ...c, span: Math.max(1, w), rows: c.rows ?? rows, ...(st.x != null ? { x: Number(st.x) + off, y: st.y } : {}) };
      off += w;
      return r;
    });
    const next = panels.slice();
    next.splice(i, 1, ...out);
    this._openPanel = null;
    this._setPanels(next);
  }

  _stationDevice() {
    const src = (this._config.metric_sources?.sources || []).find((s) => !s.disabled && String(s.ref).startsWith("device:"));
    return src ? src.ref.slice(7) : undefined;
  }

  _stationEditor() {
    const station = this._station;
    const rows = [...MAP_KEYS, "rain_today", "battery", "battery_voltage", "capacitor", "signal", "signal_quality", "rssi", "online", "hardware_id", "aqi", "pm2_5", "pm10", "ozone", "lightning_distance", "lightning_count"].filter((k) => MAP_KEYS.includes(k) || METRICS[k] || ["rain_today", "battery", "battery_voltage", "capacitor", "signal", "signal_quality", "rssi", "online", "hardware_id"].includes(k)).map((k) => {
      const e = METRICS[k]?.find || METRICS[k]?.aq
        ? metricEntity(k, station, this.hass)
        : metricSensor(station, this.hass, k) || (this.hass.states[station.entity]?.attributes?.[k] != null ? station.entity : null);
      const v = e && !e.startsWith("weather.") ? entityValue(this.hass, e) : null;
      const wv = e?.startsWith("weather.") ? this.hass.states[e]?.attributes?.[k] : null;
      return { k, e, v: v ? `${v.value} ${v.unit}` : wv != null ? String(wv) : "", label: MAP_LABELS[k] || METRICS[k]?.label || k.replace(/_/g, " "), integ: e ? integrationOf(this.hass, e) : "" };
    });
    const found = rows.filter((r) => r.e).length;
    const used = this._connectedSources(rows);
    const HOW = { listed: ["In your list", "mdi:format-list-numbered"], auto: ["Found automatically", "mdi:auto-fix"], web: ["Online, no setup", "mdi:web"], key: ["Online, with your key", "mdi:key-outline"] };
    return html`
      <div class="csrc">
        <div class="agrp-t">Connected sources</div>
        <div class="fhelp">Everything the card reads from, and what each one supplies.</div>
        <table><tbody>${used.map((u) => html`<tr>
          <td><b>${u.name}</b>${u.ent ? html`<span class="asrc-id">${u.ent}</span>` : nothing}</td>
          <td>${u.provides.join(", ")}</td>
          <td><span class="asrc-how ${u.how}"><ha-icon icon=${HOW[u.how][1]}></ha-icon>${HOW[u.how][0]}</span></td>
        </tr>`)}</tbody></table>
      </div>
      <p class="hint">Sources are used top to bottom: for each value the first source that has it wins, and they apply to every panel. Add your station's <b>device</b> (sensors are mapped automatically, outdoor first) and a <b>weather entity</b> for the forecast and condition. Open a source to see or change what it supplies.</p>
      <wsfc-sources-editor .hass=${this.hass} .config=${{ entity: this._config.entity, metric_sources: this._config.metric_sources }}
        @sources-changed=${(e) => {
          const next = { ...this._config };
          if (e.detail.entity) next.entity = e.detail.entity;
          if (e.detail.metric_sources) next.metric_sources = e.detail.metric_sources;
          else delete next.metric_sources;
          this._emit(next);
        }}></wsfc-sources-editor>
      ${this._general([["Current condition", STATION_FIELDS]])}
      ${this._config.condition_source === "station" || this.hass?.states?.[this._config.entity]?.state === "fog" ? html`<p class="hint cond-now"><b>Now:</b> ${conditionSummary(this.hass, this._station, this._config)}</p>` : nothing}
      <details class="sub">
        <summary><ha-icon icon="mdi:format-list-checks"></ha-icon><span>Values used</span><span class="cnt">${found} of ${rows.length} found</span></summary>
        <div class="map">
          <span class="h">Value</span><span class="h">Entity</span><span class="h">Integration</span><span class="h">Now</span>
          ${rows.map((r) => html`<span class="k">${r.label}</span><span class="e ${r.e ? "" : "none"}" title=${r.e || ""}>${r.e || "not found"}</span><span class="i">${r.integ}</span><span class="v">${r.v}</span>`)}
        </div>
      </details>
      <details class="sub">
        <summary><ha-icon icon="mdi:information-outline"></ha-icon><span>Which Ecowitt integration?</span></summary>
        <p class="hint">Any of them works — Home Assistant's <b>Ecowitt</b>, <b>Ecowitt Local</b> or the <b>Ecowitt Official Integration</b> — and you can add more than one: e.g. the core integration for readings plus Ecowitt Local for battery, signal and RSSI (Station health panel). Home Assistant's own integration has no signal or RSSI sensors. With Ecowitt Local, add either its sensor or its gateway device; the other is found automatically.</p>
      </details>
    `;
  }



  // Every source the card reads: the integrations behind the values used
  // (grouped, with what they supply), and the online services panels load.
  _connectedSources(rows) {
    const h = this.hass, c = this._config;
    const listed = new Set();
    for (const src of c.metric_sources?.sources || (c.entity ? [{ ref: c.entity }] : [])) {
      if (!src?.ref || src.disabled) continue;
      const ref = String(src.ref);
      const eid = ref.startsWith("device:") ? Object.values(h?.entities || {}).find((x) => x.device_id === ref.slice(7))?.entity_id : ref;
      const n = integrationOf(h, eid);
      if (n) listed.add(n);
    }
    const map = new Map();
    const add = (name, what, how, ent) => {
      if (!name) return;
      const u = map.get(name) || { name, provides: [], how, ent };
      if (!u.provides.includes(what)) u.provides.push(what);
      if (how === "listed") u.how = "listed";
      map.set(name, u);
    };
    const weatherName = integrationOf(h, c.entity) || h?.states?.[c.entity]?.attributes?.attribution || c.entity;
    if (c.entity) add(weatherName, "forecast and condition", "listed", c.entity);
    for (const r of rows) if (r.e) { const n = r.integ || (r.e.startsWith("weather.") ? weatherName : "Other sensors"); add(n, r.label, listed.has(n) ? "listed" : "auto"); }
    const types = new Set(this._panels.flatMap((p) => [p.type, ...(p.type === "stack" ? (p.panels || []).map((q) => q?.type) : [])]));
    const panelsOf = (t) => this._panels.flatMap((p) => [p, ...(p.type === "stack" ? p.panels || [] : [])]).filter((p) => p?.type === t);
    if (types.has("pollen")) for (const p of panelsOf("pollen")) { const m = pollenModel(p, h); const e = m.entities?.[0] || m.rows?.[0]?.entity; const n = e && integrationOf(h, e); if (n) add(n, "pollen", "auto"); }
    if (c.alerts_bar) { const e = alertsEntity(c, h); if (e) add(integrationOf(h, e) || "Alerts sensor", "weather alerts", c.alerts_entity ? "listed" : "auto", e); }
    if (types.has("rainviewer") && panelsOf("rainviewer").some((p) => p.radar !== false)) add("RainViewer", "radar loop", "web");
    if (types.has("rainviewer") && panelsOf("rainviewer").some((p) => p.owm_api_key)) add("OpenWeatherMap maps", "map layers", "key");
    if (types.has("rainviewer")) add("Map tiles (Esri, OpenStreetMap…)", "base map", "web");
    if (types.has("windy_map")) add("Windy", "weather maps", "web");
    const sv = svEntities(h);
    if (sv && (types.has("sunlight") || c.alerts_sun === true)) add("Sunlight Visualizer", "house sun alignment, house direction", "auto", sv.walls.front || sv.all[0]);
    if (["records", "rain", "garden"].some((t) => types.has(t))) add("Open-Meteo", "climate history and normals", "web");
    const order = { listed: 0, auto: 1, key: 2, web: 3 };
    return [...map.values()].sort((a, b) => order[a.how] - order[b.how]);
  }

  // One embedded Weather Flex editor per panel slot (key = path, e.g. "3" or "5.1").
  _flexEditor(key, p, update) {
    const k = `${key}:${p.type}`;
    let ed = this._flexEds.get(k);
    if (!ed) {
      ed = document.createElement(CORE_EDITOR_TAG);
      ed.wsfcMode = "sections";
      ed.wsfcType = p.type;
      // A Weather Flex section opened: close this panel's own flat sections.
      ed.addEventListener("wsfc-flat-open", (e) => {
        for (const k of [...(this._flatOpen || new Map()).keys()]) if (k.startsWith(`${e.detail.type}|`)) this._flatOpen.set(k, false);
        this.requestUpdate();
      });
      ed.addEventListener("config-changed", (e) => {
        e.stopPropagation();
        ed._wsfcOnChange?.(e.detail.config);
      });
      this._flexEds.set(k, ed);
    }
    // The Weather Flex editor sees the panel's effective config; only the
    // difference from the panel without `flex:` is stored.
    const effective = (q) => (q.type === "sky_tracker" ? trackerConfig(q, this._station) : deepMerge(flexBase(q.type, this._station), q.flex || {}));
    ed.wsfcPanels = panelMeta(p)?.flexPanels || null;
    // A hero inside a card with an animated or image background doesn't draw
    // its own animation: hide those settings (they're under Appearance).
    const cardBg = this._config.background === "animated" || (this._config.background === "image" && !!(this._config.background_image || this._config.background_image_url));
    const hide = [...(panelMeta(p)?.flexHide || []), ...(p.type === "hero" && cardBg ? ["show_condition_effects"] : []),
      // Set scale to Auto sizes these from the panel, so their own sliders would do nothing.
      ...(p.type === "hero" && p.auto_scale ? ["header_temp_size", "header_state_size", "header_icon_size", "header_secondary_size", "clock_font_size", "clock_date_font_size", "chip_text_size", "chip_icon_size", "global_icon_size", "global_text_size"] : [])];
    if (JSON.stringify(hide) !== JSON.stringify(ed.wsfcHide || [])) { ed.wsfcHide = hide; ed.requestUpdate?.(); }
    ed._wsfcOnChange = (emitted) => {
      const np = clone(p);
      const override = flexOverride(emitted, effective({ ...p, flex: undefined }));
      if (Object.keys(override).length) np.flex = override;
      else delete np.flex;
      update(np);
    };
    const cfg = effective(p);
    const json = JSON.stringify(cfg);
    if (ed._wsfcJson !== json) {
      ed._wsfcJson = json;
      ed.setConfig(cfg);
    }
    ed.hass = this.hass;
    return html`<div class="flexed">${ed}</div>`;
  }

  // Screen guide for the layout map (layout_screen: "1920x1080" | "window", layout_guide: off | line | frame).
  _guideSpec() {
    const c = this._config;
    const scr = c.layout_screen;
    if (!scr || (c.layout_guide || "line") === "off") return null;
    const sz = screenOf(c);
    if (!sz) return null;
    // Home Assistant's frame: the sidebar takes width, the top bar height.
    const fr = frameOf(c);
    const w = Math.max(200, sz[0] - fr.side), h = sz[1] - fr.top + TOP_BAR;
    if (!w || !h) return null;
    const gap = c.gap ?? 12;
    const full = c.layout === "fullscreen";
    const bar = c.panel_bar !== false && !this._panels.some((p) => p.type === "heading" && p.show_bar);
    // Dashboard header + the card's own margin, padding, button row and title.
    const chrome = 56 + (full ? 16 : 8) + 2 * gap + (bar ? 40 + gap : 0) + (c.title ? 44 + gap : 0);
    return { w, h, chrome, gap, row: c.row_height || 110, fit: full && fitMode(c) !== "none", strict: full && ["strict", "scale"].includes(fitMode(c)), mode: c.layout_guide || "line" };
  }

  _screenGuide() {
    const c = this._config;
    const cur = c.layout_screen || "";
    const own = ownSizes();
    const custom = cur && cur !== "window" && !isPreset(cur) && !own.some((e) => e.size === cur);
    const set = (patch) => {
      const next = { ...this._config, ...patch };
      for (const k of Object.keys(patch)) if (patch[k] == null || patch[k] === "") delete next[k];
      this._emit(next);
    };
    return html`<div class="guidebar">
      <div class="frow"><label for="lg-s">Screen guide</label>
        <select id="lg-s" class="sel" @change=${(e) => set({ layout_screen: e.target.value === "custom" ? "1600x900" : e.target.value || undefined })}>
          <option value="" ?selected=${!cur}>Off</option>
          <option value="window" ?selected=${cur === "window"}>This browser window (${window.innerWidth}×${window.innerHeight})</option>
          ${own.length ? html`<optgroup label="Your screens">${own.map((e) => html`<option value=${e.size} ?selected=${e.size === cur}>${e.name} (${sizeLabel(e.size)})</option>`)}</optgroup>` : nothing}
          ${SCREEN_GROUPS.map(([g, list]) => html`<optgroup label=${g}>${list.map(([v, l]) => html`<option value=${v} ?selected=${v === cur}>${sizeLabel(v)} (${l})</option>`)}</optgroup>`)}
          <option value="custom" ?selected=${custom}>Custom size…</option>
        </select><button class="btn sm ghost" title="Set the Screen guide to this device's browser window (open the editor on the tablet and press this)" @click=${() => set({ layout_screen: `${window.innerWidth}x${window.innerHeight}` })}><ha-icon icon="mdi:tablet"></ha-icon>This device</button></div>
      ${custom ? html`<div class="frow"><label for="lg-c">Width × height</label>
        <input id="lg-c" class="ftext" .value=${cur} placeholder="1600x900" @change=${(e) => set({ layout_screen: /^\d{3,5}\s*[x×]\s*\d{3,5}$/.test(e.target.value.trim()) ? e.target.value.trim().replace(/\s+/g, "").replace("×", "x") : cur })} /></div>` : nothing}
      ${cur ? this._frameRows(set) : nothing}
      ${cur ? html`<div class="frow"><label for="lg-m">Show as</label>
        <select id="lg-m" class="sel" @change=${(e) => set({ layout_guide: e.target.value === "line" ? undefined : e.target.value })}>
          ${[["line", "Dotted line at the screen edge"], ["frame", "Frame — shade what's off screen"]].map(([v, l]) => html`<option value=${v} ?selected=${(c.layout_guide || "line") === v}>${l}</option>`)}
        </select></div>
        <div class="fhelp">The map is drawn to that screen's scale (the browser window, less Home Assistant's top bar and sidebar as set above).${c.layout === "fullscreen" && fitMode(c) !== "none" ? " Full screen with fit: rows share the screen height, as on the dashboard." : " Panels below the line need scrolling."}</div>` : nothing}
    </div>`;
  }

  // Home Assistant's own frame on the chosen screen (shared with the designer).
  _frameRows(set) {
    const c = this._config;
    return html`<label class="chk"><input type="checkbox" .checked=${c.layout_top_bar !== false}
        @change=${(e) => set({ layout_top_bar: e.target.checked ? undefined : false })} />Subtract Home Assistant's top bar (${TOP_BAR} px)</label>
      <div class="frow"><label for="lg-sb">Sidebar</label>
        <select id="lg-sb" class="sel" @change=${(e) => set({ layout_sidebar: e.target.value || undefined })}>
          ${[["", "Not shown (kiosk mode or narrow screen)"], ["collapsed", `Collapsed (${SIDEBAR.collapsed} px)`], ["open", `Open (${SIDEBAR.open} px)`]].map(([v, l]) => html`<option value=${v} ?selected=${(c.layout_sidebar || "") === v}>${l}</option>`)}
        </select></div>`;
  }

  _layoutEditor() {
    const c = this._config;
    const phoneMode = this._mapFor === "phone";
    const phone = Array.isArray(c.phone_layout) ? c.phone_layout : null;
    const setPhone = (list) => {
      const next = { ...this._config };
      if (list && list.length) next.phone_layout = list; else delete next.phone_layout;
      this._emit(next);
    };
    // The phone layout as panels for the map: each grid panel in the phone order, with its phone size.
    const grid = this._panels.map((p, i) => ({ p, i })).filter(({ p }) => p.display !== "popup");
    const phonePanels = () => {
      const pos = new Map((phone || []).map((e, k) => [Number(e.i), e]));
      return grid
        .map(({ p, i }) => ({ ...p, __i: i, span: pos.get(i)?.span ?? 12, rows: pos.get(i)?.rows ?? (p.rows ?? 0), x: pos.get(i)?.x, y: pos.get(i)?.y, show: pos.has(i) ? pos.get(i).show !== false : p.show }))
        .sort((a, b) => ((phone || []).findIndex((e) => Number(e.i) === a.__i) + 1 || 1e3 + a.__i) - ((phone || []).findIndex((e) => Number(e.i) === b.__i) + 1 || 1e3 + b.__i));
    };
    // (The map drops sizes equal to the type's default, so read them back through spanOf / rowsOf.)
    const fromPhone = (list) => list.filter((p) => p.__i != null).map((p) => ({ i: p.__i, span: spanOf(p), ...(rowsOf(p) ? { rows: rowsOf(p) } : {}), ...(p.x != null && p.y != null ? { x: p.x, y: p.y } : {}), ...(p.show === false ? { show: false } : {}) }));
    return html`
      <div class="frow"><label for="lm-for">Layout for</label>
        <select id="lm-for" class="sel" @change=${(e) => { this._mapFor = e.target.value; this.requestUpdate(); }}>
          <option value="main" ?selected=${!phoneMode}>Main layout (tablets and larger)</option>
          <option value="phone" ?selected=${phoneMode}>Phone layout (narrow screens)${phone ? "" : " — not set"}</option>
        </select></div>
      ${phoneMode
        ? html`<p class="hint">On screens narrower than ${c.narrow_width || 720} px the card uses this layout: its own order, widths and heights for the same panels. Without one, panels stack full width automatically.</p>
            <div class="presets">${phone
              ? html`<button class="btn sm ghost" @click=${() => setPhone(null)}><ha-icon icon="mdi:delete-outline"></ha-icon>Remove the phone layout</button>`
              : html`<button class="btn sm" @click=${() => setPhone(grid.map(({ p, i }) => ({ i, span: 12, ...(p.rows ? { rows: p.rows } : {}) })))}><ha-icon icon="mdi:cellphone"></ha-icon>Create a phone layout</button>`}</div>
            ${phone ? html`<wsfc-layout-map .panels=${phonePanels()} .gravity=${this._config.layout_gaps !== "keep"} @layout-changed=${(e) => setPhone(fromPhone(e.detail.panels))}></wsfc-layout-map>` : nothing}`
        : html`${this._designerButton()}<p class="hint"><b>Drag</b> a panel to any place on the grid: panels in its way move down, nothing else moves. Drag its <b>right or bottom edge</b> (or the corner) to resize, in quarter rows. Keyboard: arrows move one cell, Shift+arrows resize. This is the main layout${phone ? "; phones use the Phone layout" : " — phones stack the panels automatically (or set a Phone layout above)"}. Dashed = hidden on load.</p>
            ${this._screenGuide()}
            ${this._guideSpec() ? html`<wsfc-layout-probe .hass=${this.hass} .config=${this._config} .guide=${this._guideSpec()}
              @probe-measured=${(e) => { this._measured = e.detail; this.requestUpdate(); }}></wsfc-layout-probe>` : nothing}
            <wsfc-layout-map .panels=${this._panels} .gravity=${this._config.layout_gaps !== "keep"} .guide=${this._guideSpec()} .measured=${this._guideSpec() ? this._measured : null} @layout-changed=${(e) => {
              this._flexEds.clear();
              this._openPanel = null;
              this._setPanels(e.detail.panels);
            }}></wsfc-layout-map>`}
    `;
  }

  _panelList() {
    return html`
      <p class="hint">Edit, show/hide, duplicate, delete and add panels. Arrange them under <b>Layout</b>. To keep panels together (side by side, or one above the other filling in for hidden ones), add a <b>Stack</b> panel, then use <b>Move into stack</b> under it.</p>
      ${this._list(this._panels, (list, extra) => this._setPanels(list, extra), "")}
    `;
  }

  // Panel buttons: where the bar sits, and which panels get a button.
  _buttonsEditor() {
    const c = this._config;
    const panels = this._panels;
    const headingIdx = panels.findIndex((p) => p.type === "heading");
    const inHeading = headingIdx >= 0 && !!panels[headingIdx].show_bar;
    const place = c.panel_bar === false ? "hidden" : inHeading ? "heading" : "top";
    const setPlace = (v) => {
      const list = panels.map((p, i) => (i === headingIdx ? prune({ ...p, show_bar: v === "heading" ? true : undefined }) : p));
      if (v === "heading" && headingIdx < 0) list.splice(1, 0, { type: "heading", title: "Local measurements", show_status: true, show_bar: true });
      this._setPanels(list, { panel_bar: v === "hidden" ? false : undefined });
    };
    // Every panel, including the ones inside stacks ("i" or "i.j").
    const setBtn = (paths, on) => {
      const set = (p) => prune({ ...p, in_bar: on === inBarOf({ ...p, in_bar: undefined }) ? undefined : on });
      const list = panels.map((p, i) => {
        let q = paths.includes(`${i}`) ? set(p) : p;
        if (q.type === "stack" && Array.isArray(q.panels)) {
          const kids = q.panels.map((c, j) => (c && paths.includes(`${i}.${j}`) ? set(c) : c));
          if (kids.some((c, j) => c !== q.panels[j])) q = { ...q, panels: kids };
        }
        return q;
      });
      this._setPanels(list);
    };
    const entries = [];
    panels.forEach((p, i) => {
      entries.push([p, `${i}`, false]);
      if (p.type === "stack") (p.panels || []).forEach((c, j) => c && entries.push([c, `${i}.${j}`, true]));
    });
    const all = entries.map(([, k]) => k);
    return html`
      <div class="row-inline">
        <label for="bp">Buttons</label>
        <select id="bp" class="sel" @change=${(e) => setPlace(e.target.value)}>
          <option value="top" ?selected=${place === "top"}>Above the panels</option>
          <option value="heading" ?selected=${place === "heading"}>In the Button Menu panel</option>
          <option value="hidden" ?selected=${place === "hidden"}>Hidden</option>
        </select>
      </div>
      <p class="hint">A button toggles its panel (pop-up panels open instead). Panels without a button stay as they are.</p>
      ${this._form(formData(c, REMEMBER, GENERAL_DEFAULTS), REMEMBER, (v) => {
        const { panels: _p, ...rest } = this._config;
        const next = applyForm(rest, REMEMBER, v, GENERAL_DEFAULTS);
        if (this._config.panels) next.panels = this._config.panels;
        this._emit(next);
      })}
      <div class="btnbar">
        <button class="btn sm" @click=${() => setBtn(all, true)}>All</button>
        <button class="btn sm ghost" @click=${() => setBtn(all, false)}>None</button>
      </div>
      <div class="checks">
        ${entries.map(([p, k, nested]) => html`<label class="chk ${nested ? "nested" : ""}">
          <input type="checkbox" .checked=${inBarOf(p)} @change=${(e) => setBtn([k], e.target.checked)} />
          <ha-icon icon=${p.icon || (p.type === "metric" && METRICS[p.metric]?.icon) || panelMeta(p).icon}></ha-icon>
          <span>${panelName(p)}</span>${p.display === "popup" ? html`<span class="tag">pop-up</span>` : p.show === false ? html`<span class="tag">hidden on load</span>` : nothing}
        </label>`)}
      </div>
    `;
  }

  /** A reorderable panel list (top level, or a stack's children). */
  _list(panels, setList, prefix) {
    const nested = !!prefix;
    // Hero first, then the rest alphabetically.
    const types = Object.entries(PANEL_TYPES)
      .filter(([k]) => !(nested && k === "hero"))
      .sort(([a, x], [b, y]) => (a === "hero" ? -1 : b === "hero" ? 1 : x.label.localeCompare(y.label)));
    const addKey = prefix || "top";
    const addType = (this._addTypes ||= {})[addKey] || (nested ? "metric" : this._addType);
    return html`
      <div class="rows">${panels.map((p, i) => this._panelRow(p, i, panels, setList, prefix ? `${prefix}.${i}` : `${i}`, nested))}</div>
      <div class="add">
        <select class="sel" @change=${(e) => { this._addTypes[addKey] = e.target.value; this.requestUpdate(); }} aria-label="Panel type to add">
          ${types.map(([k, m]) => html`<option value=${k} ?selected=${k === addType}>${m.label}${k === "sunlight" && !customElements.get("sunlight-visualizer-card") ? " (not installed)" : ""}</option>`)}
        </select>
        <button class="btn" @click=${() => {
          const p = { type: addType };
          if (p.type === "metric") p.metric = "temperature";
          if (p.type === "stack") p.panels = [{ type: "metric", metric: "temperature" }, { type: "metric", metric: "humidity" }];
          setList([...panels, p]);
          this._openPanel = prefix ? `${prefix}.${panels.length}` : `${panels.length}`;
        }}><ha-icon icon="mdi:plus"></ha-icon>${nested ? "Add new to stack" : "Add panel"}</button>
      </div>
    `;
  }

  _panelRow(p, i, panels, setList, key, nested) {
    const m = panelMeta(p);
    // A stack's children are listed under it (not inside its settings), so a
    // stack row is open only for its own settings.
    const open = this._openPanel === key || (p.type !== "stack" && String(this._openPanel || "").startsWith(`${key}.`));
    const hidden = p.show === false;
    const reset = () => this._flexEds.clear();
    const move = (d) => {
      const list = panels.slice();
      const j = i + d;
      if (j < 0 || j >= list.length) return;
      [list[i], list[j]] = [list[j], list[i]];
      reset();
      this._openPanel = null;
      setList(list);
    };
    const update = (np, extra) => {
      const list = panels.slice();
      list[i] = np;
      setList(list, extra);
    };
    const size = nested
      ? `${p.grow != null ? `grow ${p.grow}` : ""}${p.rows ? ` · ${p.rows} rows` : ""}`
      : `${spanOf(p)}/12${rowsOf(p) ? ` × ${rowsOf(p)}` : ""}${p.display === "popup" ? " · pop-up" : ""}`;
    const sub = p.type === "stack" ? `${p.direction === "vertical" ? "Vertical" : "Horizontal"} stack · ${(p.panels || []).length} panels` : m.label;
    return html`<div class="row ${open ? "open" : ""} ${hidden ? "dim" : ""}">
      <div class="line">
        <ha-icon class="lead" icon=${p.icon || (p.type === "metric" && METRICS[p.metric]?.icon) || (p.type === "stack" && p.direction === "vertical" ? "mdi:view-agenda-outline" : m.icon)}></ha-icon>
        <div class="txt"><div class="n">${panelName(p)}</div><div class="s">${sub}${size ? ` · ${size}` : ""}</div></div>
        ${nested
          ? html`<button class="ib" title="Move up" ?disabled=${i === 0} @click=${() => move(-1)}><ha-icon icon="mdi:arrow-up"></ha-icon></button>
              <button class="ib" title="Move down" ?disabled=${i === panels.length - 1} @click=${() => move(1)}><ha-icon icon="mdi:arrow-down"></ha-icon></button>`
          : nothing}
        ${nested
          ? nothing
          : html`<button class="ib" title=${hidden ? "Show when the dashboard loads" : "Hide when the dashboard loads"} @click=${() => update(prune({ ...p, show: hidden ? undefined : false }))}>
              <ha-icon icon=${hidden ? "mdi:eye-off" : "mdi:eye"}></ha-icon></button>`}
        ${nested && /^\d+\.\d+$/.test(key)
          ? html`<button class="ib" title="Move out of the stack (back into the grid, after the stack)" @click=${() => {
              reset();
              this._openPanel = null;
              this._setPanels(unstack(this._panels, Number(key.split(".")[0]), i));
            }}><ha-icon icon="mdi:view-split-horizontal"></ha-icon></button>`
          : nothing}
        <button class="ib" title="Edit" @click=${() => (this._openPanel = this._openPanel === key ? null : key)}><ha-icon icon=${open ? "mdi:chevron-up" : "mdi:pencil"}></ha-icon></button>
        <button class="ib" title="Duplicate" @click=${() => {
          const list = panels.slice();
          list.splice(i + 1, 0, clone(p));
          reset();
          setList(list);
        }}><ha-icon icon="mdi:content-copy"></ha-icon></button>
        <button class="ib del" title="Delete" @click=${() => {
          const list = panels.slice();
          list.splice(i, 1);
          reset();
          this._openPanel = null;
          setList(list);
        }}><ha-icon icon="mdi:delete-outline"></ha-icon></button>
      </div>
      ${open ? this._panelBody(p, key, update, nested) : nothing}
      ${p.type === "stack" ? this._stackKids(p, i, key, update, nested) : nothing}
    </div>`;
  }

  // A stack's panels, indented under it, plus adding new or existing panels.
  _stackKids(p, i, key, update, nested) {
    const top = !nested;
    const others = top ? this._panels.map((q, k) => [q, k]).filter(([q, k]) => k !== i && q.type !== "hero" && q.type !== "stack") : [];
    const pick = (this._moveIn ||= {})[key] ?? (others[0]?.[1] ?? "");
    return html`<div class="kids">
      ${this._list(p.panels || [], (list, extra) => update({ ...p, panels: list }, extra), key)}
      ${others.length
        ? html`<div class="add">
            <select class="sel" aria-label="Panel to move into this stack" @change=${(e) => { this._moveIn[key] = Number(e.target.value); this.requestUpdate(); }}>
              ${others.map(([q, k]) => html`<option value=${k} ?selected=${k === pick}>${panelName(q)}</option>`)}
            </select>
            <button class="btn" @click=${() => {
              this._flexEds.clear();
              this._openPanel = null;
              this._setPanels(moveIntoStack(this._panels, i, Number(pick)));
            }}><ha-icon icon="mdi:view-split-horizontal"></ha-icon>Move into stack</button>
          </div>`
        : nothing}
    </div>`;
  }

  // A panel's fields under a heading, split into their `section` headings
  // and collapsible `sub` panels (e.g. "Default Overrides", "Sun & moon facts").
  // Flat expandable settings section (design system: borderless when closed,
  // a thin divider between them; open = accent border and accent title).
  // Closed at first; opening one closes the panel's other sections.
  _flat(p, name, body, dot = false) {
    const id = `${p.type}|${name}`;
    this._flatOpen ||= new Map();
    const open = !!this._flatOpen.get(id);
    return html`<details class="flat" ?open=${open} @toggle=${(e) => {
      if (e.target !== e.currentTarget || e.target.open === !!this._flatOpen.get(id)) return;
      if (e.target.open) {
        for (const k of this._flatOpen.keys()) if (k.startsWith(`${p.type}|`)) this._flatOpen.set(k, false);
        // ... and the panel's Weather Flex sections.
        for (const [k, ed] of this._flexEds || []) if (k.endsWith(`:${p.type}`)) ed.renderRoot?.querySelectorAll?.("details.wsfc-panel[open]").forEach((d) => (d.open = false));
      }
      this._flatOpen.set(id, e.target.open);
      this.requestUpdate();
    }}>
      <summary>${name}${dot ? html`<i class="chg" title="Has changed settings"></i>` : nothing}</summary>
      <div class="flat-body">${body}</div>
    </details>`;
  }

  _sections(p, fields, defs, update, title, flat = true, openName = null) {
    const parts = [];
    // Fields with the same section (or sub-panel) go together, in the order
    // the section first appears, so a section never shows twice.
    for (const f of fields) {
      const k = f.sub ? `sub:${f.sub}` : f.section ? `sec:${f.section}` : `sec:${title}`;
      let part = parts.find((x) => x.k === k);
      if (!part) parts.push((part = { k, f: [] }));
      part.f.push(f);
    }
    // Conditions (`when`) also see the panel's type and its other settings.
    const form = (f) => this._form(formData(p, f, defs), f, (v) => update({ ...applyForm(p, f, v, defs), type: p.type }), p, (x) => isChanged(p, x, defs));
    const only = this._onlyChanged;
    return parts.map(({ k, f: all }) => {
      // "Only changed settings": hide unchanged fields and empty sections.
      const f = only ? all.filter((x) => isChanged(p, x, defs)) : all;
      if (!f.length) return nothing;
      // A section whose every setting is hidden (e.g. Collapsed View on a Full Size panel) isn't shown.
      const data = { ...formData(p, f, defs), ...p };
      if (!f.some((x) => typeof x.when !== "function" || x.when(data))) return nothing;
      const dot = all.some((x) => isChanged(p, x, defs));
      const name = k.slice(4);
      if (k.startsWith("sub:")) {
        const id = `${p.type}:${name}`;
        const open = (this._subOpen ||= new Set()).has(id);
        return html`<details class="sub psub" ?open=${open} @toggle=${(e) => {
          if (e.target !== e.currentTarget || e.target.open === this._subOpen.has(id)) return;
          if (e.target.open) { for (const k of [...this._subOpen]) if (k.startsWith(`${p.type}:`)) this._subOpen.delete(k); this._subOpen.add(id); }
          else this._subOpen.delete(id);
          this.requestUpdate();
        }}>
          <summary><ha-icon icon=${f[0]?.subIcon || "mdi:weather-sunset"}></ha-icon><span>${name}</span>${dot ? html`<i class="chg" title="Has changed settings"></i>` : nothing}</summary>
          ${open ? html`<div class="psub-body">${form(f)}</div>` : nothing}
        </details>`;
      }
      return flat ? this._flat(p, name, form(f), dot) : html`<div class="grp">${name}${dot ? html`<i class="chg" title="Has changed settings"></i>` : nothing}</div>${form(f)}`;
    });
  }

  // Roughly how far the map reaches at its zoom: from the centre (your home) to
  // the panel's sides, for the panel's width on the Screen guide size (or 450 px).
  _zoomHint(p, f) {
    const z = Number(p.zoom ?? f.default ?? 7);
    const lat = Number(p.latitude ?? this.hass?.config?.latitude ?? 40);
    const [sw] = String(this._config.layout_screen || "").split("x").map(Number);
    const span = Number(p.span ?? panelMeta(p)?.span ?? 6);
    const w = sw > 0 ? Math.max(200, ((sw - 13 * 12) / 12) * span + (span - 1) * 12 - 32) : 450;
    const across = ((156543.03 * Math.cos((lat * Math.PI) / 180)) / 2 ** z) * w; // metres
    const km = this.hass?.config?.unit_system?.length === "km";
    const d = (m) => { const v = km ? m / 1000 : m / 1609.344; return `${v < 1 ? v.toFixed(1) : v < 10 ? v.toFixed(1).replace(/\.0$/, "") : Math.round(v)} ${km ? "km" : "mi"}`; };
    const note = p.type === "rainviewer" ? (z > 10 ? " Radar is about 0.6 mi (1 km) per pixel, so beyond zoom 10 it shows as large blocks." : "")
      : z >= 11 ? " 11 is as close as Windy goes." : "";
    return `About ${d(across / 2)} from your home to the panel's sides (${d(across)} across, for a ${Math.round(w)} px wide panel).${note}`;
  }

  // Panel View drop-down (top of every panel's settings that can collapse).
  _panelView(p, update) {
    const m = panelMeta(p);
    const opts = viewOptions(p, { ...this._config, screen_fit: fitMode(this._config) }, canCollapseType(p.type) && !m?.bare);
    if (opts.length < 2) return nothing;
    const cur = readView(p, this._config);
    const id = `pv-${p.type}`;
    return html`<div class="pview fld"><div class="frow"><label for=${id}>Panel View</label>
      <select id=${id} class="sel" @change=${(e) => update(writeView(p, e.target.value, this._config))}>
        ${opts.map(([v, l]) => html`<option value=${v} ?selected=${v === cur}>${l}</option>`)}
      </select></div>
      <div class="fhelp">How the panel starts → what a tap on its title or tiles does.${viewKind(cur) === "title" && p.show_title === false ? " It needs its title shown to collapse." : ""}</div>
    </div>`;
  }

  _panelBody(p, key, updatePanel, nested) {
    const m0 = panelMeta(p);
    // Scroll needs room: picking it raises a panel below one row to 1.
    const update = (np, extra) => {
      if (np?.overflow === "scroll" && !nested && !(Number(np.rows ?? m0?.rows ?? 0) >= 1)) np = { ...np, rows: 1 };
      return updatePanel(np, extra);
    };
    // Spacing sliders (some panels) live with the other sizes.
    // Spacing and size sliders that belong with Size and Scaling (the hero's own
    // Auto scale sliders stay in its group).
    const SPACING = ["content_width", "content_height", ...(["daily", "hourly", "forecast", "sky_tracker"].includes(p.type) ? ["text_scale", "icon_scale", "chart_scale", "bar_scale", "arc_scale"] : []), ...(p.type === "hero" ? ["text_scale", "icon_scale_all"] : [])];
    const spacing = (m0.schema || []).filter((f) => SPACING.includes(f.name)).map((f) => ({ ...f, section: "Size and Scaling" }));
    let m = spacing.length ? { ...m0, schema: m0.schema.filter((f) => !SPACING.includes(f.name)) } : m0;
    // Map zoom: say roughly how much ground it shows in this panel.
    if (["rainviewer", "windy_map"].includes(p.type) && m.schema) m = { ...m, schema: m.schema.map((f) => (f.name === "zoom" ? { ...f, helper: this._zoomHint(p, f) } : f)) };
    const defs = nested ? { show_title: TITLE_WHEN_SET.has(p.type) ? !!p.title : true } : panelDefaults(p);
    let common = nested ? STACK_CHILD_SCHEMA : COMMON_SCHEMA;
    if (p.type === "hero") common = common.filter((f) => !["icon", "display", "in_bar"].includes(f.name));
    // Panels without a title header can't fold down to it.
    if (!canCollapseType(p.type)) common = common.filter((f) => f.section !== "Collapse");
    // Panel View: the drop-down at the top replaces the view settings; the rest
    // (what the collapsed bar or the tiles show) appear only for the views they belong to.
    common = common.filter((f) => !VIEW_KEYS.includes(f.name)).map((f) => {
      if (f.section !== "Collapse") return f;
      const kinds = ["compact_expand", "compact_icon", "compact_title"].includes(f.name) ? ["tiles"]
        : ["show_collapse_hint", "collapse_hint", "collapsed_info", "collapsed_entity", "collapsed_label"].includes(f.name) ? ["title"] : ["title", "tiles"];
      const orig = f.when;
      return { ...f, section: "Collapsed View", when: (d) => {
        const k = viewKind(readView(d, this._config));
        if (!kinds.includes(k)) return false;
        return typeof orig !== "function" || orig({ ...d, collapsible: true, compact: k === "tiles", collapsed_view: k === "tiles" ? "compact" : "minimal" });
      } };
    });
    // "Card default" choices say what the card's setting currently is.
    const C = this._config, strictish = C.layout === "fullscreen" && ["strict", "scale"].includes(fitMode(C));
    const DEF = {
      collapsed_view: () => (C.collapsed_view === "compact" ? "Compact" : "Minimal"),
      collapsed_open: () => ({ inplace: "In place", overlay: "Over the other panels", popup: "As a pop-up" })[C.collapsed_open] || (C.layout === "fullscreen" || fitMode(C) === "scale" ? "Automatic: over the other panels" : "Automatic: in place"),
      collapse_title_tap: () => (C.collapse_title_tap === false ? "Off" : "On"),
      show_collapse_hint: () => (C.show_collapse_hint ? "Show" : "Hide"),
      collapsed_info: () => (C.collapsed_info === "off" ? "None" : "The panel's summary"),
      overflow: () => (strictish || C.panel_overflow === "scroll" ? "Scroll" : "Grow"),
    };
    common = common.map((f) => {
      const opts = f.selector?.select?.options;
      if (!DEF[f.name] || !opts?.some((o) => o.value === "default")) return f;
      return { ...f, selector: { select: { ...f.selector.select, options: opts.map((o) => (o.value === "default" ? { ...o, label: `Card default — ${DEF[f.name]()}` } : o)) } } };
    });
    // Tiles view only where the panel has one.
    if (!COMPACT_TYPES.has(p.type)) common = common.filter((f) => !["collapsed_view", "compact_expand", "compact_title", "compact_icon", "compact"].includes(f.name));
    // Panels without a header have no title options.
    if (NO_TITLE.has(p.type)) common = common.filter((f) => !["show_title", "title", "show_icon", "icon"].includes(f.name) || (p.type !== "clock" && f.name === "title"));
    const isGraph = ["graph", "temp_humidity", "uv_solar", "statistics"].includes(p.type);
    // Reset keeps the panel's type, place and size; everything else returns to defaults.
    const KEEP = ["type", "span", "rows", "display", "in_bar", "tile_background", "tile_shadow", "tile_border", "tile_glow", "show", "id", "span_medium", "span_narrow", "rows_compact", "grow", "min_width",
      ...(p.type === "metric" ? ["metric"] : []), ...(p.type === "statistics" ? ["preset"] : []), ...(p.type === "stack" ? ["panels", "direction"] : [])];
    const customized = Object.keys(p).some((k) => !KEEP.includes(k));
    const reset = () => update(Object.fromEntries(Object.entries(p).filter(([k]) => KEEP.includes(k))));
    return html`<div class="pbody">
      <div class="resetbar">
        ${p.type === "stack" && !nested && (p.panels || []).length ? html`<button class="btn sm ghost" title="Put this stack's panels straight on the grid, in the stack's place, and remove the stack"
          @click=${() => this._breakStack(key)}><ha-icon icon="mdi:arrow-split-horizontal"></ha-icon>Break apart</button>` : nothing}
        <button class="btn sm ghost" ?disabled=${!customized} title="Keeps the panel's type, position and size" @click=${() => { this._flexEds.clear(); reset(); }}>
          <ha-icon icon="mdi:restore"></ha-icon>Reset to default</button>
      </div>
      ${PANEL_PRESETS[p.type] && !nested ? html`<div class="presets"><span class="fhelp">Presets</span>${PANEL_PRESETS[p.type].map(([name, patch]) => html`<button class="btn sm ghost" @click=${() => {
        const np = { ...p };
        for (const [k, v] of Object.entries(patch)) { if (v === null) delete np[k]; else np[k] = v; }
        this._flexEds.clear();
        update(np);
      }}>${name}</button>`)}</div>` : nothing}
      ${this._panelView(p, update)}
      ${isGraph
        ? html`<div class="grp first">Series</div>
            <wsfc-series-editor .hass=${this.hass} .panel=${p} .station=${this._station} @panel-changed=${(e) => update(e.detail.panel)}></wsfc-series-editor>`
        : nothing}
      ${this._sections(p, spacing.length ? (() => { const at = common.findIndex((f) => f.name === "content_scale"); const c = common.slice(); c.splice(at < 0 ? c.length : at + 1, 0, ...spacing); return c; })() : common, defs, update, "Size and Scaling")}
      ${m.groups
        // Grouped panels (e.g. Wind): one options section, each group a boxed sub-panel inside.
        ? this._flat(p, `${m.label} options`, m.groups.map(([title, f, icon], i) => this._sections(p, i === 0 ? f : f.map((x) => ({ ...x, sub: title, subIcon: icon })), {}, update, title, false)))
        : m.schema.length
          ? this._sections(p, m.schema, {}, update, `${m.label} options`, true, `${m.label} options`)
          : nothing}
      ${m.flex
        ? html`${p.type === "sky_tracker" ? html`<div class="grp">Arc & sky details</div>` : nothing}
            ${p.type === "sky_tracker" ? html`<p class="hint">Fine-tune the arc (Sun Position) and the sky (Sky Bar): heights, colors, labels, ticks and the forecast row. Layers, time window and moon are set above and override the same options here.</p>` : nothing}
            ${this._flexEditor(key, p, update)}`
        : nothing}
    </div>`;
  }

  static styles = [fieldStyles, css`
    :host {
      display: block;
      /* --ltek-* editor chrome tokens: copied verbatim from CARD_DESIGN_SYSTEM.md §1. */
      --ltek-fs-panel-title: 16px;
      --ltek-fs-header: 15px;
      --ltek-fs-group: 14px;
      --ltek-fs-label: 13px;
      --ltek-fs-body: 12px;
      --ltek-fs-small: 11px;
      --ltek-fs-tiny: 10px;
      --ltek-fw-normal: 400;
      --ltek-fw-medium: 500;
      --ltek-fw-semibold: 600;
      --ltek-fw-bold: 700;
      --ltek-c-text: var(--primary-text-color, #e1e1e1);
      --ltek-c-label: #ccc;
      --ltek-c-muted: #888;
      --ltek-c-accent: var(--primary-color, #2196F3);
      --ltek-c-accent-fade: rgba(var(--rgb-primary-color,33,150,243),0.12);
      --ltek-c-accent-fade-soft: rgba(var(--rgb-primary-color,33,150,243),0.08);
      --ltek-c-error-fade: rgba(244,67,54,0.15);
      --ltek-c-error: var(--error-color, #f44336);
      --ltek-c-success: var(--success-color, #4caf50);
      --ltek-c-warning: var(--warning-color, #ffb300);
      --ltek-c-info: var(--info-color, #2196F3);
      --ltek-c-accent-lib: #7fd18a;
      --ltek-c-on-accent: #fff;
      --ltek-c-icon: #aaa;
      --ltek-c-icon-hover: #fff;
      --ltek-c-surface: rgba(255,255,255,0.015);
      --ltek-c-surface-raised: rgba(255,255,255,0.02);
      --ltek-c-panel-border: #3a3a3a;
      --ltek-c-border: #444;
      --ltek-c-border-soft: #333;
      --ltek-r-panel: 12px;
      --ltek-r-card: 10px;
      --ltek-r-md: 8px;
      --ltek-r-ctrl: 6px;
      --ltek-sp-1: 4px;  --ltek-sp-2: 6px;  --ltek-sp-3: 8px;
      --ltek-sp-4: 10px; --ltek-sp-5: 12px; --ltek-sp-6: 16px;
      --ltek-ctrl-pad: 6px 10px;
      --ltek-icon-sm: 16px;
      --ltek-icon-lg: 20px;
      --ltek-slider-val-w: 44px;
    }
    .ed { display: flex; flex-direction: column; gap: var(--ltek-sp-3); color: var(--ltek-c-text); font-size: var(--ltek-fs-body); }
    .hdr { display: flex; align-items: baseline; gap: var(--ltek-sp-3); flex-wrap: wrap; padding: 0 var(--ltek-sp-1); }
    .hdr .name { font-size: var(--ltek-fs-header); font-weight: var(--ltek-fw-bold); }
    .hdr .ver { font-size: var(--ltek-fs-small); color: var(--ltek-c-muted); }
    details.panel { border: 1px solid var(--ltek-c-panel-border); border-radius: var(--ltek-r-panel); background: var(--ltek-c-surface); }
    details.panel[open] { border-color: var(--ltek-c-accent); }
    summary { display: flex; align-items: center; gap: var(--ltek-sp-3); padding: var(--ltek-sp-5) var(--ltek-sp-6); cursor: pointer; font-size: var(--ltek-fs-panel-title); font-weight: var(--ltek-fw-semibold); list-style: none; }
    summary::-webkit-details-marker { display: none; }
    summary ha-icon { --mdc-icon-size: var(--ltek-icon-lg); color: var(--ltek-c-accent); }
    .body { padding: 0 var(--ltek-sp-5) var(--ltek-sp-5); display: flex; flex-direction: column; gap: var(--ltek-sp-3); }
    .agrp + .agrp { margin-top: var(--ltek-sp-4, 16px); }
    .bgprev-btn { margin-left: auto; border: 0; background: transparent; cursor: pointer; padding: 4px; border-radius: 50%; line-height: 0; color: var(--secondary-text-color); }
    .bgprev-btn ha-icon { --mdc-icon-size: 20px; }
    .bgprev-btn:hover { background: rgba(127, 127, 127, 0.18); }
    .bgprev-btn.on { color: var(--ltek-c-accent); background: color-mix(in srgb, var(--ltek-c-accent) 15%, transparent); }
    .bgprev-btn:focus-visible { outline: 2px solid var(--ltek-c-accent); outline-offset: 2px; }
    .bgprev { margin: 0 0 var(--ltek-sp-4, 16px); display: grid; gap: var(--ltek-sp-2, 8px); }
    .agrp-t { font-size: var(--ltek-fs-small, 12px); font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; color: var(--ltek-c-accent); margin: 0 0 var(--ltek-sp-2, 8px); padding-bottom: 4px; border-bottom: 1px solid var(--divider-color, rgba(127,127,127,.25)); }
    .hint { margin: 0; color: var(--ltek-c-muted); font-size: var(--ltek-fs-small); line-height: 1.4; }
    .rows { display: flex; flex-direction: column; gap: var(--ltek-sp-2); }
    .row { border: 1px solid var(--ltek-c-border-soft); border-radius: var(--ltek-r-card); background: var(--ltek-c-surface-raised); }
    .row.open { border-color: var(--ltek-c-accent); }
    .row.dim .txt, .row.dim .lead { opacity: 0.5; }
    .line { display: flex; align-items: center; gap: var(--ltek-sp-1); padding: var(--ltek-sp-2) var(--ltek-sp-3); }
    .lead { --mdc-icon-size: var(--ltek-icon-lg); color: var(--ltek-c-text); margin-right: var(--ltek-sp-2); }
    .txt { flex: 1; min-width: 0; }
    .txt .n { font-size: var(--ltek-fs-label); font-weight: var(--ltek-fw-medium); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .txt .s { font-size: var(--ltek-fs-small); color: var(--ltek-c-muted); }
    .ib { border: 0; background: transparent; color: var(--ltek-c-icon); cursor: pointer; padding: var(--ltek-sp-1); border-radius: var(--ltek-r-ctrl); line-height: 0; }
    .ib:hover:not([disabled]) { color: var(--ltek-c-icon-hover); background: var(--ltek-c-accent-fade-soft); }
    .ib.del:hover { color: var(--ltek-c-error); background: var(--ltek-c-error-fade); }
    .ib[disabled] { opacity: 0.3; cursor: default; }
    .ib ha-icon { --mdc-icon-size: var(--ltek-icon-sm); }
    .pbody { padding: 0 var(--ltek-sp-4) var(--ltek-sp-4); display: flex; flex-direction: column; gap: var(--ltek-sp-3); }
    .resetbar { display: flex; justify-content: flex-end; }
    .btn[disabled] { opacity: 0.4; cursor: default; }
    .grp.first { margin-top: 0; border-top: 0; padding-top: 0; }
    /* Group subtitle (design system §2): theme accent, mixed case, group size, semibold, thin divider. */
    .grp { font-size: var(--ltek-fs-group); font-weight: var(--ltek-fw-semibold); color: var(--accent-color, var(--ltek-c-accent)); margin-top: var(--ltek-sp-3); border-top: 1px solid var(--ltek-c-border-soft); padding-top: var(--ltek-sp-3); }
    .resetbar + .grp { margin-top: 0; border-top: 0; padding-top: 0; }
    .add { display: flex; gap: var(--ltek-sp-3); align-items: center; }
    .sel { flex: 1; font: inherit; font-size: var(--ltek-fs-label); padding: var(--ltek-ctrl-pad); border-radius: var(--ltek-r-ctrl); border: 1px solid var(--ltek-c-border); background: var(--card-background-color, #1c1c1c); color: var(--ltek-c-text); }
    .btn { display: inline-flex; align-items: center; gap: var(--ltek-sp-2); font: inherit; font-size: var(--ltek-fs-label); padding: var(--ltek-ctrl-pad); border-radius: var(--ltek-r-ctrl); border: 0; background: var(--ltek-c-accent); color: var(--ltek-c-on-accent); cursor: pointer; }
    .btn ha-icon { --mdc-icon-size: var(--ltek-icon-sm); }
    details.sub { border: 1px solid var(--ltek-c-border-soft); border-radius: var(--ltek-r-card); }
    details.sub > summary { font-size: var(--ltek-fs-group); padding: var(--ltek-sp-3) var(--ltek-sp-4); gap: var(--ltek-sp-3); }
    details.sub > summary ha-icon { --mdc-icon-size: var(--ltek-icon-sm); }
    details.sub > summary .cnt { margin-left: auto; font-size: var(--ltek-fs-small); font-weight: var(--ltek-fw-normal); color: var(--ltek-c-muted); }
    details.sub > :not(summary) { margin: 0 var(--ltek-sp-4) var(--ltek-sp-4); }
    /* A panel's own sub-panels (e.g. Sun & moon facts), styled like the
       Weather Flex sub-panels next to them: no indent, hairline card, bold
       title, accent icon, chevron on the right. */
    .hdr .io { margin-left: auto; display: inline-flex; gap: 6px; }
    .live { display: flex; align-items: center; gap: var(--ltek-sp-2, 8px); margin: 0 0 var(--ltek-sp-3, 12px); padding: 6px 10px; border-radius: var(--ltek-r-card, 12px);
      border: 1px solid var(--ltek-c-border-soft); cursor: pointer; font-size: var(--ltek-fs-label, 14px); }
    .live input { accent-color: var(--ltek-c-accent); width: 16px; height: 16px; margin: 0; }
    .live ha-icon { --mdc-icon-size: 18px; color: var(--ltek-c-accent); }
    .live .live-hint { margin-left: auto; color: var(--ltek-c-muted); font-size: var(--ltek-fs-small, 12px); }
    .guidebar { margin: 0 0 var(--ltek-sp-3); }
    /* Flat expandable settings sections (one per settings group of a panel). */
    .findbar { display: flex; align-items: center; gap: var(--ltek-sp-3); margin: 0 0 var(--ltek-sp-3); }
    .findbar ha-icon { --mdc-icon-size: 20px; color: var(--ltek-c-muted); }
    .findbar .find { flex: 1; min-width: 0; }
    .onlychg { display: inline-flex; gap: 6px; align-items: center; font-size: var(--ltek-fs-label); color: var(--ltek-c-label); white-space: nowrap; cursor: pointer; }
    .finds { display: flex; flex-direction: column; gap: 2px; margin: 0 0 var(--ltek-sp-4); max-height: 320px; overflow: auto; border: 1px solid var(--accent-color, var(--ltek-c-accent)); border-radius: var(--ltek-r-ctrl); padding: 4px; }
    .find-hit { display: flex; flex-direction: column; align-items: flex-start; gap: 1px; text-align: left; padding: 6px 8px; border: 0; border-radius: 6px; background: transparent; color: inherit; font: inherit; cursor: pointer; }
    .find-hit:hover, .find-hit:focus-visible { background: var(--ltek-c-accent-fade); outline: none; }
    .find-hit b { font-size: var(--ltek-fs-label); font-weight: var(--ltek-fw-semibold); }
    .find-hit span { font-size: var(--ltek-fs-small); color: var(--ltek-c-muted); }
    .flash { animation: wsfc-flash 1.6s ease; border-radius: 6px; }
    @keyframes wsfc-flash { 0%, 60% { background: var(--ltek-c-accent-fade); box-shadow: 0 0 0 2px var(--ltek-c-accent); } 100% { background: transparent; box-shadow: none; } }
    .chg { display: inline-block; width: 7px; height: 7px; border-radius: 50%; margin-left: 8px; vertical-align: middle; background: var(--warning-color, #ffa600); flex: 0 0 auto; }
    .pview { margin: 0 0 var(--ltek-sp-3, 12px); padding: var(--ltek-sp-2, 8px) var(--ltek-sp-3, 12px); border: 1px solid var(--ltek-c-accent, var(--primary-color)); border-radius: var(--ltek-radius, 10px); }
    .pview label { font-weight: 600; color: var(--ltek-c-accent, var(--primary-color)); }
    .csrc { margin: 0 0 var(--ltek-sp-3, 12px); }
    .csrc table { width: 100%; border-collapse: collapse; margin-top: 6px; font-size: var(--ltek-fs-small, 13px); }
    .csrc td { padding: 5px 6px 5px 0; vertical-align: top; border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2)); }
    .csrc td:first-child { width: 32%; }
    .csrc td:last-child { width: 1%; white-space: nowrap; text-align: right; }
    .asrc-how.listed { color: var(--ltek-c-accent, var(--primary-color)); background: color-mix(in srgb, var(--ltek-c-accent, var(--primary-color)) 14%, transparent); }
    .asrc-how.auto { color: var(--success-color, #43a047); background: color-mix(in srgb, var(--success-color, #43a047) 14%, transparent); }
    .asrc-how.web, .asrc-how.key { color: var(--secondary-text-color); background: rgba(127, 127, 127, 0.14); }
    .asrc { display: grid; gap: var(--ltek-sp-3, 12px); margin: var(--ltek-sp-2, 8px) 0; }
    .asrc-g { border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3)); border-radius: var(--ltek-radius, 10px); padding: var(--ltek-sp-2, 8px) var(--ltek-sp-3, 12px); }
    .asrc-g.off { opacity: 0.55; }
    .asrc-t { font-weight: 600; margin-bottom: 2px; }
    .asrc-off { font-weight: 400; color: var(--secondary-text-color); }
    .asrc table { width: 100%; border-collapse: collapse; margin-top: 6px; font-size: var(--ltek-fs-small, 13px); }
    .asrc td { padding: 4px 6px 4px 0; vertical-align: top; border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2)); }
    .asrc td:first-child { width: 34%; color: var(--secondary-text-color); }
    .asrc td:last-child { width: 1%; white-space: nowrap; text-align: right; }
    .asrc-e { display: block; }
    .asrc-id { display: block; font-size: 11px; color: var(--secondary-text-color); word-break: break-all; }
    .asrc-how { display: inline-flex; align-items: center; gap: 3px; font-size: 12px; padding: 1px 8px; border-radius: 999px; }
    .asrc-how ha-icon { --mdc-icon-size: 14px; }
    .asrc-how.found { color: var(--success-color, #43a047); background: color-mix(in srgb, var(--success-color, #43a047) 14%, transparent); }
    .asrc-how.chosen { color: var(--ltek-c-accent, var(--primary-color)); background: color-mix(in srgb, var(--ltek-c-accent, var(--primary-color)) 14%, transparent); }
    .asrc-how.missing { color: var(--warning-color, #ffa600); background: color-mix(in srgb, var(--warning-color, #ffa600) 14%, transparent); }
    .presets { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin: 0 0 var(--ltek-sp-3); }
    .convert { display: flex; gap: var(--ltek-sp-3); align-items: center; flex-wrap: wrap; margin: var(--ltek-sp-2) 0 var(--ltek-sp-4); }
    details.flat { border: 1px solid transparent; border-top-color: var(--ltek-c-border-soft); border-radius: 0; }
    details.flat + details.flat { margin-top: 0; }
    details.flat[open] { border-color: var(--accent-color, var(--ltek-c-accent)); border-radius: var(--ltek-r-ctrl); margin: 6px 0; }
    details.flat[open] + details.flat { border-top-color: transparent; }
    details.flat > summary { list-style: none; cursor: pointer; user-select: none; display: flex; align-items: center; gap: 8px; padding: var(--ltek-sp-3) var(--ltek-sp-3);
      font-size: var(--ltek-fs-label); font-weight: var(--ltek-fw-semibold); text-transform: uppercase; letter-spacing: 0.04em; color: var(--ltek-c-accent); }
    details.flat > summary::-webkit-details-marker { display: none; }
    details.flat > summary::after { content: ""; margin-left: auto; width: 8px; height: 8px; border-right: 2px solid var(--ltek-c-accent); border-bottom: 2px solid var(--ltek-c-accent); transform: rotate(45deg); transition: transform 0.2s ease; }
    details.flat[open] > summary::after { transform: rotate(-135deg); }
    details.flat > summary:focus-visible { outline: 2px solid var(--ltek-c-accent); outline-offset: -2px; }
    details.flat > .flat-body { padding: 0 var(--ltek-sp-4) var(--ltek-sp-4); }
    details.flat > .flat-body > .grp:first-child { margin-top: 0; border-top: 0; padding-top: 0; }
    details.psub { margin: var(--ltek-sp-3) 0 8px; border: 1px solid #3a3a3a; border-radius: 12px; background: rgba(255,255,255,0.015); }
    details.psub > summary { list-style: none; cursor: pointer; user-select: none; padding: 10px 14px; display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 700; color: var(--primary-text-color, #e1e1e1); }
    details.psub > summary::-webkit-details-marker { display: none; }
    details.psub > summary ha-icon { --mdc-icon-size: 20px; color: var(--primary-color, #2196F3); flex-shrink: 0; }
    details.psub > summary::after { content: ""; margin-left: auto; width: 10px; height: 10px; border-right: 2px solid #999; border-bottom: 2px solid #999; transform: rotate(45deg); transition: transform 0.2s ease; }
    details.psub[open] > summary::after { transform: rotate(-135deg); }
    details.psub > .psub-body { margin: 0 14px 12px; }
    .map .h { font-size: var(--ltek-fs-tiny); text-transform: uppercase; letter-spacing: 0.04em; color: var(--ltek-c-muted); }
    .map .i { color: var(--ltek-c-accent); white-space: nowrap; }
    .map { display: grid; grid-template-columns: auto minmax(0, 1fr) auto auto; gap: 2px var(--ltek-sp-4); font-size: var(--ltek-fs-small); align-items: baseline; }
    .map .k { color: var(--ltek-c-label); }
    .map .e { font-family: monospace; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .map .e.none { color: var(--ltek-c-muted); font-family: inherit; font-style: italic; }
    .map .v { color: var(--ltek-c-muted); white-space: nowrap; }
    .row-inline { display: flex; align-items: center; gap: var(--ltek-sp-4); font-size: var(--ltek-fs-label); }
    .btnbar { display: flex; gap: var(--ltek-sp-3); }
    .btn.sm { padding: 3px 12px; font-size: var(--ltek-fs-body); }
    .btn.ghost { background: transparent; border: 1px solid var(--ltek-c-border); color: var(--ltek-c-text); }
    .checks { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 2px var(--ltek-sp-4); }
    .chk { display: flex; align-items: center; gap: var(--ltek-sp-2); font-size: var(--ltek-fs-label); padding: 3px 0; cursor: pointer; min-width: 0; }
    .chk span:not(.tag) { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .chk ha-icon { --mdc-icon-size: var(--ltek-icon-sm); color: var(--ltek-c-icon); flex: 0 0 auto; }
    .chk.nested { padding-left: var(--ltek-sp-6, 24px); }
    .presets .tag { font-size: var(--ltek-fs-tiny); font-weight: var(--ltek-fw-bold); text-transform: uppercase; color: var(--warning-color, #ffa600); border: 1px solid currentColor; border-radius: 4px; padding: 1px 5px; align-self: center; }
    .chk .tag { font-size: var(--ltek-fs-tiny); color: var(--ltek-c-muted); white-space: nowrap; }
    /* A stack's panels, indented under its row. */
    .kids { margin: 0 var(--ltek-sp-2) var(--ltek-sp-2) var(--ltek-sp-6, 24px); padding-left: var(--ltek-sp-3); border-left: 2px solid var(--ltek-c-accent); display: flex; flex-direction: column; gap: var(--ltek-sp-2); }
    .nest { border-left: 2px solid var(--ltek-c-border); padding-left: var(--ltek-sp-3); display: flex; flex-direction: column; gap: var(--ltek-sp-3); }
    .flexed { }
  `];
}

customElements.get("weather-station-flex-card-editor") || customElements.define("weather-station-flex-card-editor", WeatherStationFlexCardEditor);

// For tests.
globalThis.__wsfcEditorHelpers = { stackWithNext, unstack, moveIntoStack };
// For scripts/gen-config-doc.mjs (docs/CONFIGURATION.md is generated from these).
globalThis.__wsfcPanelView = { viewOptions, readView, writeView, viewKind };
globalThis.__wsfcSchemas = { STATION_FIELDS, BACKGROUND_GROUPS, APPEARANCE_GROUPS, ALERTS_GROUPS, RESET_ACTIONS, LAYOUT_GROUPS, PANEL_GROUPS, GENERAL_DEFAULTS, REMEMBER, LABELS, PANEL_TYPES, COMMON_SCHEMA, STACK_CHILD_SCHEMA };
