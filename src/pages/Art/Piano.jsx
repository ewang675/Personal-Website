import pianoVideos from '../../data/pianoVideos'

function Piano() {
  if (pianoVideos.length === 0) {
    return <p>No videos yet — add entries to src/data/pianoVideos.js.</p>
  }

  return (
    <div className="video-grid">
      {pianoVideos.map((video, index) => (
        <div
          key={video.id}
          className="video-card fly-in"
          style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}
        >
          <div className="video-embed">
            <iframe
              src={`https://www.youtube.com/embed/${video.youtubeId}`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="video-caption">
            <span className="gallery-title">{video.title}</span>
            <span className="gallery-meta">
              {video.composer} &middot; {video.date}
            </span>
            <p>{video.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Piano
