import { useState } from 'react'
import BlockStack from '../components/sbg/BlockStack'
import { Label, Tile } from '../components/sbg/ui'
import { useReveal } from '../hooks/useReveal'
import { LINKS } from '../data/site'

const CHANNELS = [
  { name: 'Meetup', text: 'Upcoming events and RSVPs', href: LINKS.meetup, icon: 'nodes', color: 'orange' },
  { name: 'Instagram', text: 'Photos, reels and announcements', href: LINKS.instagram, icon: 'spark', color: 'pink' },
  { name: 'WhatsApp group', text: 'Hear about new events first', href: LINKS.whatsapp, icon: 'loops', color: 'green' },
]

export default function Contact() {
  const ref = useReveal()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard unavailable */ }
  }

  return (
    <div ref={ref}>
      <section className="sbg-hero sbg-hero--page sbg-gridbg">
        <div className="sbg-wrap">
          <div className="sbg-hero__copy">
            <Label>Contact / Say hello</Label>
            <h1 className="sbg-h1">Got a question?<br /><span className="sbg-accent">Ping us.</span></h1>
            <p className="sbg-lead">Questions about AWS, partnering on an event, or just need a hand? We usually reply within 48 hours.</p>
            <div className="sbg-btns">
              <a href={`mailto:${LINKS.email}`} className="sbg-btn sbg-btn--primary">Email us <span className="sbg-arrow">→</span></a>
              <button type="button" onClick={copy} className="sbg-btn">{copied ? 'Copied ✓' : 'Copy email address'}</button>
            </div>
          </div>
          <div className="sbg-hero__stage">
            <BlockStack count={10} maxSize={64} perRow={6} hint="" />
          </div>
        </div>
      </section>

      <section className="sbg-section">
        <div className="sbg-wrap">
          <div className="sbg-head sbg-reveal">
            <div>
              <Label num="01">Channels</Label>
              <h2 className="sbg-h2">Find us online.</h2>
            </div>
          </div>
          <div className="sbg-grid sbg-grid--3">
            {CHANNELS.map((c) => (
              <a key={c.name} href={c.href} target="_blank" rel="noreferrer" className="sbg-card sbg-reveal">
                <Tile icon={c.icon} color={c.color} size={56} />
                <h3 className="sbg-h3" style={{ marginTop: 28 }}>{c.name} ↗</h3>
                <p className="sbg-muted sbg-small">{c.text}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="sbg-section">
        <div className="sbg-wrap">
          <div className="sbg-split">
            <div className="sbg-reveal" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <Label num="02">Base station</Label>
              <h2 className="sbg-h2">Where to<br />find us.</h2>
            </div>
            <ul className="sbg-list sbg-reveal">
              <li><span className="sbg-muted">Location</span><span style={{ textAlign: 'right' }}>Murdoch University Dubai,<br />Dubai Knowledge Park, Block 18</span></li>
              <li><span className="sbg-muted">Meeting spot</span><span style={{ textAlign: 'right' }}>IT Lab 3 (check events for times)</span></li>
              <li><span className="sbg-muted">Email</span><a href={`mailto:${LINKS.email}`} className="sbg-accent" style={{ wordBreak: 'break-all', textAlign: 'right' }}>{LINKS.email}</a></li>
              <li><span className="sbg-muted">Response time</span><span>Within 48 hours</span></li>
              <li><span className="sbg-muted">Availability</span><span>Mon – Fri · 9AM – 6PM GST</span></li>
              <li><span className="sbg-muted">Membership</span><span style={{ textAlign: 'right' }}>Open to Murdoch University Dubai students</span></li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
