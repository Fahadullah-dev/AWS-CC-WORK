import { tileSrc, TILE_COLORS, ICONS } from '../../data/site'

export function Label({ num, children }) {
  return (
    <span className="sbg-label">
      {num && <b>{num} //</b>}
      {children}
    </span>
  )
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

// A row of brand tiles used as a divider above the footer.
export function TileStrip() {
  const items = []
  for (let i = 0; i < 12; i++) {
    items.push(i % 4 === 0
      ? <Checker key={i} size={64} />
      : <Tile key={i} icon={ICONS[(i * 5) % ICONS.length]} color={TILE_COLORS[i % TILE_COLORS.length]} size={64} />)
  }
  return <div className="sbg-strip" aria-hidden="true">{items}</div>
}
