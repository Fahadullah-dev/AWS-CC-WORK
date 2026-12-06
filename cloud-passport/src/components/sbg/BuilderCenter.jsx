import { Label, Tile } from './ui'
import { LINKS } from '../../data/site'

// Invite to AWS Builder Center: link plus a QR code people can scan from a screen.
export default function BuilderCenter() {
  return (
    <section className="sbg-section">
      <div className="sbg-wrap">
        <div className="sbg-bc sbg-reveal">
          <div className="sbg-bc__copy">
            <Label>AWS Builder Center</Label>
            <h2 className="sbg-h2">Join the wider<br /><span className="sbg-accent">builder community.</span></h2>
            <p className="sbg-lead">
              AWS Builder Center is where builders from around the world share articles, ask questions and follow the topics they care about. Sign up with our invite link, it's free.
            </p>
            <div className="sbg-btns">
              <a href={LINKS.builderCenter} target="_blank" rel="noreferrer" className="sbg-btn sbg-btn--primary">Join AWS Builder Center ↗</a>
            </div>
          </div>
          <figure className="sbg-bc__qr">
            <img src="/brand/builder-center-qr.png" alt="QR code for the AWS Builder Center invite link" />
            <figcaption>
              <span>Scan to join</span>
              <Tile icon="connect" color="orange" size={34} />
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
