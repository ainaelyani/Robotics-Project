import { useEffect, useRef, useState } from 'react';
import { endPoint, fmt, quadrantNote, toRad } from './math.js';

export const SIZE = 520;
const C = SIZE / 2;
const RANGE = 12; // grid shows -12 .. 12 units
const S = (SIZE / 2 - 10) / RANGE; // pixels per unit
export const px = (x) => C + x * S;
export const py = (y) => C - y * S;

const D_MAX = 10;
const PRESETS = [0, 30, 45, 60, 90, 135, 180, 225, 270, 315];
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export function Grid() {
  const lines = [];
  for (let i = -RANGE; i <= RANGE; i++) {
    const major = i % 2 === 0;
    lines.push(
      <line key={`v${i}`} x1={px(i)} y1={py(-RANGE)} x2={px(i)} y2={py(RANGE)}
        className={major ? 'grid-major' : 'grid-minor'} />,
      <line key={`h${i}`} x1={px(-RANGE)} y1={py(i)} x2={px(RANGE)} y2={py(i)}
        className={major ? 'grid-major' : 'grid-minor'} />
    );
    if (major && i !== 0 && Math.abs(i) < RANGE) {
      lines.push(
        <text key={`lx${i}`} x={px(i)} y={py(0) + 14} className="tick" textAnchor="middle">{i}</text>,
        <text key={`ly${i}`} x={px(0) - 6} y={py(i) + 4} className="tick" textAnchor="end">{i}</text>
      );
    }
  }
  return (
    <g>
      {lines}
      <line x1={px(-RANGE)} y1={C} x2={px(RANGE)} y2={C} className="axis" markerEnd="url(#axisArrow)" />
      <line x1={C} y1={py(-RANGE)} x2={C} y2={py(RANGE)} className="axis" markerEnd="url(#axisArrow)" />
      <text x={px(RANGE) - 4} y={C - 8} className="axis-label" textAnchor="end">x</text>
      <text x={C + 8} y={py(RANGE) + 12} className="axis-label">y</text>
      <text x={C - 6} y={C + 14} className="tick" textAnchor="end">0</text>
    </g>
  );
}

function AngleArc({ heading }) {
  if (Math.abs(heading) < 1) return null;
  const r = 34;
  const a = toRad(heading);
  const end = [C + r * Math.cos(a), C - r * Math.sin(a)];
  const large = Math.abs(heading) > 180 ? 1 : 0;
  const sweep = heading > 0 ? 0 : 1;
  const mid = a / 2;
  return (
    <g className="theta">
      <path d={`M ${C + r} ${C} A ${r} ${r} 0 ${large} ${sweep} ${end[0]} ${end[1]}`} fill="none" />
      <text x={C + 52 * Math.cos(mid)} y={C - 52 * Math.sin(mid) + 5} textAnchor="middle">
        θ
      </text>
    </g>
  );
}

function Triangle({ x, y, d }) {
  if (d < 0.05) return null;
  const [ox, oy] = [px(0), py(0)];
  const [ax, ay] = [px(x), py(0)];
  const [tx, ty] = [px(x), py(y)];
  const showX = Math.abs(x) > 0.05;
  const showY = Math.abs(y) > 0.05;

  // Right-angle marker at the corner (x, 0), pointing back toward the origin and up/down toward P.
  const m = 10;
  const dx = x > 0 ? -m : m;
  const dy = y > 0 ? -m : m;

  // Label for d, pushed off the hypotenuse on the side away from the triangle.
  const len = Math.hypot(tx - ox, ty - oy) || 1;
  let nx = -(ty - oy) / len;
  let ny = (tx - ox) / len;
  const midX = (ox + tx) / 2;
  const midY = (oy + ty) / 2;
  if ((ax - midX) * nx + (ay - midY) * ny > 0) { nx = -nx; ny = -ny; }

  return (
    <g>
      {showX && showY && (
        <path className="right-angle" d={`M ${ax + dx} ${ay} L ${ax + dx} ${ay + dy} L ${ax} ${ay + dy}`} />
      )}
      {showX && <line className="leg-x" x1={ox} y1={oy} x2={ax} y2={ay} />}
      {showY && <line className="leg-y" x1={ax} y1={ay} x2={tx} y2={ty} />}
      <line className="hyp" x1={ox} y1={oy} x2={tx} y2={ty} />

      {showX && (
        <text className="lbl-x" x={(ox + ax) / 2} y={ay + (y >= 0 ? 32 : -10)} textAnchor="middle">
          x = {fmt(x)}
        </text>
      )}
      {showY && (
        <text className="lbl-y" x={ax + (x >= 0 ? 8 : -8)} y={(ay + ty) / 2 + 4}
          textAnchor={x >= 0 ? 'start' : 'end'}>
          y = {fmt(y)}
        </text>
      )}
      <text className="lbl-d" x={midX + nx * 16} y={midY + ny * 16 + 4} textAnchor="middle">
        d = {fmt(d, 1)}
      </text>
    </g>
  );
}

export function Robot({ x, y, heading }) {
  return (
    <g transform={`translate(${px(x)} ${py(y)}) rotate(${-heading})`} className="robot">
      <rect x="-9" y="-13" width="14" height="4" rx="1.5" className="wheel" />
      <rect x="-9" y="9" width="14" height="4" rx="1.5" className="wheel" />
      <rect x="-12" y="-10" width="22" height="20" rx="5" className="body" />
      <circle cx="3" cy="0" r="3" className="eye" />
      <path d="M 12 -6 L 22 0 L 12 6 Z" className="nose" />
    </g>
  );
}

export function CalculationSteps({ d, theta }) {
  const c = Math.cos(toRad(theta));
  const s = Math.sin(toRad(theta));
  const { x, y } = endPoint(d, theta);
  return (
    <ol className="steps">
      <li>
        <span className="step-label">Given</span>
        <span>
          <b className="c-d">d = {fmt(d, 1)}</b>, <b className="c-t">θ = {theta}°</b>
        </span>
      </li>
      <li>
        <span className="step-label">Find x</span>
        <span className="mono">
          <b className="c-x">x</b> = d cos θ = {fmt(d, 1)} × cos {theta}° = {fmt(d, 1)} × {fmt(c, 4)} ={' '}
          <b className="c-x">{fmt(x)}</b>
        </span>
      </li>
      <li>
        <span className="step-label">Find y</span>
        <span className="mono">
          <b className="c-y">y</b> = d sin θ = {fmt(d, 1)} × sin {theta}° = {fmt(d, 1)} × {fmt(s, 4)} ={' '}
          <b className="c-y">{fmt(y)}</b>
        </span>
      </li>
      <li className="answer">
        <span className="step-label">Answer</span>
        <span>
          Final position = (<b className="c-x">{fmt(x)}</b>, <b className="c-y">{fmt(y)}</b>)
        </span>
      </li>
      <li>
        <span className="step-label">Check</span>
        <span className="mono">
          √(x² + y²) = √({fmt(x)}² + {fmt(y)}²) = {fmt(Math.hypot(x, y))} = d ✓
        </span>
      </li>
    </ol>
  );
}

export default function RobotSimulator({ d, theta, setD, setTheta, playKey }) {
  const [anim, setAnim] = useState(null); // { h, r } while animating
  const raf = useRef(0);

  const stop = () => {
    cancelAnimationFrame(raf.current);
    setAnim(null);
  };

  const play = () => {
    cancelAnimationFrame(raf.current);
    const turnMs = 500 + (Math.abs(theta) / 360) * 1300;
    const moveMs = 400 + d * 140;
    const t0 = performance.now();
    const step = (now) => {
      const t = now - t0;
      if (t < turnMs) setAnim({ h: theta * ease(t / turnMs), r: 0 });
      else if (t < turnMs + moveMs) setAnim({ h: theta, r: d * ease((t - turnMs) / moveMs) });
      else return setAnim(null);
      raf.current = requestAnimationFrame(step);
    };
    setAnim({ h: 0, r: 0 });
    raf.current = requestAnimationFrame(step);
  };

  // Parent bumps playKey to load new values and replay (worked example / challenge).
  useEffect(() => {
    if (playKey) play();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playKey]);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const heading = anim ? anim.h : theta;
  const dist = anim ? anim.r : d;
  const { x, y } = endPoint(dist, heading);
  const final = endPoint(d, theta);
  const phase = anim ? (anim.r === 0 ? 'Turning to face θ…' : 'Moving forward d…') : null;

  const onD = (v) => { stop(); setD(clamp(Number(v) || 0, 0, D_MAX)); };
  const onTheta = (v) => { stop(); setTheta(clamp(Math.round(Number(v) || 0), 0, 360)); };

  const ray = toRad(heading);

  return (
    <div className="sim">
      <div className="sim-stage">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img"
          aria-label={`Robot facing ${theta} degrees moves ${d} units to (${fmt(final.x)}, ${fmt(final.y)})`}>
          <defs>
            <marker id="axisArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" className="axis-head" />
            </marker>
          </defs>
          <Grid />
          <line className="facing-ray" x1={C} y1={C}
            x2={C + SIZE * Math.cos(ray)} y2={C - SIZE * Math.sin(ray)} />
          <AngleArc heading={heading} />
          <Triangle x={x} y={y} d={dist} />
          <circle cx={C} cy={C} r="4" className="origin" />
          {!anim && dist > 0.05 && (
            <text className="lbl-point" x={px(x) + (x >= 0 ? 16 : -16)} y={py(y) + (y >= 0 ? -16 : 26)}
              textAnchor={x >= 0 ? 'start' : 'end'}>
              ({fmt(x)}, {fmt(y)})
            </text>
          )}
          <Robot x={x} y={y} heading={heading} />
        </svg>
        <div className="sim-status" aria-live="polite">{phase || '\u00a0'}</div>
      </div>

      <div className="sim-panel">
        <div className="control">
          <label htmlFor="theta-range">
            <span className="c-t">Angle θ</span>
            <span className="control-value">
              <input type="number" min="0" max="360" step="1" value={theta}
                onChange={(e) => onTheta(e.target.value)} aria-label="Angle in degrees" />°
            </span>
          </label>
          <input id="theta-range" type="range" min="0" max="360" step="1" value={theta}
            onChange={(e) => onTheta(e.target.value)} className="range-t" />
          <div className="presets">
            {PRESETS.map((a) => (
              <button key={a} type="button" className={a === theta ? 'chip on' : 'chip'}
                onClick={() => onTheta(a)}>{a}°</button>
            ))}
          </div>
        </div>

        <div className="control">
          <label htmlFor="d-range">
            <span className="c-d">Distance d</span>
            <span className="control-value">
              <input type="number" min="0" max={D_MAX} step="0.1" value={d}
                onChange={(e) => onD(e.target.value)} aria-label="Distance" /> units
            </span>
          </label>
          <input id="d-range" type="range" min="0" max={D_MAX} step="0.1" value={d}
            onChange={(e) => onD(e.target.value)} className="range-d" />
        </div>

        <button type="button" className="btn primary block" onClick={play} disabled={d === 0}>
          ▶ Animate: turn, then move
        </button>

        <p className="quadrant">{quadrantNote(theta)}</p>
        <CalculationSteps d={d} theta={theta} />
      </div>
    </div>
  );
}
