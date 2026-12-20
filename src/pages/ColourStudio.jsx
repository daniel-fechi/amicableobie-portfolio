
import { ArrowUpRight, Play, Pause } from 'lucide-react'
import { useRef, useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import BeforeAfter from '../components/BeforeAfter'
import ProjectGrid from '../components/ProjectGrid'
import { colorProjects } from '../data/projects'

const sample = 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=2000&q=90'

const videoProjects = [
  {
    title: 'Blue Hour',
    category: 'COLOUR',
    year: '2026',
    layout: 'landscape',
    before: '/videos/portrait-before.mp4',
    after: '/videos/portrait-after.mp4',
  },
  {
    title: 'Soft Focus',
    category: 'NATURAL',
    year: '2026',
    layout: 'square',
    before: '/videos/lifestyle-before.mp4',
    after: '/videos/lifestyle-after.mp4',
  },
  {
    title: 'Golden Hour',
    category: 'CINEMATIC',
    year: '2026',
    layout: 'landscape',
    before: '/videos/golden-before.mp4',
    after: '/videos/golden-after.mp4',
  },
]

function VideoComparison({ project }) {
  const [position, setPosition] = useState(50)
  const [playing, setPlaying] = useState(false)

  const beforeRef = useRef(null)
  const afterRef = useRef(null)

  const togglePlayback = async () => {
    const before = beforeRef.current
    const after = afterRef.current

    if (!before || !after) return

    if (playing) {
      before.pause()
      after.pause()
      setPlaying(false)
      return
    }

    after.currentTime = before.currentTime

    try {
      await Promise.all([before.play(), after.play()])
      setPlaying(true)
    } catch (error) {
      console.error('Video playback failed:', error)
    }
  }

  const syncVideos = () => {
    const before = beforeRef.current
    const after = afterRef.current

    if (
      before &&
      after &&
      Math.abs(before.currentTime - after.currentTime) > 0.15
    ) {
      after.currentTime = before.currentTime
    }
  }

  const stopVideos = () => {
    beforeRef.current?.pause()
    afterRef.current?.pause()
    setPlaying(false)
  }

  return (
    <article className="w-full">
      <div
        className={`relative w-full overflow-hidden bg-black ${
          project.layout === 'square'
            ? 'aspect-square'
            : 'aspect-[4/3]'
        }`}
      >
        <video
          ref={beforeRef}
          src={project.before}
          muted
          playsInline
          preload="metadata"
          onTimeUpdate={syncVideos}
          onEnded={stopVideos}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 0 0 ${position}%)` }}
        >
          <video
            ref={afterRef}
            src={project.after}
            muted
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        <span className="absolute left-4 top-4 z-10 bg-black/65 px-3 py-2 text-[10px] uppercase tracking-[0.2em] text-white">
          Original
        </span>

        <span className="absolute right-4 top-4 z-10 bg-[#d98b52] px-3 py-2 text-[10px] uppercase tracking-[0.2em] text-white">
          Graded
        </span>

        <div
          className="pointer-events-none absolute bottom-0 top-0 z-20 w-px bg-white"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white bg-[#d98b52] text-white">
            ↔
          </div>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label={`Compare ${project.title}`}
          className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
        />

        <button
          type="button"
          onClick={togglePlayback}
          className="absolute bottom-4 left-4 z-40 flex items-center gap-2 rounded-full bg-[#d98b52] px-5 py-3 text-xs font-medium text-white transition hover:bg-[#bd7540]"
        >
          {playing ? <Pause size={15} /> : <Play size={15} />}
          {playing ? 'Pause comparison' : 'Play comparison'}
        </button>
      </div>

      <div className="mt-4 flex items-start justify-between">
        <div>
          <h3 className="font-serif text-xl font-normal tracking-tight text-white">
            {project.title}
          </h3>

          <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-white/40">
            {project.category}
          </p>
        </div>

        <span className="pt-1 text-[9px] tracking-wider text-white/40">
          {project.year}
        </span>
      </div>
    </article>
  )
}

export default function ColourStudio() {
  const [showAllProjects, setShowAllProjects] = useState(false)

  const visibleProjects = showAllProjects
    ? colorProjects
    : colorProjects.slice(0, 2)

  return (
    <div className="page">
      <section className="page-hero colour-hero">

        {/* Blurred background video */}
        <video
          className="hero-video-backdrop"
          src="/images/dv100.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />

        {/* Main video - full frame visible */}
        <video
          className="hero-video-foreground"
          src="/images/dv100.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-label="Atmospheric landscape"
        />

        <div className="page-hero-shade" />

        <div className="page-hero-content">
          <p className="eyebrow">02 / THE FINISH</p>
          <h1>
            Color is<br />
            <em>an emotion.</em>
          </h1>
          <p>
            Thoughtful color for images that need to feel like something.
          </p>
        </div>
      </section>

      <section className="page-pad page-content">
        <SectionHeading
          eyebrow="INSIDE THE COLOR STUDIO"
          title={<>The art of the <em>finish.</em></>}
          text="Color correction creates consistency. Color grading creates a point of view. The work lives in the balance between the two."
        />

        <div className="comparison-intro">
          <p className="eyebrow">INTERACTIVE GRADE STUDY</p>
          <p>
            Drag the divider to compare the original frame with a warmer,
            more considered finish.
          </p>
        </div>

        <BeforeAfter before={sample} after={sample} />

        <div className="service-grid">
          <article>
            <span>01</span>
            <h3>Color correction</h3>
            <p>
              Exposure, white balance and shot matching for a clean,
              consistent foundation.
            </p>
          </article>

          <article>
            <span>02</span>
            <h3>Creative grading</h3>
            <p>
              Shaping contrast, color relationships and atmosphere to
              support the story.
            </p>
          </article>

          <article>
            <span>03</span>
            <h3>Look development</h3>
            <p>
              Building a distinctive visual language that feels coherent
              from first frame to last.
            </p>
          </article>
        </div>
      </section>

      <section className="page-pad color-work">
        <SectionHeading
          eyebrow="SELECTED GRADES"
          title={<>Color <em>studies.</em></>}
          text="A selection of frames and visual treatments."
        />

        <ProjectGrid projects={visibleProjects} />

        {colorProjects.length > 2 && (
          <div className="center-action">
            <button
              type="button"
              className="button button-outline"
              onClick={() => setShowAllProjects(previous => !previous)}
            >
              {showAllProjects ? 'VIEW LESS' : 'VIEW MORE'}
              <ArrowUpRight size={16} />
            </button>
          </div>
        )}

        <div className="center-action">
          <a
            href="mailto:hello@amicableobie.com"
            className="button button-outline"
          >
            DISCUSS A COLOR PROJECT <ArrowUpRight size={16} />
          </a>
        </div>
      </section>
    </div>
  )
}
