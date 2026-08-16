import photography, { categories } from '../../data/photography'
import PhotoGrid from '../../components/PhotoGrid'

function Photography() {
  return (
    <PhotoGrid
      categories={categories}
      items={photography}
      getImage={(p) => p.image}
      getTitle={(p) => p.title}
      emptyMessage="No photos yet — add entries to src/data/photography.js."
    />
  )
}

export default Photography
