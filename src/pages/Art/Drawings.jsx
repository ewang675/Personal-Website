import drawings, { categories } from '../../data/drawings'
import PhotoGrid from '../../components/PhotoGrid'

function Drawings() {
  return (
    <PhotoGrid
      categories={categories}
      items={drawings}
      getImage={(d) => d.image}
      getTitle={(d) => d.title}
      emptyMessage="No drawings yet — add entries to src/data/drawings.js."
    />
  )
}

export default Drawings
