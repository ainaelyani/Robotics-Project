import { useEffect, useId, useRef, useState } from 'react';
import RobotSprite from '../../components/RobotSprite.jsx';
import { FACING_THING, STEP, WALLS, headingOf, nearestTurns } from './room.js';

// ---- room drawing (top view) ----
const N = 6; // 6 by 6 tiles
const T = 60; // tile size
const X0 = 50; // room left edge
const Y0 = 40; // room top edge
const W = N * T;
const VIEW_W = X0 + W + 34;
const VIEW_H = Y0 + W + 44;

const tileX = (col) => X0 + (col - 1) * T + T / 2;
const tileY = (row) => Y0 + (N - row) * T + T / 2;

const START = { col: 3, row: 1 };

// The video's commands (Scenes 3 and 4), played by the demo button.
const DEMO = [
  { say: 'Walk forward', act: 'walk' },
  { say: 'Walk forward', act: 'walk' },
  { say: 'Turn right', act: 'right' },
  { say: 'Walk forward', act: 'walk' },
  { say: 'Turn left', act: 'left' },
  { say: 'Turn left', act: 'left' },
  { say: 'Face the door', act: 'door' },
];
const DEMO_MS = 1300;

// The four walls as line segments, in heading order (door, window, back, left).
const WALL_LINES = [
  [X0, Y0, X0 + W, Y0],
  [X0 + W, Y0, X0 + W, Y0 + W],
  [X0, Y0 + W, X0 + W, Y0 + W],
  [X0, Y0, X0, Y0 + W],
];

function Room({ facing, clipId }) {
  const tiles = [];
  for (let i = 1; i < N; i++) {
    tiles.push(
      <line key={`v${i}`} x1={X0 + i * T} y1={Y0} x2={X0 + i * T} y2={Y0 + W} className="grid-major" />,
      <line key={`h${i}`} x1={X0} y1={Y0 + i * T} x2={X0 + W} y2={Y0 + i * T} className="grid-major" />
    );
  }
  const doorX = X0 + 2 * T + 12;
  const doorW = 2 * T - 24;
  const winY = Y0 + 2 * T + 6;
  const winH = 2 * T - 12;
  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <rect x={X0} y={Y0} width={W} height={W} />
        </clipPath>
      </defs>
      <rect x={X0} y={Y0} width={W} height={W} className="jr-floor" />
      {tiles}

      {/* walls, with the one the robot faces highlighted */}
      {WALL_LINES.map(([x1, y1, x2, y2], h) => (
        <line key={h} x1={x1} y1={y1} x2={x2} y2={y2}
          className={h === facing ? 'jr-wall on' : 'jr-wall'} />
      ))}

      {/* door on the top wall */}
      <rect x={doorX} y={Y0 - 5} width={doorW} height={10} rx="2" className="jr-door" />
      <circle cx={doorX + doorW - 12} cy={Y0} r="2.5" className="jr-door-knob" />
      <text x={X0 + W / 2} y={Y0 - 14} textAnchor="middle" className="jr-wall-label">Door</text>

      {/* window on the right wall */}
      <rect x={X0 + W - 4} y={winY} width={8} height={winH} className="jr-window" />
      <text x={X0 + W + 22} y={Y0 + W / 2} textAnchor="middle" className="jr-wall-label"
        transform={`rotate(90 ${X0 + W + 22} ${Y0 + W / 2})`}>Window</text>

      <text x={X0 + W / 2} y={Y0 + W + 38} textAnchor="middle" className="jr-wall-label">Back wall</text>
      <text x={16} y={Y0 + W / 2} textAnchor="middle" className="jr-wall-label"
        transform={`rotate(-90 16 ${Y0 + W / 2})`}>Left wall</text>

      {/* column and row numbers: the room is our frame */}
      {Array.from({ length: N }, (_, i) => (
        <g key={`n${i}`}>
          <text x={tileX(i + 1)} y={Y0 + W + 17} textAnchor="middle" className="tick">{i + 1}</text>
          <text x={X0 - 9} y={tileY(i + 1) + 4} textAnchor="end" className="tick">{i + 1}</text>
        </g>
      ))}
    </g>
  );
}

export default function RobotController({ preset, ref }) {
  const clipId = useId().replace(/:/g, '') + 'room';
  const helpId = useId();
  const [pos, setPos] = useState(START);
  const [turns, setTurns] = useState(0); // quarter turns, counted clockwise from "facing the door"
  const [msg, setMsg] = useState({ text: 'Press a button (or use the arrow keys) to move the robot.', tone: '' });
  const [flash, setFlash] = useState({ which: '', n: 0 });
  const [demo, setDemo] = useState(null); // index into DEMO while the demo plays
  const timer = useRef(0);

  const facing = headingOf(turns);
  const say = (text, tone = 'ok') => setMsg({ text, tone });
  const bump = (which) => setFlash((f) => ({ which, n: f.n + 1 }));

  const turn = (dir, prefix = '') => {
    setTurns((t) => t + dir);
    say(`${prefix}Orientation changed. Position stayed the same.`);
    bump('facing');
  };

  const walk = (prefix = '') => {
    const [dc, dr] = STEP[facing];
    const next = { col: pos.col + dc, row: pos.row + dr };
    if (next.col < 1 || next.col > N || next.row < 1 || next.row > N) {
      say(`${prefix}Oops, there is a wall in the way. Try turning!`, 'bad');
      return;
    }
    setPos(next);
    say(`${prefix}Position changed. Orientation stayed the same.`);
    bump('pos');
  };

  const faceDoor = (prefix = '') => {
    if (facing === 0) {
      say(`${prefix}The robot already faces the door.`);
      return;
    }
    setTurns((t) => nearestTurns(t, 0));
    say(`${prefix}Orientation changed. Position stayed the same.`);
    bump('facing');
  };

  const reset = (heading = 0, text = 'Back to the start.') => {
    setPos(START);
    setTurns((t) => nearestTurns(t, heading));
    say(text, '');
    setFlash((f) => ({ which: '', n: f.n + 1 }));
  };

  const stopDemo = () => {
    clearTimeout(timer.current);
    setDemo(null);
  };

  const startDemo = () => {
    reset(0, 'Demo: the robot starts here, facing the door. Watch Fatimah\u2019s commands.');
    setDemo(0);
  };

  // Play one demo step, then wait and move on to the next.
  useEffect(() => {
    if (demo === null) return undefined;
    timer.current = setTimeout(() => {
      if (demo >= DEMO.length) {
        setDemo(null);
        say('Demo finished. Now it is your turn!', '');
        return;
      }
      const step = DEMO[demo];
      const prefix = `Fatimah says \u201c${step.say}.\u201d `;
      if (step.act === 'walk') walk(prefix);
      else if (step.act === 'left') turn(-1, prefix);
      else if (step.act === 'right') turn(1, prefix);
      else faceDoor(prefix);
      setDemo(demo + 1);
    }, DEMO_MS);
    return () => clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [demo]);

  // The challenge below can set up the robot (start spot, facing a wall).
  useEffect(() => {
    if (!preset) return;
    stopDemo();
    reset(preset.heading, preset.note);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preset]);

  const onKeyDown = (e) => {
    const keys = { ArrowLeft: () => turn(-1), ArrowRight: () => turn(1), ArrowUp: () => walk() };
    const fn = keys[e.key];
    if (!fn) return;
    e.preventDefault(); // stop the page scrolling, only while the controller has focus
    if (demo !== null) stopDemo();
    fn();
  };

  const playing = demo !== null;
  const rotation = turns * 90 - 90; // the sprite is drawn facing right

  return (
    <div className="jr-controller" ref={ref} tabIndex={0} role="group"
      aria-label="Robot controller" aria-describedby={helpId} onKeyDown={onKeyDown}>
      <figure className="jr-stage">
        <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} role="img"
          aria-label={`Top view of the room. The robot is at column ${pos.col}, row ${pos.row}, facing ${WALLS[facing]}.`}>
          <Room facing={facing} clipId={clipId} />
          <g clipPath={`url(#${clipId})`}>
            <g className="jr-move" style={{ transform: `translate(${tileX(pos.col)}px, ${tileY(pos.row)}px)` }}>
              <g className="jr-spin" style={{ transform: `rotate(${rotation}deg)` }}>
                <line x1="32" y1="0" x2={W * 1.5} y2="0" className="jr-facing-line" />
                <RobotSprite scale={1.45} />
              </g>
            </g>
          </g>
        </svg>
        <figcaption className="muted small">Top view of the room</figcaption>
      </figure>

      <div className="jr-panel">
        <div className="jr-badges">
          <span key={`p${flash.which === 'pos' ? flash.n : 0}`}
            className={flash.which === 'pos' ? 'jr-badge pos flash' : 'jr-badge pos'}>
            <span className="jr-badge-k">Position</span>
            column {pos.col}, row {pos.row}
          </span>
          <span key={`f${flash.which === 'facing' ? flash.n : 0}`}
            className={flash.which === 'facing' ? 'jr-badge face flash' : 'jr-badge face'}>
            <span className="jr-badge-k">Facing</span>
            {WALLS[facing]}
          </span>
        </div>

        <div className="jr-controls">
          <button type="button" className="btn jr-ctrl jr-left" onClick={() => turn(-1)} disabled={playing}
            aria-label="Turn left">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M9 7H15a5 5 0 0 1 0 10H11M9 7l4-4M9 7l4 4" fill="none" stroke="currentColor"
                strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Turn left
          </button>
          <button type="button" className="btn jr-ctrl jr-right" onClick={() => turn(1)} disabled={playing}
            aria-label="Turn right">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M15 7H9a5 5 0 0 0 0 10h4M15 7l-4-4M15 7l-4 4" fill="none" stroke="currentColor"
                strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Turn right
          </button>
          <button type="button" className="btn primary jr-ctrl jr-walk" onClick={() => walk()} disabled={playing}
            aria-label="Walk forward one tile">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M12 20V5M6 11l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2.2"
                strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Walk forward
          </button>
          <button type="button" className="btn jr-ctrl jr-reset" onClick={() => reset()} disabled={playing}
            aria-label="Reset the robot to the start">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v5h5" fill="none" stroke="currentColor" strokeWidth="2.2"
                strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Reset
          </button>
        </div>

        {playing ? (
          <button type="button" className="btn block jr-demo" onClick={stopDemo}>■ Stop the demo</button>
        ) : (
          <button type="button" className="btn lime block jr-demo" onClick={startDemo}>
            ▶ Play the video&rsquo;s commands
          </button>
        )}

        <p className={msg.tone ? `feedback ${msg.tone} jr-msg` : 'jr-msg jr-msg-plain'} aria-live="polite" role="status">
          {msg.text}
        </p>
        <p id={helpId} className="muted small jr-keys">
          Keyboard: click or tab into the controller, then use <kbd>←</kbd> turn left, <kbd>→</kbd> turn
          right, <kbd>↑</kbd> walk forward. The robot is facing {FACING_THING[facing]}.
        </p>
      </div>
    </div>
  );
}
