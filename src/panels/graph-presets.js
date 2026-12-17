// Series of the preset graphs (Temp & Humidity, UV & Solar): data only, so the
// editor can read it without loading the graph panel (and Chart.js).
export const PRESET_SERIES = {
  temp_humidity: [
    { metric: "temperature" },
    { metric: "dew_point", style: "dashed" },
    { metric: "humidity", axis: "right", style: "area", color: "#42a5f5" },
  ],
  uv_solar: [
    { metric: "uv_index", style: "area", color: "#ffa726" },
    { metric: "solar_radiation", axis: "right", color: "#ffd54f" },
  ],
  graph: [{ metric: "temperature" }],
};
