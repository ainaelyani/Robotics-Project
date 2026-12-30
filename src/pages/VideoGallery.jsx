import VideoPlayer from '../components/VideoPlayer.jsx';
import { videos } from '../data/site.js';

export default function VideoGallery() {
  const list = [videos.junior, videos.highSchool, videos.undergraduate];
  return (
    <>
      <section className="page-head">
        <p className="eyebrow">Video Gallery</p>
        <h1>One concept, three levels</h1>
        <p className="lead">
          Each video explains frames and orientation for a different audience, from simple
          intuition to formal mathematics.
        </p>
      </section>
      <div className="gallery">
        {list.map((v) => (
          <article key={v.number} className="card gallery-item">
            <VideoPlayer video={v} />
            <span className="badge">Video {v.number} · {v.level}</span>
            <h3>{v.title}</h3>
            <p><strong>Who it is for:</strong> {v.audience}</p>
            <p>{v.description}</p>
            <a href={v.route}>Go to the learning page →</a>
          </article>
        ))}
      </div>
    </>
  );
}
