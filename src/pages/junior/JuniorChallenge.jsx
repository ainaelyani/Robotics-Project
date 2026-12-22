import { useState } from 'react';
import RobotSprite from '../../components/RobotSprite.jsx';
import { FACING_THING, WALLS, wrap } from './room.js';

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// h = which way the robot starts facing (0 door, 1 window, 2 back, 3 left)
// dir = -1 for a left turn, +1 for a right turn
function makeQuestion(h, dir) {
  const side = dir < 0 ? 'left' : 'right';
  const answer = wrap(h + dir);
  let options;
  if (h === 0 && dir < 0) {
    // Scene 5 of the video, word for word.
    options = [
      { label: 'The wall on its left', ok: true },
      { label: 'The wall on its right', ok: false },
      { label: 'The wall behind it', ok: false },
      { label: 'The door wall (no change)', ok: false },
    ];
  } else {
    // Other questions: the right wall is worked out from the turn.
    options = [0, 1, 2, 3].map((w) => ({
      label: cap(WALLS[w]) + (w === h ? ' (no change)' : ''),
      ok: w === answer,
    }));
  }
  return { h, dir, side, answer, options: shuffle(options), id: Math.random() };
}

const ALL = [0, 1, 2, 3].flatMap((h) => [-1, 1].map((dir) => [h, dir]));

function nextQuestion(prev) {
  let pick;
  do pick = ALL[Math.floor(Math.random() * ALL.length)];
  while (prev && pick[0] === prev.h && pick[1] === prev.dir);
  return makeQuestion(pick[0], pick[1]);
}

function MiniRoom({ h, dir }) {
  const c = 110;
  // A curved arrow beside the robot that shows which way it will turn
  // (drawn as if the robot faces right, then rotated with it).
  const turnPath = dir < 0
    ? 'M 42 -14 A 44 44 0 0 0 8 -44'
    : 'M 42 14 A 44 44 0 0 1 8 44';
  return (
    <svg viewBox="0 0 220 220" className="jr-mini" role="img"
      aria-label={`Small room. The robot is in the middle, facing ${FACING_THING[h]}. It will turn ${dir < 0 ? 'left' : 'right'}.`}>
      <rect x="40" y="40" width="140" height="140" className="jr-floor" />
      <rect x="40" y="40" width="140" height="140" className="jr-mini-walls" />
      <rect x="88" y="36" width="44" height="8" rx="2" className="jr-door" />
      <rect x="176" y="88" width="8" height="44" className="jr-window" />
      <text x="110" y="26" textAnchor="middle" className="jr-wall-label">Door</text>
      <text x="204" y="110" textAnchor="middle" className="jr-wall-label" transform="rotate(90 204 110)">Window</text>
      <text x="110" y="204" textAnchor="middle" className="jr-wall-label">Back wall</text>
      <text x="16" y="110" textAnchor="middle" className="jr-wall-label" transform="rotate(-90 16 110)">Left wall</text>
      <g transform={`translate(${c} ${c}) rotate(${h * 90 - 90})`}>
        <path d={turnPath} className="jr-turn-arrow" markerEnd="url(#jrTurnHead)" />
        <RobotSprite scale={1.6} />
      </g>
      <defs>
        <marker id="jrTurnHead" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" className="jr-turn-head" />
        </marker>
      </defs>
    </svg>
  );
}

export default function JuniorChallenge({ onTry }) {
  const [q, setQ] = useState(() => makeQuestion(0, -1)); // start with the video's question
  const [picked, setPicked] = useState(null); // index of the chosen option
  const [score, setScore] = useState({ right: 0, tried: 0 });
  const [scored, setScored] = useState(false); // only the first answer to each question counts

  const choose = (i) => {
    setPicked(i);
    if (!scored) {
      setScored(true);
      setScore((s) => ({ right: s.right + (q.options[i].ok ? 1 : 0), tried: s.tried + 1 }));
    }
  };

  const next = () => {
    setQ((prev) => nextQuestion(prev));
    setPicked(null);
    setScored(false);
  };

  const chosen = picked === null ? null : q.options[picked];
  let feedback = null;
  if (chosen && chosen.ok) {
    feedback = q.h === 0 && q.dir < 0
      ? 'Correct! Turning left by 90 degrees makes the robot face the wall that was on its left.'
      : `Correct! Turning ${q.side} by 90 degrees makes the robot face the wall that was on its ${q.side}: ${WALLS[q.answer]}.`;
  } else if (chosen) {
    feedback = `Not quite. Imagine standing where the robot stands, facing ${FACING_THING[q.h]}, then turn to your ${q.side}.`;
  }

  return (
    <div className="challenge card jr-challenge">
      <div className="challenge-head">
        <h3>Which wall now?</h3>
        <span className="score">Score: {score.right} / {score.tried}</span>
      </div>

      <div className="jr-challenge-body">
        <MiniRoom h={q.h} dir={q.dir} />
        <div>
          <p className="challenge-q">
            The robot faces {FACING_THING[q.h]} and turns <strong>90 degrees {q.side}</strong>.{' '}
            <strong>Which wall does it face now?</strong>
          </p>
          <div className="jr-answers" role="group" aria-label="Answer choices">
            {q.options.map((o, i) => {
              let cls = 'jr-answer';
              if (picked === i) cls += o.ok ? ' ok' : ' bad';
              return (
                <button key={`${q.id}-${o.label}`} type="button" className={cls}
                  aria-pressed={picked === i} onClick={() => choose(i)}>
                  {o.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div aria-live="polite" role="status">
        {feedback && <p className={chosen.ok ? 'feedback ok' : 'feedback bad'}>{feedback}</p>}
      </div>

      <div className="challenge-actions">
        <button type="button" className="btn"
          onClick={() => onTry(q.h, `Ready! The robot is back at the start, facing ${FACING_THING[q.h]}. Now press \u201cTurn ${q.side}\u201d.`)}>
          Try it in the controller
        </button>
        <button type="button" className="btn" onClick={next}>New question →</button>
      </div>
    </div>
  );
}
