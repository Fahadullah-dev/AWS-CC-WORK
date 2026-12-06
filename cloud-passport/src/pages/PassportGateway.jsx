import { Link } from 'react-router-dom'
import BlockStack from '../components/sbg/BlockStack'
import { Label, Tile, Checker, Arrow } from '../components/sbg/ui'
import { useReveal } from '../hooks/useReveal'

const STEPS = [
  { num: '01', title: 'Check in to events', text: 'Scan your passport QR at workshops, buildathons and socials to log your attendance automatically.', icon: 'nodes', color: 'blue' },
  { num: '02', title: 'Earn XP', text: 'Get XP for deploying projects, finishing cloud labs and helping other builders.', icon: 'spark', color: 'orange' },
  { num: '03', title: 'Unlock badges', text: 'Collect badges for achievements, show them on your profile and stand out to recruiters.', icon: 'prism', color: 'pink' },
]

export default function PassportGateway() {
  const ref = useReveal()

  return (
    <div ref={ref}>
      <section className="sbg-hero sbg-hero--page sbg-gridbg">
        <div className="sbg-wrap">
          <div className="sbg-hero__copy">
            <Label>Builder Passport / Membership</Label>
            <h1 className="sbg-h1">Claim your<br /><span className="sbg-accent">Builder Passport.</span></h1>
            <p className="sbg-lead">
              Your official ID for the AWS Student Builder Group. Track your progress, earn XP at events, unlock badges and level up your cloud skills as you build.
            </p>
            <div className="sbg-btns">
              <Link to="/epassport" className="sbg-btn sbg-btn--primary">Create my passport <Arrow /></Link>
              <Link to="/epassport" className="sbg-btn">I already have one <Arrow /></Link>
            </div>
          </div>
          <div className="sbg-hero__stage" style={{ display: 'grid', placeItems: 'center', padding: 'clamp(28px, 5vw, 56px)' }}>
            <div className="sbg-panel sbg-reveal" style={{ width: '100%', maxWidth: 380, display: 'flex', flexDirection: 'column', gap: 22 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="sbg-label">AWS SBG · Passport</span>
                <Checker size={40} />
              </div>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                <Tile icon="trio" color="purple" size={64} />
                <div>
                  <p className="sbg-h3">Player One</p>
                  <p className="sbg-muted sbg-small">Novice builder · Tier alpha</p>
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }} className="sbg-small">
                  <span className="sbg-muted">XP</span><span>420 / 1000</span>
                </div>
                <div style={{ height: 8, background: 'var(--line)', marginTop: 8 }}>
                  <div style={{ width: '42%', height: '100%', background: 'var(--orange)' }} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                {['link', 'nodes', 'arc', 'dot'].map((ic, i) => <Tile key={ic} icon={ic} color={['green', 'blue', 'pink', 'orange'][i]} size={36} />)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sbg-section">
        <div className="sbg-wrap">
          <div className="sbg-head sbg-reveal">
            <div>
              <Label num="01">How it works</Label>
              <h2 className="sbg-h2">Not a mailing list.<br />A game.</h2>
            </div>
            <p className="sbg-lead">Take part, learn and prove your skills. Every event adds another block to your passport.</p>
          </div>
          <div className="sbg-grid sbg-grid--3">
            {STEPS.map((s) => (
              <article key={s.num} className="sbg-card sbg-reveal">
                <div className="sbg-card__top">
                  <span className="sbg-card__num">/{s.num}</span>
                  <Tile icon={s.icon} color={s.color} size={56} />
                </div>
                <h3 className="sbg-h3" style={{ marginTop: 40 }}>{s.title}</h3>
                <p className="sbg-muted">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sbg-band">
        <div className="sbg-wrap">
          <div className="sbg-band__copy">
            <span className="sbg-label"><b>02 //</b> Start now</span>
            <h2 className="sbg-h2">Ready to begin?</h2>
            <p style={{ maxWidth: 480 }}>Creating a passport takes 30 seconds. All you need is your university email.</p>
            <div className="sbg-btns">
              <Link to="/epassport" className="sbg-btn sbg-btn--dark">Create my passport <Arrow /></Link>
            </div>
          </div>
          <div className="sbg-band__stage">
            <BlockStack count={9} maxSize={60} perRow={6} hint="" colors={['green', 'blue', 'purple', 'pink']} craneEvery={2200} />
          </div>
        </div>
      </section>
    </div>
  )
}
