import { motion } from 'framer-motion'

function FloatingBubble({ size, x, y, duration, delay }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size, height: size, left: x, top: y,
        background: 'radial-gradient(circle at 35% 32%, rgba(255,255,255,0.75), rgba(232,197,211,0.25))',
        border: '1px solid rgba(255,255,255,0.5)',
      }}
      animate={{ y: [0, -16, 0], opacity: [0.35, 0.75, 0.35] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

const SIZE = 300

export default function BubblePhotoReveal({ photoUrl, name }) {
  return (
    <motion.div
      className="relative flex justify-center items-center"
      style={{ width: SIZE, height: SIZE }}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Small decorative bubbles drifting around */}
      <FloatingBubble size={22} x={-28} y={50}       duration={3.8} delay={0}   />
      <FloatingBubble size={14} x={SIZE - 4} y={80}  duration={4.2} delay={0.5} />
      <FloatingBubble size={18} x={-18} y={200}      duration={3.5} delay={1.0} />
      <FloatingBubble size={12} x={SIZE + 2} y={210} duration={3.2} delay={0.7} />
      <FloatingBubble size={16} x={SIZE / 2 - 8} y={-20} duration={4.0} delay={0.3} />

      {/* Photo — clean circle, no overlay */}
      <div
        className="absolute rounded-full overflow-hidden shadow-pink-lg"
        style={{ width: SIZE, height: SIZE }}
      >
        {photoUrl ? (
          <img src={photoUrl} alt={name} className="w-full h-full object-cover" />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #F8E8EF, #E8C5D3)' }}
          >
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="rgba(201,135,165,0.45)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
        )}
      </div>
    </motion.div>
  )
}
