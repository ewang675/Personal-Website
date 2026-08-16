// One entry per drawing. `category` must be one of the ids in `categories`
// below, and controls which tile it shows under on the Drawings page.
// `image` is a path relative to /public — files live in public/images/drawings/.
// `date` was pulled from the Drive upload timestamp; fix it if it's wrong.
// Write your own `description` for each piece.

export const categories = [
  {
    id: 'singers',
    label: 'Singers',
    description: 'TODO: write a description for this collection.',
  },
  {
    id: 'friends',
    label: 'Friends',
    description: 'TODO: write a description for this collection.',
  },
  {
    id: 'paintings',
    label: 'Paintings',
    description: 'TODO: write a description for this collection.',
  },
  {
    id: 'ice-skating',
    label: 'Ice Skaters',
    description: 'TODO: write a description for this collection.',
  },
]

const drawings = [
  {
    id: 'virtue-moir',
    title: 'Virtue/Moir',
    category: 'ice-skating',
    date: '2021-07-22',
    image: '/images/drawings/virtue-moir.jpg',
    description: '',
  },
  {
    id: 'venice',
    title: 'Venice',
    category: 'paintings',
    date: '2021-07-22',
    image: '/images/drawings/venice.jpg',
    description: '',
  },
  {
    id: 'one-direction',
    title: 'One Direction',
    category: 'singers',
    date: '2021-07-22',
    image: '/images/drawings/one-direction.jpg',
    description: '',
  },
  {
    id: 'mgk',
    title: 'MGK',
    category: 'singers',
    date: '2021-07-22',
    image: '/images/drawings/mgk.jpg',
    description: '',
  },
  {
    id: 'eddie-redmyane',
    title: 'Eddie Redmyane',
    category: 'singers',
    date: '2021-07-22',
    image: '/images/drawings/eddie-redmyane.jpg',
    description: '',
  },
  {
    id: 'clarice-and-i',
    title: 'Clarice and I',
    category: 'friends',
    date: '2021-07-22',
    image: '/images/drawings/clarice-and-i.jpg',
    description: '',
  },
  {
    id: 'davis-whyte',
    title: 'Davis/Whyte',
    category: 'ice-skating',
    date: '2021-07-22',
    image: '/images/drawings/davis-whyte.jpg',
    description: '',
  },
  {
    id: 'fruit',
    title: 'Fruit',
    category: 'paintings',
    date: '2021-07-22',
    image: '/images/drawings/fruit.jpg',
    description: '',
  },
  {
    id: 'westminster-abbey',
    title: 'Westminster Abbey',
    category: 'paintings',
    date: '2021-07-22',
    image: '/images/drawings/westminster-abbey.png',
    description: '',
  },
  {
    id: 'harry-styles',
    title: 'Harry Styles',
    category: 'singers',
    date: '2021-07-22',
    image: '/images/drawings/harry-styles.jpg',
    description: '',
  },
  {
    id: 'louis-tomlinson',
    title: 'Louis Tomlinson',
    category: 'singers',
    date: '2021-07-22',
    image: '/images/drawings/louis-tomlinson.jpg',
    description: '',
  },
  {
    id: 'zayn',
    title: 'Zayn',
    category: 'singers',
    date: '2021-07-22',
    image: '/images/drawings/zayn.png',
    description: '',
  },
  {
    id: 'michael-jackson',
    title: 'Michael Jackson',
    category: 'singers',
    date: '2021-07-22',
    image: '/images/drawings/michael-jackson.png',
    description: '',
  },
  {
    id: 'raayan',
    title: 'Raayan',
    category: 'friends',
    date: '2022-12-15',
    image: '/images/drawings/raayan.jpg',
    description: '',
  },
  {
    id: 'hoover',
    title: 'Hoover Tower',
    category: 'paintings',
    date: '2022-10-14',
    image: '/images/drawings/hoover.jpg',
    description: '',
  },
]

export default drawings
