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
