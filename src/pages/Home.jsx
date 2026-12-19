
import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight, Aperture } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import ProjectGrid from '../components/ProjectGrid'
import { projects } from '../data/projects'
import { site } from '../data/site'
import { heroImages } from '../data/heroImages'

const collageColumns = 4

const imageColumns = Array.from(
  { length: collageColumns },
  (_, columnIndex) =>
    heroImages
      .map((image, index) => ({ ...image, originalIndex: index }))
      .filter((_, index) => index % collageColumns === columnIndex)
)

const tileHeights = [1.3, 0.9, 1.6, 1.1, 1.4, 0.8]

export default function Home() {
  const [parallaxOffset, setParallaxOffset] = useState(0)

  useEffect(() => {
    let ticking = false

    const handleScroll = () => {
      if (ticking) return

      window.requestAnimationFrame(() => {
        setParallaxOffset(Math.min(window.scrollY * 0.3, 180))
        ticking = false
      })

      ticking = true
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <section className="home-hero">
        <div
          className="hero-collage"
          // style={{
          //   position: 'absolute',
          //   inset: '-15% -2%',
          //   height: '130%',
          //   overflow: 'hidden',
          //   transform: `translate3d(0, ${-parallaxOffset}px, 0) scale(1.08)`,
          //   transformOrigin: 'center center',
          //   willChange: 'transform',
          //   pointerEvents: 'none',
          //   zIndex: 0,
          // }}
        >
          <div className="hero-collage-track">
            {[0, 1].map((copy) => (
              <div className="hero-collage-set" key={copy}>
                {imageColumns.map((column, columnIndex) => (
                  <div
                    key={columnIndex}
                    className="hero-collage-column"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '5px',
                      minWidth: 0,
                      minHeight: 0,
                      height: '100%',
                      overflow: 'hidden',
                    }}
                  >
                    {column.map((image) => {
                      const isVideo = /\.(mp4|webm|mov)$/i.test(image.src)

                      return (
                        <div
                          key={image.src}
                          className="hero-collage-tile"
                          style={{
                            flex: `${tileHeights[image.originalIndex % tileHeights.length]} 1 0`,
                            minHeight: 0,
                            minWidth: 0,
                            position: 'relative',
                            overflow: 'hidden',
                            background: '#242321',
                          }}
                        >
                          {isVideo ? (
                            <div className="hero-video-loop">
                              <video
                                src={image.src}
                                autoPlay
                                muted
                                loop
                                playsInline
                                preload="auto"
                                className="hero-video"
                              />
                            </div>
                          ) : (
                            <img
                              src={image.src}
                              alt={image.alt}
                              draggable="false"
                              onError={(event) => {
                                console.error(
                                  'Hero image failed to load:',
                                  image.src
                                )
                                event.currentTarget.parentElement.remove()
                              }}
                              style={{
                                display: 'block',
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                objectPosition: 'center',
                              }}
                            />
                          )}
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="hero-shade" />

        <div className="hero-content">
          <p className="eyebrow hero-eyebrow">
            <span className="eyebrow-line" /> COLORIST & LOOK DEVELOPER
          </p>

          <h1>
            Color with<br />
            <em>intention.</em>
          </h1>

          <p className="hero-copy">{site.intro}</p>

          <Link to="/color" className="text-link light-link">
            EXPLORE THE COLOR WORK <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="hero-index">
          <span>01</span><i />03
        </div>

        <a href="#color-work" className="scroll-cue">
          <ArrowDown size={15} /> SCROLL TO EXPLORE
        </a>
      </section>

      <section className="intro-strip page-pad">
        <p className="eyebrow">A PRACTICE IN COLOR</p>
        <p className="intro-statement">
          Every frame has a feeling.<br />
          <em>Color gives it a language.</em>
        </p>
      </section>

      <section id="disciplines" className="discipline-section color-only-section">
        <Link to="/color" className="discipline-card color-discipline">
          <img
            className="image-fill-backdrop"
            src="/images/hero-18.jpeg"
            alt=""
            aria-hidden="true"
          />

          <img
            className="image-fill-foreground"
            src="/images/hero-18.jpeg"
            alt="Cinematic color grading study"
          />

          <div className="discipline-overlay" />

          <div className="discipline-content">
            <p className="eyebrow">01 / THE FINISH</p>
            <h2>Color studio<span>.</span></h2>
            <p>Shaping tone, texture and atmosphere, one frame at a time.</p>
            <span className="text-link light-link">
              EXPLORE COLOR <ArrowUpRight size={16} />
            </span>
          </div>

          <Aperture className="discipline-icon" size={22} />
        </Link>

        <div className="grade-approach">
          <div className="grade-approach-top">
            <p className="eyebrow">02 / THE PROCESS</p>
            <span className="grade-orbit">✳</span>
          </div>

          <h2>
            The art of<br />
            <em>the grade.</em>
          </h2>

          <p className="grade-description">
            Every image carries a mood. My approach to color is about
            finding it, refining it and bringing it to life.
          </p>

          <div className="grade-palette">
            <span className="tone tone-one" />
            <span className="tone tone-two" />
            <span className="tone tone-three" />
            <span className="tone tone-four" />
            <span className="tone tone-five" />
          </div>

          <div className="grade-stages">
            <div>
              <span>01</span>
              <p>Analyse</p>
            </div>
            <div>
              <span>02</span>
              <p>Shape</p>
            </div>
            <div>
              <span>03</span>
              <p>Finish</p>
            </div>
          </div>

          <Link to="/about" className="grade-link">
            DISCOVER MY APPROACH <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <section id="color-work" className="page-pad home-work">
        <SectionHeading
          number="02"
          eyebrow="SELECTED GRADES"
          title={<>Selected <em>color work.</em></>}
          text="A collection of visual studies shaped through tone, contrast and atmosphere."
        />

        {/* Homepage displays only two projects */}
        <ProjectGrid projects={projects.slice(0, 2)} />

        <div className="center-action">
          <Link to="/color" className="button button-outline">
            VIEW ALL COLOR WORK <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <section className="quote-band">
        <p className="eyebrow">THE AMICABLEOBIE APPROACH</p>
        <blockquote>
          “Color doesn't just change how an image looks.<br />
          <em>It changes how it feels.</em>”
        </blockquote>
      </section>
    </>
  )
}
