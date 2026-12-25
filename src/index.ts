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
    if (entityId.startsWith("weather.")) {
      return {
        config: { type: "custom:wind-compass", entity: entityId },
      };
    }
    const entity = hass.states[entityId];
    const deviceClass = entity?.attributes.device_class;
    if (deviceClass === "wind_speed" || deviceClass === "wind_direction") {
      const ids = Object.keys(hass.states);
      const speed =
        deviceClass === "wind_speed"
          ? entityId
          : ids.find(
              (id) => hass.states[id]?.attributes.device_class === "wind_speed",
            );
      const direction =
        deviceClass === "wind_direction"
          ? entityId
          : ids.find(
              (id) =>
                hass.states[id]?.attributes.device_class === "wind_direction",
            );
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
  "%c WIND-COMPASS %c 1.0.0 ",
  "color: white; background: #1c5cab; font-weight: 700;",
  "color: #1c5cab; background: white; font-weight: 700;",
);
