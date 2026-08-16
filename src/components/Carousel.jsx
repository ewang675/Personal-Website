import { useEffect, useState } from 'react'

// Each image can be a plain URL string, or { src, caption } if it has a
// caption to show underneath.
function normalize(img) {
  return typeof img === 'string' ? { src: img, caption: '' } : img
}

function Carousel({ images, alt, onIndexChange }) {
  const [index, setIndex] = useState(0)

  // `images` is a fresh array reference on every parent render (it's built
  // with .map() in the caller), so it can't be a dependency here — that
  // would reset back to slide 0 on every index change instead of only when
  // a genuinely different set of images opens. `alt` (the category/post
  // label) is a stable primitive that only changes when that happens.
  useEffect(() => {
    setIndex(0)
    onIndexChange?.(0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [alt])

  if (!images || images.length === 0) return null

  const slides = images.map(normalize)
  const current = slides[index]

  const goTo = (i) => {
    setIndex(i)
    onIndexChange?.(i)
  }
  const prev = () => goTo(index === 0 ? slides.length - 1 : index - 1)
  const next = () => goTo(index === slides.length - 1 ? 0 : index + 1)

  return (
    <div className="carousel">
      <div className="carousel-viewport">
        <img src={current.src} alt={`${alt} ${index + 1}`} />
        {slides.length > 1 && (
          <>
            <button
              type="button"
              className="carousel-arrow carousel-prev"
              onClick={prev}
              aria-label="Previous image"
            >
              &larr;
            </button>
            <button
              type="button"
              className="carousel-arrow carousel-next"
              onClick={next}
              aria-label="Next image"
            >
              &rarr;
            </button>
          </>
        )}
      </div>
      {current.caption && <p className="carousel-caption">{current.caption}</p>}
      {slides.length > 1 && (
        <div className="carousel-dots">
          {slides.map((slide, i) => (
            <button
              key={`${slide.src}-${i}`}
              type="button"
              className={i === index ? 'carousel-dot active' : 'carousel-dot'}
              onClick={() => goTo(i)}
              aria-label={`Go to image ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Carousel
