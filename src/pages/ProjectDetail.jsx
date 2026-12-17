import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { projects } from '../data/projects'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)
  if (!project) return <NotFound />

  return (
    <div className="page project-detail page-pad">
      <Link to={project.type === 'colour' ? '/colour' : '/photography'} className="back-link"><ArrowLeft size={16} /> BACK TO {project.type === 'colour' ? 'COLOUR STUDIO' : 'PHOTOGRAPHY'}</Link>
      <div className="project-detail-heading"><div><p className="eyebrow">{project.category} / {project.year}</p><h1>{project.title}<em>.</em></h1></div><p>{project.description}</p></div>
      <img className="project-detail-cover" src={project.cover} alt={project.title} />
      <div className="project-credit"><span>ROLE</span><p>{project.role}</p><span>YEAR</span><p>{project.year}</p></div>
      <div className="project-detail-gallery">{project.images.slice(1).map((image, index) => <img key={image} src={image} alt={`${project.title} frame ${index + 2}`} loading="lazy" />)}</div>
      <div className="next-project"><p className="eyebrow">KEEP EXPLORING</p><Link to="/photography">Discover more work <ArrowUpRight size={18} /></Link></div>
    </div>
  )
}
