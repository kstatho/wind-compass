import {
  CARDINAL_TO_DEG,
  CARDINALS_16,
  type HassEntity,
  type HomeAssistant,
  type RoseSector,
  type WindCompassConfig,
  type WindReading,
  type WindSample,
} from "./types";
import {
  convertTemperature,
  formatSpeed,
  fromKmh,
  toKmh,
  type SpeedUnit,
  type TemperatureUnit,
} from "./units";

const UNAVAILABLE = new Set(["unknown", "unavailable", "none", ""]);

export function isUnavailable(state: string | undefined): boolean {
  return state === undefined || UNAVAILABLE.has(state.toLowerCase());
}

export function normalizeDegrees(value: number): number {
  return ((value % 360) + 360) % 360;
}

export function parseBearing(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) {
    return normalizeDegrees(value);
  }
  if (typeof value !== "string") {
    return null;
  }
  const trimmed = value.trim();
  if (!trimmed || UNAVAILABLE.has(trimmed.toLowerCase())) {
    return null;
  }
  const numeric = Number(trimmed.replace("°", ""));
  if (Number.isFinite(numeric)) {
    return normalizeDegrees(numeric);
  }
  return CARDINAL_TO_DEG[trimmed.toUpperCase()] ?? null;
}

export function cardinalFromDegrees(degrees: number): string {
  const index = Math.round(normalizeDegrees(degrees) / 22.5) % 16;
  return CARDINALS_16[index];
}

export function parseNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }
  if (typeof value !== "string" || isUnavailable(value)) {
    return null;
  }
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : null;
}

function partsForState(
  hass: HomeAssistant,
  stateObj: HassEntity,
): { value: string; unit: string } {
  const parts = hass.formatEntityStateToParts?.(stateObj);
  if (parts?.length) {
    const value = parts
      .filter((part) => part.type === "value")
      .map((part) => part.value)
      .join("");
    const unit = parts
      .filter((part) => part.type === "unit")
      .map((part) => part.value)
      .join("");
    if (value) {
      return { value, unit };
    }
  }
  const formatted = hass.formatEntityState(stateObj);
  const unit = String(stateObj.attributes.unit_of_measurement ?? "");
  if (unit && formatted.endsWith(unit)) {
    return { value: formatted.slice(0, -unit.length).trim(), unit };
  }
  return { value: formatted, unit };
}

function partsForAttribute(
  hass: HomeAssistant,
  stateObj: HassEntity,
  attribute: string,
): { value: string; unit: string; numeric: number | null } {
  const raw = stateObj.attributes[attribute];
  const numeric = parseNumber(raw);
  const parts = hass.formatEntityAttributeValueToParts?.(stateObj, attribute);
  if (parts?.length) {
    const value = parts
      .filter((part) => part.type === "value")
      .map((part) => part.value)
      .join("");
    const unit = parts
      .filter((part) => part.type === "unit")
      .map((part) => part.value)
      .join("");
    if (value) {
      return { value, unit, numeric };
    }
  }
  const formatted =
    hass.formatEntityAttributeValue?.(stateObj, attribute) ??
    (numeric === null ? "—" : String(numeric));
  return { value: formatted, unit: "", numeric };
}

function entityLabel(hass: HomeAssistant, entityId: string | undefined): string {
  if (!entityId) {
    return "Wind";
  }
  const stateObj = hass.states[entityId];
  if (!stateObj) {
    return entityId;
  }
  return (
    hass.formatEntityName?.(stateObj) ??
    String(stateObj.attributes.friendly_name ?? entityId)
  );
}

function emptyReading(label: string): WindReading {
  return {
    available: false,
    speed: null,
    speedText: "—",
    unit: "",
    direction: null,
    cardinal: "—",
    gust: null,
    gustText: null,
    temperature: null,
    temperatureText: null,
    temperatureUnit: null,
    primaryEntityId: null,
    directionEntityId: null,
    speedEntityId: null,
    speedUnitNative: "",
    label,
  };
}

function applySpeedUnit(
  reading: WindReading,
  nativeSpeed: number | null,
  nativeUnit: string,
  nativeText: string,
  wanted: WindCompassConfig["speed_unit"],
): void {
  reading.speed = nativeSpeed;
  reading.speedUnitNative = nativeUnit;
  if (nativeSpeed === null) {
    reading.speedText = "—";
    reading.unit = wanted && wanted !== "auto" ? wanted : nativeUnit;
    return;
  }
  if (!wanted || wanted === "auto") {
    reading.speedText = nativeText;
    reading.unit = nativeUnit;
    return;
  }
  const kmh = toKmh(nativeSpeed, nativeUnit);
  if (kmh === null) {
    reading.speedText = nativeText;
    reading.unit = nativeUnit;
    return;
  }
  const converted = fromKmh(kmh, wanted);
  reading.speed = converted;
  reading.speedText = formatSpeed(converted, wanted);
  reading.unit = wanted;
}

function applyGustUnit(
  reading: WindReading,
  nativeGust: number | null,
  nativeUnit: string,
  nativeText: string | null,
  wanted: WindCompassConfig["speed_unit"],
): void {
  reading.gust = nativeGust;
  if (nativeGust === null) {
    reading.gustText = null;
    return;
  }
  if (!wanted || wanted === "auto") {
    reading.gustText = nativeText;
    return;
  }
  const kmh = toKmh(nativeGust, nativeUnit);
  if (kmh === null) {
    reading.gustText = nativeText;
    return;
  }
  const converted = fromKmh(kmh, wanted as SpeedUnit);
  reading.gust = converted;
  reading.gustText = `${formatSpeed(converted, wanted)} ${wanted}`;
}

function applyTemperatureUnit(
  reading: WindReading,
  nativeTemp: number | null,
  nativeUnit: string,
  nativeText: string | null,
  wanted: WindCompassConfig["temperature_unit"],
): void {
  reading.temperature = nativeTemp;
  reading.temperatureUnit = nativeUnit || null;
  reading.temperatureText = nativeText;
  if (nativeTemp === null || !wanted || wanted === "auto") {
    return;
  }
  const converted = convertTemperature(nativeTemp, nativeUnit, wanted as TemperatureUnit);
  reading.temperature = converted;
  reading.temperatureText = String(Math.round(converted));
  reading.temperatureUnit = wanted;
}

export function readWind(
  hass: HomeAssistant,
  config: WindCompassConfig,
): WindReading {
  const weatherId = config.entity?.startsWith("weather.")
    ? config.entity
    : undefined;
  const speedId = config.speed_entity ??
    (config.entity && !config.entity.startsWith("weather.")
      ? config.entity
      : undefined);
  const directionId = config.direction_entity;
  const weather = weatherId ? hass.states[weatherId] : undefined;
  const weatherReady = Boolean(weather && !isUnavailable(weather.state));
  const label =
    config.name ??
    entityLabel(hass, speedId ?? directionId ?? weatherId);

  const reading = emptyReading(label);

  if (speedId) {
    const speedObj = hass.states[speedId];
    if (speedObj && !isUnavailable(speedObj.state)) {
      const speed = partsForState(hass, speedObj);
      applySpeedUnit(
        reading,
        parseNumber(speedObj.state),
        speed.unit,
        speed.value,
        config.speed_unit,
      );
      reading.available = true;
      reading.primaryEntityId = speedId;
      reading.speedEntityId = speedId;
    }
  } else if (weatherReady && weather) {
    const speed = partsForAttribute(hass, weather, "wind_speed");
    const nativeUnit =
      speed.unit || String(weather.attributes.wind_speed_unit ?? "");
    applySpeedUnit(
      reading,
      speed.numeric,
      nativeUnit,
      speed.value,
      config.speed_unit,
    );
    reading.available = speed.numeric !== null;
    reading.primaryEntityId = weatherId ?? null;
    reading.speedEntityId = weatherId ?? null;
  }

  if (directionId) {
    const directionObj = hass.states[directionId];
    if (directionObj && !isUnavailable(directionObj.state)) {
      reading.direction = parseBearing(directionObj.state);
      reading.cardinal =
        reading.direction === null
          ? String(directionObj.state)
          : cardinalFromDegrees(reading.direction);
      reading.available = true;
      reading.directionEntityId = directionId;
      reading.primaryEntityId ??= directionId;
    }
  } else if (weatherReady && weather) {
    const direction = parseBearing(weather.attributes.wind_bearing);
    reading.direction = direction;
    reading.cardinal = direction === null ? "—" : cardinalFromDegrees(direction);
    reading.available = reading.available || direction !== null;
    reading.directionEntityId = weatherId ?? null;
    reading.primaryEntityId ??= weatherId ?? null;
  }

  if (config.gust_entity) {
    const gustObj = hass.states[config.gust_entity];
    if (gustObj && !isUnavailable(gustObj.state)) {
      const gust = partsForState(hass, gustObj);
      applyGustUnit(
        reading,
        parseNumber(gustObj.state),
        gust.unit,
        `${gust.value} ${gust.unit}`.trim(),
        config.speed_unit,
      );
    }
  } else if (weatherReady && weather) {
    const gust = partsForAttribute(hass, weather, "wind_gust_speed");
    const nativeUnit =
      gust.unit || String(weather.attributes.wind_speed_unit ?? reading.speedUnitNative);
    applyGustUnit(
      reading,
      gust.numeric,
      nativeUnit,
      gust.numeric === null ? null : `${gust.value} ${gust.unit}`.trim(),
      config.speed_unit,
    );
  }

  const temperatureId =
    config.temperature_entity ??
    (weatherId ? weatherId : undefined);
  if (temperatureId) {
    const tempObj = hass.states[temperatureId];
    if (tempObj && !isUnavailable(tempObj.state)) {
      if (temperatureId.startsWith("weather.")) {
        const temp = partsForAttribute(hass, tempObj, "temperature");
        applyTemperatureUnit(
          reading,
          temp.numeric,
          temp.unit || String(tempObj.attributes.temperature_unit ?? ""),
          temp.numeric === null ? null : temp.value,
          config.temperature_unit,
        );
      } else {
        const temp = partsForState(hass, tempObj);
        applyTemperatureUnit(
          reading,
          parseNumber(tempObj.state),
          temp.unit,
          temp.value,
          config.temperature_unit,
        );
      }
    }
  }

  return reading;
}

export function findWeatherEntity(ids: string[]): string | undefined {
  return ids.find((id) => id.startsWith("weather."));
}

function sensorRank(id: string, kind: "speed" | "direction"): number {
  const name = id.toLowerCase();
  let score = 0;
  if (name.includes("gust") || name.includes("lull") || name.includes("cardinal")) {
    score -= 40;
  }
  if (name.includes("avg") || name.includes("average")) {
    score -= 20;
  }
  if (kind === "speed" && name.includes("wind_speed")) {
    score += 10;
  }
  if (kind === "direction" && name.includes("wind_direction")) {
    score += 10;
  }
  return score;
}

export function findSensor(
  hass: HomeAssistant | undefined,
  ids: string[],
  deviceClass: string,
  nameHint: string,
): string | undefined {
  const kind = deviceClass === "wind_direction" || nameHint.includes("direction")
    ? "direction"
    : "speed";
  const ranked = ids
    .filter((id) => {
      const entity = hass?.states[id];
      if (entity?.attributes.device_class === deviceClass) {
        return true;
      }
      return (
        !entity &&
        id.startsWith("sensor.") &&
        id.toLowerCase().includes(nameHint)
      );
    })
    .sort((left, right) => sensorRank(right, kind) - sensorRank(left, kind));
  if (ranked[0]) {
    return ranked[0];
  }
  return ids.find(
    (id) =>
      id.startsWith("sensor.") &&
      id.toLowerCase().includes(nameHint),
  );
}

const HISTORY_BUCKET_MS = 5 * 60_000;

interface HistoryRow {
  entity_id?: string;
  state?: string;
  s?: string;
  attributes?: Record<string, unknown>;
  a?: Record<string, unknown>;
  last_changed?: string;
  last_updated?: string;
  lc?: number;
  lu?: number;
}

function rowTime(item: HistoryRow): number {
  if (typeof item.lu === "number") {
    return item.lu * 1000;
  }
  if (typeof item.lc === "number") {
    return item.lc * 1000;
  }
  return Date.parse(item.last_updated ?? item.last_changed ?? "") || 0;
}

function rowState(item: HistoryRow): string {
  return String(item.s ?? item.state ?? "");
}

function rowAttributes(item: HistoryRow): Record<string, unknown> {
  return item.a ?? item.attributes ?? {};
}

function bucketHistory(samples: WindSample[]): WindSample[] {
  if (samples.length < 2) {
    return samples;
  }
  const buckets = new Map<number, WindSample>();
  for (const sample of samples) {
    buckets.set(Math.floor(sample.time / HISTORY_BUCKET_MS), sample);
  }
  return [...buckets.values()];
}

function nearestSpeed(
  speeds: Array<{ time: number; kmh: number }>,
  time: number,
): number | null {
  if (!speeds.length) {
    return null;
  }
  let best = speeds[0];
  let bestDelta = Math.abs(best.time - time);
  for (const speed of speeds) {
    const delta = Math.abs(speed.time - time);
    if (delta < bestDelta) {
      best = speed;
      bestDelta = delta;
    }
  }
  return bestDelta <= 10 * 60_000 ? best.kmh : null;
}

async function loadHistorySeries(
  hass: HomeAssistant,
  ids: string[],
  start: string,
  weather: boolean,
): Promise<Record<string, HistoryRow[]>> {
  if (hass.callWS) {
    const result = await hass.callWS<
      Record<string, HistoryRow[]> & { result?: Record<string, HistoryRow[]> }
    >({
      type: "history/history_during_period",
      start_time: start,
      entity_ids: ids,
      minimal_response: !weather,
      no_attributes: !weather,
      significant_changes_only: false,
    });
    if (result?.result) {
      return result.result;
    }
    return result ?? {};
  }
  if (!hass.callApi) {
    return {};
  }
  const path =
    `history/period/${encodeURIComponent(start)}` +
    `?filter_entity_id=${encodeURIComponent(ids.join(","))}` +
    (weather ? "" : "&minimal_response&no_attributes") +
    "&significant_changes_only=0";
  const result = await hass.callApi<HistoryRow[][]>("GET", path);
  const series: Record<string, HistoryRow[]> = {};
  for (const rows of result ?? []) {
    const entityId = rows[0]?.entity_id;
    if (entityId) {
      series[entityId] = rows;
    }
  }
  if (!series[ids[0]] && result?.[0]) {
    series[ids[0]] = result[0];
  }
  if (ids[1] && !series[ids[1]] && result?.[1]) {
    series[ids[1]] = result[1];
  }
  return series;
}

export async function fetchWindHistory(
  hass: HomeAssistant,
  directionId: string,
  speedId: string | null,
  minutes: number,
  speedUnitNative: string,
): Promise<WindSample[]> {
  const ids = [...new Set([directionId, speedId].filter(Boolean))] as string[];
  const start = new Date(Date.now() - minutes * 60_000).toISOString();
  const weather = directionId.startsWith("weather.");
  try {
    const series = await loadHistorySeries(hass, ids, start, weather);
    if (weather) {
      const rows = series[directionId] ?? Object.values(series)[0] ?? [];
      return bucketHistory(
        rows
          .map((item) => {
            const attributes = rowAttributes(item);
            const direction = parseBearing(attributes.wind_bearing);
            const speed = parseNumber(attributes.wind_speed);
            const unit = String(attributes.wind_speed_unit ?? speedUnitNative);
            if (direction === null) {
              return null;
            }
            return {
              time: rowTime(item),
              direction,
              speedKmh: speed === null ? null : toKmh(speed, unit),
            };
          })
          .filter((item): item is WindSample => item !== null),
      );
    }

    const directionSeries = series[directionId] ?? [];
    const speedSeries = (speedId && series[speedId]) || [];
    const speeds = speedSeries
      .map((item) => {
        const value = parseNumber(rowState(item));
        const kmh = value === null ? null : toKmh(value, speedUnitNative);
        return kmh === null ? null : { time: rowTime(item), kmh };
      })
      .filter((item): item is { time: number; kmh: number } => item !== null);

    return bucketHistory(
      directionSeries
        .map((item) => {
          const direction = parseBearing(rowState(item));
          if (direction === null) {
            return null;
          }
          return {
            time: rowTime(item),
            direction,
            speedKmh: nearestSpeed(speeds, rowTime(item)),
          };
        })
        .filter((item): item is WindSample => item !== null),
    );
  } catch {
    return [];
  }
}

export function windRose(samples: WindSample[]): RoseSector[] | null {
  const sectors = Array.from({ length: 16 }, () => ({ count: 0, speed: 0 }));
  let total = 0;
  for (const sample of samples) {
    if (sample.speedKmh != null && sample.speedKmh < 1) {
      continue;
    }
    const sector =
      sectors[Math.round(normalizeDegrees(sample.direction) / 22.5) % 16];
    sector.count += 1;
    sector.speed += sample.speedKmh ?? 0;
    total += 1;
  }
  if (total < 6) {
    return null;
  }
  const most = Math.max(...sectors.map((sector) => sector.count));
  return sectors.map((sector) => ({
    share: sector.count / most,
    speed: sector.count ? sector.speed / sector.count : 0,
  }));
}
