import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Award, ExternalLink } from 'lucide-react'
import SectionWrapper from '../components/SectionWrapper'
import SectionHeader from '../components/SectionHeader'
import CardSwap, { Card } from '../components/CardSwap'
import { urlFor } from '../sanity/client'

function CertificateViewer({ cert, onClose }) {
  const imgSrc = cert.image ? urlFor(cert.image).width(1200).url() : null

  // Lock scroll
  useEffect(() => {
    const scrollY = window.scrollY
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    document.body.style.paddingRight = `${scrollbarWidth}px`
    const navbar = document.querySelector('nav')
    if (navbar) navbar.style.paddingRight = `${scrollbarWidth}px`
    return () => {
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''
      if (navbar) navbar.style.paddingRight = ''
      window.scrollTo({ top: scrollY, behavior: 'instant' })
    }
  }, [])

  useEffect(() => {
    const h = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onClose])

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] bg-plum/50 backdrop-blur-md"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        className="fixed inset-0 z-[101] flex items-center justify-center"
        style={{ padding: 20 }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      >
        <div style={{ position: 'relative', width: '100%', maxWidth: 760 }} onClick={e => e.stopPropagation()}>

          {/* Close */}
          <button onClick={onClose} aria-label="Close" style={{ position: 'absolute', top: -16, right: -16, zIndex: 200, width: 36, height: 36, borderRadius: '50%', background: 'white', border: '2px solid rgba(201,135,165,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 16px rgba(117,68,95,0.25)', cursor: 'none' }} className="text-plum hover:bg-rose hover:text-white transition-colors">
            <X size={16}/>
          </button>

          <motion.div
            style={{ background: 'white', borderRadius: 24, width: '100%', maxHeight: 'calc(100dvh - 40px)', display: 'flex', flexDirection: 'column', boxShadow: '0 24px 80px rgba(117,68,95,0.3)', overflow: 'hidden' }}
            initial={{ opacity: 0, y: 28, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 28, scale: 0.95 }}
            transition={{ duration: 0.32, ease: 'easeOut' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-rose/20 flex-shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 bg-blush rounded-full flex items-center justify-center flex-shrink-0">
                  <Award size={18} className="text-dusty"/>
                </div>
                <div className="min-w-0">
                  <h3 className="font-playfair text-plum font-semibold text-lg leading-tight truncate">{cert.title}</h3>
                  {cert.description && <p className="font-poppins text-plum/50 text-xs mt-0.5">{cert.description}</p>}
                </div>
              </div>
              {cert.verificationUrl && (
                <a href={cert.verificationUrl} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 ml-3 flex items-center gap-1.5 font-poppins text-xs text-dusty bg-blush hover:bg-rose/30 px-3 py-1.5 rounded-full transition-colors">
                  <ExternalLink size={12}/>Verify
                </a>
              )}
            </div>

            {/* Certificate image */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6">
              {imgSrc ? (
                <img src={imgSrc} alt={cert.title} className="w-full h-auto rounded-xl shadow-soft object-contain max-h-[70vh] mx-auto block"/>
              ) : (
                <div className="w-full h-64 flex items-center justify-center bg-blush rounded-xl text-dusty/50 font-poppins text-sm">
                  Certificate image not available
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

export default function CertificationsSection({ certifications }) {
  const [active, setActive] = useState(null)
  const [frontIndex, setFrontIndex] = useState(0)
  const swapRef = useRef(null)
  const list = certifications?.length > 0 ? certifications : []

  // Build CardSwap items from certifications
  const cardItems = list.map(cert => ({
    _id: cert._id,
    title: cert.title,
    image: cert.image ? urlFor(cert.image).width(600).height(400).url() : null,
    // carry original cert data for the modal
    _cert: cert,
  }))

  return (
    <SectionWrapper id="certifications" className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="✦ Credentials" title="Certifications"/>

        {list.length === 0 ? (
          <div className="text-center py-20">
            <Award size={48} className="text-dusty/20 mx-auto mb-4"/>
            <p className="font-poppins text-plum/40 text-sm">Add your certifications through Sanity Studio.</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-6">

            {/* Card stack — centered */}
            <div style={{ width: '100%', maxWidth: 520, height: 440 }}>
              <CardSwap
                ref={swapRef}
                width={380}
                height={280}
                cardDistance={55}
                verticalDistance={65}
                depth={80}
                skewAmount={5}
                visibleCards={Math.min(4, list.length)}
                delay={99999999}
                speed={1}
                bounce={0.3}
                parallax={0.4}
                hoverSpread={0.1}
                dim={0.45}
                cardRadius={16}
                autoplay={false}
                pauseOnHover={false}
                draggable={false}
                intro
                onChange={index => setFrontIndex(index)}
              >
                {cardItems.map((item, i) => (
                  <Card key={item._id || i}>
                    <div className="card-swap-item">
                      <div className="card-swap-head">
                        <span className="card-swap-title font-playfair" style={{ fontFamily: '"Playfair Display", serif', color: '#75445F' }}>
                          {item.title}
                        </span>
                      </div>
                      {item.image ? (
                        <div className="card-swap-media">
                          <img src={item.image} alt={item.title} draggable={false}/>
                        </div>
                      ) : (
                        <div className="card-swap-media" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Award size={48} style={{ color: 'rgba(201,135,165,0.3)' }}/>
                        </div>
                      )}
                    </div>
                  </Card>
                ))}
              </CardSwap>
            </div>

            {/* Arrows + View button */}
            <div className="flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                onClick={() => swapRef.current?.prev()}
                className="w-11 h-11 rounded-full bg-white border-2 border-rose/30 hover:border-dusty hover:shadow-pink flex items-center justify-center text-plum transition-all"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 18l-6-6 6-6"/>
                </svg>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  const cert = list[frontIndex]
                  if (cert) setActive(cert)
                }}
                className="btn-primary flex items-center gap-2 text-sm px-6"
              >
                <Award size={14}/>
                View Certificate
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                onClick={() => swapRef.current?.next()}
                className="w-11 h-11 rounded-full bg-white border-2 border-rose/30 hover:border-dusty hover:shadow-pink flex items-center justify-center text-plum transition-all"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18l6-6-6-6"/>
                </svg>
              </motion.button>
            </div>

          </div>
        )}
      </div>

      <AnimatePresence>
        {active && <CertificateViewer cert={active} onClose={() => setActive(null)}/>}
      </AnimatePresence>
    </SectionWrapper>
  )
}
