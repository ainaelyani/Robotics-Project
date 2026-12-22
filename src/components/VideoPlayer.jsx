function youTubeId(url) {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
}

export default function VideoPlayer({ video }) {
  const src = (video.src || '').trim();

  if (!src) {
    return (
      <div className="video-frame video-placeholder">
        <div>
          <div className="play-icon" aria-hidden="true">▶</div>
          <strong>Video {video.number} coming soon</strong>
          <p>
            Add the link in <code>src/data/site.js</code> (<code>src: ''</code>)
          </p>
        </div>
      </div>
    );
  }

  const ytId = youTubeId(src);
  if (ytId) {
    return (
      <div className="video-frame">
        <iframe
          src={`https://www.youtube.com/embed/${ytId}`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="video-frame">
      <video controls preload="metadata" src={src}>
        Your browser cannot play this video. <a href={src}>Download it</a>.
      </video>
    </div>
  );
}
