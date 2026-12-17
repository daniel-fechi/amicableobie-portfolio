import { ArrowDown, ArrowUpRight, Aperture, Camera } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import ProjectGrid from '../components/ProjectGrid'
import { projects } from '../data/projects'
import { site } from '../data/site'

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <img className="hero-image" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=2400&q=90" alt="Editorial portrait in warm natural light" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> PHOTOGRAPHER & COLOURIST</p>
          <h1>Images with<br /><em>intention.</em></h1>
          <p className="hero-copy">{site.intro}</p>
          <Link to="/photography" className="text-link light-link">EXPLORE THE WORK <ArrowUpRight size={16} /></Link>
        </div>
        <div className="hero-index"><span>01</span><i />03</div>
        <a href="#disciplines" className="scroll-cue"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
      </section>

      <section className="intro-strip page-pad">
        <p className="eyebrow">A PRACTICE IN TWO PERSPECTIVES</p>
        <p className="intro-statement">The frame is where a story begins.<br /><em>Colour is how it stays with you.</em></p>
      </section>

      <section id="disciplines" className="discipline-section">
        <Link to="/photography" className="discipline-card photo-discipline">
          <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1500&q=85" alt="Fashion editorial photography" />
          <div className="discipline-overlay" />
          <div className="discipline-content">
            <p className="eyebrow">01 / THE IMAGE</p><h2>Photography<span>.</span></h2>
            <p>People, places and passing moments — observed with care.</p>
            <span className="text-link light-link">EXPLORE PHOTOGRAPHY <ArrowUpRight size={16} /></span>
          </div>
          <Camera className="discipline-icon" size={22} />
        </Link>
        <Link to="/colour" className="discipline-card colour-discipline">
          <img src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1500&q=85" alt="Atmospheric cinematic landscape" />
          <div className="discipline-overlay" />
          <div className="discipline-content">
            <p className="eyebrow">02 / THE FINISH</p><h2>Colour studio<span>.</span></h2>
            <p>Shaping tone, texture and atmosphere, one frame at a time.</p>
            <span className="text-link light-link">EXPLORE COLOUR <ArrowUpRight size={16} /></span>
          </div>
          <Aperture className="discipline-icon" size={22} />
        </Link>
      </section>

      <section className="page-pad home-work">
        <SectionHeading number="03" eyebrow="A FEW RECENT STORIES" title={<>Selected <em>work.</em></>} text="A collection of visual studies across portraiture, place and colour." />
        <ProjectGrid projects={projects.slice(0, 3)} />
        <div className="center-action"><Link to="/photography" className="button button-outline">VIEW ALL PHOTOGRAPHY <ArrowUpRight size={16} /></Link></div>
      </section>

      <section className="quote-band">
        <p className="eyebrow">THE AMICABLEOBIE APPROACH</p>
        <blockquote>“Good images don't ask for attention.<br /><em>They earn a second look.</em>”</blockquote>
      </section>
    </>
  )
}
