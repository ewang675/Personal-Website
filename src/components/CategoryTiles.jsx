import { useState } from 'react'
import Modal from './Modal'
import Carousel from './Carousel'

function CategoryTiles({
  categories,
  items,
  getImage,
  getTitle,
  getSubtitle,
  getDescription,
  emptyMessage,
  layout = 'carousel',
}) {
  const [openCategoryId, setOpenCategoryId] = useState(null)
  const [activeIndex, setActiveIndex] = useState(0)

  if (items.length === 0) {
    return <p>{emptyMessage}</p>
  }

  const openCategory = categories.find((c) => c.id === openCategoryId)
  const openItems = openCategory
    ? items
        .filter((item) => item.category === openCategory.id)
        .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    : []
  const activeItem = openItems[activeIndex]

  return (
    <>
      <div className="tile-grid">
        {categories.map((category, index) => {
          const categoryItems = items.filter(
            (item) => item.category === category.id,
          )
          const count = categoryItems.length
          const previewImage = categoryItems[0] && getImage(categoryItems[0])
          return (
            <button
              key={category.id}
              type="button"
              className={
                previewImage
                  ? 'category-tile has-photo fly-in'
                  : 'category-tile fly-in'
              }
              style={{
                animationDelay: `${index * 70}ms`,
                backgroundImage: previewImage
                  ? `linear-gradient(to top, rgba(0,0,0,0.78), rgba(0,0,0,0.05) 55%), url(${previewImage})`
                  : undefined,
              }}
              onClick={() => {
                setOpenCategoryId(category.id)
                setActiveIndex(0)
              }}
            >
              <span className="category-tile-label">{category.label}</span>
              <span className="category-tile-count">
                {count} {count === 1 ? 'piece' : 'pieces'}
              </span>
            </button>
          )
        })}
      </div>

      {openCategory && (
        <Modal onClose={() => setOpenCategoryId(null)}>
          <h2>{openCategory.label}</h2>
          {layout === 'list' ? (
            <div className="entry-list">
              {openItems.map((item) => (
                <div className="entry-list-row" key={item.id}>
                  <img
                    src={getImage(item)}
                    alt={getTitle(item)}
                    className="entry-list-cover"
                  />
                  <div className="entry-list-body">
                    <strong>{getTitle(item)}</strong>
                    {getSubtitle && (
                      <span className="gallery-meta">{getSubtitle(item)}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <Carousel
                images={openItems.map(getImage)}
                alt={openCategory.label}
                onIndexChange={setActiveIndex}
              />
              {activeItem && (
                <div className="tile-item">
                  <strong>{getTitle(activeItem)}</strong>
                  {getSubtitle && (
                    <span className="gallery-meta">
                      {' '}
                      — {getSubtitle(activeItem)}
                    </span>
                  )}
                  <p>{getDescription(activeItem) || 'TODO: write a description.'}</p>
                </div>
              )}
            </>
          )}
        </Modal>
      )}
    </>
  )
}

export default CategoryTiles
