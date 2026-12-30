import { useEffect, useRef, useState } from 'react';
import { Grid, Robot, SIZE, px, py } from '../highschool/RobotSimulator.jsx';
import { axesNote, fmt, par, rotate, toMap, toRad } from './math.js';

export const T_MAX = 5; // robot position: -5 .. 5 on each map axis
export const B_MAX = 4; // cup position: -4 .. 4 on each robot axis
const AXIS = 2.6; // drawn length of the robot's axes, in units

const PRESETS = [0, 30, 45, 60, 90, 135, 180, 225, 270, 315];
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/** Arc from the map's x direction to the robot's heading, drawn at the robot. */
function AngleArc({ ox, oy, heading }) {
  if (Math.abs(heading) < 1) return null;
  const r = 34;
  const a = toRad(Math.min(heading, 359.9));
  const large = heading > 180 ? 1 : 0;
  return (
    <g className="theta">
      <path d={`M ${ox + r} ${oy} A ${r} ${r} 0 ${large} 0 ${ox + r * Math.cos(a)} ${oy - r * Math.sin(a)}`} fill="none" />
      <text x={ox + 50 * Math.cos(a / 2)} y={oy - 50 * Math.sin(a / 2) + 5} textAnchor="middle">θ</text>
    </g>
  );
}

/** The robot's own axes (frame B). */
function RobotAxes({ tx, ty, heading }) {
  const axis = (bx, by, lx, ly, cls, name) => {
    const tip = rotate(heading, bx * AXIS, by * AXIS);
    const lbl = rotate(heading, lx, ly);
    return (
      <g className={cls}>
        <line x1={px(tx)} y1={py(ty)} x2={px(tx + tip.x)} y2={py(ty + tip.y)} markerEnd={`url(#${cls}-head)`} />
        <text x={px(tx + lbl.x)} y={py(ty + lbl.y) + 4} textAnchor="middle">
          {name}<tspan dy="3" fontSize="9">B</tspan>
        </text>
      </g>
    );
  };
  return <g>{axis(1, 0, 1.9, 0.7, 'ug-axis-x', 'x')}{axis(0, 1, 0, AXIS + 0.7, 'ug-axis-y', 'y')}</g>;
}

/** Arrow t from the map origin to the robot. */
function Translation({ tx, ty }) {
  const len = Math.hypot(tx, ty);
  if (len < 0.05) return null;
  const nx = -ty / len;
  const ny = tx / len;
  return (
    <g>
      <line className="hyp" x1={px(0)} y1={py(0)} x2={px(tx)} y2={py(ty)} />
      <text className="lbl-d" x={px(tx / 2 - nx * 0.8)} y={py(ty / 2 - ny * 0.8) + 4} textAnchor="middle">t</text>
    </g>
  );
}

function Cup({ x, y }) {
  return (
    <g transform={`translate(${px(x)} ${py(y)})`} className="ug-cup">
      <path d="M 7 -4 h 3 a 3 3 0 0 1 3 3 v 2 a 3 3 0 0 1 -3 3 h -3" className="handle" />
      <rect x="-7" y="-8" width="14" height="16" rx="3" />
    </g>
  );
}

export function CalculationSteps({ pose }) {
  const { tx, ty, theta, bx, by } = pose;
  const c = Math.cos(toRad(theta));
  const s = Math.sin(toRad(theta));
  const r = rotate(theta, bx, by);
  const p = toMap(pose);
  return (
    <ol className="steps">
      <li>
        <span className="step-label">Given</span>
        <span>
          <b className="c-d">t = ({fmt(tx, 1)}, {fmt(ty, 1)})</b>, <b className="c-t">θ = {theta}°</b>,{' '}
          p<sup>B</sup> = (<b className="c-x">{fmt(bx, 1)}</b>, <b className="c-y">{fmt(by, 1)}</b>)
        </span>
      </li>
      <li>
        <span className="step-label">Matrix R</span>
        <span className="mono">cos {theta}° = {fmt(c, 4)}, sin {theta}° = {fmt(s, 4)}</span>
      </li>
      <li>
        <span className="step-label">Find x</span>
        <span className="mono">
          <b className="c-x">x</b> = {par(c, 4)} × {par(bx, 1)} − {par(s, 4)} × {par(by, 1)} + {par(tx, 1)} ={' '}
          <b className="c-x">{fmt(p.x)}</b>
        </span>
      </li>
      <li>
        <span className="step-label">Find y</span>
        <span className="mono">
          <b className="c-y">y</b> = {par(s, 4)} × {par(bx, 1)} + {par(c, 4)} × {par(by, 1)} + {par(ty, 1)} ={' '}
          <b className="c-y">{fmt(p.y)}</b>
        </span>
      </li>
      <li className="answer">
        <span className="step-label">Answer</span>
        <span>
          Cup on the map = (<b className="c-x">{fmt(p.x)}</b>, <b className="c-y">{fmt(p.y)}</b>)
        </span>
      </li>
      <li>
        <span className="step-label">Check</span>
        <span className="mono">
          |R p<sup>B</sup>| = {fmt(Math.hypot(r.x, r.y))} = |p<sup>B</sup>| ✓
        </span>
      </li>
    </ol>
  );
}

/** Number box that keeps what is being typed (such as a lone "-") until it is a valid number. */
function NumberInput({ value, onChange, ...rest }) {
  const [draft, setDraft] = useState(null);
  return (
    <input type="number" {...rest} value={draft ?? value}
      onChange={(e) => {
        setDraft(e.target.value);
        if (e.target.value !== '') onChange(e.target.value);
      }}
      onBlur={() => setDraft(null)} />
  );
}

function Slider({ id, label, className, rangeClass, value, max, onChange }) {
  return (
    <div className="control">
      <label htmlFor={id}>
        <span className={className}>{label}</span>
        <span className="control-value">
          <NumberInput min={-max} max={max} step="0.5" value={value} onChange={onChange} aria-label={`${label} value`} />
        </span>
      </label>
      <input id={id} type="range" min={-max} max={max} step="0.5" value={value}
        onChange={(e) => onChange(e.target.value)} className={rangeClass} />
    </div>
  );
}

export default function FrameSimulator({ pose, setPose, playKey }) {
  const { tx, ty, theta, bx, by } = pose;
  const [anim, setAnim] = useState(null); // { h, k } while animating: heading, fraction of t
  const raf = useRef(0);

  const stop = () => {
    cancelAnimationFrame(raf.current);
    setAnim(null);
  };

  const play = () => {
    cancelAnimationFrame(raf.current);
    const turnMs = 500 + (theta / 360) * 1300;
    const moveMs = 400 + Math.hypot(tx, ty) * 140;
    const t0 = performance.now();
    const step = (now) => {
      const t = Math.max(0, now - t0);
      if (t < turnMs) setAnim({ h: theta * ease(t / turnMs), k: 0 });
      else if (t < turnMs + moveMs) setAnim({ h: theta, k: ease((t - turnMs) / moveMs) });
      else return setAnim(null);
      raf.current = requestAnimationFrame(step);
    };
    setAnim({ h: 0, k: 0 });
    raf.current = requestAnimationFrame(step);
  };

  // Parent bumps playKey to load new values and replay (worked example / challenge).
  useEffect(() => {
    if (playKey) play();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playKey]);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const heading = anim ? anim.h : theta;
  const k = anim ? anim.k : 1;
  const now = { tx: tx * k, ty: ty * k, theta: heading, bx, by };
  const corner = toMap({ ...now, by: 0 }); // bx ahead of the robot, before stepping sideways
  const cup = toMap(now);
  const final = toMap(pose);
  const phase = anim ? (anim.k === 0 ? 'Rotating by θ: R pᴮ…' : 'Translating by t: + t…') : null;

  const set = (key, lo, hi) => (v) => {
    stop();
    setPose({ ...pose, [key]: clamp(Number(v) || 0, lo, hi) });
  };
  const onTheta = (v) => set('theta', 0, 360)(Math.round(Number(v) || 0));

  const [ox, oy] = [px(now.tx), py(now.ty)];
  const right = cup.x >= now.tx;

  return (
    <div className="sim">
      <div className="sim-stage">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img"
          aria-label={`Robot at (${fmt(tx, 1)}, ${fmt(ty, 1)}) facing ${theta} degrees sees a cup at (${fmt(final.x)}, ${fmt(final.y)}) on the map`}>
          <defs>
            {[['axisArrow', 'axis-head', 7], ['ug-axis-x-head', 'ug-head-x', 5], ['ug-axis-y-head', 'ug-head-y', 5]].map(([id, cls, size]) => (
              <marker key={id} id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth={size} markerHeight={size} orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" className={cls} />
              </marker>
            ))}
          </defs>
          <Grid />
          <line className="facing-ray" x1={ox} y1={oy} x2={ox + 60} y2={oy} />
          <Translation tx={now.tx} ty={now.ty} />
          <line className="leg-x ug-leg" x1={ox} y1={oy} x2={px(corner.x)} y2={py(corner.y)} />
          <line className="leg-y ug-leg" x1={px(corner.x)} y1={py(corner.y)} x2={px(cup.x)} y2={py(cup.y)} />
          <RobotAxes tx={now.tx} ty={now.ty} heading={heading} />
          <AngleArc ox={ox} oy={oy} heading={heading} />
          <circle cx={px(0)} cy={py(0)} r="4" className="origin" />
          <Robot x={now.tx} y={now.ty} heading={heading} />
          <Cup x={cup.x} y={cup.y} />
          {!anim && (
            <text className="lbl-point" x={px(cup.x) + (right ? 16 : -14)} y={py(cup.y) + (cup.y >= now.ty ? -12 : 22)}
              textAnchor={right ? 'start' : 'end'}>
              ({fmt(cup.x)}, {fmt(cup.y)})
            </text>
          )}
        </svg>
        <div className="sim-status" aria-live="polite">{phase || '\u00a0'}</div>
      </div>

      <div className="sim-panel">
        <div className="control">
          <label htmlFor="ug-theta">
            <span className="c-t">Robot heading θ</span>
            <span className="control-value">
              <NumberInput min="0" max="360" step="1" value={theta} onChange={onTheta} aria-label="Heading in degrees" />°
            </span>
          </label>
          <input id="ug-theta" type="range" min="0" max="360" step="1" value={theta}
            onChange={(e) => onTheta(e.target.value)} className="range-t" />
          <div className="presets">
            {PRESETS.map((a) => (
              <button key={a} type="button" className={a === theta ? 'chip on' : 'chip'}
                onClick={() => onTheta(a)}>{a}°</button>
            ))}
          </div>
        </div>

        <div className="ug-pair">
          <Slider id="ug-tx" label="Robot x" className="c-d" rangeClass="range-d" value={tx} max={T_MAX} onChange={set('tx', -T_MAX, T_MAX)} />
          <Slider id="ug-ty" label="Robot y" className="c-d" rangeClass="range-d" value={ty} max={T_MAX} onChange={set('ty', -T_MAX, T_MAX)} />
          <Slider id="ug-bx" label="Cup ahead" className="c-x" rangeClass="ug-range-x" value={bx} max={B_MAX} onChange={set('bx', -B_MAX, B_MAX)} />
          <Slider id="ug-by" label="Cup left" className="c-y" rangeClass="ug-range-y" value={by} max={B_MAX} onChange={set('by', -B_MAX, B_MAX)} />
        </div>

        <button type="button" className="btn primary block" onClick={play}>
          ▶ Animate: rotate, then translate
        </button>

        <p className="quadrant">{axesNote(theta)}</p>
        <CalculationSteps pose={pose} />
      </div>
    </div>
  );
}
