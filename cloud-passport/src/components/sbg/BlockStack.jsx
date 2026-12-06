import { useEffect, useRef } from 'react'
import { ICONS, TILE_COLORS, tileSrc } from '../../data/site'

// Brand icon tiles fall like building blocks and stack into columns.
// A "crane" keeps lifting a top block and dropping it onto another stack,
// and visitors can grab any block and drop it somewhere else.

const GRAVITY = 2800 // px / s^2
const rand = (a, b) => a + Math.random() * (b - a)
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

export default function BlockStack({
  count = 16,
  minSize = 40,
  maxSize = 76,
  perRow = 7,
  craneEvery = 1700,
  hint = 'Psst, you can drag the blocks',
  icons = ICONS,
  colors = TILE_COLORS,
  checkerEvery = 6,
}) {
  const ref = useRef(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let W = 0, H = 0, size = 0, cols = 0, offset = 0, maxRows = 0
    let blocks = []
    let raf = 0, last = 0, running = false
    let held = null
    let craneTimer = 0
    const timers = []

    const measure = () => {
      W = root.clientWidth
      H = root.clientHeight
      size = Math.max(minSize, Math.min(maxSize, Math.round(W / perRow)))
      cols = Math.max(3, Math.floor(W / size))
      offset = (W - cols * size) / 2
      maxRows = Math.max(2, Math.floor((H - 48) / size) - 1)
    }
    const colX = (c) => offset + c * size
    const restY = (row) => H - (row + 1) * size
    const resting = (c, except) => blocks.filter((b) => b !== except && b.state === 'rest' && b.col === c)
    const heightOf = (c, except) => resting(c, except).length

    const place = (b) => {
      b.el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0)`
      b.inner.style.transform = `rotate(${b.rot}deg)`
    }

    const squash = (b, impact) => {
      if (reduce || impact < 250) return
      const k = Math.min(1, impact / 1600)
      b.squash.animate(
        [
          { transform: 'scale(1, 1)' },
          { transform: `scale(${1 + 0.1 * k}, ${1 - 0.14 * k})` },
          { transform: `scale(${1 - 0.04 * k}, ${1 + 0.05 * k})` },
          { transform: 'scale(1, 1)' },
        ],
        { duration: 320, easing: 'ease-out' }
      )
    }

    const loosenAbove = (b) => {
      // blocks stacked above a removed block start falling again
      blocks.forEach((o) => {
        if (o !== b && o.state === 'rest' && o.col === b.col && o.row > b.row) {
          o.state = 'fall'
          o.vy = 0
        }
      })
    }

    const shortestCol = (except = -1) => {
      let best = [], min = Infinity
      for (let c = 0; c < cols; c++) {
        if (c === except) continue
        const h = heightOf(c)
        if (h < min) { min = h; best = [c] } else if (h === min) best.push(c)
      }
      return pick(best)
    }

    const nearestFreeCol = (c) => {
      for (let d = 0; d < cols; d++) {
        for (const cc of [c - d, c + d]) {
          if (cc >= 0 && cc < cols && heightOf(cc) < maxRows) return cc
        }
      }
      return c
    }

    const makeBlock = (i) => {
      const el = document.createElement('div')
      el.className = 'sbg-block'
      const inner = document.createElement('div')
      inner.style.cssText = 'width:100%;height:100%;transition:none'
      const sq = document.createElement('div')
      sq.style.cssText = 'width:100%;height:100%;transform-origin:50% 100%'
      const img = document.createElement('img')
      img.alt = ''
      img.draggable = false
      img.src = checkerEvery && i % checkerEvery === checkerEvery - 1 ? '/brand/sbg-mark.svg' : tileSrc(pick(icons), pick(colors))
      sq.appendChild(img)
      inner.appendChild(sq)
      el.appendChild(inner)
      el.style.width = el.style.height = `${size}px`
      root.appendChild(el)
      const b = { el, inner, squash: sq, x: 0, y: 0, vy: 0, rot: 0, col: 0, row: 0, state: 'wait' }
      el.addEventListener('pointerdown', (e) => grab(e, b))
      return b
    }

    const spawn = (b) => {
      b.col = shortestCol()
      b.x = colX(b.col)
      b.y = -size - rand(0, size * 2)
      b.vy = rand(0, 200)
      b.rot = pick([0, 0, 90, -90])
      b.state = 'fall'
      b.el.style.visibility = 'visible'
    }

    const crane = () => {
      if (held) return
      const tops = []
      for (let c = 0; c < cols; c++) {
        const stack = resting(c)
        if (!stack.length) continue
        tops.push({ c, h: stack.length, b: stack.reduce((a, o) => (o.row > a.row ? o : a)) })
      }
      if (!tops.length) return
      tops.sort((a, b) => b.h - a.h)
      const from = Math.random() < 0.7 ? tops[0] : pick(tops)
      const b = from.b
      let to = shortestCol(from.c)
      if (heightOf(to) >= from.h - 1 && Math.random() < 0.5) to = pick([...Array(cols).keys()].filter((c) => c !== from.c))
      b.state = 'lift'
      b.t = 0
      b.fx = b.x; b.fy = b.y
      b.tx = colX(to)
      b.ty = Math.max(size * 0.3, restY(heightOf(to)) - size * 2.4)
      b.fr = b.rot
      b.tr = b.rot + pick([90, -90, 180])
      b.dur = 0.9 + Math.abs(to - from.c) * 0.06
      b.target = to
    }

    const step = (dt) => {
      for (const b of blocks) {
        if (b.state === 'fall') {
          b.vy += GRAVITY * dt
          b.y += b.vy * dt
          b.x += (colX(b.col) - b.x) * Math.min(1, dt * 14)
          let target = restY(heightOf(b.col, b))
          let onBlock = null
          for (const o of blocks) {
            if (o !== b && o.state === 'fall' && o.col === b.col && o.y > b.y && o.y - size < target) {
              target = o.y - size
              onBlock = o
            }
          }
          if (b.y >= target) {
            b.y = target
            if (onBlock) {
              b.vy = Math.min(b.vy, onBlock.vy)
            } else {
              const impact = b.vy
              b.vy = 0
              b.x = colX(b.col)
              b.row = heightOf(b.col, b)
              b.state = 'rest'
              squash(b, impact)
            }
          }
        } else if (b.state === 'lift') {
          b.t += dt / b.dur
          const e = ease(Math.min(1, b.t))
          b.x = b.fx + (b.tx - b.fx) * e
          b.y = b.fy + (b.ty - b.fy) * e - Math.sin(Math.PI * e) * size * 1.2
          b.rot = b.fr + (b.tr - b.fr) * e
          if (b.t >= 1) {
            b.col = b.target
            b.rot = ((Math.round(b.tr / 90) * 90) % 360 + 360) % 360
            b.state = 'fall'
            b.vy = 0
          }
        }
        if (b.state !== 'wait') place(b)
      }
    }

    const loop = (now) => {
      const dt = Math.min(0.033, (now - last) / 1000)
      last = now
      step(dt)
      raf = requestAnimationFrame(loop)
    }

    const start = () => {
      if (running) return
      running = true
      last = performance.now()
      raf = requestAnimationFrame(loop)
      if (!reduce && craneEvery) craneTimer = window.setInterval(crane, craneEvery)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
      clearInterval(craneTimer)
    }

    // --- dragging ---
    const grab = (e, b) => {
      if (b.state === 'wait') return
      e.preventDefault()
      const r = root.getBoundingClientRect()
      if (b.state === 'rest') loosenAbove(b)
      held = b
      b.state = 'held'
      b.ox = e.clientX - r.left - b.x
      b.oy = e.clientY - r.top - b.y
      b.lastY = e.clientY
      b.vy = 0
      b.el.classList.add('is-held')
      b.el.setPointerCapture?.(e.pointerId)
      const move = (ev) => {
        const rr = root.getBoundingClientRect()
        b.x = Math.max(0, Math.min(W - size, ev.clientX - rr.left - b.ox))
        b.y = Math.max(-size, Math.min(H - size, ev.clientY - rr.top - b.oy))
        b.vy = (ev.clientY - b.lastY) * 30
        b.lastY = ev.clientY
        place(b)
      }
      const up = () => {
        b.el.removeEventListener('pointermove', move)
        b.el.removeEventListener('pointerup', up)
        b.el.removeEventListener('pointercancel', up)
        b.el.classList.remove('is-held')
        b.col = nearestFreeCol(Math.max(0, Math.min(cols - 1, Math.round((b.x - offset) / size))))
        b.vy = Math.max(-600, Math.min(900, b.vy))
        b.state = 'fall'
        held = null
      }
      b.el.addEventListener('pointermove', move)
      b.el.addEventListener('pointerup', up)
      b.el.addEventListener('pointercancel', up)
    }

    // --- setup ---
    measure()
    blocks = Array.from({ length: count }, (_, i) => makeBlock(i))
    blocks.forEach((b) => { b.el.style.visibility = 'hidden' })

    if (reduce) {
      // no falling: build the stacks straight away
      blocks.forEach((b) => {
        b.col = shortestCol()
        b.row = heightOf(b.col)
        b.x = colX(b.col)
        b.y = restY(b.row)
        b.state = 'rest'
        b.el.style.visibility = 'visible'
        place(b)
      })
    }

    let spawned = reduce
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        start()
        if (!spawned) {
          spawned = true
          blocks.forEach((b, i) => timers.push(window.setTimeout(() => spawn(b), 250 + i * 170)))
        }
      } else {
        stop()
      }
    }, { threshold: 0.05 })
    io.observe(root)

    const onResize = () => {
      const oldCols = cols
      measure()
      blocks.forEach((b) => {
        b.el.style.width = b.el.style.height = `${size}px`
        if (b.state === 'wait') return
        if (b.col >= cols || oldCols !== cols) b.col = b.col % cols
        if (b.state === 'rest' || b.state === 'lift') { b.state = 'fall'; b.vy = 0 }
      })
      if (!running) step(0.016)
    }
    const ro = new ResizeObserver(onResize)
    ro.observe(root)

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      timers.forEach(clearTimeout)
      blocks.forEach((b) => b.el.remove())
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, minSize, maxSize, perRow, craneEvery, checkerEvery, icons.join(), colors.join()])

  return (
    <div className="sbg-blocks" ref={ref} aria-hidden="true">
      <div className="sbg-blocks__floor" />
      {hint && <span className="sbg-blocks__hint">{hint}</span>}
    </div>
  )
}
