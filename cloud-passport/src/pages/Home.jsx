import { Link } from 'react-router-dom'
import BlockStack from '../components/sbg/BlockStack'
import { Label, Tile, Arrow } from '../components/sbg/ui'
import { useReveal } from '../hooks/useReveal'
import { LINKS, PAST_EVENTS, STATS } from '../data/site'

const PILLARS = [
  { num: '01', icon: 'nodes', color: 'blue', title: 'Learn cloud', text: 'Hands-on AWS workshops and labs, starting from zero. The skills companies hire for, taught by students who just learned them.' },
  { num: '02', icon: 'connect', color: 'orange', title: 'Ship projects', text: 'Team up, build real apps on AWS and leave with work you can show. Buildathons turn ideas into something that runs.' },
  { num: '03', icon: 'trio', color: 'pink', title: 'Meet builders', text: 'Connect with AWS experts, industry speakers and students on the same path at Murdoch Dubai.' },
]

const JOURNEY = [
  { phase: 'Phase 01', title: 'Onboarding', text: 'Join the group, set up your Builder Passport and meet the team.', color: 'var(--green)' },
  { phase: 'Phase 02', title: 'Workshops', text: 'Hands-on sessions on core AWS services, from EC2 to AI.', color: 'var(--blue)' },
  { phase: 'Phase 03', title: 'Buildathon', text: 'Form a team and build something real in a day.', color: 'var(--purple)' },
  { phase: 'Phase 04', title: 'Showcase', text: 'Demo what you built and celebrate the semester.', color: 'var(--orange)' },
]

export default function Home() {
  const ref = useReveal()
  const recent = PAST_EVENTS.slice(0, 3)

  return (
    <div ref={ref}>
      {/* hero */}
      <section className="sbg-hero sbg-gridbg">
        <div className="sbg-wrap">
          <div className="sbg-hero__copy">
            <Label>AWS Student Builder Group / Murdoch University Dubai</Label>
            <h1 className="sbg-h1">
              Learn cloud.<br />
              <span className="sbg-accent">Build it block<br />by block.</span>
            </h1>
            <p className="sbg-lead">
              A student-led community where you learn AWS by building real projects with people who want to shape what's next. No experience needed, just curiosity.
            </p>
            <div className="sbg-btns">
              <Link to="/passport-gateway" className="sbg-btn sbg-btn--primary">Join the group <Arrow /></Link>
              <Link to="/events" className="sbg-btn">See what we've built <Arrow /></Link>
            </div>
          </div>
          <div className="sbg-hero__stage">
            <BlockStack count={18} />
          </div>
        </div>
      </section>

      {/* stats */}
      <section className="sbg-section" style={{ borderBottom: '1px solid var(--line)' }}>
        <div className="sbg-wrap" style={{ padding: 0 }}>
          <div className="sbg-grid sbg-grid--4" style={{ borderTop: 0, borderLeft: 0 }}>
            {STATS.map((s) => (
              <div key={s.label} className="sbg-stat sbg-reveal">
                <span className="sbg-stat__value">{s.value}</span>
                <span className="sbg-stat__label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* what we do */}
      <section className="sbg-section">
        <div className="sbg-wrap">
          <div className="sbg-head sbg-reveal">
            <div>
              <Label num="01">What we do</Label>
              <h2 className="sbg-h2">Every skill starts<br />with one block.</h2>
            </div>
            <p className="sbg-lead">We run workshops, buildathons and AWS-backed events on campus, open to every Murdoch student and every major.</p>
          </div>
          <div className="sbg-grid sbg-grid--3">
            {PILLARS.map((p) => (
              <article key={p.num} className="sbg-card sbg-reveal">
                <div className="sbg-card__top">
                  <span className="sbg-card__num">/{p.num}</span>
                  <Tile icon={p.icon} color={p.color} size={64} />
                </div>
                <h3 className="sbg-h3" style={{ marginTop: 48 }}>{p.title}</h3>
                <p className="sbg-muted">{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* about */}
      <section className="sbg-section">
        <div className="sbg-wrap">
          <div className="sbg-split">
            <div className="sbg-reveal" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <Label num="02">Who we are</Label>
              <h2 className="sbg-h2">Led by students.<br />Supported by AWS.</h2>
              <p className="sbg-lead">
                We're Murdoch Dubai's official AWS Student Builder Group. Every event, project and connection is built by students, for students.
              </p>
              <div className="sbg-btns"><Link to="/team" className="sbg-btn">Meet the team <Arrow /></Link></div>
            </div>
            <div className="sbg-terminal sbg-reveal">
              <div className="sbg-terminal__bar">
                <i style={{ background: 'var(--pink)' }} /><i style={{ background: 'var(--orange)' }} /><i style={{ background: 'var(--green)' }} />
                <span style={{ marginLeft: 8 }}>whoami · aws-sbg-murdoch</span>
              </div>
              <div className="sbg-terminal__body">
                <p>Open to any Murdoch student who wants to build.</p>
                <p>Workshops, buildathons and AWS-backed events.</p>
                <p>Real skills. Zero experience needed.</p>
                <p>Earn XP on your Builder Passport as you go.</p>
                <p className="sbg-accent">Ready to build? You're in the right place_</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* journey */}
      <section className="sbg-section">
        <div className="sbg-wrap">
          <div className="sbg-head sbg-reveal">
            <div>
              <Label num="03">The semester</Label>
              <h2 className="sbg-h2">Stack it up,<br />phase by phase.</h2>
            </div>
          </div>
          <div className="sbg-grid sbg-grid--4">
            {JOURNEY.map((j, i) => (
              <div key={j.title} className="sbg-step sbg-reveal">
                <div className="sbg-step__bar" style={{ background: j.color, width: `${25 * (i + 1)}%` }} />
                <span className="sbg-card__num">{j.phase}</span>
                <h3 className="sbg-h3">{j.title}</h3>
                <p className="sbg-muted sbg-small">{j.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* recent events */}
      <section className="sbg-section">
        <div className="sbg-wrap">
          <div className="sbg-head sbg-reveal">
            <div>
              <Label num="04">Event log</Label>
              <h2 className="sbg-h2">What we've built<br />so far.</h2>
            </div>
            <div className="sbg-btns">
              <Link to="/events" className="sbg-btn">All past events <Arrow /></Link>
              <a href={LINKS.meetupEvents} target="_blank" rel="noreferrer" className="sbg-btn sbg-btn--primary">Upcoming on Meetup ↗</a>
            </div>
          </div>
          <div className="sbg-grid sbg-grid--3">
            {recent.map((e) => (
              <Link key={e.id} to="/events" className="sbg-card sbg-reveal">
                <div className="sbg-card__top">
                  <span className="sbg-card__num">{e.day} {e.month} {e.year}</span>
                  <Tile icon={e.icon} color={e.color} size={48} />
                </div>
                <h3 className="sbg-h3" style={{ marginTop: 24 }}>{e.title}</h3>
                <p className="sbg-muted sbg-small">{e.attendees} attendees · {e.place}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sbg-band">
        <div className="sbg-wrap">
          <div className="sbg-band__copy">
            <span className="sbg-label"><b>05 //</b> Your first block</span>
            <h2 className="sbg-h2">Curious? That's<br />all it takes.</h2>
            <p style={{ maxWidth: 480 }}>Claim your Builder Passport, come to an event and start stacking skills with us.</p>
            <div className="sbg-btns">
              <Link to="/passport-gateway" className="sbg-btn sbg-btn--dark">Get your passport <Arrow /></Link>
              <Link to="/learningHub" className="sbg-btn">Learning Hub <Arrow /></Link>
            </div>
          </div>
          <div className="sbg-band__stage">
            <BlockStack count={10} maxSize={64} perRow={6} hint="" colors={['green', 'blue', 'purple', 'pink']} craneEvery={2200} />
          </div>
        </div>
      </section>
    </div>
  )
}
