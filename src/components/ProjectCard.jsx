
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ProjectCard({ project, index = 0 }) {
  const isVideo = project.mediaType === 'video'

  return (
    <Link
      to={`/project/${project.slug}`}
      className={`project-card project-card-${index % 3}`}
    >
      <div className="project-image-wrap image-fill">
        {isVideo ? (
          <video
            src={project.cover}
            autoPlay
            muted
            loop
            playsInline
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
              alt={project.title}
              loading="lazy"
            />
          </>
        )}

        <span className="project-open">
          <ArrowUpRight size={19} />
        </span>
      </div>

      <div className="project-meta">
        <div>
          <h3>{project.title}</h3>
          <p>{project.category}</p>
        </div>
        <span>{project.year}</span>
      </div>
    </Link>
  )
}
