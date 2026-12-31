// Natural frequency of the spring (rad/s) and its damping ratio. A ratio just
// under 1 lets the needle settle like a real vane without visibly overshooting.
const STIFFNESS = 5;
const DAMPING = 0.85;
const MAX_SPEED = 240;
const STEP = 1 / 120;
const REST_ANGLE = 0.05;
const REST_SPEED = 0.5;

/** Signed shortest turn from one bearing to another, in [-180, 180). */
export function shortestTurn(from: number, to: number): number {
  return ((((to - from) % 360) + 540) % 360) - 180;
}

/**
 * Moves a compass needle toward a bearing with a damped spring. The angle is
 * unbounded, so crossing north takes the short way, and velocity carries over
 * when a new reading arrives mid-turn.
 */
export class NeedleMotion {
  private _angle: number | null = null;
  private _target = 0;
  private _velocity = 0;
  private _frame = 0;
  private _last = 0;
  private readonly _draw: (angle: number) => void;

  constructor(draw: (angle: number) => void) {
    this._draw = draw;
  }

  set(direction: number | null): void {
    if (direction === null) {
      this.stop();
      this._angle = null;
      return;
    }
    if (
      this._angle === null ||
      document.hidden ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      this.stop();
      this._angle = this._target = direction;
      this._draw(direction);
      return;
    }
    this._target = this._angle + shortestTurn(this._angle, direction);
    this._draw(this._angle);
    if (!this._frame && !this._atRest()) {
      this._last = performance.now();
      this._frame = requestAnimationFrame(this._tick);
    }
  }

  /** Finish any turn in progress and stop animating. */
  stop(): void {
    if (this._frame) {
      cancelAnimationFrame(this._frame);
      this._frame = 0;
    }
    this._velocity = 0;
    if (this._angle !== null) {
      this._angle = this._target;
      this._draw(this._angle);
    }
  }

  private _atRest(): boolean {
    return (
      this._angle !== null &&
      Math.abs(this._target - this._angle) < REST_ANGLE &&
      Math.abs(this._velocity) < REST_SPEED
    );
  }

  private _tick = (now: number): void => {
    this._frame = 0;
    if (this._angle === null) {
      return;
    }
    const elapsed = Math.max(0, (now - this._last) / 1000);
    this._last = now;
    if (elapsed > 1) {
      this.stop();
      return;
    }
    let remaining = elapsed;
    while (remaining > 0) {
      const dt = Math.min(STEP, remaining);
      remaining -= dt;
      const pull = STIFFNESS * STIFFNESS * (this._target - this._angle);
      const drag = 2 * DAMPING * STIFFNESS * this._velocity;
      this._velocity = Math.max(
        -MAX_SPEED,
        Math.min(MAX_SPEED, this._velocity + (pull - drag) * dt),
      );
      this._angle += this._velocity * dt;
    }
    if (this._atRest()) {
      this.stop();
      return;
    }
    this._draw(this._angle);
    this._frame = requestAnimationFrame(this._tick);
  };
}
