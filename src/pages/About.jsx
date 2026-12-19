import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { site } from '../data/site'

export default function About() {
  return (
    <div className="page page-pad about-page">
      <section className="about-layout">
        <div className="about-image"><img src="/images/hero-18.jpeg" alt="A cinematic colour grading study" /><span className="image-caption">AMICABLEOBIE / COLOUR IN PRACTICE</span></div>
        <div className="about-copy">
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <h1>Curious by nature.<br /><em>Intentional by design.</em></h1>
          <p className="about-lead">{site.about}</p>
          <p className="body-copy">I’m drawn to the relationship between light, tone and emotion. My process is collaborative and considered, balancing technical precision with creative instinct to build a look that serves the story rather than distracts from it.</p>
          <Link to="/contact" className="text-link">START A CONVERSATION <ArrowUpRight size={16} /></Link>
        </div>
      </section>
      <section className="about-values">
        <p className="eyebrow">WHAT GUIDES THE WORK</p>
        <div className="values-grid">
          <article><span>01</span><h3>Intention</h3><p>Every colour decision should have a reason and serve the feeling of the frame.</p></article>
          <article><span>02</span><h3>Restraint</h3><p>Shape contrast, saturation and tone without losing what makes an image feel real.</p></article>
          <article><span>03</span><h3>Consistency</h3><p>Create a visual language that holds together from the first frame to the last.</p></article>
        </div>
      </section>
    </div>
  )
}
