import policyResearch from '../data/policyResearch'
import EntryTiles from '../components/EntryTiles'
import EntryLinks from '../components/EntryLinks'
import Carousel from '../components/Carousel'

function PolicyResearch() {
  return (
    <EntryTiles
      layout="thread"
      label="Policy Research"
      color="var(--accent3)"
      items={policyResearch}
      getTileTitle={(p) => p.title}
      getTileMeta={(p) => [p.institution, p.date]}
      emptyMessage="No projects yet — add entries to src/data/policyResearch.js."
      renderModalBody={(p) => (
        <>
          <h2>{p.title}</h2>
          {p.subtitle && <p className="modal-subtitle">{p.subtitle}</p>}
          <div className="modal-institution">
            <img
              src={p.institutionImage}
              alt={p.institution}
              className="institution-logo"
            />
            <a href={p.institutionUrl} target="_blank" rel="noreferrer">
              {p.institution}
            </a>
          </div>
          {p.people.length > 0 && (
            <p className="gallery-meta">
              with{' '}
              {p.people.map((person, i) => (
                <span key={person.name}>
                  <a href={person.url} target="_blank" rel="noreferrer">
                    {person.name}
                  </a>
                  {i < p.people.length - 1 ? ', ' : ''}
                </span>
              ))}
            </p>
          )}
          <p className="gallery-meta">{p.date}</p>
          <p>{p.summary}</p>
          {p.tags.length > 0 && (
            <ul className="tag-list">
              {p.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          )}
          <EntryLinks links={p.links} />
          {p.images.length > 0 && <Carousel images={p.images} alt={p.title} />}
        </>
      )}
    />
  )
}

export default PolicyResearch
