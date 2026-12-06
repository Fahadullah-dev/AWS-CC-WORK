import { tileSrc } from '../../data/site'

export function Label({ children }) {
  return <span className="sbg-label">{children}</span>
}

export function Tile({ icon, color, size = 56, className = '' }) {
  return (
    <span className={`sbg-tile ${className}`} style={{ width: size, height: size }}>
      <img src={tileSrc(icon, color)} alt="" />
    </span>
  )
}

export function Checker({ size = 56 }) {
  return <img className="sbg-checker" src="/brand/sbg-mark.svg" alt="" style={{ width: size, height: size }} />
}

export function Arrow() {
  return <span className="sbg-arrow" aria-hidden="true">→</span>
}

// Two overlapping, gently floating "paper" cards used beside page headings.
export function PaperCards({ cards, tint = 'green', label }) {
  return (
    <div className="sbg-hero__stage sbg-certs" style={{ backgroundColor: `var(--t-${tint})` }} aria-label={label}>
      {cards.map((c, i) => (
        <div key={i} className={`sbg-cert sbg-cert--${i === 0 ? 'back' : 'front'}`}>
          <div className="sbg-cert__top">
            <span className="sbg-cert__level" style={{ background: `var(--t-${c.color})` }}>{c.pill}</span>
            <Checker size={34} />
          </div>
          <p className="sbg-cert__kicker">{c.kicker}</p>
          {c.title && <h3 className="sbg-cert__title">{c.title}</h3>}
          {c.body}
          {c.lineLabel && (
            <div className="sbg-cert__name">
              <span>{c.lineLabel}</span>
              <b>{c.lineValue}</b>
            </div>
          )}
          <div className="sbg-cert__foot">
            <span>{c.foot}</span>
            <Tile icon={c.icon} color={c.color} size={46} />
          </div>
        </div>
      ))}
    </div>
  )
}
