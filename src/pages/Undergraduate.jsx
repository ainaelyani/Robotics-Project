// =============================================================
//  VIDEO 3: UNDERGRADUATE & PROFESSIONAL PAGE
//  Video link: set `videos.undergraduate.src` in src/data/site.js
// =============================================================
import { useRef, useState } from 'react';
import VideoPlayer from '../components/VideoPlayer.jsx';
import { videos } from '../data/site.js';
import { Matrix } from './highschool/MatrixView.jsx';
import FrameSimulator from './undergraduate/FrameSimulator.jsx';
import MiniChallenge from './undergraduate/MiniChallenge.jsx';
import MatrixView from './undergraduate/MatrixView.jsx';

// The cup example from the video: robot at (4, 1) facing 90°, cup 3 ahead and 1 to the left.
const EXAMPLE = { tx: 4, ty: 1, theta: 90, bx: 3, by: 1 };

export default function Undergraduate() {
  const v = videos.undergraduate;
  const [pose, setPose] = useState({ tx: 3, ty: 2, theta: 35, bx: 4, by: 2 });
  const [playKey, setPlayKey] = useState(0);
  const simRef = useRef(null);

  const loadIntoSim = (newPose) => {
    setPose(newPose);
    setPlayKey((k) => k + 1);
    simRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <section className="page-head">
        <p className="eyebrow">Video {v.number} · {v.level}</p>
        <h1>{v.title}</h1>
        <p className="lead">
          A robot at position <span className="c-d">t</span>, facing an angle{' '}
          <span className="c-t">θ</span>, sees a cup. Where is the cup on the map? We can find out
          by changing from one reference frame to another.
        </p>
      </section>

      <VideoPlayer video={v} />

      <section className="section">
        <h2>Summary</h2>
        <p>
          In Video 2 we used an angle <span className="c-t">θ</span> to find where a robot stops.
          Now we use two <em>reference frames</em>: frame A is the map, which stays still, and
          frame B moves and turns with the robot. The rotation matrix R holds the robot's{' '}
          <em>orientation</em>: its columns are the robot's <span className="c-x">x-axis</span> and{' '}
          <span className="c-y">y-axis</span>, seen from the map. The vector{' '}
          <span className="c-d">t</span> holds its <em>position</em>. Together they convert a point
          the robot sees, p<sup>B</sup>, into a point on the map, p<sup>A</sup>.
        </p>
        <div className="formula-row">
          <div className="formula card">
            <span className="matrix-eq">
              <span className="formula-main">R =</span>
              <Matrix rows={[
                [<span className="c-x">cos θ</span>, <span className="c-y">−sin θ</span>],
                [<span className="c-x">sin θ</span>, <span className="c-y">cos θ</span>],
              ]} />
            </span>
            <span className="muted small">columns = axes of B, seen in A</span>
          </div>
          <div className="formula card ug-formula">
            <span className="formula-main">p<sup>A</sup> = R p<sup>B</sup> + <span className="c-d">t</span></span>
            <span className="muted small">rotate first, then translate</span>
          </div>
        </div>
      </section>

      <section className="section jr-anchor" ref={simRef} id="simulator">
        <h2>Interactive: Reference Frame Simulator</h2>
        <p className="muted">
          Move and turn the robot, or move the cup. The frames and the working update as you go.
        </p>
        <FrameSimulator pose={pose} setPose={setPose} playKey={playKey} />
        <div className="explain">
          <h3>What is happening?</h3>
          <ul className="list">
            <li>
              The grid is <strong>frame A</strong>, the map. The two arrows on the robot are{' '}
              <strong>frame B</strong>: <span className="c-x">x<sub>B</sub></span> points ahead and{' '}
              <span className="c-y">y<sub>B</sub></span> points to the robot's left.
            </li>
            <li>
              The robot sees the cup by going <span className="c-x">ahead</span> and then{' '}
              <span className="c-y">left</span>. These two numbers are p<sup>B</sup>. A negative
              value means behind or to the right.
            </li>
            <li>
              The animation follows the formula. It first <strong>rotates</strong> p<sup>B</sup> by{' '}
              <span className="c-t">θ</span> at the origin, giving R p<sup>B</sup>. Then it{' '}
              <strong>translates</strong> everything along the <span className="c-d">dark line t</span>.
            </li>
            <li>
              Turn the robot without moving the cup sliders. The map coordinates change, but p<sup>B</sup>{' '}
              and the distance to the cup do not. A rotation <strong>never changes lengths or
              angles</strong>. This is called invariance.
            </li>
          </ul>
        </div>
      </section>

      <section className="section">
        <h2>Worked Example</h2>
        <div className="card worked">
          <p>
            A robot at <b className="c-d">t = (4, 1)</b> faces <b className="c-t">θ = 90°</b>. It sees
            a cup <b className="c-x">3 ahead</b> and <b className="c-y">1 to its left</b>. Find the
            cup's position on the map.
          </p>
          <ol className="steps">
            <li><span className="step-label">Step 1</span><span>Write what the robot sees: p<sup>B</sup> = (<b className="c-x">3</b>, <b className="c-y">1</b>).</span></li>
            <li><span className="step-label">Step 2</span><span>Build R from cos 90° = 0 and sin 90° = 1: first row (0, −1), second row (1, 0).</span></li>
            <li><span className="step-label">Step 3</span><span className="mono">R p<sup>B</sup> = (0×3 − 1×1, 1×3 + 0×1) = (−1, 3)</span></li>
            <li><span className="step-label">Step 4</span><span className="mono">p<sup>A</sup> = (−1, 3) + (4, 1) = (<b className="c-x">3</b>, <b className="c-y">4</b>)</span></li>
            <li className="answer"><span className="step-label">Answer</span><span>The cup is at (<b className="c-x">3</b>, <b className="c-y">4</b>) on the map.</span></li>
            <li><span className="step-label">Check</span><span className="mono">|R p<sup>B</sup>|² = (−1)² + 3² = 10 = 3² + 1² = |p<sup>B</sup>|² ✓</span></li>
          </ol>
          <button type="button" className="btn primary" onClick={() => loadIntoSim(EXAMPLE)}>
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
          <span className="preview-tag">Going further · Homogeneous transformations</span>
          <h2>Rotation and translation in one matrix</h2>
          <p>
            Adding a 1 to the end of each vector lets a single <strong>3×3 homogeneous
            transformation matrix</strong> hold both R and t. The numbers below follow the simulator.
          </p>
          <MatrixView pose={pose} />
          <p>The video also shows where this leads:</p>
          <ul className="list">
            <li>
              <strong>Chaining frames.</strong> For a camera (C) on a robot (B), multiply the
              matrices: R<sub>AC</sub> = R<sub>AB</sub> R<sub>BC</sub>. In 2D the angles simply add,
              so 30° + 60° = 90°.
            </li>
            <li>
              <strong>Undoing a rotation.</strong> R<sup>T</sup>R = I, so R<sup>−1</sup> = R<sup>T</sup>.
              The transpose takes a direction from frame A back to frame B.
            </li>
            <li>
              <strong>Moving to 3D.</strong> There is one rotation matrix for each axis: R<sub>x</sub>,
              R<sub>y</sub> and R<sub>z</sub>. Order now matters:
              R<sub>x</sub>R<sub>z</sub> ≠ R<sub>z</sub>R<sub>x</sub> in general.
            </li>
          </ul>
          <a className="btn ug-next" href="#/reflection">Continue to Reflection →</a>
        </div>
      </section>

      <nav className="pager">
        <a href="#/high-school">← High School</a>
        <a href="#/reflection">Next: Reflection →</a>
      </nav>
    </>
  );
}
