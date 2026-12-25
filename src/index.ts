import { findSensor } from "./data";
import { WindCompassCard } from "./wind-compass-card";
import type { HomeAssistant } from "./types";

if (!customElements.get("wind-compass")) {
  customElements.define("wind-compass", WindCompassCard);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: "wind-compass",
  name: "Wind Compass",
  description: "Shows wind speed and direction on a compass.",
  preview: true,
  documentationURL: "https://github.com/kstatho/wind-compass",
  getEntitySuggestion: (hass: HomeAssistant, entityId: string) => {
    const ids = Object.keys(hass.states);
    const speed =
      entityId.startsWith("sensor.") &&
      hass.states[entityId]?.attributes.device_class === "wind_speed"
        ? entityId
        : findSensor(hass, ids, "wind_speed", "wind_speed") ??
          findSensor(hass, ids, "wind_speed", "speed");
    const direction =
      entityId.startsWith("sensor.") &&
      hass.states[entityId]?.attributes.device_class === "wind_direction"
        ? entityId
        : findSensor(hass, ids, "wind_direction", "wind_direction") ??
          findSensor(hass, ids, "wind_direction", "direction");
    if (entityId.startsWith("weather.")) {
      return {
        config: {
          type: "custom:wind-compass",
          entity: entityId,
          speed_entity: speed,
          direction_entity: direction,
        },
      };
    }
    const entity = hass.states[entityId];
    const deviceClass = entity?.attributes.device_class;
    if (deviceClass === "wind_speed" || deviceClass === "wind_direction") {
      if (speed && direction) {
        return {
          config: {
            type: "custom:wind-compass",
            speed_entity: speed,
            direction_entity: direction,
          },
        };
      }
    }
    return null;
  },
});

declare global {
  interface Window {
    customCards?: Array<Record<string, unknown>>;
  }
}

console.info(
  "%c WIND-COMPASS %c 1.1.0 ",
  "color: white; background: #1c5cab; font-weight: 700;",
  "color: #1c5cab; background: white; font-weight: 700;",
);
