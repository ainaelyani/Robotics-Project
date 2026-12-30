import { endPoint, fmt, toRad } from './math.js';

export function Matrix({ rows, className }) {
  return (
    <span className={`matrix ${className || ''}`}>
      {rows.map((r, i) => (
        <span key={i} className="matrix-row">
          {r.map((c, j) => <span key={j}>{c}</span>)}
        </span>
      ))}
    </span>
  );
}

/** Bridge to Video 3: the same calculation written as a rotation matrix. */
export default function MatrixView({ d, theta }) {
  const c = Math.cos(toRad(theta));
  const s = Math.sin(toRad(theta));
  const { x, y } = endPoint(d, theta);
  return (
    <div className="matrix-view">
      <div className="matrix-eq">
        <Matrix rows={[['x'], ['y']]} />
        <span>=</span>
        <Matrix rows={[['cos θ', '−sin θ'], ['sin θ', 'cos θ']]} />
        <Matrix rows={[['d'], ['0']]} />
      </div>
      <div className="matrix-eq">
        <Matrix rows={[[fmt(x)], [fmt(y)]]} />
        <span>=</span>
        <Matrix rows={[[fmt(c, 3), fmt(-s, 3)], [fmt(s, 3), fmt(c, 3)]]} />
        <Matrix rows={[[fmt(d, 1)], ['0']]} />
      </div>
    </div>
  );
}
