import { useState } from 'react'
import {
  IconDrawings,
  IconPiano,
  IconWritings,
  IconPhotography,
  IconReadings,
} from '../../components/icons'
import Drawings from './Drawings'
import Piano from './Piano'
import Writings from './Writings'
import Photography from './Photography'
import Readings from './Readings'

const tabs = [
  { id: 'readings', label: 'Readings', Icon: IconReadings, Component: Readings },
  { id: 'writings', label: 'Writings', Icon: IconWritings, Component: Writings },
  { id: 'drawings', label: 'Drawings', Icon: IconDrawings, Component: Drawings },
  {
    id: 'photography',
    label: 'Photography',
    Icon: IconPhotography,
    Component: Photography,
  },
  { id: 'piano', label: 'Piano', Icon: IconPiano, Component: Piano },
]

function ArtLayout() {
  const [activeTab, setActiveTab] = useState('readings')
  const Active = tabs.find((t) => t.id === activeTab).Component

  return (
    <>
      <h1>Art</h1>
      <nav className="sub-nav">
        <ul>
          {tabs.map(({ id, label, Icon }) => (
            <li key={id}>
              <button
                type="button"
                className={id === activeTab ? 'active' : undefined}
                onClick={() => setActiveTab(id)}
              >
                <Icon />
                {label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="sub-page">
        <Active />
      </div>
    </>
  )
}

export default ArtLayout
