import { useState } from 'react'
import Modal from './Modal'

function EntryTiles({
  items,
  getTileTitle,
  getTileMeta,
  renderModalBody,
  emptyMessage,
  layout = 'grid',
  label,
  color,
  labelColor,
}) {
  const [openId, setOpenId] = useState(null)
  const openItem = items.find((item) => item.id === openId)

  if (items.length === 0) {
    return <p>{emptyMessage}</p>
  }

  if (layout === 'thread') {
    const patternId = `thread-wave-${label
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')}`

    return (
      <div
        className="thread-column"
        style={{
          '--thread-color': color,
          '--thread-label-color': labelColor || color,
        }}
      >
        <div className="thread-label">
          <span>{label}</span>
        </div>
        <div className="thread-track">
          <svg className="thread-string" aria-hidden="true" preserveAspectRatio="none">
            <pattern
              id={patternId}
              width="18"
              height="30"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M9 0 C1 6, 17 12, 9 18 C1 24, 17 24, 9 30"
                className="thread-string-path"
              />
            </pattern>
            <rect width="100%" height="100%" fill={`url(#${patternId})`} />
          </svg>
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className="thread-tile fly-in"
              style={{ animationDelay: `${Math.min(index, 8) * 70}ms` }}
              onClick={() => setOpenId(item.id)}
            >
              <span className="thread-tile-dot" />
              <span className="thread-tile-body">
                <span className="thread-tile-title">{getTileTitle(item)}</span>
                {getTileMeta(item).map((line) => (
                  <span key={line} className="thread-tile-meta">
                    {line}
                  </span>
                ))}
              </span>
            </button>
          ))}
        </div>

        {openItem && (
          <Modal onClose={() => setOpenId(null)}>{renderModalBody(openItem)}</Modal>
        )}
      </div>
    )
  }

  return (
    <>
      <div className="tile-grid">
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className="entry-tile fly-in"
            style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
            onClick={() => setOpenId(item.id)}
          >
            <span className="entry-tile-title">{getTileTitle(item)}</span>
            {getTileMeta(item).map((line) => (
              <span key={line} className="entry-tile-meta">
                {line}
              </span>
            ))}
          </button>
        ))}
      </div>

      {openItem && (
        <Modal onClose={() => setOpenId(null)}>{renderModalBody(openItem)}</Modal>
      )}
    </>
  )
}

export default EntryTiles
