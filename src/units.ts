export const SPEED_UNITS = ["km/h", "m/s", "mph", "kn", "ft/s", "Bft"] as const;
export type SpeedUnit = (typeof SPEED_UNITS)[number];
export type SpeedUnitOption = "auto" | SpeedUnit;

export const TEMPERATURE_UNITS = ["°C", "°F"] as const;
export type TemperatureUnit = (typeof TEMPERATURE_UNITS)[number];
export type TemperatureUnitOption = "auto" | TemperatureUnit;

const TO_KMH: Record<string, number> = {
  "km/h": 1,
  kmh: 1,
  "m/s": 3.6,
  ms: 3.6,
  mph: 1.609344,
  kn: 1.852,
  kt: 1.852,
  knot: 1.852,
  knots: 1.852,
  "ft/s": 1.09728,
};

export function normalizeSpeedUnit(unit: unknown): string {
  return String(unit ?? "")
    .trim()
    .toLowerCase()
    .replace("kmh", "km/h");
}

export function toKmh(value: number, unit: unknown): number | null {
  const key = normalizeSpeedUnit(unit);
  if (key === "bft" || key === "beaufort") {
    return beaufortToKmh(value);
  }
  const factor = TO_KMH[key];
  return factor ? value * factor : null;
}

export function fromKmh(kmh: number, unit: SpeedUnit): number {
  switch (unit) {
    case "km/h":
      return kmh;
    case "m/s":
      return kmh / 3.6;
    case "mph":
      return kmh / 1.609344;
    case "kn":
      return kmh / 1.852;
    case "ft/s":
      return kmh / 1.09728;
    case "Bft":
      return kmhToBeaufort(kmh);
  }
}

export function kmhToBeaufort(kmh: number): number {
  const limits = [1, 6, 12, 20, 29, 39, 50, 62, 75, 89, 103, 118];
  const index = limits.findIndex((limit) => kmh < limit);
  return index === -1 ? 12 : index;
}

function beaufortToKmh(bft: number): number {
  const mids = [0, 3, 9, 16, 24, 34, 44, 56, 68, 82, 96, 110, 125];
  const index = Math.max(0, Math.min(12, Math.round(bft)));
  return mids[index];
}

export function formatSpeed(value: number, unit: SpeedUnit): string {
  if (unit === "Bft" || unit === "km/h" || unit === "mph" || unit === "kn") {
    return String(Math.round(value));
  }
  return (Math.round(value * 10) / 10).toFixed(1);
}

export function convertTemperature(
  value: number,
  fromUnit: unknown,
  toUnit: TemperatureUnit,
): number {
  const from = String(fromUnit ?? "");
  const celsius = /f/i.test(from) ? ((value - 32) * 5) / 9 : value;
  return toUnit === "°F" ? (celsius * 9) / 5 + 32 : celsius;
}
