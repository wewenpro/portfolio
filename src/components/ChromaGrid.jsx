import { useEffect, useLayoutEffect, useRef } from 'react'
import './ChromaGrid.css'

const THEME = {
  '--chroma-frame': 'rgba(248, 232, 239, 0.8)',
  '--chroma-tile': 'linear-gradient(180deg, #ffffff 0%, #fdf5f8 100%)',
  '--chroma-tile-edge': 'rgba(201,135,165,0.12)',
  '--chroma-tile-highlight': 'rgba(255,255,255,1)',
  '--chroma-tile-shadow': '0 4px 16px -6px rgba(117,68,95,0.18)',
  '--chroma-media-edge': 'rgba(201,135,165,0.1)',
  '--chroma-well': 'rgba(201,135,165,0.08)',
  '--chroma-ink': '#75445F',
  '--chroma-muted': 'rgba(117,68,95,0.55)',
  '--chroma-hover': 'brightness(0.97)',
  '--chroma-press': 'brightness(0.93)',
}

const clamp = (v, mn, mx) => Math.min(mx, Math.max(mn, v))

const falloffStops = softness => {
  const core = clamp(1 - softness, 0, 0.95)
  const stops = []
  for (let i = 0; i <= 12; i++) {
    const t = i / 12
    const u = clamp((t - core) / Math.max(0.0001, 1 - core), 0, 1)
    const alpha = 1 - u * u * u * (u * (u * 6 - 15) + 10)
    stops.push(`rgba(0,0,0,${alpha.toFixed(3)}) ${(t * 100).toFixed(1)}%`)
  }
  return stops.join(', ')
}

export default function ChromaGrid({
  items = [],
  columns = 3,
  minCardWidth = 200,
  gap = 14,
  radius = 280,
  softness = 0.6,
  damping = 0.45,
  fadeOut = 0.6,
  grayscale = 1,
  dim = 0.1,
  glow = 0.5,
  borderGlow = 1,
  aspectRatio = '4 / 3',
  cardRadius = 18,
  onCardClick,
}) {
  const rootRef = useRef(null)
  const settingsRef = useRef(null)
  const placeRef = useRef(null)

  settingsRef.current = { damping, fadeOut }

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    const state = { x: 0, y: 0, tx: 0, ty: 0, power: 0, target: 0, primed: false }
    let raf = 0
    let last = 0

    const place = () => {
      const box = root.getBoundingClientRect()
      root.querySelectorAll('[data-chroma-area]').forEach(node => {
        const rect = node.getBoundingClientRect()
        node.style.setProperty('--chroma-ox', `${rect.left - box.left}px`)
        node.style.setProperty('--chroma-oy', `${rect.top - box.top}px`)
      })
    }
    placeRef.current = place

    const tick = now => {
      raf = 0
      const s = settingsRef.current
      if (!s) return
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60
      last = now
      const follow = reduce ? 1 : 1 - Math.exp(-dt / Math.max(0.01, s.damping * 0.32))
      state.x += (state.tx - state.x) * follow
      state.y += (state.ty - state.y) * follow
      const span = state.target > state.power ? 0.1 : Math.max(0.02, s.fadeOut * 0.35)
      state.power += (state.target - state.power) * (reduce ? 1 : 1 - Math.exp(-dt / span))
      root.style.setProperty('--chroma-x', `${state.x.toFixed(2)}px`)
      root.style.setProperty('--chroma-y', `${state.y.toFixed(2)}px`)
      root.style.setProperty('--chroma-power', state.power.toFixed(4))
      const settled =
        Math.abs(state.tx - state.x) < 0.1 &&
        Math.abs(state.ty - state.y) < 0.1 &&
        Math.abs(state.target - state.power) < 0.002
      if (settled) {
        state.power = state.target
        root.style.setProperty('--chroma-power', state.power.toFixed(4))
        last = 0
      } else {
        raf = requestAnimationFrame(tick)
      }
    }

    const wake = () => { if (!raf) raf = requestAnimationFrame(tick) }

    const onMove = e => {
      const box = root.getBoundingClientRect()
      state.tx = e.clientX - box.left
      state.ty = e.clientY - box.top
      if (!state.primed || state.power < 0.02) {
        state.x = state.tx; state.y = state.ty; state.primed = true
      }
      state.target = 1
      wake()
    }
    const onLeave = () => { state.target = 0; wake() }

    const ro = new ResizeObserver(place)
    ro.observe(root)
    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerdown', onMove)
    root.addEventListener('pointerleave', onLeave)
    root.addEventListener('pointercancel', onLeave)
    place()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerdown', onMove)
      root.removeEventListener('pointerleave', onLeave)
      root.removeEventListener('pointercancel', onLeave)
      placeRef.current = null
    }
  }, [])

  useLayoutEffect(() => { placeRef.current?.() })

  const rootStyle = {
    ...THEME,
    '--chroma-cols': Math.max(1, Math.round(columns)),
    '--chroma-min': `${Math.max(80, minCardWidth)}px`,
    '--chroma-gap': `${Math.max(0, gap)}px`,
    '--chroma-r': `${Math.max(20, radius)}px`,
    '--chroma-stops': falloffStops(clamp(softness, 0, 1)),
    '--chroma-gray': clamp(grayscale, 0, 1),
    '--chroma-dim': clamp(dim, 0, 0.9),
    '--chroma-glow': clamp(glow, 0, 1),
    '--chroma-border': clamp(borderGlow, 0, 1),
    '--chroma-fade': `${Math.max(0, fadeOut)}s`,
    '--chroma-ratio': aspectRatio,
    '--chroma-radius': `${Math.max(0, cardRadius)}px`,
  }

  return (
    <div ref={rootRef} className="chroma-grid" data-reveal="spotlight" style={rootStyle}>
      <div className="chroma-grid-inner">
        {items.map((item, i) => {
          const accent = item.accent || '#C987A5'
          return (
            <article
              key={item._id || i}
              className="chroma-card"
              data-chroma-area=""
              style={{ '--chroma-accent': accent }}
              onClick={() => onCardClick?.(item)}
              role="button"
              tabIndex={0}
              onKeyDown={e => { if (e.key === 'Enter') onCardClick?.(item) }}
            >
              <span className="chroma-wash" aria-hidden="true" />

              {/* Image */}
              <div className="chroma-media" data-chroma-area="">
                <img className="chroma-mono" src={item.image} alt={item.title || ''} loading="lazy" />
                <img className="chroma-color" src={item.image} alt="" aria-hidden="true" loading="lazy" />
                <span className="chroma-media-rim" aria-hidden="true" />
              </div>

              {/* Info */}
              <div className="chroma-info">
                <span className="chroma-title font-playfair">{item.title}</span>
                {item.subtitle && <span className="chroma-subtitle font-poppins">{item.subtitle}</span>}
                {/* Tools */}
                {item.tools?.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {item.tools.slice(0, 3).map((t, j) => (
                      <span key={j} className="font-poppins text-xs bg-blush/60 text-dusty px-2 py-0.5 rounded-full border border-rose/20">{t}</span>
                    ))}
                    {item.tools.length > 3 && <span className="font-poppins text-xs text-plum/40">+{item.tools.length - 3}</span>}
                  </div>
                )}
              </div>

              <span className="chroma-card-rim" aria-hidden="true" />
              <span className="chroma-card-glow" aria-hidden="true" />
            </article>
          )
        })}
      </div>
    </div>
  )
}
