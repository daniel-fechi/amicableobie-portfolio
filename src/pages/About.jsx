import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { site } from '../data/site'

export default function About() {
  return (
    <div className="page page-pad about-page">
      <section className="about-layout">
        <div className="about-image"><img src="#" alt="Creative portrait placeholder" /><span className="image-caption">AMICABLEOBIE / BEHIND THE FRAME</span></div>
        <div className="about-copy">
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <h1>Curious by nature.<br /><em>Intentional by design.</em></h1>
          <p className="about-lead">{site.about}</p>
          <p className="body-copy">Whether I’m behind the camera or shaping an image in post, I’m interested in the same thing: finding the detail that gives a frame its character. I value collaboration, thoughtful process and work that feels honest rather than overworked.</p>
          <Link to="/contact" className="text-link">START A CONVERSATION <ArrowUpRight size={16} /></Link>
        </div>
      </section>
      <section className="about-values">
        <p className="eyebrow">WHAT GUIDES THE WORK</p>
        <div className="values-grid"><article><span>01</span><h3>Observation</h3><p>Notice the small things. They often carry the whole story.</p></article><article><span>02</span><h3>Restraint</h3><p>Use light, colour and composition with purpose.</p></article><article><span>03</span><h3>Connection</h3><p>Make space for people, ideas and unexpected moments.</p></article></div>
      </section>
    </div>
  )
}
