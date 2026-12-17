// Panel code loaded on demand: each panel type's file is fetched the first time a
// dashboard shows that type (the hero, forecasts and Sky Tracker are in the card
// itself). Elements made before their code arrives upgrade when it does.
//   ensurePanel(tag)       -> Promise when it has to load, else null
//   loadPanels([tags])     -> Promise: every (or the given) panel type loaded
//   ensureForecastChart()  -> the forecast chart (Chart.js), for chart forecasts
const BY_TAG = {
  "wsfc-panel-air-quality": () => import("../panels/air-quality.js"),
  "wsfc-panel-astronomy": () => import("../panels/astronomy.js"),
  "wsfc-panel-clock": () => import("../panels/clock.js"),
  "wsfc-panel-garden": () => import("../panels/garden.js"),
  "wsfc-panel-graph": () => import("../panels/graph.js"),
  "wsfc-panel-temp-humidity": () => import("../panels/graph.js"),
  "wsfc-panel-uv-solar": () => import("../panels/graph.js"),
  "wsfc-panel-health": () => import("../panels/health.js"),
  "wsfc-panel-bulletin": () => import("../panels/info.js"),
  "wsfc-panel-day": () => import("../panels/info.js"),
  "wsfc-panel-heading": () => import("../panels/info.js"),
  "wsfc-panel-card": () => import("../panels/info.js"),
  "wsfc-panel-lightning": () => import("../panels/lightning.js"),
  "wsfc-panel-metric": () => import("../panels/metric.js"),
  "wsfc-panel-pollen": () => import("../panels/pollen.js"),
  "wsfc-panel-rain": () => import("../panels/rain.js"),
  "wsfc-panel-rainviewer": () => import("../panels/rainviewer.js"),
  "wsfc-panel-records": () => import("../panels/records.js"),
  "wsfc-panel-stack": () => import("../panels/stack.js"),
  "wsfc-panel-statistics": () => import("../panels/statistics.js"),
  "wsfc-panel-moon": () => import("../panels/sun-moon.js"),
  "wsfc-panel-sunlight": () => import("../panels/sunlight.js"),
  "wsfc-panel-vpd": () => import("../panels/watch.js"),
  "wsfc-panel-frost-watch": () => import("../panels/watch.js"),
  "wsfc-panel-wind": () => import("../panels/wind.js"),
  "wsfc-panel-windy-map": () => import("../panels/windy-map.js"),
};
export const LAZY_TAGS = Object.keys(BY_TAG);

const pending = new Map();
export function ensurePanel(tag) {
  if (!tag || customElements.get(tag) || !BY_TAG[tag]) return null;
  if (!pending.has(tag)) {
    const p = BY_TAG[tag]().then(() => customElements.whenDefined(tag)).catch((e) => {
      pending.delete(tag); // try again next time
      console.error(`weather-station-flex-card: could not load the ${tag} panel (update every file of the card together)`, e);
    });
    pending.set(tag, p);
  }
  return pending.get(tag);
}

export function loadPanels(tags) {
  const list = (tags || LAZY_TAGS).map((t) => ensurePanel(t));
  if (!tags) list.push(ensureForecastChart());
  return Promise.all(list.filter(Boolean));
}

// The vendored forecast chart (and Chart.js with it), only for forecasts shown as charts.
let chart;
export function ensureForecastChart() {
  if (customElements.get("wsfc-forecast-chart")) return null;
  chart ||= import("../../vendor/weather-forecast-card/src/components/wfc-forecast-chart").catch((e) => {
    chart = null;
    console.error("weather-station-flex-card: could not load the forecast chart", e);
  });
  return chart;
}

/** A Weather Flex config that shows a forecast (hourly or daily section). */
export function showsForecast(cfg) {
  const w = cfg?.wfc || {};
  const order = Array.isArray(w.order) ? w.order : [];
  return ["hourly", "daily"].some((k) => w[k]?.show !== false && (order.includes(k) || w[k]?.show === true));
}
