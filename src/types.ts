export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
  last_changed?: string;
  last_updated?: string;
}

export interface FormatPart {
  type: string;
  value: string;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  language?: string;
  formatEntityState(stateObj: HassEntity, state?: string): string;
  formatEntityStateToParts?(stateObj: HassEntity, state?: string): FormatPart[];
  formatEntityAttributeValue?(
    stateObj: HassEntity,
    attribute: string,
    value?: unknown,
  ): string;
  formatEntityAttributeValueToParts?(
    stateObj: HassEntity,
    attribute: string,
    value?: unknown,
  ): FormatPart[];
  formatEntityName?(stateObj: HassEntity, name?: unknown): string;
  callApi?<T>(method: string, path: string, data?: unknown): Promise<T>;
  callWS?<T>(message: Record<string, unknown>): Promise<T>;
}

export interface WindCompassConfig {
  type: string;
  entity?: string;
  speed_entity?: string;
  direction_entity?: string;
  gust_entity?: string;
  temperature_entity?: string;
  name?: string;
  show_history?: boolean;
  history_minutes?: number;
  speed_unit?: "auto" | "km/h" | "m/s" | "mph" | "kn" | "ft/s" | "Bft";
  temperature_unit?: "auto" | "°C" | "°F";
}

export interface WindReading {
  available: boolean;
  speed: number | null;
  speedText: string;
  unit: string;
  direction: number | null;
  cardinal: string;
  gust: number | null;
  gustText: string | null;
  temperature: number | null;
  temperatureText: string | null;
  temperatureUnit: string | null;
  primaryEntityId: string | null;
  directionEntityId: string | null;
  speedEntityId: string | null;
  speedUnitNative: string;
  label: string;
}

export interface WindSample {
  time: number;
  direction: number;
  speedKmh: number | null;
}

export interface RoseSector {
  share: number;
  speed: number;
}

export const CARDINALS_16 = [
  "N",
  "NNE",
  "NE",
  "ENE",
  "E",
  "ESE",
  "SE",
  "SSE",
  "S",
  "SSW",
  "SW",
  "WSW",
  "W",
  "WNW",
  "NW",
  "NNW",
] as const;

export const CARDINAL_TO_DEG: Record<string, number> = {
  N: 0,
  NNE: 22.5,
  NE: 45,
  ENE: 67.5,
  E: 90,
  ESE: 112.5,
  SE: 135,
  SSE: 157.5,
  S: 180,
  SSW: 202.5,
  SW: 225,
  WSW: 247.5,
  W: 270,
  WNW: 292.5,
  NW: 315,
  NNW: 337.5,
};
