import { LitElement, css, html, nothing } from "lit";
import {
  fetchWindHistory,
  findSensor,
  findWeatherEntity,
  readWind,
  windRose,
} from "./data";
import {
  renderCardinals,
  renderNeedle,
  renderRose,
  renderTicks,
} from "./compass";
import type {
  HomeAssistant,
  WindCompassConfig,
  WindReading,
  WindSample,
} from "./types";

const SPEED_UNIT_OPTIONS = [
  { value: "auto", label: "Entity unit" },
  { value: "km/h", label: "km/h" },
  { value: "m/s", label: "m/s" },
  { value: "mph", label: "mph" },
  { value: "kn", label: "kn" },
  { value: "ft/s", label: "ft/s" },
  { value: "Bft", label: "Beaufort" },
];

const TEMPERATURE_UNIT_OPTIONS = [
  { value: "auto", label: "Entity unit" },
  { value: "°C", label: "°C" },
  { value: "°F", label: "°F" },
];

export class WindCompassCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    preview: { type: Boolean },
  };

  hass?: HomeAssistant;
  preview = false;

  private _config?: WindCompassConfig;
  private _history: WindSample[] = [];
  private _historyKey = "";
  private _historyTimer?: number;
  private _gradientId = `wc-rose-${Math.random().toString(36).slice(2, 9)}`;

  static getStubConfig(
    hass: HomeAssistant,
    entities: string[],
    entitiesFallback: string[],
  ): Omit<WindCompassConfig, "type"> {
    const ids = [...entities, ...entitiesFallback];
    const weather = findWeatherEntity(ids);
    if (weather) {
      return { entity: weather };
    }
    const speed = findSensor(hass, ids, "wind_speed", "wind_speed") ??
      findSensor(hass, ids, "wind_speed", "speed");
    const direction = findSensor(hass, ids, "wind_direction", "wind_direction") ??
      findSensor(hass, ids, "wind_direction", "direction");
    if (speed && direction) {
      return { speed_entity: speed, direction_entity: direction };
    }
    return { entity: weather ?? "weather.home" };
  }

  static getConfigForm() {
    return {
      schema: [
        {
          name: "entity",
          selector: { entity: { domain: "weather" } },
        },
        {
          type: "grid",
          name: "",
          schema: [
            {
              name: "speed_entity",
              selector: {
                entity: { domain: "sensor", device_class: "wind_speed" },
              },
            },
            {
              name: "direction_entity",
              selector: {
                entity: { domain: "sensor", device_class: "wind_direction" },
              },
            },
          ],
        },
        {
          type: "grid",
          name: "",
          schema: [
            {
              name: "gust_entity",
              selector: {
                entity: { domain: "sensor", device_class: "wind_speed" },
              },
            },
            {
              name: "temperature_entity",
              selector: {
                entity: { domain: ["sensor", "weather"] },
              },
            },
          ],
        },
        {
          type: "grid",
          name: "",
          schema: [
            {
              name: "speed_unit",
              selector: { select: { options: SPEED_UNIT_OPTIONS, mode: "dropdown" } },
              default: "auto",
            },
            {
              name: "temperature_unit",
              selector: {
                select: { options: TEMPERATURE_UNIT_OPTIONS, mode: "dropdown" },
              },
              default: "auto",
            },
          ],
        },
        { name: "name", selector: { text: {} } },
        {
          type: "expandable",
          name: "",
          title: "History",
          schema: [
            { name: "show_history", selector: { boolean: {} }, default: true },
            {
              name: "history_minutes",
              selector: { number: { min: 10, max: 1440, step: 10, mode: "box" } },
              default: 1440,
            },
          ],
        },
      ],
      computeLabel: (schema: { name: string }) => {
        switch (schema.name) {
          case "entity":
            return "Weather entity";
          case "speed_entity":
            return "Wind speed";
          case "direction_entity":
            return "Wind direction";
          case "gust_entity":
            return "Wind gust";
          case "temperature_entity":
            return "Temperature";
          case "speed_unit":
            return "Speed unit";
          case "temperature_unit":
            return "Temperature unit";
          case "show_history":
            return "Show wind rose";
          case "history_minutes":
            return "History window (minutes)";
          default:
            return undefined;
        }
      },
      computeHelper: (schema: { name: string }) => {
        if (schema.name === "entity") {
          return "Use a weather entity, or pick separate speed and direction sensors below.";
        }
        if (schema.name === "speed_unit") {
          return "Choose how wind speed is shown. Entity unit keeps the unit from Home Assistant.";
        }
        return undefined;
      },
      assertConfig: (config: WindCompassConfig) => {
        const hasWeather = Boolean(config.entity);
        const hasSensors = Boolean(config.speed_entity && config.direction_entity);
        if (!hasWeather && !hasSensors) {
          throw new Error(
            "Pick a weather entity, or both a wind speed sensor and a wind direction sensor.",
          );
        }
      },
    };
  }

  setConfig(config: WindCompassConfig): void {
    const hasWeather = Boolean(config.entity);
    const hasSensors = Boolean(config.speed_entity && config.direction_entity);
    if (!hasWeather && !hasSensors) {
      throw new Error(
        "Pick a weather entity, or both a wind speed sensor and a wind direction sensor.",
      );
    }
    this._config = {
      show_history: true,
      history_minutes: 1440,
      speed_unit: "auto",
      temperature_unit: "auto",
      ...config,
    };
    this._historyKey = "";
    this._scheduleHistory();
  }

  connectedCallback(): void {
    super.connectedCallback();
    this._scheduleHistory();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this._historyTimer) {
      window.clearTimeout(this._historyTimer);
    }
  }

  getCardSize(): number {
    return 8;
  }

  getGridOptions() {
    return {
      columns: 6,
      rows: 6,
      min_columns: 3,
      min_rows: 4,
    };
  }

  protected updated(): void {
    this._scheduleHistory();
  }

  private _reading(): WindReading | null {
    if (!this._config || !this.hass) {
      return null;
    }
    return readWind(this.hass, this._config);
  }

  private _scheduleHistory(): void {
    if (!this._config || !this.hass || this._config.show_history === false) {
      this._history = [];
      return;
    }
    const reading = this._reading();
    const directionId = reading?.directionEntityId;
    if (!directionId) {
      return;
    }
    const minutes = this._config.history_minutes ?? 1440;
    const key = `${directionId}:${reading?.speedEntityId ?? ""}:${minutes}`;
    if (key === this._historyKey) {
      return;
    }
    this._historyKey = key;
    this._history = [];
    if (this._historyTimer) {
      window.clearTimeout(this._historyTimer);
    }
    this._historyTimer = window.setTimeout(() => {
      void this._loadHistory(
        directionId,
        reading?.speedEntityId ?? null,
        minutes,
        reading?.speedUnitNative ?? "",
      );
    }, 50);
  }

  private async _loadHistory(
    directionId: string,
    speedId: string | null,
    minutes: number,
    speedUnitNative: string,
  ): Promise<void> {
    if (!this.hass) {
      return;
    }
    const samples = await fetchWindHistory(
      this.hass,
      directionId,
      speedId,
      minutes,
      speedUnitNative,
    );
    if (this._historyKey !== `${directionId}:${speedId ?? ""}:${minutes}`) {
      return;
    }
    this._history = samples;
    this.requestUpdate();
  }

  private _openMoreInfo(): void {
    const entityId = this._reading()?.primaryEntityId;
    if (!entityId || this.preview) {
      return;
    }
    this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        bubbles: true,
        composed: true,
        detail: { entityId },
      }),
    );
  }

  protected render() {
    if (!this._config) {
      return nothing;
    }
    const reading = this._reading();
    const rose =
      this._config.show_history === false ? null : windRose(this._history);
    const subtitle = reading
      ? [reading.unit, reading.cardinal].filter(Boolean).join(" · ")
      : "";
    const aria = reading?.available
      ? `${reading.label}: ${reading.speedText} ${reading.unit} from ${reading.cardinal}`
      : `${this._config.name ?? "Wind compass"} unavailable`;

    return html`
      <ha-card>
        <button
          class="compass-button"
          type="button"
          aria-label=${aria}
          @click=${this._openMoreInfo}
        >
          <svg viewBox="0 0 400 400" role="img" aria-hidden="true">
            <circle class="wc-bezel" cx="200" cy="200" r="192"></circle>
            ${renderRose(rose, this._gradientId)}
            ${renderTicks()}
            ${renderNeedle(reading?.direction ?? null)}
            <circle class="wc-glass" cx="200" cy="200" r="96"></circle>
            ${renderCardinals()}
            <text class="wc-speed" x="200" y="216" text-anchor="middle">${reading?.speedText ?? "—"}</text>
            <text class="wc-unit" x="200" y="256" text-anchor="middle">${subtitle}</text>
          </svg>
        </button>
      </ha-card>
    `;
  }

  static styles = css`
    :host {
      display: block;
    }
    ha-card {
      overflow: hidden;
      background: var(--ha-card-background, var(--card-background-color, #090c09));
    }
    .compass-button {
      display: block;
      width: 100%;
      margin: 0;
      padding: 8px;
      border: 0;
      background: transparent;
      color: inherit;
      cursor: pointer;
    }
    .compass-button:focus-visible {
      outline: 2px solid #f08a4b;
      outline-offset: -4px;
    }
    svg {
      display: block;
      width: 100%;
      height: auto;
      overflow: visible;
    }
    .wc-bezel {
      fill: rgba(255, 255, 255, 0.03);
      stroke: rgba(226, 233, 210, 0.26);
      stroke-width: 2;
    }
    .wc-ticks line {
      stroke: #c9cebf;
      stroke-linecap: round;
    }
    .t-minor {
      stroke-width: 2;
      opacity: 0.3;
    }
    .t-mid {
      stroke-width: 3;
      opacity: 0.55;
    }
    .t-major {
      stroke-width: 5;
      opacity: 0.85;
    }
    .wc-letters text {
      fill: #c9cebf;
      font-size: 34px;
      font-weight: 700;
      letter-spacing: 1px;
      font-family: Outfit, "Avenir Next", "Segoe UI", sans-serif;
    }
    .wc-letters .north {
      fill: #f08a4b;
    }
    .wc-arrow polygon,
    .wc-arrow circle {
      fill: #7cc7e8;
      stroke: #7cc7e8;
      stroke-width: 2;
      stroke-linejoin: round;
    }
    .wc-arrow line {
      stroke: #7cc7e8;
      stroke-width: 5;
      stroke-linecap: round;
    }
    .wc-arrow {
      transition: transform 600ms ease;
    }
    .wc-rose + .wc-ticks + .wc-arrow polygon,
    .wc-rose + .wc-ticks + .wc-arrow circle {
      stroke: #090c09;
      stroke-width: 3;
      paint-order: stroke;
    }
    .wc-petal {
      stroke: rgba(207, 227, 245, 0.35);
      stroke-width: 1.2;
      stroke-linejoin: round;
    }
    .wc-glass {
      fill: rgba(255, 255, 255, 0.06);
      stroke: rgba(255, 255, 255, 0.08);
    }
    .wc-speed {
      fill: #eef0e8;
      font-size: 68px;
      font-weight: 700;
      letter-spacing: -0.02em;
      font-family: Outfit, "Avenir Next", "Segoe UI", sans-serif;
    }
    .wc-unit {
      fill: #8e9787;
      font-size: 26px;
      font-weight: 600;
      letter-spacing: 0.04em;
      font-family: Outfit, "Avenir Next", "Segoe UI", sans-serif;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "wind-compass": WindCompassCard;
  }
}
