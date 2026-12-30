import { useState } from 'react';
import { fmt, par, rotate, toMap, toRad } from './math.js';

const ANGLES = [30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330];
const TOL = 0.1;

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const newQuestion = (prev) => {
  let q;
  do {
    q = {
      tx: pick([-4, -3, -2, -1, 1, 2, 3, 4]),
      ty: pick([-4, -3, -2, -1, 1, 2, 3, 4]),
      theta: pick(ANGLES),
      bx: pick([1, 2, 3, 4]),
      by: pick([-3, -2, -1, 1, 2, 3]),
    };
  } while (prev && q.theta === prev.theta);
  return q;
};
const parse = (s) => parseFloat(String(s).replace(',', '.'));

export default function MiniChallenge({ onShow }) {
  const [q, setQ] = useState(() => newQuestion());
  const [xIn, setXIn] = useState('');
  const [yIn, setYIn] = useState('');
  const [result, setResult] = useState(null); // { ok, msg } | { revealed: true }
  const [hint, setHint] = useState(false);
  const [score, setScore] = useState({ right: 0, tried: 0 });

  const ans = toMap(q);
  const done = Boolean(result && (result.ok || result.revealed));

  const check = (e) => {
    e.preventDefault();
    const x = parse(xIn);
    const y = parse(yIn);
    if (Number.isNaN(x) || Number.isNaN(y)) {
      setResult({ ok: false, msg: 'Enter a number for both x and y.' });
      return;
    }
    const near = (p) => Math.abs(x - p.x) <= TOL && Math.abs(y - p.y) <= TOL;
    const ok = near(ans);
    let msg;
    if (ok) msg = `Correct! The cup is at (${fmt(ans.x)}, ${fmt(ans.y)}) on the map.`;
    else if (near(rotate(q.theta, q.bx, q.by)))
      msg = 'Your rotation is right. Now add the robot\'s position t.';
    else if (near({ x: q.bx + q.tx, y: q.by + q.ty }))
      msg = 'You added t without rotating first. Work out R pᴮ, then add t.';
    else if (near(toMap({ ...q, theta: -q.theta })))
      msg = 'You used Rᵀ, which goes from A to B. The −sin θ belongs in the top row.';
    else if (near(toMap({ ...q, by: -q.by })))
      msg = 'Check left and right. Left of the robot is positive, right is negative.';
    else if (Math.abs(x - ans.x) <= TOL) msg = 'x is right, but check the second row of R and add the robot\'s y.';
    else if (Math.abs(y - ans.y) <= TOL) msg = 'y is right, but check the first row of R and add the robot\'s x.';
    else msg = 'Not quite. Try the hint, or check your calculator is in DEGREES mode.';
    setResult({ ok, msg });
    setScore((s) => ({ right: s.right + (ok ? 1 : 0), tried: s.tried + 1 }));
  };

  const next = () => {
    setQ((prev) => newQuestion(prev));
    setXIn('');
    setYIn('');
    setResult(null);
    setHint(false);
  };

  const c = Math.cos(toRad(q.theta));
  const s = Math.sin(toRad(q.theta));
  const side = Math.abs(q.by);

  return (
    <div className="challenge card">
      <div className="challenge-head">
        <h3>Mini Challenge</h3>
        <span className="score">Score: {score.right} / {score.tried}</span>
      </div>
      <p className="challenge-q">
        A robot is at <b className="c-d">t = ({q.tx}, {q.ty})</b> and faces{' '}
        <b className="c-t">θ = {q.theta}°</b>. It sees a cup <b className="c-x">{q.bx} ahead</b> and{' '}
        <b className="c-y">{side} to its {q.by > 0 ? 'left' : 'right'}</b>.
        <br />
        <strong>Where is the cup on the map?</strong>
      </p>

      <form className="challenge-form" onSubmit={check}>
        <label>
          <span className="c-x">x =</span>
          <input inputMode="decimal" value={xIn} onChange={(e) => setXIn(e.target.value)} placeholder="0.00" />
        </label>
        <label>
          <span className="c-y">y =</span>
          <input inputMode="decimal" value={yIn} onChange={(e) => setYIn(e.target.value)} placeholder="0.00" />
        </label>
        <button type="submit" className="btn primary" disabled={done}>Check</button>
      </form>
      <p className="muted small">Round to 2 decimal places. Answers within ±{TOL} are accepted.</p>

      {result && !result.revealed && (
        <p className={result.ok ? 'feedback ok' : 'feedback bad'} role="status">{result.msg}</p>
      )}

      {hint && (
        <p className="hint">
          Hint: p<sup>B</sup> = ({q.bx}, {q.by}), cos {q.theta}° = {fmt(c, 4)} and sin {q.theta}° = {fmt(s, 4)}.
          Rotate first: x = {par(c, 4)} × {q.bx} − {par(s, 4)} × {par(q.by, 0)}. Do the same for y with the
          second row of R, then add t.
        </p>
      )}

      <div className="challenge-actions">
        {!hint && <button type="button" className="btn" onClick={() => setHint(true)}>Hint</button>}
        <button type="button" className="btn"
          onClick={() => { if (!done) setResult({ revealed: true }); onShow(q); }}>
          Show answer in simulator
        </button>
        <button type="button" className="btn" onClick={next}>New question →</button>
      </div>
    </div>
  );
}
