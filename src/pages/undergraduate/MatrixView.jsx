import { Matrix } from '../highschool/MatrixView.jsx';
import { fmt, toMap, toRad } from './math.js';

/** The same calculation written as one 3×3 homogeneous transformation. */
export default function MatrixView({ pose }) {
  const c = Math.cos(toRad(pose.theta));
  const s = Math.sin(toRad(pose.theta));
  const { x, y } = toMap(pose);
  return (
    <div className="matrix-view">
      <div className="matrix-eq">
        <Matrix rows={[['x'], ['y'], ['1']]} />
        <span>=</span>
        <Matrix rows={[
          ['cos θ', '−sin θ', <>t<sub>x</sub></>],
          ['sin θ', 'cos θ', <>t<sub>y</sub></>],
          ['0', '0', '1'],
        ]} />
        <Matrix rows={[['ahead'], ['left'], ['1']]} />
      </div>
      <div className="matrix-eq">
        <Matrix rows={[[fmt(x)], [fmt(y)], ['1']]} />
        <span>=</span>
        <Matrix rows={[
          [fmt(c, 3), fmt(-s, 3), fmt(pose.tx, 1)],
          [fmt(s, 3), fmt(c, 3), fmt(pose.ty, 1)],
          ['0', '0', '1'],
        ]} />
        <Matrix rows={[[fmt(pose.bx, 1)], [fmt(pose.by, 1)], ['1']]} />
      </div>
    </div>
  );
}
