import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ProjectCard({ project, index = 0 }) {
  return (
    <Link to={`/project/${project.slug}`} className={`project-card project-card-${index % 3}`}>
      <div className="project-image-wrap">
        <img src={project.cover} alt={project.title} loading="lazy" />
        <span className="project-open"><ArrowUpRight size={19} /></span>
      </div>
      <div className="project-meta">
        <div><h3>{project.title}</h3><p>{project.category}</p></div>
        <span>{project.year}</span>
      </div>
    </Link>
  )
}
