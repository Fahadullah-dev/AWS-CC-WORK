import { Link } from 'react-router-dom'
import { LINKS, NAME } from '../data/site'
import { TileStrip } from './sbg/ui'

export default function Footer() {
  return (
    <footer className="sbg-footer">
      <TileStrip />
      <div className="sbg-wrap">
        <div className="sbg-footer__brand">
          <img src="/brand/sbg-banner-dark.png" alt="AWS Student Builder Groups, Murdoch University Dubai Campus" />
          <p className="sbg-muted sbg-small" style={{ maxWidth: 380 }}>
            A student-led cloud community at Murdoch University Dubai. We learn AWS by building things together.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            <li><Link to="/home">Home</Link></li>
            <li><Link to="/events">Past events</Link></li>
            <li><Link to="/learningHub">Learning Hub</Link></li>
            <li><Link to="/team">Team</Link></li>
            <li><Link to="/passport-gateway">Builder Passport</Link></li>
          </ul>
        </div>
        <div>
          <h4>Connect</h4>
          <ul>
            <li><a href={LINKS.meetup} target="_blank" rel="noreferrer">Meetup ↗</a></li>
            <li><a href={LINKS.instagram} target="_blank" rel="noreferrer">Instagram ↗</a></li>
            <li><a href={LINKS.whatsapp} target="_blank" rel="noreferrer">WhatsApp ↗</a></li>
            <li><a href={`mailto:${LINKS.email}`}>Email us</a></li>
          </ul>
        </div>
        <div className="sbg-footer__bottom">
          <span>© {new Date().getFullYear()} {NAME.short}</span>
          <span>Student-led. Supported by AWS.</span>
        </div>
      </div>
    </footer>
  )
}
