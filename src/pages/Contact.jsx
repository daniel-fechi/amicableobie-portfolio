import { Mail, MapPin, Instagram } from 'lucide-react'
import ContactForm from '../components/ContactForm'
import { site } from '../data/site'

export default function Contact() {
  return (
    <div className="page page-pad contact-page">
      <div className="contact-layout">
        <div className="contact-copy">
          <p className="eyebrow">LET’S MAKE SOMETHING</p>

          <h1>
            Have a color project
            <br />
            in <em>mind?</em>
          </h1>

          <p>
            For color grading, look development, shot matching,
            collaborations or just to say hello. Tell me what
            you're imagining.
          </p>

          <div className="contact-details">
            <a href={`mailto:${site.email}`}>
              <Mail size={17} />
              {site.email}
            </a>

            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
            >
              <Instagram size={17} />
              Instagram
            </a>

            <span>
              <MapPin size={17} />
              {site.location}
            </span>
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  )
}