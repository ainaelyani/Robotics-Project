// =============================================================
//  INTERACTIVE LEARNING PAGE
//  Rotation-matrix demo, plus links to the demo for each audience.
// =============================================================
import { useState } from 'react';
import { Arrow } from '../components/Layout.jsx';
import { videos } from '../data/site.js';
import { fmt, toRad } from './highschool/math.js';
import { Matrix } from './highschool/MatrixView.jsx';

const SIZE = 440;
const C = SIZE / 2;
const UNIT = 40;
const LIMIT = 5;
const px = (x) => C + x * UNIT;
const py = (y) => C - y * UNIT;

const ANGLES = [0, 30, 45, 90, 180, 270];
const ARROWS = [[4, 0], [0, 4], [3, 2]];

const DEMOS = [
  { v: videos.junior, tone: 'sage', title: 'Be the robot controller',
    text: 'Press buttons to walk and turn the robot. See what changes its position and what changes its orientation.' },
  { v: videos.highSchool, tone: 'lavender', title: 'Robot position simulator',
    text: 'Choose an angle and a distance, then watch trigonometry work out where the robot stops.' },
  { v: videos.undergraduate, tone: 'beige', title: 'Reference frame simulator',
    text: 'Move the robot and a cup, and convert a point from the robot frame to the map frame.' },
];

function VectorArrow({ x, y, className, marker }) {
  return (
    <line className={className} x1={C} y1={C} x2={px(x)} y2={py(y)} markerEnd={`url(#${marker})`} />
  );
}

function RotationDemo() {
  const [theta, setTheta] = useState(45);
  const [arrow, setArrow] = useState(0);
  const [vx, vy] = ARROWS[arrow];
  const c = Math.cos(toRad(theta));
  const s = Math.sin(toRad(theta));
  const x = vx * c - vy * s;
  const y = vx * s + vy * c;

  // Arc from the starting arrow to the rotated arrow, drawn as short segments.
  const start = Math.atan2(vy, vx);
  const arc = Array.from({ length: 61 }, (_, i) => {
    const a = start + (toRad(theta) * i) / 60;
    return `${i ? 'L' : 'M'} ${px(1.1 * Math.cos(a))} ${py(1.1 * Math.sin(a))}`;
  }).join(' ');
  const ticks = Array.from({ length: LIMIT * 2 + 1 }, (_, i) => i - LIMIT);

  return (
    <div className="sim">
      <div className="sim-stage">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img"
          aria-label={`Arrow (${vx}, ${vy}) rotated by ${theta} degrees now points to (${fmt(x)}, ${fmt(y)})`}>
          <defs>
            <marker id="rotHead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" className="rot-head" />
            </marker>
            <marker id="rotHeadStart" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" className="axis-head" />
            </marker>
          </defs>
          {ticks.map((t) => (
            <g key={t}>
              <line className="grid-major" x1={px(t)} y1="0" x2={px(t)} y2={SIZE} />
              <line className="grid-major" x1="0" y1={py(t)} x2={SIZE} y2={py(t)} />
              {t !== 0 && <text className="tick" x={px(t)} y={C + 14} textAnchor="middle">{t}</text>}
              {t !== 0 && <text className="tick" x={C - 8} y={py(t) + 3} textAnchor="end">{t}</text>}
            </g>
          ))}
          <line className="axis" x1="0" y1={C} x2={SIZE} y2={C} />
          <line className="axis" x1={C} y1="0" x2={C} y2={SIZE} />
          <text className="axis-label" x={SIZE - 14} y={C - 8}>x</text>
          <text className="axis-label" x={C + 8} y="15">y</text>
          <g className="theta"><path d={arc} fill="none" /></g>
          <VectorArrow x={vx} y={vy} className="rot-start" marker="rotHeadStart" />
          <VectorArrow x={x} y={y} className="rot-now" marker="rotHead" />
          <circle cx={C} cy={C} r="4" className="origin" />
        </svg>
        <p className="muted small rot-key">Dashed: before turning. Solid: after turning by θ.</p>
      </div>

      <div className="sim-panel">
        <div className="control">
          <label htmlFor="rot-range">
            <span className="c-t">Angle θ</span>
            <span className="control-value">{theta}°</span>
          </label>
          <input id="rot-range" type="range" min="0" max="360" step="1" value={theta}
            onChange={(e) => setTheta(Number(e.target.value))} className="range-t" />
          <div className="presets">
            {ANGLES.map((a) => (
              <button key={a} type="button" className={a === theta ? 'chip on' : 'chip'}
                aria-pressed={a === theta} onClick={() => setTheta(a)}>{a}°</button>
            ))}
          </div>
        </div>

        <div className="control">
          <strong>Starting arrow</strong>
          <div className="presets">
            {ARROWS.map(([ax, ay], i) => (
              <button key={i} type="button" className={i === arrow ? 'chip on' : 'chip'}
                aria-pressed={i === arrow} onClick={() => setArrow(i)}>({ax}, {ay})</button>
            ))}
          </div>
        </div>

        <div className="matrix-view rot-matrix">
          <div className="matrix-eq">
            <span>R =</span>
            <Matrix rows={[['cos θ', '−sin θ'], ['sin θ', 'cos θ']]} />
          </div>
          <div className="matrix-eq">
            <span>R =</span>
            <Matrix rows={[[fmt(c), fmt(-s)], [fmt(s), fmt(c)]]} />
          </div>
        </div>

        <ol className="steps">
          <li><span className="step-label">New x</span><span className="mono">{vx} × ({fmt(c)}) + {vy} × ({fmt(-s)}) = <b className="c-x">{fmt(x)}</b></span></li>
          <li><span className="step-label">New y</span><span className="mono">{vx} × ({fmt(s)}) + {vy} × ({fmt(c)}) = <b className="c-y">{fmt(y)}</b></span></li>
          <li className="answer"><span className="step-label">Tip is at</span><span>(<b className="c-x">{fmt(x)}</b>, <b className="c-y">{fmt(y)}</b>)</span></li>
        </ol>
      </div>
    </div>
  );
}

export default function Interactive() {
  return (
    <>
      <section className="page-head">
        <p className="eyebrow">Interactive Learning</p>
        <h1>Turn it and see</h1>
        <p className="lead">
          Rotate an arrow and watch the rotation matrix change with it. Then try the demo made for
          your level.
        </p>
      </section>

      <section className="section">
        <h2>Rotate the arrow</h2>
        <p className="muted">Drag the slider to turn the arrow around the origin.</p>
        <RotationDemo />
        <div className="explain">
          <h3>What is happening?</h3>
          <ul className="list">
            <li>
              The arrow shows which way a robot faces. The angle <span className="c-t">θ</span> says
              how far it has turned <strong>anticlockwise</strong> from where it started.
            </li>
            <li>
              The <strong>rotation matrix R</strong> is a small table of four numbers made from
              cos θ and sin θ. Multiplying the starting arrow by R gives the turned arrow.
            </li>
            <li>
              The arrow&rsquo;s <strong>length never changes</strong>. Rotation changes direction only.
            </li>
            <li>
              <strong>Try this:</strong> choose the arrow (4, 0) and predict where its tip will be at
              90°. Then press 90° to check.
            </li>
          </ul>
          <p className="muted small">Numbers are rounded to two decimal places.</p>
        </div>
      </section>

      <section className="section">
        <h2>Choose a demo for your level</h2>
        <div className="card-grid">
          {DEMOS.map(({ v, tone, title, text }) => (
            <a key={v.number} href={v.route} className="module-card">
              <div className={`module-top ${tone}`}><span className="mono-label">{v.level}</span></div>
              <div className="module-body">
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="more">Open demo and challenge <Arrow /></span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <nav className="pager">
        <a href="#/videos">← Video Gallery</a>
        <a href="#/reflection">Next: Reflection →</a>
      </nav>
    </>
  );
}
