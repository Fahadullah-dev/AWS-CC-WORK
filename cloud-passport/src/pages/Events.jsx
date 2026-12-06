import BlockStack from '../components/sbg/BlockStack'
import { Label, Tile, Arrow } from '../components/sbg/ui'
import { useReveal } from '../hooks/useReveal'
import { LINKS, PAST_EVENTS, STATS } from '../data/site'

const SNAPS = [
  { ...PAST_EVENTS.find((e) => e.id === 'family-feud'), short: 'AWS Family Feud' },
  { ...PAST_EVENTS.find((e) => e.id === 'ctf'), short: 'Capture the Flag' },
  { ...PAST_EVENTS.find((e) => e.id === 'laptops-to-cloud'), short: 'Laptops to the Cloud' },
]

export default function Events() {
  const ref = useReveal()
  const total = STATS.find((s) => s.label === 'Event attendees')?.value

  return (
    <div ref={ref}>
      <section className="sbg-hero sbg-hero--page sbg-gridbg">
        <div className="sbg-wrap">
          <div className="sbg-hero__copy">
            <Label>Events · Workshops · Community</Label>
            <h1 className="sbg-h1">Event log.<br /><span className="sbg-accent">Built one session<br />at a time.</span></h1>
            <p className="sbg-lead">
              Every event we've run so far: {PAST_EVENTS.length} sessions and {total} attendees. Upcoming events are posted on Meetup, so RSVP there to grab a spot.
            </p>
            <div className="sbg-btns">
              <a href={LINKS.meetupEvents} target="_blank" rel="noreferrer" className="sbg-btn sbg-btn--primary">Upcoming events on Meetup ↗</a>
            </div>
          </div>
          <div className="sbg-hero__stage sbg-polaroids" aria-label="Photos from our past events">
            {SNAPS.map((ev, i) => (
              <figure key={ev.id} className={`sbg-polaroid sbg-polaroid--${i + 1}`}>
                <img src={ev.photos[0]} alt={`${ev.short}, ${ev.day} ${ev.month} ${ev.year}`} />
                <figcaption>
                  <b>{ev.short}</b>
                  <span style={{ background: `var(--t-${ev.color})` }}>{ev.day} {ev.month}</span>
                </figcaption>
              </figure>
            ))}
            <span className="sbg-polaroids__sticker">{PAST_EVENTS.length} events · {total} builders</span>
          </div>
        </div>
      </section>

      <section className="sbg-section">
        <div className="sbg-wrap">
          <div className="sbg-head sbg-reveal">
            <div>
              <Label>Past events</Label>
              <h2 className="sbg-h2">What we've done.</h2>
            </div>
            <p className="sbg-lead">Newest first. Cancelled sessions aren't listed.</p>
          </div>

          <ol className="sbg-events">
            {PAST_EVENTS.map((e) => (
              <li key={e.id} className="sbg-event sbg-reveal">
                <div className="sbg-event__date">
                  <span className="sbg-event__day">{e.day}</span>
                  <span className="sbg-event__month">{e.month} {e.year} · {e.weekday}</span>
                </div>
                <div className="sbg-event__body">
                  <div className="sbg-event__row">
                    <h3 className="sbg-h3">{e.title}</h3>
                    <Tile icon={e.icon} color={e.color} size={52} />
                  </div>
                  <p className="sbg-muted" style={{ maxWidth: 720 }}>{e.summary}</p>
                  <div className="sbg-meta">
                    <span><b>{e.attendees}</b> attendees</span>
                    {e.time && <span>{e.time}</span>}
                    <span>{e.place}</span>
                  </div>
                  <div className="sbg-tags">
                    {e.tags.map((t) => <span key={t} className="sbg-tag">{t}</span>)}
                  </div>
                  {e.photos && (
                    <div className="sbg-photos">
                      {e.photos.map((p, i) => (
                        <a key={p} href={p} target="_blank" rel="noreferrer">
                          <img src={p} alt={`${e.title} photo ${i + 1}`} loading="lazy" />
                        </a>
                      ))}
                    </div>
                  )}
                  {(e.reel || e.partner) && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 24px' }}>
                      {e.reel && <a href={e.reel} target="_blank" rel="noreferrer" className="sbg-link">Watch the recap reel on Instagram ↗</a>}
                      {e.partner && <a href={e.partner.url} target="_blank" rel="noreferrer" className="sbg-link">{e.partner.name} ↗</a>}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sbg-band">
        <div className="sbg-wrap">
          <div className="sbg-band__copy">
            <span className="sbg-label">What's next</span>
            <h2 className="sbg-h2">Don't miss the<br />next one.</h2>
            <p style={{ maxWidth: 480 }}>All upcoming events, dates and RSVPs live on our Meetup page. Join the WhatsApp group to hear about them first.</p>
            <div className="sbg-btns">
              <a href={LINKS.meetupEvents} target="_blank" rel="noreferrer" className="sbg-btn sbg-btn--dark">Open Meetup ↗</a>
              <a href={LINKS.whatsapp} target="_blank" rel="noreferrer" className="sbg-btn">WhatsApp group <Arrow /></a>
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
