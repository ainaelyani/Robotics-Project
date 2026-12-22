// =============================================================
//  VIDEO 1: JUNIOR SCHOOL PAGE (ages 13-15, no maths)
//  Video link: set `videos.junior.src` in src/data/site.js
//  Interactive parts live in src/pages/junior/.
// =============================================================
import { useRef, useState } from 'react';
import VideoPlayer from '../components/VideoPlayer.jsx';
import RobotSprite from '../components/RobotSprite.jsx';
import { videos } from '../data/site.js';
import RobotController from './junior/RobotController.jsx';
import JuniorChallenge from './junior/JuniorChallenge.jsx';

const LEARN = [
  {
    name: 'Position',
    text: 'Where the robot is.',
    icon: (
      <path d="M12 21s-6-5.6-6-10.5a6 6 0 0 1 12 0C18 15.4 12 21 12 21Zm0-8.2a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6Z"
        fill="currentColor" />
    ),
  },
  {
    name: 'Orientation',
    text: 'Which way the robot faces.',
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 5.5 15 13h-6Z" fill="currentColor" />
      </>
    ),
  },
  {
    name: 'Kinematics',
    text: 'How robots move: position and orientation together.',
    icon: (
      <path d="M4 18c3-8 9-10 15-10M15 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="2.2"
        strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
];

// Two-tile before/after pictures for "Walk vs turn".
function CompareFigure({ kind }) {
  const tile = (x) => <rect x={x} y="10" width="60" height="60" className="jr-cmp-tile" />;
  return (
    <svg viewBox="0 0 220 96" className="jr-cmp-fig" role="img"
      aria-label={kind === 'walk'
        ? 'Before: robot facing right. After: the robot is one tile further on, still facing right.'
        : 'Before: robot facing up. After: the robot is on the same spot, now facing left.'}>
      {tile(10)}
      {tile(150)}
      <path d="M 82 40 H 132 M 124 33 l 8 7 -8 7" className="jr-cmp-arrow" />
      <text x="40" y="88" textAnchor="middle" className="jr-wall-label">Before</text>
      <text x="180" y="88" textAnchor="middle" className="jr-wall-label">After</text>
      <g transform={kind === 'walk' ? 'translate(40 40) rotate(0)' : 'translate(40 40) rotate(-90)'}>
        <RobotSprite scale={1.05} />
      </g>
      <g transform={kind === 'walk' ? 'translate(180 40) rotate(0)' : 'translate(180 40) rotate(-180)'}>
        <RobotSprite scale={1.05} />
      </g>
    </svg>
  );
}

export default function Junior() {
  const v = videos.junior;
  const ctrlSection = useRef(null);
  const ctrl = useRef(null);
  const [preset, setPreset] = useState(null);

  // "Try it in the controller": set the robot up, then jump to it.
  const tryInController = (heading, note) => {
    setPreset({ heading, note });
    ctrlSection.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    ctrl.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <section className="page-head">
        <p className="eyebrow">Video {v.number} · {v.level}</p>
        <h1>{v.title}</h1>
        <p className="lead">
          How does a robot know which way it is facing? Meet our human robot and find out. No maths
          needed.
        </p>
      </section>

      <VideoPlayer video={v} />

      <section className="section">
        <h2>What you will learn</h2>
        <div className="jr-learn">
          {LEARN.map((k) => (
            <div key={k.name} className="card jr-learn-card">
              <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" className="jr-learn-icon">
                {k.icon}
              </svg>
              <div>
                <h3>{k.name}</h3>
                <p>{k.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Summary</h2>
        <p>
          To move around, a robot needs to know two things: <strong>where it is</strong>, and{' '}
          <strong>which way it is facing</strong>. Where it is, we call its <strong>position</strong>.
          Which way it faces, we call its <strong>orientation</strong>. Walking changes position.
          Turning changes orientation.
        </p>
        <p>
          In the video, Danial is our robot. The big arrow on his chest shows his front, and
          Fatimah gives the commands. The room and its floor tiles are our reference for saying where
          the robot is and which way it faces. We call this reference a <strong>frame</strong>.
        </p>
      </section>

      <section className="section">
        <h2>Walk vs turn</h2>
        <div className="jr-compare">
          <div className="card jr-compare-card">
            <span className="badge">Walk forward</span>
            <CompareFigure kind="walk" />
            <ul className="jr-compare-list">
              <li><span className="jr-yes" aria-hidden="true">✓</span><span>Position <strong>changes</strong> (a new spot)</span></li>
              <li><span className="jr-no" aria-hidden="true">=</span><span>Facing <strong>stays the same</strong></span></li>
            </ul>
          </div>
          <div className="card jr-compare-card">
            <span className="badge">Turn on the spot</span>
            <CompareFigure kind="turn" />
            <ul className="jr-compare-list">
              <li><span className="jr-no" aria-hidden="true">=</span><span>Position <strong>stays the same</strong> (same spot)</span></li>
              <li><span className="jr-yes" aria-hidden="true">✓</span><span>Facing <strong>changes</strong> (a new direction)</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section jr-anchor" ref={ctrlSection} id="controller">
        <h2>Interactive: Be the robot controller</h2>
        <p className="muted">
          You are Fatimah now. Give the robot commands and watch what changes. Or press{' '}
          <strong>Play the video&rsquo;s commands</strong> to see a demo.
        </p>
        <RobotController ref={ctrl} preset={preset} />
        <div className="explain">
          <ul className="list">
            <li>The <strong className="jr-white">arrow</strong> is the robot&rsquo;s front, just like the paper arrow on Danial&rsquo;s chest.</li>
            <li><strong>Walk forward</strong> changes the robot&rsquo;s <strong>position</strong>. Its facing stays the same.</li>
            <li><strong>Turn</strong> changes the robot&rsquo;s <strong>orientation</strong>. It stays on the same tile.</li>
          </ul>
          <p className="muted small jr-note">
            The grid is the robot&rsquo;s room. It is our <strong>frame</strong>: we use the tile
            numbers and the walls to say where the robot is and which way it faces.
          </p>
        </div>
      </section>

      <section className="section">
        <h2>Mini challenge</h2>
        <JuniorChallenge onTry={tryInController} />
      </section>

      <section className="section">
        <div className="preview-box">
          <span className="preview-tag">Next · Video 2 (High School)</span>
          <h2>Now let&rsquo;s measure the turn</h2>
          <p>
            You now know that a robot needs to know which way it is facing. In Video 2 we use{' '}
            <strong>angles</strong> to say exactly how much the robot turned, and then work out where
            it ends up after it moves.
          </p>
          <a className="btn" href="#/high-school">Continue to Video 2 →</a>
        </div>
      </section>

      <nav className="pager">
        <a href="#/videos">← Video Gallery</a>
        <a href="#/high-school">Next: High School →</a>
      </nav>
    </>
  );
}
