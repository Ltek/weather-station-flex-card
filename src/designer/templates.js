// Templates for the designer: a starting layout and look. Applying one keeps
// the card's weather entity and Weather Sources.
export const TEMPLATES = [
  {
    id: "fullscreen",
    name: "Full-screen dashboard",
    icon: "mdi:monitor-dashboard",
    about: "A whole view on a wall tablet or a monitor: hero, sensors, forecast chart, sun and moon, wind and maps over the animated background. Designed at 1280×800.",
    config: {
      "layout": "fullscreen",
      "layout_screen": "1280x800",
      "background": "animated",
      "anim_low_power": true,
      "panel_shadow": "medium",
      "panel_radius": 14,
      "panel_bar": false,
      "collapsed_view": "compact",
      "open_icon_small": "open-in-new",
      "collapsed_icon_color": "var(--primary-color)",
      "collapsed_text_color": "var(--primary-color)",
      "anim_fog": 140,
      "fog_density": 70,
      "anim_wind": 125,
      "anim_rain": 45,
      "condition_source": "station",
      "lightning_bolts": 90,
      "lightning_interval": 2,
      "screen_fit": "scale",
      "panel_fill": true,
      "layout_guide": "frame",
      "text_contrast": "auto",
      "panel_glow_size": 8,
      "panel_glow_color": "var(--primary-color)",
      "icon_size": 30,
      "panels": [
        {
          "type": "hero",
          "span": 8,
          "rows": 1,
          "auto_scale": true,
          "main_temperature": "feels_like",
          "date_scale": 120,
          "secondary_scale": 125,
          "tile_glow": false,
          "tile_border": false,
          "tile_shadow": false,
          "flex": {
            "wfc": {
              "current": {
                "clock_format": "12",
                "clock_date_format": "weekday_long"
              },
              "details": {
                "chips": false,
                "items": [
                  {
                    "key": "apparent_temperature",
                    "show": false
                  },
                  {
                    "key": "cloud_coverage",
                    "show": false
                  },
                  {
                    "key": "humidity",
                    "show": false
                  },
                  {
                    "key": "dew_point",
                    "show": false
                  },
                  {
                    "key": "wind_speed",
                    "show": false
                  },
                  {
                    "key": "pressure",
                    "show": false
                  },
                  {
                    "key": "uv_index",
                    "show": false
                  },
                  {
                    "key": "visibility",
                    "show": false
                  },
                  {
                    "key": "ozone",
                    "show": false
                  },
                  {
                    "key": "sunrise",
                    "show": false
                  },
                  {
                    "key": "sunset",
                    "show": false
                  }
                ]
              }
            },
            "current": {
              "temperature_precision": 0
            }
          },
          "x": 0,
          "y": 0,
          "show_facts": true,
          "facts": [
            "dawn",
            "dusk",
            "day_length",
            "visible_light",
            "moon_phase",
            "moon_illumination",
            "next_full",
            "next_new"
          ]
        },
        {
          "type": "stack",
          "direction": "vertical",
          "span": 4,
          "rows": 1,
          "merge_tiles": true,
          "panels": [
            {
              "type": "air_quality",
              "compact": true,
              "layout": "tiles",
              "show_scale": false,
              "show_location": false,
              "show_source": false,
              "compact_icon": false,
              "compact_title": false
            },
            {
              "type": "pollen",
              "compact": true,
              "hide_when_off_season": true,
              "hide_when_none": true,
              "compact_icon": false,
              "compact_title": false
            },
            {
              "type": "lightning",
              "compact": true,
              "hide_when_zero": true,
              "show_battery": false,
              "show_note": false,
              "compact_icon": false,
              "compact_title": false
            },
            {
              "type": "uv_solar",
              "compact": true,
              "colors": {
                "uv_index": "#24deff"
              },
              "compact_icon": false,
              "compact_title": false
            }
          ],
          "x": 8,
          "y": 0
        },
        {
          "type": "daily",
          "span": 5,
          "rows": 1.5,
          "in_bar": false,
          "show_title": false,
          "flex": {
            "forecast": {
              "daily_mode": "chart"
            }
          },
          "x": 0,
          "y": 1
        },
        {
          "type": "frost_watch",
          "x": 5,
          "y": 1,
          "span": 3,
          "rows": 1.5
        },
        {
          "type": "temp_humidity",
          "span": 4,
          "rows": 1.5,
          "x": 8,
          "y": 1,
          "show_title": false
        },
        {
          "type": "sky_tracker",
          "span": 5,
          "rows": 1.5,
          "show_steps": true,
          "facts": [
            "day_length",
            "visible_light",
            "moon_phase",
            "moon_illumination",
            "next_full"
          ],
          "fact_position": "header",
          "fact_spacing": "packed",
          "fact_align": "center",
          "fact_gap": 34,
          "fact_moon_illum": "below",
          "fact_illum_value": "right",
          "flex": {
            "wfc": {
              "sun_position": {
                "height": 50,
                "ticks_every": "4",
                "day_color": "#ffffff",
                "marker_color": "#27a03b",
                "ss_markers_opacity": 63,
                "forecast_font_size": 10,
                "forecast_icon_size": 16,
                "forecast_extra_color": "#888888",
                "forecast_metric_order": [
                  "precipitation_probability",
                  "uv_index",
                  "wind_speed",
                  "humidity",
                  "cloud_coverage",
                  "wind_bearing",
                  "icons",
                  "temps"
                ],
                "forecast_metric_pos": {
                  "precipitation_probability": "hidden",
                  "uv_index": "hidden",
                  "wind_bearing": "hidden"
                },
                "forecast_metric_style": {
                  "temps": {
                    "contrast": "outline",
                    "text_color": "#1df500",
                    "text_size": 12
                  },
                  "cloud_coverage": {
                    "icon_size": 19
                  },
                  "icons": {
                    "icon_size": 24,
                    "icon_color": "#b2d507"
                  },
                  "wind_speed": {
                    "icon_color": "#16c3d0"
                  }
                }
              },
              "sun_arc": {
                "time_font_size": 18,
                "caption_font_size": 18,
                "ss_icon_size": 24
              }
            }
          },
          "content_scale": 145,
          "overflow": "grow",
          "x": 0,
          "y": 2.5
        },
        {
          "type": "wind",
          "span": 3,
          "rows": 1.5,
          "view": "rose",
          "chart_mode": "popover",
          "windrose_preset": "beaufort",
          "wr_arrow_size": 165,
          "wr_bar_full": "on",
          "wr_speed_arrow_size": 80,
          "wr_bars": "right",
          "x": 5,
          "y": 2.5,
          "wr_corners": "on"
        },
        {
          "type": "windy_map",
          "rows": 1.5,
          "span": 4,
          "x": 8,
          "y": 2.5,
          "zoom": 11,
          "overlay": "radar",
          "title": "Maps (select from inset)"
        }
      ]
    },
  },
  {
    id: "card",
    name: "Card for a view",
    icon: "mdi:card-outline",
    about: "A card among others in a view: clock, conditions, the sun tracker and a 6-day forecast in one hero panel.",
    config: {
      "grid_options": {
        "columns": "full"
      },
      "panel_bar": false,
      "gap": 0,
      "panel_radius": 12,
      "panels": [
        {
          "type": "hero",
          "span": 12,
          "rows": 0,
          "flex": {
            "name": " ",
            "show_moon_phase": true,
            "show_condition_effects": true,
            "tap_action": {
              "action": "more-info"
            },
            "current": {
              "temperature_precision": 0
            },
            "wfc": {
              "order": [
                "current"
              ],
              "current": {
                "show": true,
                "header_state_size": 32,
                "header_temp_size": 32,
                "header_icon_size": 0,
                "clock_show_time": true,
                "clock_placement": "above-center",
                "clock_date_placement": "with_time",
                "clock_format": "12",
                "clock_show_seconds": false,
                "clock_show_date": true,
                "clock_font_size": 70,
                "clock_font_weight": "600",
                "clock_color": "#e0e3e5",
                "clock_font_family": "",
                "clock_date_font_size": 20,
                "clock_date_color": "#e7e9ee",
                "clock_date_format": "weekday_med",
                "clock_contrast": "shadow",
                "clock_date_contrast": "shadow",
                "divider_above": false,
                "divider_below": false,
                "clock_show": true
              },
              "details": {
                "show": false
              },
              "sun_arc": {
                "show": false
              },
              "sun_position": {
                "show": false
              },
              "daily": {
                "show": false
              },
              "hourly": {
                "show": false
              }
            }
          },
          "tile_shadow": false
        },
        {
          "type": "sky_tracker",
          "place": "hero",
          "hero_position": "after_current",
          "span": 12,
          "timeframe": "day",
          "moon_phase": false,
          "show_steps": true,
          "step_hours": "24",
          "flex": {
            "wfc": {
              "sun_arc": {
                "height": 50,
                "time_format": "12",
                "labels_position": 74,
                "time_font_size": 11,
                "time_font_weight": "400",
                "time_color": "",
                "caption_font_size": 8,
                "caption_font_weight": "700",
                "caption_color": "",
                "sun_icon": "mdi:white-balance-sunny",
                "night_moon": true,
                "moon_icon": "mdi:weather-night",
                "show_arc_ticks": false,
                "show_base_ticks": true,
                "sunrise_sunset_ticks": "none",
                "tick_color": "",
                "show_times": true,
                "show_captions": false,
                "show_ss_icons": true,
                "sunrise_icon": "mdi:weather-sunset-up",
                "sunset_icon": "mdi:weather-sunset-down",
                "ss_icon_color": "",
                "ss_icon_size": 21,
                "ss_icon_position": "left",
                "baseline_mode": "sky"
              },
              "sun_position": {
                "height": 50,
                "times_position": "above",
                "ticks_position": "overlay",
                "ticks_every": "4",
                "times_font_size": 11,
                "times_font_weight": "400",
                "times_color": "",
                "day_color": "#ffffff",
                "night_color": "",
                "weather_adjust": true,
                "marker_color": "#27a03b",
                "marker_opacity": 100,
                "ss_markers_position": "overlay",
                "ss_markers_color": "",
                "ss_markers_opacity": 63,
                "forecast_every": "midticks",
                "forecast_font_size": 10,
                "forecast_color": "",
                "forecast_temp_color": "",
                "forecast_icon_color": "",
                "forecast_icon_size": 16,
                "forecast_extra_color": "#888888",
                "forecast_metric_detail_icons": true,
                "forecast_temp_with_icon": false,
                "forecast_metric_order": [
                  "precipitation_probability",
                  "uv_index",
                  "wind_speed",
                  "humidity",
                  "cloud_coverage",
                  "wind_bearing",
                  "temps",
                  "icons"
                ],
                "forecast_metric_pos": {
                  "precipitation_probability": "hidden",
                  "uv_index": "hidden",
                  "wind_speed": "below",
                  "humidity": "below",
                  "cloud_coverage": "below",
                  "wind_bearing": "hidden",
                  "temps": "below",
                  "icons": "overlay"
                },
                "forecast_metric_style": {
                  "temps": {
                    "contrast": "outline",
                    "text_color": "#1df500",
                    "text_size": 12
                  },
                  "uv_index": {
                    "icon_size": 13
                  },
                  "cloud_coverage": {
                    "icon_size": 19
                  },
                  "icons": {
                    "icon_size": 24,
                    "icon_color": "#b2d507"
                  },
                  "wind_bearing": {
                    "icon_color": "#a11212"
                  },
                  "wind_speed": {
                    "icon_color": "#16c3d0"
                  }
                }
              }
            }
          }
        },
        {
          "type": "daily",
          "place": "hero",
          "hero_position": "bottom",
          "span": 12,
          "flex": {
            "forecast": {
              "mode": "simple",
              "show_sun_times": true,
              "use_color_thresholds": true,
              "scroll_to_selected": true,
              "show_attribute_selector": true,
              "hourly_group_size": 4,
              "temperature_precision": 0,
              "daily_slots": 6,
              "hourly_slots": 6,
              "extra_attribute": "uv_index",
              "default_chart_attribute": "temperature_and_precipitation",
              "daily_mode": "simple",
              "daily_chart_attribute": "apparent_temperature",
              "daily_extra_attribute": "none",
              "hourly_extra_attribute": "wind_bearing"
            },
            "forecast_action": {
              "tap_action": {
                "action": "toggle-forecast"
              },
              "hold_action": {
                "action": "select-forecast-attribute"
              }
            },
            "wfc": {
              "daily": {
                "divider_above": true
              }
            }
          }
        }
      ]
    },
  },
];
