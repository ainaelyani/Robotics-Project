// =============================================================
//  VIDEO 3: UNDERGRADUATE PAGE
//  Owner: [Member name]. Replace the placeholders below.
//  Video link: set `videos.undergraduate.src` in src/data/site.js
// =============================================================
import VideoPlayer from '../components/VideoPlayer.jsx';
import Placeholder from '../components/Placeholder.jsx';
import { videos } from '../data/site.js';

export default function Undergraduate() {
  const v = videos.undergraduate;
  return (
    <>
      <section className="page-head">
        <p className="eyebrow">Video {v.number} · {v.level}</p>
        <h1>{v.title}</h1>
      </section>
      <VideoPlayer video={v} />
      <section className="section">
        <h2>Summary</h2>
        <Placeholder owner="[Video 3 owner]" file="src/pages/Undergraduate.jsx">
          Short summary of the Undergraduate video.
        </Placeholder>
      </section>
      <section className="section">
        <h2>Interactive activity (optional)</h2>
        <Placeholder owner="[Video 3 owner]" file="src/pages/Undergraduate.jsx">
          Optional interactive element, for example a 2D/3D rotation matrix visualiser.
        </Placeholder>
      </section>
      <nav className="pager">
        <a href="#/high-school">← High School</a>
        <a href="#/reflection">Next: Reflection →</a>
      </nav>
    </>
  );
}
