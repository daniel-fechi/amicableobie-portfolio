
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { projects } from '../data/projects'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)

  if (!project) return <NotFound />

  const isVideo = project.mediaType === 'video'

  return (
    <div className="page project-detail page-pad">
      <Link to="/color" className="back-link">
        <ArrowLeft size={16} />
        BACK TO COLOR STUDIO
      </Link>

      <div className="project-detail-heading">
        <div>
          <p className="eyebrow">
            {project.category} / {project.year}
          </p>

          <h1>
            {project.title}<em>.</em>
          </h1>
        </div>

        <p>{project.description}</p>
      </div>

      <div className="project-detail-cover image-fill">
        {isVideo ? (
          <video
            src={project.cover}
            autoPlay
            muted
            loop
            playsInline
            controls
            preload="metadata"
            className="h-full w-full object-cover"
          />
        ) : (
          <>
            <img
              className="image-fill-backdrop"
              src={project.cover}
              alt=""
              aria-hidden="true"
            />

            <img
              className="image-fill-foreground"
              src={project.cover}
              alt={`${project.title} color grade`}
            />
          </>
        )}
      </div>

      <div className="project-credit">
        <span>DP & DIR</span>
        <p>{project.role}</p>

        <span>YEAR</span>
        <p>{project.year}</p>
      </div>
    </div>
  )
}
