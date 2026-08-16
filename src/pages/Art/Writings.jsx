import { useMemo } from 'react'
import writings from '../../data/writings'
import { IconWritings } from '../../components/icons'

function buildTimeline(list) {
  const sorted = [...list].sort((a, b) => (b.date || '').localeCompare(a.date || ''))
  const items = []
  let lastYear = null
  for (const post of sorted) {
    const year = (post.date || '').slice(0, 4)
    if (year !== lastYear) {
      items.push({ type: 'year', key: `year-${year}`, year })
      lastYear = year
    }
    items.push({ type: 'post', key: post.id, post })
  }
  return items
}

function Writings() {
  const timeline = useMemo(() => buildTimeline(writings), [])

  if (writings.length === 0) {
    return <p>No posts yet — add entries to src/data/writings.js.</p>
  }

  return (
    <div className="readings-timeline">
      {timeline.map((item) =>
        item.type === 'year' ? (
          <div key={item.key} className="readings-year">
            {item.year}
          </div>
        ) : (
          <a
            key={item.key}
            href={item.post.url}
            target="_blank"
            rel="noreferrer"
            className="readings-row"
          >
            <span className="writing-icon">
              <IconWritings />
            </span>
            <div className="entry-list-body">
              <strong>{item.post.title}</strong>
              <span className="gallery-meta">{item.post.date}</span>
              {item.post.excerpt && <span>{item.post.excerpt}</span>}
            </div>
          </a>
        ),
      )}
    </div>
  )
}

export default Writings
