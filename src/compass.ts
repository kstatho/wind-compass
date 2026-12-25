import { svg, type SVGTemplateResult } from "lit";
import { normalizeDegrees } from "./data";

const C = 200;
const RIM = 184;

export interface RoseSector {
  share: number;
  speed: number;
}

function polar(radius: number, degrees: number): { x: number; y: number } {
  const radians = (degrees * Math.PI) / 180;
  return {
    x: C + radius * Math.sin(radians),
    y: C - radius * Math.cos(radians),
  };
}

export function renderTicks(): SVGTemplateResult {
  const ticks = [];
  for (let angle = 0; angle < 360; angle += 5) {
    const nearLetter = [0, 90, 180, 270].some((card) => {
      let diff = Math.abs(angle - card);
      if (diff > 180) {
        diff = 360 - diff;
      }
      return diff <= 10;
    });
    if (nearLetter) {
      continue;
    }
    const major = angle % 45 === 0;
    const medium = !major && angle % 10 === 0;
    const length = major ? 24 : medium ? 16 : 10;
    const start = polar(RIM, angle);
    const end = polar(RIM - length, angle);
    ticks.push(svg`
      <line
        class=${major ? "t-major" : medium ? "t-mid" : "t-minor"}
        x1=${start.x}
        y1=${start.y}
        x2=${end.x}
        y2=${end.y}
      ></line>
    `);
  }
  return svg`<g class="wc-ticks">${ticks}</g>`;
}

export function renderCardinals(): SVGTemplateResult {
  const letters: Array<[string, number]> = [
    ["N", 0],
    ["E", 90],
    ["S", 180],
    ["W", 270],
  ];
  return svg`<g class="wc-letters">${letters.map(([label, angle]) => {
    const point = polar(RIM - 12, angle);
    return svg`
      <text
        class=${label === "N" ? "north" : ""}
        x=${point.x}
        y=${point.y + 12}
        text-anchor="middle"
      >${label}</text>
    `;
  })}</g>`;
}

export function renderRose(
  sectors: RoseSector[] | null,
  gradientId: string,
): SVGTemplateResult {
  if (!sectors) {
    return svg``;
  }
  const inner = 100;
  const outer = 160;
  const strongest = Math.max(12, ...sectors.map((sector) => sector.speed));
  const petals = sectors.map((sector, index) => {
    if (!sector.share) {
      return svg``;
    }
    const radius = inner + (outer - inner) * Math.max(0.12, sector.share);
    const mid = index * 22.5;
    const start = polar(inner, mid - 8);
    const startOuter = polar(radius, mid - 8);
    const endOuter = polar(radius, mid + 8);
    const end = polar(inner, mid + 8);
    const glow = 0.35 + 0.65 * Math.min(1, sector.speed / strongest);
    return svg`
      <path
        class="wc-petal"
        fill=${`url(#${gradientId})`}
        style=${`opacity:${glow.toFixed(2)}`}
        d=${`M${start.x.toFixed(1)} ${start.y.toFixed(1)}L${startOuter.x.toFixed(1)} ${startOuter.y.toFixed(1)}A${radius.toFixed(1)} ${radius.toFixed(1)} 0 0 1 ${endOuter.x.toFixed(1)} ${endOuter.y.toFixed(1)}L${end.x.toFixed(1)} ${end.y.toFixed(1)}A${inner} ${inner} 0 0 0 ${start.x.toFixed(1)} ${start.y.toFixed(1)}Z`}
      ></path>
    `;
  });
  return svg`
    <defs>
      <radialGradient id=${gradientId} gradientUnits="userSpaceOnUse" cx=${C} cy=${C} r="164">
        <stop offset="0.6" stop-color="#cfe3f5" stop-opacity="0"></stop>
        <stop offset="1" stop-color="#cfe3f5" stop-opacity="0.55"></stop>
      </radialGradient>
    </defs>
    <g class="wc-rose">${petals}</g>
  `;
}

export function renderNeedle(direction: number | null): SVGTemplateResult {
  if (direction === null) {
    return svg``;
  }
  const head = 124;
  return svg`
    <g class="wc-arrow" transform=${`rotate(${Math.round(normalizeDegrees(direction))} ${C} ${C})`}>
      <polygon points="${C - 16},${C - head + 16} ${C + 16},${C - head + 16} ${C},${C - head - 16}"></polygon>
      <line x1=${C} y1=${C - head + 16} x2=${C} y2=${C - head + 28}></line>
      <circle cx=${C} cy=${C + head} r="10"></circle>
      <line x1=${C} y1=${C + head - 10} x2=${C} y2=${C + head - 22}></line>
    </g>
  `;
}
