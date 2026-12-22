import { useState } from 'react';
import { endPoint, fmt, toRad } from './math.js';

const ANGLES = [20, 30, 40, 45, 60, 70, 110, 120, 135, 150, 160, 200, 210, 225, 240, 250, 290, 300, 315, 330];
const TOL = 0.1;

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const newQuestion = (prev) => {
  let q;
  do q = { d: 2 + Math.floor(Math.random() * 9), theta: pick(ANGLES) };
  while (prev && q.d === prev.d && q.theta === prev.theta);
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

  const ans = endPoint(q.d, q.theta);

  const check = (e) => {
    e.preventDefault();
    const x = parse(xIn);
    const y = parse(yIn);
    if (Number.isNaN(x) || Number.isNaN(y)) {
      setResult({ ok: false, msg: 'Enter a number for both x and y.' });
      return;
    }
    const xOk = Math.abs(x - ans.x) <= TOL;
    const yOk = Math.abs(y - ans.y) <= TOL;
    let msg;
    if (xOk && yOk) msg = `Correct! The robot ends at (${fmt(ans.x)}, ${fmt(ans.y)}).`;
    else if (!xOk && !yOk && Math.abs(x - ans.y) <= TOL && Math.abs(y - ans.x) <= TOL)
      msg = 'Close. You swapped them. x uses cos θ and y uses sin θ.';
    else if ((!xOk && Math.abs(x + ans.x) <= TOL) || (!yOk && Math.abs(y + ans.y) <= TOL))
      msg = 'Check your sign. Which quadrant is the robot facing?';
    else if (xOk) msg = 'x is right, but check y = d sin θ.';
    else if (yOk) msg = 'y is right, but check x = d cos θ.';
    else msg = 'Not quite. Try the hint, or check your calculator is in DEGREES mode.';
    setResult({ ok: xOk && yOk, msg });
    setScore((s) => ({ right: s.right + (xOk && yOk ? 1 : 0), tried: s.tried + 1 }));
  };

  const next = () => {
    setQ((prev) => newQuestion(prev));
    setXIn('');
    setYIn('');
    setResult(null);
    setHint(false);
  };

  return (
    <div className="challenge card">
      <div className="challenge-head">
        <h3>Mini Challenge</h3>
        <span className="score">Score: {score.right} / {score.tried}</span>
      </div>
      <p className="challenge-q">
        A robot starts at the origin <b>(0, 0)</b>. It turns to face{' '}
        <b className="c-t">θ = {q.theta}°</b> and moves <b className="c-d">d = {q.d}</b> units.
        <br />
        <strong>Where does it end up?</strong>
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
        <button type="submit" className="btn primary">Check</button>
      </form>
      <p className="muted small">Round to 2 decimal places. Answers within ±{TOL} are accepted.</p>

      {result && !result.revealed && (
        <p className={result.ok ? 'feedback ok' : 'feedback bad'} role="status">{result.msg}</p>
      )}

      {hint && (
        <p className="hint">
          Hint: cos {q.theta}° = {fmt(Math.cos(toRad(q.theta)), 4)} and sin {q.theta}° ={' '}
          {fmt(Math.sin(toRad(q.theta)), 4)}. Now multiply each by d = {q.d}.
        </p>
      )}

      <div className="challenge-actions">
        {!hint && <button type="button" className="btn" onClick={() => setHint(true)}>Hint</button>}
        <button type="button" className="btn"
          onClick={() => { setResult({ revealed: true }); onShow(q.d, q.theta); }}>
          Show answer in simulator
        </button>
        <button type="button" className="btn" onClick={next}>New question →</button>
      </div>
    </div>
  );
}
