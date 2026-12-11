import { motion } from 'framer-motion'

export default function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <motion.div
        className="w-10 h-10"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      >
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="16" stroke="#E8C5D3" strokeWidth="4" />
          <path d="M20 4C28.837 4 36 11.163 36 20" stroke="#C987A5" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </motion.div>
      <p className="font-poppins text-sm text-dusty/70">{message}</p>
    </div>
  )
}
