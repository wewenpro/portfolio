import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function FloatingBubble({ size, x, y, duration, delay }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size, height: size, left: x, top: y,
        background: 'radial-gradient(circle at 35% 32%, rgba(255,255,255,0.75), rgba(232,197,211,0.2) 60%, transparent)',
        border: '1.5px solid rgba(255,255,255,0.45)',
        boxShadow: 'inset 0 0 10px rgba(255,255,255,0.35), 0 4px 20px rgba(201,135,165,0.15)',
      }}
      animate={{ y: [0, -24, 0], opacity: [0.4, 0.85, 0.4] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

const FLOAT_BUBBLES = [
  { size: 64, x: '7%',  y: '12%', duration: 4.2, delay: 0   },
  { size: 38, x: '84%', y: '9%',  duration: 3.8, delay: 0.5 },
  { size: 82, x: '76%', y: '68%', duration: 5.0, delay: 1.0 },
  { size: 28, x: '14%', y: '74%', duration: 3.5, delay: 0.3 },
  { size: 52, x: '48%', y: '6%',  duration: 4.5, delay: 0.8 },
  { size: 22, x: '91%', y: '44%', duration: 3.2, delay: 1.5 },
  { size: 44, x: '4%',  y: '48%', duration: 4.0, delay: 0.6 },
  { size: 34, x: '61%', y: '86%', duration: 3.7, delay: 1.2 },
]

function PopParticle({ angle, color, size, delay }) {
  const rad = (angle * Math.PI) / 180
  const dist = 100 + Math.random() * 200
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ width: size, height: size, background: color, top: '50%', left: '50%', marginLeft: -size/2, marginTop: -size/2 }}
      initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      animate={{ opacity: 0, x: Math.cos(rad) * dist, y: Math.sin(rad) * dist, scale: 0 }}
      transition={{ duration: 0.65, delay, ease: 'easeOut' }}
    />
  )
}

const POP_COLORS = ['#C987A5','#E8C5D3','#F8E8EF','#75445F','#ffffff','#D4A0C0','#B06080','#F0D0E0']
const POP_PARTICLES = Array.from({ length: 28 }, (_, i) => ({
  angle: i * (360 / 28),
  color: POP_COLORS[i % POP_COLORS.length],
  size: 5 + Math.floor(Math.random() * 11),
  delay: i * 0.01,
}))

export default function BubbleIntro({ onPopped }) {
  // phase: 'growing' → 'popping' → 'done'
  const [phase, setPhase] = useState('growing')

  // Lock scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  // Auto-pop after 3 seconds
  useEffect(() => {
    const t = setTimeout(() => {
      setPhase('popping')
      // Unlock scroll and notify parent immediately after pop starts
      setTimeout(() => {
        document.body.style.overflow = ''
        onPopped?.()
        setPhase('done')
      }, 500)
    }, 2000)
    return () => clearTimeout(t)
  }, [onPopped])

  if (phase === 'done') return null

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          className="fixed inset-0 z-[500] flex items-center justify-center overflow-hidden"
          style={{ background: 'linear-gradient(145deg, #FDE8F2 0%, #FFF4FB 45%, #EDD0E4 100%)' }}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Radial center glow */}
          <div className="absolute pointer-events-none" style={{ width: '70vw', height: '70vw', maxWidth: 700, maxHeight: 700, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.35) 0%, transparent 70%)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }}/>

          {FLOAT_BUBBLES.map((b, i) => <FloatingBubble key={i} {...b} />)}

          {/* Main bubble */}
          <div className="relative flex items-center justify-center">
            <AnimatePresence>
              {phase === 'popping' && POP_PARTICLES.map((p, i) => <PopParticle key={i} {...p} />)}
            </AnimatePresence>

            <motion.div
              className="relative flex items-center justify-center"
              style={{ width: 'clamp(290px, 52vw, 540px)', height: 'clamp(290px, 52vw, 540px)' }}
              animate={
                phase === 'popping'
                  ? { scale: [1, 1.2, 0.01], opacity: [1, 1, 0] }
                  : { scale: [1, 1.02, 1] }
              }
              transition={
                phase === 'popping'
                  ? { duration: 0.35, ease: 'easeOut' }
                  : { duration: 4, repeat: Infinity, ease: 'easeInOut' }
              }
            >
              {/* Bubble sphere */}
              <div className="absolute inset-0 rounded-full" style={{ background: 'radial-gradient(circle at 38% 30%, rgba(255,255,255,0.72) 0%, rgba(248,232,239,0.4) 38%, rgba(201,135,165,0.22) 68%, rgba(117,68,95,0.12) 100%)', border: '2px solid rgba(255,255,255,0.6)', boxShadow: 'inset 0 0 70px rgba(255,255,255,0.28), inset -24px -24px 60px rgba(201,135,165,0.18), 0 24px 90px rgba(201,135,165,0.3)', backdropFilter: 'blur(3px)' }}/>
              {/* Specular */}
              <div className="absolute pointer-events-none rounded-full" style={{ width: '42%', height: '26%', top: '13%', left: '18%', background: 'radial-gradient(ellipse, rgba(255,255,255,0.78) 0%, transparent 70%)', transform: 'rotate(-28deg)' }}/>
              <div className="absolute pointer-events-none rounded-full" style={{ width: '16%', height: '9%', bottom: '21%', right: '20%', background: 'radial-gradient(ellipse, rgba(255,255,255,0.38) 0%, transparent 70%)' }}/>

              {/* Text */}
              <div className="relative z-10 text-center px-10 select-none">
                <motion.p
                  className="font-poppins text-dusty/80 text-xs font-medium tracking-[0.25em] uppercase mb-3"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.7 }}
                >
                  ✦ Welcome ✦
                </motion.p>
                <motion.h1
                  className="font-playfair text-plum font-bold leading-tight"
                  style={{ fontSize: 'clamp(1.6rem, 4.2vw, 2.6rem)' }}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                >
                  Floreine&apos;s<br />Portfolio
                </motion.h1>
                <motion.p
                  className="font-poppins text-plum/55 text-sm leading-relaxed mt-3 max-w-[220px] mx-auto"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9, duration: 0.8 }}
                >
                  A little secret lives inside this bubble.
                </motion.p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
