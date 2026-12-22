// =============================================================
//  VIDEO 1: JUNIOR SCHOOL PAGE
//  Owner: [Member name]. Replace the placeholders below.
//  Video link: set `videos.junior.src` in src/data/site.js
// =============================================================
import VideoPlayer from '../components/VideoPlayer.jsx';
import Placeholder from '../components/Placeholder.jsx';
import { videos } from '../data/site.js';

export default function Junior() {
  const v = videos.junior;
  return (
    <>
      <section className="page-head">
        <p className="eyebrow">Video {v.number} · {v.level}</p>
        <h1>{v.title}</h1>
      </section>
      <VideoPlayer video={v} />
      <section className="section">
        <h2>Summary</h2>
        <Placeholder owner="[Video 1 owner]" file="src/pages/Junior.jsx">
          Short summary of the Junior School video.
        </Placeholder>
      </section>
      <section className="section">
        <h2>Interactive activity (optional)</h2>
        <Placeholder owner="[Video 1 owner]" file="src/pages/Junior.jsx">
          Optional interactive element, for example turning a robot left or right with buttons.
        </Placeholder>
      </section>
      <nav className="pager">
        <a href="#/videos">← Video Gallery</a>
        <a href="#/high-school">Next: High School →</a>
      </nav>
    </>
  );
}
