import { useMemo, useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import ProjectGrid from '../components/ProjectGrid'
import { photographyProjects } from '../data/projects'

const filters = ['All work', 'Portrait', 'Editorial', 'Landscape']

export default function Photography() {
  const [filter, setFilter] = useState('All work')
  const visible = useMemo(() => filter === 'All work' ? photographyProjects : photographyProjects.filter(project => project.category === filter), [filter])

  return (
    <div className="page">
      <section className="page-hero photography-hero">
        <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=2200&q=90" alt="Editorial portrait" />
        <div className="page-hero-shade" />
        <div className="page-hero-content"><p className="eyebrow">01 / THE IMAGE</p><h1>Photography<br /><em>as observation.</em></h1><p>Portraits, places and stories told through light, gesture and detail.</p></div>
      </section>
      <section className="page-pad page-content">
        <SectionHeading eyebrow="THE PHOTOGRAPHY ARCHIVE" title={<>Selected <em>frames.</em></>} text="Each project is a small world. Take your time moving through it." />
        <div className="filter-row" aria-label="Filter photography projects">
          {filters.map(item => <button key={item} onClick={() => setFilter(item)} className={filter === item ? 'filter-button selected' : 'filter-button'}>{item}</button>)}
        </div>
        <ProjectGrid projects={visible} />
      </section>
    </div>
  )
}
