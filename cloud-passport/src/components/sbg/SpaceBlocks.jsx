import { tileSrc } from '../../data/site'

// A few brand blocks drifting down very slowly behind the page, like they're floating in space.
// Pure CSS animation (cheap), no pointer events, and it switches off for reduced-motion users.
const BLOCKS = [
  { icon: 'spark',   color: 'orange', left: 4,  size: 64, dur: 46, delay: 0,   spin: 1 },
  { icon: 'nodes',   color: 'blue',   left: 18, size: 44, dur: 58, delay: -22, spin: -1 },
  { icon: 'loops',   color: 'green',  left: 33, size: 56, dur: 52, delay: -40, spin: 1 },
  { icon: 'prism',   color: 'purple', left: 49, size: 38, dur: 64, delay: -10, spin: -1 },
  { icon: 'ring',    color: 'pink',   left: 63, size: 60, dur: 50, delay: -31, spin: 1 },
  { icon: 'connect', color: 'orange', left: 77, size: 46, dur: 60, delay: -48, spin: -1 },
  { icon: 'trio',    color: 'blue',   left: 90, size: 54, dur: 48, delay: -16, spin: 1 },
  { icon: 'arc',     color: 'green',  left: 70, size: 36, dur: 66, delay: -57, spin: -1 },
]

export default function SpaceBlocks() {
  return (
    <div className="sbg-space" aria-hidden="true">
      {BLOCKS.map((b, i) => (
        <span
          key={i}
          className="sbg-space__block"
          style={{
            left: `${b.left}%`,
            width: b.size,
            height: b.size,
            animationDuration: `${b.dur}s`,
            animationDelay: `${b.delay}s`,
            '--spin': `${b.spin * 220}deg`,
            '--sway': `${b.spin * 40}px`,
          }}
        >
          <img src={tileSrc(b.icon, b.color)} alt="" />
        </span>
      ))}
    </div>
  )
}
