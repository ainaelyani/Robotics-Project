// =============================================================
//  REFLECTION PAGE
// =============================================================

import { project, team } from '../data/site.js';

const REFERENCES = [
  'CSC4702: Robotic System Development, lecture slides.',
];

const FURTHER_READING = [
  'Craig, J. J. (2018). Introduction to Robotics: Mechanics and Control (4th ed.). Pearson.',
  'Lynch, K. M., & Park, F. C. (2017). Modern Robotics: Mechanics, Planning, and Control. Cambridge University Press.',
];

export default function Reflection() {
  return (
    <>
      <section className="page-head">
        <p className="eyebrow">Reflection</p>
        <h1>Behind the project</h1>
        <p className="lead">
          Why we made this platform, and how we explained one robotics idea to three very
          different audiences.
        </p>
      </section>

      <section className="section">
        <p className="kicker">01 / Outreach intent</p>
        <h2 className="display small">Why we made this</h2>
        <div className="prose">
          <p>
            Robots are everywhere, from vacuum cleaners to delivery rovers, but the mathematics
            behind how they move is often seen as difficult or out of reach. Our goal was to show
            that one of the most basic questions in robotics, <em>"which way am I facing, and
            where will I end up?"</em>, can be understood by anyone, at whatever level they are
            starting from.
          </p>
          <p>
            We chose <strong>frames and orientation</strong> because it is the foundation for
            almost everything else in robotics: navigation, robot arms and sensor data all depend
            on knowing where things are and which way they point. By putting the videos,
            explanations and interactive demos in one place that works offline, we hope teachers
            and students can use this platform in class or at home, even without an internet
            connection.
          </p>
        </div>
      </section>

      <section className="section">
        <p className="kicker">02 / Adapting communication</p>
        <h2 className="display small">One idea, three ways to explain it</h2>
        <div className="card-grid">
          <div className="module-card">
            <div className="module-top sage"><span className="mono-label">Junior School</span></div>
            <div className="module-body">
              <h3>Intuition first</h3>
              <p>
                We avoided formulas completely. We used everyday language and familiar ideas such
                as turning, facing a direction and following a path, so learners could build a
                feel for orientation before seeing any numbers.
              </p>
            </div>
          </div>
          <div className="module-card">
            <div className="module-top lavender"><span className="mono-label">High School</span></div>
            <div className="module-body">
              <h3>Applied reasoning</h3>
              <p>
                We linked the idea to trigonometry students already know (SOH CAH TOA). The
                robot's path became the hypotenuse of a right-angled triangle, and we added a
                worked example, a live simulator and a mini challenge so students could practise.
              </p>
            </div>
          </div>
          <div className="module-card">
            <div className="module-top beige"><span className="mono-label">Undergraduate</span></div>
            <div className="module-body">
              <h3>Formal explanation</h3>
              <p>
                We used the precise language of the field: rotation matrices, reference frames and
                transformations. The same calculation from the earlier videos is rewritten as
                matrix multiplication and extended further.
              </p>
            </div>
          </div>
        </div>
        <div className="prose" style={{ marginTop: 24 }}>
          <p>
            The biggest lesson for us was that <strong>the concept stays the same; only the
            entry point changes</strong>. To keep the three videos connected, we reused the same
            robot and coordinate frame at every level, and each video ends where the next one
            begins. We also learned to cut anything that did not help the audience. Detail that is
            essential for undergraduates can confuse a 13-year-old, while explanations that are
            too simple can bore older students.
          </p>
        </div>
      </section>

      <section className="section">
        <p className="kicker">03 / Acknowledgments</p>
        <h2 className="display small">Contributors and thanks</h2>
        <div className="prose">
          <p>This platform and its three videos were made by our {project.course} group:</p>
          <ul className="list">
            {team.map((m) => (
              <li key={m.matric}><strong>{m.name}</strong>{m.role && <>: {m.role}</>}</li>
            ))}
          </ul>
          <p>
            We thank our CSC4702 lecturer for the project brief and course materials. The website is
            built with the open-source tools React and Vite, and uses the Space Grotesk and
            JetBrains Mono fonts.
          </p>
        </div>
      </section>

      <section className="section">
        <p className="kicker">04 / References</p>
        <h2 className="display small">Sources</h2>
        <ol className="list refs">
          {REFERENCES.map((r) => <li key={r}>{r}</li>)}
        </ol>
        <h3>Further reading</h3>
        <ul className="list refs">
          {FURTHER_READING.map((r) => <li key={r}>{r}</li>)}
        </ul>
      </section>
    </>
  );
}
