function EntryLinks({ links }) {
  if (!links || links.length === 0) return null

  return (
    <ul className="entry-links">
      {links.map((link) => (
        <li key={link.url}>
          <a href={link.url} target="_blank" rel="noreferrer">
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  )
}

export default EntryLinks
