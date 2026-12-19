import { ArrowUpRight, Instagram, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '../data/site'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <p className="eyebrow">HAVE A STORY IN MIND?</p>

          <h2 className="footer-heading">
            Let’s make
            <br />
            <em>something matter.</em>
          </h2>
        </div>

        <Link to="/contact" className="round-link" aria-label="Contact">
          <ArrowUpRight />
        </Link>
      </div>

      <div className="footer-bottom">
        <Link to="/" className="footer-brand">
          AMICABLEOBIE®
        </Link>

        <div className="footer-links">
          <a
            href={site.instagram}
            target="_blank"
            rel="noreferrer"
          >
            <Instagram size={15} />
            Instagram
          </a>

          <a href={`mailto:${site.email}`}>
            <Mail size={15} />
            Email
          </a>
        </div>

        <span>
          © {new Date().getFullYear()} AMICABLEOBIE. ALL RIGHTS RESERVED.
        </span>
      </div>
    </footer>
  )
}