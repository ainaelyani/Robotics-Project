// =============================================================
//  VIDEO 2: HIGH SCHOOL / PRE-UNIVERSITY PAGE
//  Video link: set `videos.highSchool.src` in src/data/site.js
// =============================================================
import { useRef, useState } from 'react';
import VideoPlayer from '../components/VideoPlayer.jsx';
import { videos } from '../data/site.js';
import RobotSimulator from './highschool/RobotSimulator.jsx';
import MiniChallenge from './highschool/MiniChallenge.jsx';
import MatrixView from './highschool/MatrixView.jsx';

export default function HighSchool() {
  const v = videos.highSchool;
  const [d, setD] = useState(6);
  const [theta, setTheta] = useState(35);
  const [playKey, setPlayKey] = useState(0);
  const simRef = useRef(null);

  const loadIntoSim = (newD, newTheta) => {
    setD(newD);
    setTheta(newTheta);
    setPlayKey((k) => k + 1);
    simRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <section className="page-head">
        <p className="eyebrow">Video {v.number} · {v.level}</p>
        <h1>{v.title}</h1>
        <p className="lead">
          A robot faces an angle <span className="c-t">θ</span> and drives forward a distance{' '}
          <span className="c-d">d</span>. Where does it stop? We can find out using trigonometry.
        </p>
      </section>

      <VideoPlayer video={v} />

      <section className="section">
        <h2>Summary</h2>
        <p>
          In Video 1 we learned that a robot needs to know <em>which way it is facing</em>. Now we
          measure that direction with an angle <span className="c-t">θ</span>, taken anticlockwise
          from the positive x-axis. When the robot moves forward a distance{' '}
          <span className="c-d">d</span>, its path is the hypotenuse of a right-angled triangle.
          The two shorter sides of that triangle are the robot's final{' '}
          <span className="c-x">x</span> and <span className="c-y">y</span> coordinates.
        </p>
        <div className="formula-row">
          <div className="formula card">
            <span className="formula-main"><span className="c-x">x</span> = <span className="c-d">d</span> cos <span className="c-t">θ</span></span>
            <span className="muted small">cos θ = adjacent ÷ hypotenuse</span>
          </div>
          <div className="formula card">
            <span className="formula-main"><span className="c-y">y</span> = <span className="c-d">d</span> sin <span className="c-t">θ</span></span>
            <span className="muted small">sin θ = opposite ÷ hypotenuse</span>
          </div>
        </div>
      </section>

      <section className="section" ref={simRef} id="simulator">
        <h2>Interactive: Robot Position Simulator</h2>
        <p className="muted">
          Change the angle and distance. The triangle and the working update as you go.
        </p>
        <RobotSimulator d={d} theta={theta} setD={setD} setTheta={setTheta} playKey={playKey} />
        <div className="explain">
          <h3>What is happening?</h3>
          <ul className="list">
            <li>
              The robot starts at the <strong>origin (0, 0)</strong> facing the +x axis. It first{' '}
              <strong>turns</strong> by <span className="c-t">θ</span>, then <strong>moves
              straight</strong> for <span className="c-d">d</span> units.
            </li>
            <li>
              The <span className="c-d">dark line</span> is the path (the hypotenuse). Dropping a line
              straight down to the x-axis makes a right-angled triangle.
            </li>
            <li>
              The <span className="c-x">blue side</span> (adjacent to θ) is how far the robot moved
              sideways: <span className="c-x">x = d cos θ</span>. The{' '}
              <span className="c-y">pink side</span> (opposite θ) is how far it moved up or down:{' '}
              <span className="c-y">y = d sin θ</span>.
            </li>
            <li>
              Try angles bigger than 90°. cos θ or sin θ becomes <strong>negative</strong>, which
              is how the maths knows the robot went left or down.
            </li>
          </ul>
        </div>
      </section>

      <section className="section">
        <h2>Worked Example</h2>
        <div className="card worked">
          <p>
            A delivery robot faces <b className="c-t">θ = 30°</b> and drives{' '}
            <b className="c-d">d = 10 m</b>. Find its final position.
          </p>
          <ol className="steps">
            <li><span className="step-label">Step 1</span><span>Draw the triangle: hypotenuse = 10, angle at the origin = 30°.</span></li>
            <li><span className="step-label">Step 2</span><span className="mono"><b className="c-x">x</b> = 10 × cos 30° = 10 × 0.8660 = <b className="c-x">8.66 m</b></span></li>
            <li><span className="step-label">Step 3</span><span className="mono"><b className="c-y">y</b> = 10 × sin 30° = 10 × 0.5000 = <b className="c-y">5.00 m</b></span></li>
            <li className="answer"><span className="step-label">Answer</span><span>The robot stops at (<b className="c-x">8.66</b>, <b className="c-y">5.00</b>).</span></li>
            <li><span className="step-label">Check</span><span className="mono">8.66² + 5.00² = 75.0 + 25.0 = 100 = 10² ✓</span></li>
          </ol>
          <button type="button" className="btn primary" onClick={() => loadIntoSim(10, 30)}>
            ▶ Watch this example in the simulator
          </button>
        </div>
      </section>

      <section className="section">
        <h2>Your Turn</h2>
        <MiniChallenge onShow={loadIntoSim} />
      </section>

      <section className="section">
        <div className="preview-box">
          <span className="preview-tag">Sneak peek · Video 3 (Undergraduate)</span>
          <h2>Coming up next: the rotation matrix</h2>
          <p>
            <strong>This part is optional.</strong> You don't need it for this level. It's a quick
            preview of what university students learn in Video 3, so you can see where today's
            formulas lead.
          </p>
          <p>
            The same calculation can be written as one <strong>matrix multiplication</strong>.
            Before turning, the robot's move is just <em>(d, 0)</em>, straight ahead along its own
            x-axis. The <strong>rotation matrix</strong> turns that move by θ. The numbers below
            follow the simulator.
          </p>
          <MatrixView d={d} theta={theta} />
          <p className="muted">
            Multiply it out: x = d·cos θ − 0·sin θ = <span className="c-x">d cos θ</span>, and
            y = d·sin θ + 0·cos θ = <span className="c-y">d sin θ</span>. These are exactly the
            formulas you used above. Video 3 explains why this works and extends it to 3D and
            to combining frames.
          </p>
          <a className="btn" href="#/undergraduate">Continue to Video 3 →</a>
        </div>
      </section>

      <nav className="pager">
        <a href="#/junior">← Junior School</a>
        <a href="#/undergraduate">Next: Undergraduate →</a>
      </nav>
    </>
  );
}
