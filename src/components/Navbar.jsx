import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Download, Mail } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Me', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
]

export default function Navbar({ resumeUrl }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)

      const sections = ['home', 'about', 'skills', 'projects', 'certifications', 'contact']
      let current = 'home'
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 100) current = id
        }
      }
      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (href) => {
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  const handleResume = () => {
    if (resumeUrl) {
      window.open(resumeUrl, '_blank')
    } else {
      alert('Resume will be available soon. Upload it via Sanity Studio.')
    }
  }

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-md shadow-soft border-b border-rose/30'
            : 'bg-transparent'
        }`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <button
              onClick={() => scrollTo('#home')}
              className="font-playfair text-xl md:text-2xl text-plum font-bold tracking-tight hover:text-dusty transition-colors"
            >
              FLOREINE<span className="text-dusty">.</span>
            </button>

            {/* Desktop nav links */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map(({ label, href }) => (
                <button
                  key={label}
                  onClick={() => scrollTo(href)}
                  className={`font-poppins text-sm font-medium transition-all duration-200 relative group ${
                    activeSection === href.replace('#', '')
                      ? 'text-dusty'
                      : 'text-plum hover:text-dusty'
                  }`}
                >
                  {label}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-dusty rounded-full transition-all duration-200 ${
                      activeSection === href.replace('#', '') ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Desktop right buttons */}
            <div className="hidden md:flex items-center gap-3">
              <motion.button
                onClick={handleResume}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 btn-outline text-sm"
              >
                <Download size={14} />
                Resume
              </motion.button>
              <motion.button
                onClick={() => scrollTo('#contact')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 btn-primary text-sm"
              >
                <Mail size={14} />
                Contact
              </motion.button>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-plum hover:text-dusty transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-plum/20 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="absolute top-16 left-0 right-0 bg-white/95 backdrop-blur-md shadow-pink-lg border-b border-rose/30"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="px-6 py-6 flex flex-col gap-4">
                {NAV_LINKS.map(({ label, href }) => (
                  <button
                    key={label}
                    onClick={() => scrollTo(href)}
                    className={`text-left font-poppins text-base font-medium py-2 border-b border-rose/20 transition-colors ${
                      activeSection === href.replace('#', '') ? 'text-dusty' : 'text-plum'
                    }`}
                  >
                    {label}
                  </button>
                ))}
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={handleResume}
                    className="flex-1 btn-outline text-sm text-center"
                  >
                    Resume
                  </button>
                  <button
                    onClick={() => scrollTo('#contact')}
                    className="flex-1 btn-primary text-sm text-center"
                  >
                    Contact
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
