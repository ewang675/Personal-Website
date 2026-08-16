import { useMemo, useState } from 'react'
import readings, { categories } from '../../data/readings'

function buildTimeline(list) {
  const sorted = [...list].sort((a, b) => (b.date || '').localeCompare(a.date || ''))
  const items = []
  let lastYear = null
  for (const book of sorted) {
    const year = (book.date || '').slice(0, 4)
    if (year !== lastYear) {
      items.push({ type: 'year', key: `year-${year}`, year })
      lastYear = year
    }
    items.push({ type: 'book', key: book.id, book })
  }
  return items
}

function Readings() {
  const [filter, setFilter] = useState('all')

  const timeline = useMemo(() => {
    const list = filter === 'all' ? readings : readings.filter((b) => b.category === filter)
    return buildTimeline(list)
  }, [filter])

  if (readings.length === 0) {
    return <p>No books yet — add entries to src/data/readings.js.</p>
  }

  return (
    <div className="readings-page">
      <div className="filter-pills">
        <button
          type="button"
          className={filter === 'all' ? 'filter-pill active' : 'filter-pill'}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            className={filter === c.id ? 'filter-pill active' : 'filter-pill'}
            onClick={() => setFilter(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="readings-timeline">
        {timeline.map((item) =>
          item.type === 'year' ? (
            <div key={item.key} className="readings-year">
              {item.year}
            </div>
          ) : (
            <div key={item.key} className="readings-row">
              <img
                src={item.book.image}
                alt={item.book.title}
                className="entry-list-cover"
              />
              <div className="entry-list-body">
                <strong>
                  {item.book.title} — {item.book.author}
                </strong>
                <span className="gallery-meta">{item.book.dateLabel}</span>
              </div>
            </div>
          ),
        )}
      </div>
    </div>
  )
}

export default Readings
