import government from '../data/government'
import EntryTiles from '../components/EntryTiles'
import EntryLinks from '../components/EntryLinks'
import Carousel from '../components/Carousel'

function Government() {
  return (
    <EntryTiles
      layout="thread"
      label="Government"
      color="var(--accent)"
      labelColor="var(--accent-label)"
      items={government}
      getTileTitle={(g) => g.company}
      getTileMeta={(g) => [g.role, g.date]}
      emptyMessage="No roles yet — add entries to src/data/government.js."
      renderModalBody={(g) => (
        <>
          <h2>{g.role}</h2>
          {g.subtitle && <p className="modal-subtitle">{g.subtitle}</p>}
          <div className="modal-institution">
            <img
              src={g.companyImage}
              alt={g.company}
              className="institution-logo"
            />
            <a href={g.companyUrl} target="_blank" rel="noreferrer">
              {g.company}
            </a>
          </div>
          <p className="gallery-meta">
            {g.date} &middot; {g.location}
          </p>
          <p>{g.summary}</p>
          <EntryLinks links={g.links} />
          {g.images.length > 0 && <Carousel images={g.images} alt={g.company} />}
        </>
      )}
    />
  )
}

export default Government
