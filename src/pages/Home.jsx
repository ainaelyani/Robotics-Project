import { project, team, videos } from '../data/site.js';
import { Arrow } from '../components/Layout.jsx';
import BlueprintFigure from '../components/BlueprintFigure.jsx';

const LEVELS = [
  { v: videos.junior, tone: 'sage', blurb: 'Intuition: what does turning and facing a direction mean? No maths.',
    icon: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v5l3 2" /> },
  { v: videos.highSchool, tone: 'lavender', blurb: 'Applied reasoning: use angles and trigonometry to calculate a new position.',
    icon: <path d="M4 20h16M4 20V4M4 20 17 7m0 0h-4m4 0v4" /> },
  { v: videos.undergraduate, tone: 'beige', blurb: 'Formal explanation: rotation matrices, frames and transformations.',
    icon: <path d="M5 5v14M19 5v14M5 5h2M5 19h2M17 5h2M17 19h2M10 9h4M10 15h4" /> },
];

const STATS = [
  { label: 'Topic', value: 'Frames & Orientation', icon: <path d="M4 20V4M4 20h16M4 20 15 9" /> },
  { label: 'Audiences', value: '3 levels · 3 videos', icon: <path d="M5 20v-6M12 20V9M19 20V4" /> },
  { label: 'Interactive', value: 'Hands-on demos', icon: <path d="M12 3v3M12 18v3M3 12h3M18 12h3M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" /> },
];

const Icon = ({ children }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);

export default function Home() {
  return (
    <>
      <section className="hero band dark">
        <div className="hero-grid">
          <div>
            <p className="kicker lime"><span className="dot" /> {project.title} / {project.course}</p>
            <h1 className="hero-title">
              How does a robot know<br /><span className="lime">where it's facing?</span>
            </h1>
            <p className="hero-lead">
              Every robot needs a reference frame and an angle. Explore position and orientation
              through three videos, from simple intuition to rotation matrices.
            </p>
            <div className="hero-actions">
              <a className="btn lime" href="#/videos">Watch the videos <Arrow /></a>
              <a className="btn ghost" href="#/junior">Start with Video 1 <Arrow /></a>
            </div>
          </div>
          <BlueprintFigure />
        </div>
      </section>

      <section className="band stats">
        <div className="stats-grid">
          {STATS.map((s) => (
            <div key={s.label} className="stat">
              <Icon>{s.icon}</Icon>
              <div>
                <span className="mono-label">{s.label}</span>
                <strong>{s.value}</strong>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="kicker">01 / The concept</p>
            <h2 className="display">Frames and orientation</h2>
          </div>
        </div>
        <div className="prose">
          <p>
            Every robot needs to answer two questions: <strong>where am I?</strong> (position) and{' '}
            <strong>which way am I facing?</strong> (orientation). Robots describe both using a{' '}
            <em>reference frame</em>, a set of axes with an origin, like the x and y axes on graph
            paper. Orientation is usually given as an angle <em>θ</em> measured from the x-axis.
          </p>
          <p>
            Once a robot knows its frame and its angle, it can predict where it will be after it
            moves. Our three videos tell this one story at three levels, each building on the one
            before it.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="kicker">02 / Learning path</p>
            <h2 className="display">Three audiences, one story</h2>
            <p className="muted">The same robot and the same idea, explained with more depth at each level.</p>
          </div>
          <span className="mono-label">03 videos / 3–5 min each</span>
        </div>
        <div className="card-grid">
          {LEVELS.map(({ v, tone, blurb, icon }) => (
            <a key={v.number} href={v.route} className="module-card">
              <div className={`module-top ${tone}`}>
                <Icon>{icon}</Icon>
                <span className="mono-label">Video 0{v.number}</span>
              </div>
              <div className="module-body">
                <h3>{v.level}</h3>
                <p>{blurb}</p>
                <span className="more">Open page <Arrow /></span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="section two-col">
        <div>
          <p className="kicker">03 / Objectives</p>
          <h2 className="display small">What we aim to do</h2>
          <ul className="list">
            <li>Explain position and orientation in robotics to three different audiences.</li>
            <li>Move from intuition, to applied reasoning, to formal mathematics.</li>
            <li>Let visitors explore the ideas through interactive demos and challenges.</li>
          </ul>
        </div>
        <div>
          <p className="kicker">04 / Team</p>
          <h2 className="display small">Who made this</h2>
          <table className="table">
            <thead>
              <tr><th>No.</th><th>Name</th><th>Matric</th></tr>
            </thead>
            <tbody>
              {team.map((m, i) => (
                <tr key={i}><td>{i + 1}</td><td>{m.name}</td><td>{m.matric}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="muted small">{project.course}</p>
        </div>
      </section>
    </>
  );
}
