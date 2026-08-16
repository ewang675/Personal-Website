import { useState } from 'react'

// Flat, filterable masonry grid — every item shown at once (no clicking
// into a category first) at its own natural aspect ratio, not forced into
// a uniform square. Filter pills just narrow the same grid.
function PhotoGrid({ categories, items, getImage, getTitle, getMeta, emptyMessage }) {
  const [filter, setFilter] = useState('all')

  if (items.length === 0) {
    return <p>{emptyMessage}</p>
  }

  const filtered = filter === 'all' ? items : items.filter((item) => item.category === filter)

  return (
    <div className="photo-grid-page">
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

      <div className="masonry-grid">
        {filtered.map((item, index) => (
          <div
            key={item.id}
            className="masonry-tile fly-in"
            style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
          >
            <img src={getImage(item)} alt={getTitle(item)} loading="lazy" />
            <div className="masonry-caption">
              <span className="category-tile-label">{getTitle(item)}</span>
              {getMeta && <span className="category-tile-count">{getMeta(item)}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PhotoGrid
