import education from '../data/education'
import EntryTiles from '../components/EntryTiles'
import Carousel from '../components/Carousel'

function Education() {
  return (
    <EntryTiles
      layout="thread"
      label="Education"
      color="var(--accent4)"
      labelColor="var(--accent4-label)"
      items={education}
      getTileTitle={(e) => e.title}
      getTileMeta={(e) => [e.institution, e.date]}
      emptyMessage="No entries yet — add entries to src/data/education.js."
      renderModalBody={(e) => (
        <>
          <h2>{e.title}</h2>
          {e.subtitle && <p className="modal-subtitle">{e.subtitle}</p>}
          <div className="modal-institution">
            <img
              src={e.institutionImage}
              alt={e.institution}
              className="institution-logo"
            />
            <a href={e.institutionUrl} target="_blank" rel="noreferrer">
              {e.institution}
            </a>
          </div>
          <p className="gallery-meta">{e.date}</p>
          <p>{e.focus}</p>
          {e.honors && <p>{e.honors}</p>}
          {e.images.length > 0 && <Carousel images={e.images} alt={e.title} />}
        </>
      )}
    />
  )
}

export default Education
