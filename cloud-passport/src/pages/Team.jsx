import { Link } from 'react-router-dom'
import BlockStack from '../components/sbg/BlockStack'
import { Label, Tile, Arrow } from '../components/sbg/ui'
import { useReveal } from '../hooks/useReveal'
import { TEAM, BRAND } from '../data/site'

export default function Team() {
  const ref = useReveal()

  return (
    <div ref={ref}>
      <section className="sbg-hero sbg-hero--page sbg-gridbg">
        <div className="sbg-wrap">
          <div className="sbg-hero__copy">
            <Label>The team / 2026</Label>
            <h1 className="sbg-h1">The builders<br /><span className="sbg-accent">behind the blocks.</span></h1>
            <p className="sbg-lead">
              Seven students who plan the events, run the workshops and keep the community moving at Murdoch University Dubai.
            </p>
          </div>
          <div className="sbg-hero__stage">
            <BlockStack count={7} maxSize={64} perRow={6} hint="" checkerEvery={0} icons={TEAM.map((m) => m.icon)} />
          </div>
        </div>
      </section>

      <section className="sbg-section">
        <div className="sbg-wrap">
          <figure className="sbg-groupshot sbg-reveal" style={{ margin: 0 }}>
            <img src="/team-pictures/team.jpg" alt="The AWS SBG Murdoch Dubai team" />
            <figcaption>AWS SBG at Murdoch University – Dubai Campus</figcaption>
          </figure>
        </div>
      </section>

      <section className="sbg-section">
        <div className="sbg-wrap">
          <div className="sbg-head sbg-reveal">
            <div>
              <Label num="01">Leadership team</Label>
              <h2 className="sbg-h2">Meet the team.</h2>
            </div>
          </div>
          <div className="sbg-grid sbg-grid--4">
            {TEAM.map((m) => (
              <article key={m.name} className="sbg-member sbg-reveal">
                <div className="sbg-member__photo">
                  <img src={m.photo} alt={m.name} loading="lazy" />
                  <Tile icon={m.icon} color={m.color} size={52} className="sbg-member__tile" />
                </div>
                <div className="sbg-member__info">
                  <span className="sbg-member__role" style={{ color: BRAND[m.color] }}>{m.role}</span>
                  <h3 className="sbg-h3" style={{ fontSize: 19 }}>{m.name}</h3>
                </div>
              </article>
            ))}
            <Link to="/passport-gateway" className="sbg-card sbg-reveal" style={{ justifyContent: 'space-between' }}>
              <span className="sbg-card__num">/ open seat</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <h3 className="sbg-h3">Want to build with us?</h3>
                <p className="sbg-muted sbg-small">Join the group, come to events and help shape what we do next.</p>
                <span className="sbg-link">Join the group <Arrow /></span>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
