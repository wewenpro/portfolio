import { motion } from 'framer-motion'
import { Download, ArrowDown } from 'lucide-react'
import FloatingSparkles from '../components/FloatingSparkles'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
})

export default function HeroSection({ info }) {
  const name = info?.fullName || 'Floreine Santos'
  const title = info?.professionalTitle || 'Aspiring Data Scientist'
  const greeting = info?.greeting || "Hello, I'm"
  const intro = info?.shortIntroduction ||
    'I explore data through analytics and machine learning to uncover meaningful patterns, generate insights, and support smarter decisions.'
  const resumeUrl = info?.resumePdf?.asset?.url || null

  const handleResume = () => {
    if (resumeUrl) window.open(resumeUrl, '_blank')
    else alert('Resume coming soon! Upload it via Sanity Studio.')
  }

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-pink-mesh pt-20"
    >
      <FloatingSparkles count={8} />

      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-blush/50 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-rose/30 blur-3xl pointer-events-none" />

      {/* Text occupies left half — right half is visually taken by the fixed lanyard */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="flex flex-col items-start gap-5 py-10">

            <motion.p
              {...fadeUp(0.1)}
              className="font-poppins text-dusty text-sm font-medium tracking-widest uppercase flex items-center gap-2"
            >
              <span className="inline-block w-8 h-px bg-dusty" />
              {greeting}
            </motion.p>

            <motion.h1
              {...fadeUp(0.25)}
              className="font-playfair text-5xl md:text-6xl lg:text-7xl text-plum font-bold leading-tight"
            >
              <span className="block">{name.split(' ')[0]}</span>
              <span className="block text-gradient">{name.split(' ').slice(1).join(' ')}</span>
            </motion.h1>

            <motion.div {...fadeUp(0.4)} className="flex items-center gap-3">
              <div className="h-px w-10 bg-dusty/50" />
              <p className="font-poppins text-dusty font-medium text-lg md:text-xl">{title}</p>
            </motion.div>

            <motion.p
              {...fadeUp(0.55)}
              className="font-poppins text-plum/60 text-base md:text-lg leading-relaxed max-w-lg"
            >
              {intro}
            </motion.p>

            <motion.div {...fadeUp(0.7)} className="flex flex-wrap gap-4 mt-2">
              <motion.button
                onClick={scrollToProjects}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center gap-2"
              >
                <ArrowDown size={16} />
                Explore My Work
              </motion.button>
              <motion.button
                onClick={handleResume}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-outline flex items-center gap-2"
              >
                <Download size={16} />
                Download CV
              </motion.button>
            </motion.div>

            <motion.div {...fadeUp(0.85)} className="flex flex-wrap gap-2 mt-2">
              {['Data Science', 'Machine Learning', 'AI'].map((tag) => (
                <span key={tag} className="font-poppins text-xs text-dusty bg-blush px-3 py-1 rounded-full border border-rose/30">
                  {tag}
                </span>
              ))}
            </motion.div>

          </div>
          {/* Right column is intentionally empty — Lanyard fills it via fixed overlay in App.jsx */}
        </div>
      </div>
    </section>
  )
}
