import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Perfect butterfly using realistic wing shapes
function ButterflyWings({ size = 1 }) {
  const w = 56 * size
  const h = 48 * size

  return (
    <svg width={w} height={h} viewBox="0 0 56 48" fill="none">
      {/* Upper left wing */}
      <motion.path
        d="M28 22 C28 22 10 8 4 10 C-2 12 2 24 8 26 C14 28 22 24 28 22Z"
        fill="url(#lwing1)"
        stroke="#B06080"
        strokeWidth="0.5"
        animate={{ scaleX: [1, 0.15, 1] }}
        transition={{ duration: 0.28, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '28px 22px' }}
      />
      {/* Lower left wing */}
      <motion.path
        d="M28 26 C28 26 8 28 6 36 C4 44 16 46 22 40 C26 36 28 30 28 26Z"
        fill="url(#lwing2)"
        stroke="#B06080"
        strokeWidth="0.5"
        animate={{ scaleX: [1, 0.2, 1] }}
        transition={{ duration: 0.28, repeat: Infinity, ease: 'easeInOut', delay: 0.02 }}
        style={{ transformOrigin: '28px 26px' }}
      />
      {/* Upper right wing */}
      <motion.path
        d="M28 22 C28 22 46 8 52 10 C58 12 54 24 48 26 C42 28 34 24 28 22Z"
        fill="url(#rwing1)"
        stroke="#B06080"
        strokeWidth="0.5"
        animate={{ scaleX: [1, 0.15, 1] }}
        transition={{ duration: 0.28, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '28px 22px' }}
      />
      {/* Lower right wing */}
      <motion.path
        d="M28 26 C28 26 48 28 50 36 C52 44 40 46 34 40 C30 36 28 30 28 26Z"
        fill="url(#rwing2)"
        stroke="#B06080"
        strokeWidth="0.5"
        animate={{ scaleX: [1, 0.2, 1] }}
        transition={{ duration: 0.28, repeat: Infinity, ease: 'easeInOut', delay: 0.02 }}
        style={{ transformOrigin: '28px 26px' }}
      />
      {/* Wing patterns — upper */}
      <motion.circle cx="18" cy="18" r="2.5" fill="rgba(201,135,165,0.5)"
        animate={{ scaleX: [1, 0.15, 1] }} transition={{ duration: 0.28, repeat: Infinity }} style={{ transformOrigin: '28px 22px' }} />
      <motion.circle cx="38" cy="18" r="2.5" fill="rgba(201,135,165,0.5)"
        animate={{ scaleX: [1, 0.15, 1] }} transition={{ duration: 0.28, repeat: Infinity }} style={{ transformOrigin: '28px 22px' }} />
      {/* Wing patterns — lower */}
      <motion.circle cx="16" cy="36" r="2" fill="rgba(176,96,128,0.4)"
        animate={{ scaleX: [1, 0.2, 1] }} transition={{ duration: 0.28, repeat: Infinity, delay: 0.02 }} style={{ transformOrigin: '28px 26px' }} />
      <motion.circle cx="40" cy="36" r="2" fill="rgba(176,96,128,0.4)"
        animate={{ scaleX: [1, 0.2, 1] }} transition={{ duration: 0.28, repeat: Infinity, delay: 0.02 }} style={{ transformOrigin: '28px 26px' }} />
      {/* Body */}
      <ellipse cx="28" cy="26" rx="2.2" ry="10" fill="#75445F" />
      <ellipse cx="28" cy="17" rx="2.8" ry="4" fill="#8B5470" />
      {/* Head */}
      <circle cx="28" cy="13" r="3" fill="#75445F" />
      {/* Antennae */}
      <path d="M26.5 11 Q23 5 21 2" stroke="#75445F" strokeWidth="1" strokeLinecap="round" fill="none"/>
      <circle cx="21" cy="2" r="1.5" fill="#C987A5"/>
      <path d="M29.5 11 Q33 5 35 2" stroke="#75445F" strokeWidth="1" strokeLinecap="round" fill="none"/>
      <circle cx="35" cy="2" r="1.5" fill="#C987A5"/>
      {/* Gradient defs */}
      <defs>
        <radialGradient id="lwing1" cx="40%" cy="40%">
          <stop offset="0%" stopColor="#F8E8EF"/>
          <stop offset="60%" stopColor="#E8C5D3"/>
          <stop offset="100%" stopColor="#C987A5"/>
        </radialGradient>
        <radialGradient id="lwing2" cx="50%" cy="30%">
          <stop offset="0%" stopColor="#E8C5D3"/>
          <stop offset="100%" stopColor="#C987A5"/>
        </radialGradient>
        <radialGradient id="rwing1" cx="60%" cy="40%">
          <stop offset="0%" stopColor="#F8E8EF"/>
          <stop offset="60%" stopColor="#E8C5D3"/>
          <stop offset="100%" stopColor="#C987A5"/>
        </radialGradient>
        <radialGradient id="rwing2" cx="50%" cy="30%">
          <stop offset="0%" stopColor="#E8C5D3"/>
          <stop offset="100%" stopColor="#C987A5"/>
        </radialGradient>
      </defs>
    </svg>
  )
}

// Pop burst
function PopParticle({ angle, color, size, delay }) {
  const rad = (angle * Math.PI) / 180
  const dist = 100 + Math.random() * 80
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ width: size, height: size, background: color, top: '50%', left: '50%', marginLeft: -size / 2, marginTop: -size / 2 }}
      initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      animate={{ opacity: 0, x: Math.cos(rad) * dist, y: Math.sin(rad) * dist, scale: 0 }}
      transition={{ duration: 0.7, delay, ease: 'easeOut' }}
    />
  )
}

const POP_COLORS = ['#C987A5', '#E8C5D3', '#F8E8EF', '#75445F', '#ffffff', '#D4A0C0']
const POP_PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  angle: i * 15,
  color: POP_COLORS[i % POP_COLORS.length],
  size: 5 + Math.floor(Math.random() * 9),
  delay: i * 0.01,
}))

// Floating small decorative bubbles
function FloatingBubble({ size, x, y, duration, delay }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size, height: size, left: x, top: y,
        background: 'radial-gradient(circle at 35% 32%, rgba(255,255,255,0.75), rgba(232,197,211,0.25))',
        border: '1px solid rgba(255,255,255,0.5)',
        boxShadow: 'inset 0 0 8px rgba(255,255,255,0.4)',
      }}
      animate={{ y: [0, -18, 0], opacity: [0.4, 0.8, 0.4] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

export default function ButterflyPhotoReveal({ photoUrl, name }) {
  const [phase, setPhase] = useState('waiting') // waiting → flying → popping → revealed
  const containerRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && phase === 'waiting') {
          // Small delay then start flying
          setTimeout(() => setPhase('flying'), 600)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    if (containerRef.current) observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [phase])

  // After flying animation completes, auto-pop
  const handleFlyComplete = () => {
    if (phase === 'flying') {
      setPhase('popping')
      setTimeout(() => setPhase('revealed'), 750)
    }
  }

  const isRevealed = phase === 'revealed'
  const isPopping = phase === 'popping'
  const isFlying = phase === 'flying'

  // Circle size
  const CIRCLE = 320

  return (
    <div ref={containerRef} className="relative flex justify-center" style={{ width: CIRCLE, height: CIRCLE + 40 }}>

      {/* Small floating bubbles around */}
      <FloatingBubble size={28} x={-20} y={40} duration={3.5} delay={0} />
      <FloatingBubble size={18} x={300} y={80} duration={4.2} delay={0.6} />
      <FloatingBubble size={22} x={-30} y={220} duration={3.8} delay={1.0} />
      <FloatingBubble size={14} x={310} y={260} duration={3.2} delay={0.3} />
      <FloatingBubble size={20} x={130} y={-20} duration={4.0} delay={0.8} />

      {/* Circle photo container */}
      <div
        className="absolute rounded-full overflow-hidden shadow-pink-lg"
        style={{ width: CIRCLE, height: CIRCLE, top: 0, left: 0 }}
      >
        {/* Photo */}
        {photoUrl ? (
          <img
            src={photoUrl}
            alt={name}
            className="w-full h-full object-cover transition-all duration-700"
            style={{ filter: isRevealed ? 'none' : 'blur(7px) brightness(0.8)' }}
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center transition-all duration-700"
            style={{
              background: 'linear-gradient(135deg, #F8E8EF, #E8C5D3)',
              filter: isRevealed ? 'none' : 'blur(5px)',
            }}
          >
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="rgba(201,135,165,0.45)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
        )}

        {/* Bubble overlay — circle shaped */}
        <AnimatePresence>
          {!isRevealed && (
            <motion.div
              className="absolute inset-0 rounded-full"
              exit={{ scale: [1, 1.1, 0], opacity: [1, 1, 0] }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'radial-gradient(circle at 38% 30%, rgba(255,255,255,0.75) 0%, rgba(248,232,239,0.48) 38%, rgba(201,135,165,0.3) 68%, rgba(117,68,95,0.12) 100%)',
                  border: '2.5px solid rgba(255,255,255,0.7)',
                  boxShadow: `
                    inset 0 0 60px rgba(255,255,255,0.3),
                    inset -20px -20px 60px rgba(201,135,165,0.2),
                    0 0 60px rgba(201,135,165,0.25)
                  `,
                  backdropFilter: 'blur(1px)',
                }}
              />
              {/* Specular highlight */}
              <div className="absolute rounded-full pointer-events-none" style={{ width: '38%', height: '20%', top: '10%', left: '16%', background: 'radial-gradient(ellipse, rgba(255,255,255,0.85) 0%, transparent 70%)', transform: 'rotate(-25deg)' }} />
              <div className="absolute rounded-full pointer-events-none" style={{ width: '14%', height: '8%', bottom: '14%', right: '16%', background: 'radial-gradient(ellipse, rgba(255,255,255,0.4) 0%, transparent 70%)' }} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Pop burst — centered on circle */}
      <div className="absolute pointer-events-none" style={{ width: CIRCLE, height: CIRCLE, top: 0, left: 0 }}>
        <AnimatePresence>
          {isPopping && POP_PARTICLES.map((p, i) => <PopParticle key={i} {...p} />)}
        </AnimatePresence>
      </div>

      {/* Animated butterfly */}
      <AnimatePresence>
        {(isFlying || isPopping) && (
          <motion.div
            className="absolute pointer-events-none"
            style={{ zIndex: 30 }}
            // Fly from bottom-left, arc around, dive into center
            initial={{ x: -70, y: 350, rotate: -30, opacity: 0 }}
            animate={
              isPopping
                ? { x: 160, y: 160, rotate: 0, opacity: 0, scale: 1.6 }
                : {
                    x:      [-70, 30,  280, 340, 260, 160],
                    y:      [350, 100,  60, 160, 280, 160],
                    rotate: [-30,  20,  -15,  25, -10,   0],
                    opacity:[0,    1,    1,   1,   1,    1],
                  }
            }
            transition={
              isPopping
                ? { duration: 0.35, ease: 'easeIn' }
                : {
                    duration: 4.0,
                    ease: 'easeInOut',
                    times: [0, 0.2, 0.45, 0.65, 0.85, 1],
                    onComplete: handleFlyComplete,
                  }
            }
            onAnimationComplete={phase === 'flying' ? handleFlyComplete : undefined}
          >
            <ButterflyWings size={1.1} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sparkle after reveal */}
      <AnimatePresence>
        {isRevealed && (
          <motion.div
            className="absolute inset-0 pointer-events-none rounded-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {[
              { top: '-8px', left: '44%', delay: 0 },
              { top: '10px', left: '-8px', delay: 0.1 },
              { top: '10px', right: '-8px', left: 'auto', delay: 0.15 },
              { bottom: '-8px', left: '44%', delay: 0.2 },
            ].map((style, i) => (
              <motion.div
                key={i}
                className="absolute"
                style={style}
                animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.2, 0.8] }}
                transition={{ duration: 2, delay: style.delay, repeat: Infinity }}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M6 0L7 5L12 6L7 7L6 12L5 7L0 6L5 5L6 0Z" fill="#C987A5"/>
                </svg>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
