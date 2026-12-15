import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'

// A single glitter particle that trails behind the wand
function GlitterDot({ x, y, id, onDone }) {
  const angle = Math.random() * 360
  const dist = 8 + Math.random() * 18
  const rad = (angle * Math.PI) / 180
  const size = 2.5 + Math.random() * 3.5
  const colors = ['#C987A5', '#E8C5D3', '#F8E8EF', '#ffffff', '#D4A0C0', '#B06080']
  const color = colors[Math.floor(Math.random() * colors.length)]

  return (
    <motion.div
      className="fixed pointer-events-none z-[9998] rounded-full"
      style={{ left: x, top: y, width: size, height: size, background: color, boxShadow: `0 0 4px ${color}` }}
      initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      animate={{ opacity: 0, x: Math.cos(rad) * dist, y: Math.sin(rad) * dist, scale: 0 }}
      transition={{ duration: 0.5 + Math.random() * 0.3, ease: 'easeOut' }}
      onAnimationComplete={onDone}
    />
  )
}

// Star burst on click
function ClickBurst({ x, y, id }) {
  const particles = Array.from({ length: 12 }, (_, i) => ({
    angle: i * 30,
    color: ['#C987A5','#E8C5D3','#F8E8EF','#75445F','#fff','#D4A0C0'][i % 6],
    size: 5 + Math.floor(Math.random() * 7),
  }))
  return (
    <>
      {particles.map((p, i) => {
        const rad = (p.angle * Math.PI) / 180
        const dist = 30 + Math.random() * 50
        return (
          <motion.div
            key={i}
            className="fixed pointer-events-none z-[9999] rounded-full"
            style={{ left: x, top: y, width: p.size, height: p.size, background: p.color }}
            initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            animate={{ opacity: 0, x: Math.cos(rad) * dist, y: Math.sin(rad) * dist, scale: 0 }}
            transition={{ duration: 0.5, delay: i * 0.01, ease: 'easeOut' }}
          />
        )
      })}
    </>
  )
}

// The magic wand SVG — elegant, detailed, pink
function MagicWandSVG({ hovered }) {
  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 38 38"
      fill="none"
      style={{ filter: 'drop-shadow(0 2px 8px rgba(201,135,165,0.6))' }}
    >
      {/* Wand handle — dark plum, slightly tapered */}
      <line x1="20" y1="20" x2="35" y2="35" stroke="#75445F" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="20" y1="20" x2="35" y2="35" stroke="#C987A5" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.5"/>

      {/* Grip wraps */}
      <line x1="23.5" y1="27.5" x2="26.5" y2="24.5" stroke="#E8C5D3" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.7"/>
      <line x1="27" y1="31" x2="30" y2="28" stroke="#E8C5D3" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.7"/>

      {/* Wand tip glow */}
      <circle cx="19" cy="19" r="4.5" fill="rgba(201,135,165,0.25)" />
      <circle cx="19" cy="19" r="2.8" fill={hovered ? '#fff' : '#F8E8EF'} />

      {/* 8-point star at the tip */}
      <path
        d="M19 7 L20.3 15.5 L28 13 L21.8 18.5 L28 24 L20.3 22.5 L19 31 L17.7 22.5 L10 24 L16.2 18.5 L10 13 L17.7 15.5 Z"
        fill={hovered ? '#fff' : '#C987A5'}
        stroke="#E8C5D3"
        strokeWidth="0.5"
        style={{ filter: 'drop-shadow(0 0 6px rgba(201,135,165,0.9))' }}
      />

      {/* Inner star shine */}
      <path
        d="M19 11 L19.8 16.8 L25 15.2 L20.8 18.5 L25 21.8 L19.8 21.2 L19 27 L18.2 21.2 L13 21.8 L17.2 18.5 L13 15.2 L18.2 16.8 Z"
        fill="rgba(255,255,255,0.55)"
      />

      {/* Tiny accent sparkles around the star */}
      {/* top-left */}
      <path d="M9 10 L9.5 12 L11.5 12.5 L9.5 13 L9 15 L8.5 13 L6.5 12.5 L8.5 12 Z" fill="#E8C5D3" opacity="0.9"/>
      {/* top-right */}
      <path d="M28 5 L28.4 7 L30.4 7.4 L28.4 7.8 L28 9.8 L27.6 7.8 L25.6 7.4 L27.6 7 Z" fill="#C987A5" opacity="0.8"/>
      {/* left */}
      <path d="M4 18 L4.3 19.5 L5.8 19.8 L4.3 20.1 L4 21.6 L3.7 20.1 L2.2 19.8 L3.7 19.5 Z" fill="#E8C5D3" opacity="0.7"/>
    </svg>
  )
}

export default function CustomCursor({ isMagicWand = false }) {
  const [isTouch, setIsTouch] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [glitters, setGlitters] = useState([])
  const [clicks, setClicks] = useState([])
  const glitterId = useRef(0)
  const clickId = useRef(0)
  const lastGlitterPos = useRef({ x: -999, y: -999 })

  const cursorX = useMotionValue(-200)
  const cursorY = useMotionValue(-200)
  const springX = useSpring(cursorX, { stiffness: 700, damping: 45 })
  const springY = useSpring(cursorY, { stiffness: 700, damping: 45 })

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouch(true)
      return
    }

    const move = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)

      // Spawn glitter only when hovering over a clickable element
      const isClickable = !!e.target.closest('button, a, [role="button"], input, label, select, textarea, .cursor-pointer')
      if (isClickable) {
        const dx = e.clientX - lastGlitterPos.current.x
        const dy = e.clientY - lastGlitterPos.current.y
        if (Math.sqrt(dx * dx + dy * dy) > 14) {
          lastGlitterPos.current = { x: e.clientX, y: e.clientY }
          const id = glitterId.current++
          setGlitters((prev) => [
            ...prev.slice(-15),
            { id, x: e.clientX, y: e.clientY },
          ])
        }
      }
    }

    const checkHover = (e) => {
      setHovered(!!e.target.closest('button, a, [role="button"], input, textarea, select, label'))
    }

    const handleClick = (e) => {
      const id = clickId.current++
      setClicks((prev) => [...prev, { id, x: e.clientX, y: e.clientY }])
      setTimeout(() => setClicks((prev) => prev.filter((c) => c.id !== id)), 700)
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', checkHover)
    window.addEventListener('click', handleClick)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', checkHover)
      window.removeEventListener('click', handleClick)
    }
  }, [cursorX, cursorY, isMagicWand])

  if (isTouch) return null

  return (
    <>
      {/* Glitter trail — shows on clickable elements regardless of mode */}
      <AnimatePresence>
        {glitters.map((g) => (
          <GlitterDot
            key={g.id}
            x={g.x}
            y={g.y}
            id={g.id}
            onDone={() => setGlitters((prev) => prev.filter((p) => p.id !== g.id))}
          />
        ))}
      </AnimatePresence>

      {/* Click bursts */}
      <AnimatePresence>
        {clicks.map((c) => <ClickBurst key={c.id} x={c.x} y={c.y} id={c.id} />)}
      </AnimatePresence>

      {/* Main cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{ x: springX, y: springY, translateX: '-6px', translateY: '-6px' }}
        animate={{ scale: hovered ? 1.2 : 1 }}
        transition={{ duration: 0.15 }}
      >
        {isMagicWand ? (
          <MagicWandSVG hovered={hovered} />
        ) : (
          <MagicWandSVG hovered={hovered} />
        )}
      </motion.div>
    </>
  )
}
