import { motion } from 'framer-motion'

const sparkles = [
  { size: 10, x: '8%', y: '20%', delay: 0, duration: 3.2 },
  { size: 7, x: '90%', y: '15%', delay: 0.5, duration: 2.8 },
  { size: 12, x: '5%', y: '70%', delay: 1, duration: 3.5 },
  { size: 8, x: '92%', y: '65%', delay: 0.3, duration: 3 },
  { size: 6, x: '50%', y: '8%', delay: 0.8, duration: 2.6 },
  { size: 9, x: '75%', y: '85%', delay: 1.5, duration: 3.1 },
  { size: 7, x: '20%', y: '90%', delay: 0.2, duration: 2.9 },
  { size: 11, x: '85%', y: '40%', delay: 1.2, duration: 3.4 },
]

function Star({ size, color = '#C987A5' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none">
      <path
        d="M6 0L7 5L12 6L7 7L6 12L5 7L0 6L5 5L6 0Z"
        fill={color}
        opacity={0.7}
      />
    </svg>
  )
}

export default function FloatingSparkles({ count = 8, colors }) {
  const items = sparkles.slice(0, count)
  const palette = colors || ['#C987A5', '#E8C5D3', '#75445F']

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {items.map((s, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: s.x, top: s.y }}
          animate={{
            y: [0, -16, 0],
            opacity: [0.4, 1, 0.4],
            rotate: [0, 20, -20, 0],
          }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Star size={s.size} color={palette[i % palette.length]} />
        </motion.div>
      ))}
    </div>
  )
}
