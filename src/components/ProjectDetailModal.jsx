import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import { urlFor } from '../sanity/client'

function ImageLightbox({ images, startIndex, onClose }) {
  const [current, setCurrent] = useState(startIndex)
  const total = images.length
  const prev = useCallback(() => setCurrent(c => (c - 1 + total) % total), [total])
  const next = useCallback(() => setCurrent(c => (c + 1) % total), [total])
  useEffect(() => {
    const h = e => {
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [prev, next, onClose])
  const img = images[current]
  const src = img?.asset ? urlFor(img).width(1400).url() : img?.url || img
  return (
    <motion.div
      className="fixed inset-0 z-[300] bg-black/90 flex items-center justify-center p-6"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative max-w-5xl w-full flex flex-col items-center gap-4"
        initial={{ scale: 0.92 }} animate={{ scale: 1 }} exit={{ scale: 0.92 }}
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute -top-10 right-0 text-white/60 hover:text-white">
          <X size={22}/>
        </button>
        <img src={src} alt="" className="w-full rounded-2xl max-h-[80vh] object-contain"/>
        {total > 1 && (
          <div className="flex items-center gap-4">
            <button onClick={prev} className="w-9 h-9 bg-white/15 hover:bg-white/30 rounded-full flex items-center justify-center text-white">
              <ChevronLeft size={18}/>
            </button>
            <div className="flex gap-1.5">
              {images.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all ${i === current ? 'w-6 bg-white' : 'w-1.5 bg-white/35'}`}/>
              ))}
            </div>
            <button onClick={next} className="w-9 h-9 bg-white/15 hover:bg-white/30 rounded-full flex items-center justify-center text-white">
              <ChevronRight size={18}/>
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}

export default function ProjectDetailModal({ project, onClose }) {
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [galleryIndex, setGalleryIndex] = useState(0)

  const images = project.projectImages || []
  const coverSrc = project.coverImage ? urlFor(project.coverImage).width(1200).url() : null
  const allImages = coverSrc ? [{ url: coverSrc, caption: 'Cover' }, ...images] : images
  const currentImg = allImages[galleryIndex]
  const currentSrc = currentImg?.asset ? urlFor(currentImg).width(1000).url() : currentImg?.url || null

  // Lock body scroll without layout shift
  useEffect(() => {
    const scrollY = window.scrollY
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    const body = document.body
    body.style.overflow = 'hidden'
    body.style.paddingRight = `${scrollbarWidth}px`
    // Also pad the fixed navbar so it doesn't shift
    const navbar = document.querySelector('nav')
    if (navbar) navbar.style.paddingRight = `${scrollbarWidth}px`
    return () => {
      body.style.overflow = ''
      body.style.paddingRight = ''
      if (navbar) navbar.style.paddingRight = ''
      window.scrollTo({ top: scrollY, behavior: 'instant' })
    }
  }, [])

  useEffect(() => {
    const h = e => { if (e.key === 'Escape' && lightboxIndex === null) onClose() }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onClose, lightboxIndex])

  return (
    <>
      <AnimatePresence>
        {/* Backdrop */}
        <motion.div
          className="fixed inset-0 z-[100] bg-plum/50 backdrop-blur-md"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
        />

        {/* Centering wrapper */}
        <motion.div
          className="fixed inset-0 z-[101] flex items-center justify-center"
          style={{ padding: '20px' }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        >
          {/* Wrapper that holds modal + floating close button */}
          <div
            style={{ position: 'relative', width: '100%', maxWidth: 760 }}
            onClick={e => e.stopPropagation()}
          >
            {/* ── Close button — floats OUTSIDE the modal, top-right corner ── */}
            <button
              onClick={onClose}
              aria-label="Close"
              style={{
                position: 'absolute',
                top: -16,
                right: -16,
                zIndex: 200,
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: 'white',
                border: '2px solid rgba(201,135,165,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 16px rgba(117,68,95,0.25)',
                cursor: 'none',
              }}
              className="text-plum hover:bg-rose hover:text-white transition-colors"
            >
              <X size={16}/>
            </button>

            {/* ── Modal box ── */}
            <motion.div
              style={{
                background: 'white',
                borderRadius: 24,
                width: '100%',
                maxHeight: 'calc(100dvh - 40px)',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 24px 80px rgba(117,68,95,0.3)',
                overflow: 'hidden',
              }}
              initial={{ opacity: 0, y: 28, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 28, scale: 0.95 }}
              transition={{ duration: 0.32, ease: 'easeOut' }}
            >

              {/* ── Image gallery ── */}
              {allImages.length > 0 && (
                <div style={{ flexShrink: 0 }}>

                  {/* Main image area — perfectly centered */}
                  <div style={{
                    position: 'relative',
                    height: 'clamp(200px, 36vh, 360px)',
                    background: '#F8E8EF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                  }}>
                    {currentSrc && (
                      <img
                        src={currentSrc}
                        alt={currentImg?.caption || project.title}
                        style={{
                          maxWidth: '100%',
                          maxHeight: '100%',
                          width: 'auto',
                          height: 'auto',
                          objectFit: 'contain',
                          display: 'block',
                        }}
                      />
                    )}

                    {/* Zoom button — top-right, doesn't affect layout */}
                    <button
                      onClick={() => setLightboxIndex(galleryIndex)}
                      aria-label="Zoom"
                      style={{ position: 'absolute', top: 10, right: 10, zIndex: 10 }}
                      className="w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-plum hover:bg-white shadow-soft transition-colors"
                    >
                      <ZoomIn size={14}/>
                    </button>

                    {/* Nav arrows — both same distance from edges, perfectly symmetric */}
                    {allImages.length > 1 && (
                      <>
                        <button
                          onClick={() => setGalleryIndex(i => (i - 1 + allImages.length) % allImages.length)}
                          style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}
                          className="w-9 h-9 bg-white/85 hover:bg-white rounded-full flex items-center justify-center text-plum shadow-soft transition-colors"
                        >
                          <ChevronLeft size={18}/>
                        </button>
                        <button
                          onClick={() => setGalleryIndex(i => (i + 1) % allImages.length)}
                          style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}
                          className="w-9 h-9 bg-white/85 hover:bg-white rounded-full flex items-center justify-center text-plum shadow-soft transition-colors"
                        >
                          <ChevronRight size={18}/>
                        </button>

                        {/* Dots — centered at bottom */}
                        <div style={{
                          position: 'absolute', bottom: 10,
                          left: 0, right: 0,
                          display: 'flex', justifyContent: 'center', gap: 6, zIndex: 10,
                        }}>
                          {allImages.map((_, i) => (
                            <button key={i} onClick={() => setGalleryIndex(i)} style={{
                              height: 6,
                              width: i === galleryIndex ? 20 : 6,
                              borderRadius: 3,
                              background: i === galleryIndex ? 'white' : 'rgba(255,255,255,0.5)',
                              border: 'none',
                              cursor: 'none',
                              transition: 'all 0.2s',
                              padding: 0,
                            }}/>
                          ))}
                        </div>
                      </>
                    )}
                  </div>

                  {/* Thumbnail strip */}
                  {allImages.length > 1 && (
                    <div
                      className="scrollbar-hidden"
                      style={{
                        display: 'flex', gap: 8,
                        padding: '8px 16px',
                        overflowX: 'auto',
                        background: '#FFF9F5',
                        borderBottom: '1px solid rgba(232,197,211,0.3)',
                      }}
                    >
                      {allImages.map((img, i) => {
                        const thumb = img?.asset ? urlFor(img).width(120).height(80).url() : img?.url
                        return (
                          <button key={i} onClick={() => setGalleryIndex(i)} style={{
                            cursor: 'none', flexShrink: 0,
                            width: 56, height: 40, borderRadius: 8, overflow: 'hidden',
                            border: `2px solid ${i === galleryIndex ? '#C987A5' : 'transparent'}`,
                            opacity: i === galleryIndex ? 1 : 0.5,
                            transition: 'all 0.2s', padding: 0,
                          }}>
                            {thumb
                              ? <img src={thumb} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}/>
                              : <div style={{ width: '100%', height: '100%', background: '#F8E8EF' }}/>
                            }
                          </button>
                        )
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* ── Scrollable content ── */}
              <div style={{ flex: 1, overflowY: 'auto', overscrollBehavior: 'contain' }}>
                <div style={{ padding: '24px 28px 32px' }}>

                  {/* Header */}
                  <div style={{ marginBottom: 16 }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                      {project.category && (
                        <span className="font-poppins text-xs text-dusty bg-blush px-3 py-1 rounded-full font-medium">{project.category}</span>
                      )}
                      {project.date && (
                        <span className="font-poppins text-xs text-plum/40">{project.date}</span>
                      )}
                    </div>
                    <h2 className="font-playfair text-2xl text-plum font-bold leading-tight">{project.title}</h2>
                  </div>

                  {project.shortDescription && (
                    <p className="font-poppins text-plum/60 text-sm leading-relaxed mb-5 pl-4 border-l-2 border-dusty/30">
                      {project.shortDescription}
                    </p>
                  )}

                  {(project.problemStatement || project.proposedSolution) && (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
                      {project.problemStatement && (
                        <div className="bg-gradient-to-br from-blush/60 to-cream rounded-2xl p-4 border border-rose/20">
                          <p className="font-poppins text-xs uppercase tracking-widest text-dusty font-semibold mb-2">Problem</p>
                          <p className="font-poppins text-sm text-plum/70 leading-relaxed">{project.problemStatement}</p>
                        </div>
                      )}
                      {project.proposedSolution && (
                        <div className="bg-gradient-to-br from-dusty/5 to-cream rounded-2xl p-4 border border-dusty/15">
                          <p className="font-poppins text-xs uppercase tracking-widest text-dusty font-semibold mb-2">Solution</p>
                          <p className="font-poppins text-sm text-plum/70 leading-relaxed">{project.proposedSolution}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {project.keyFeatures?.length > 0 && (
                    <div style={{ marginBottom: 20 }}>
                      <p className="font-poppins text-xs uppercase tracking-widest text-dusty font-semibold mb-3">Key Features</p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        {project.keyFeatures.map((f, i) => (
                          <span key={i} className="font-poppins text-xs text-plum bg-cream border border-rose/20 px-3 py-1.5 rounded-full">{f}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.contributions?.length > 0 && (
                    <div style={{ marginBottom: 20 }}>
                      <p className="font-poppins text-xs uppercase tracking-widest text-dusty font-semibold mb-3">My Contributions</p>
                      <ul style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {project.contributions.map((c, i) => (
                          <li key={i} style={{ display: 'flex', gap: 10 }} className="font-poppins text-sm text-plum/65">
                            <span className="text-dusty flex-shrink-0">✦</span>{c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.technologies?.length > 0 && (
                    <div style={{ marginBottom: 20 }}>
                      <p className="font-poppins text-xs uppercase tracking-widest text-dusty font-semibold mb-3">Technologies</p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        {project.technologies.map((tech, i) => (
                          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}
                            className="bg-blush/50 border border-rose/20 rounded-full px-3 py-1.5">
                            {tech.iconUrl && <img src={tech.iconUrl} alt={tech.name} style={{ width: 16, height: 16, objectFit: 'contain' }}/>}
                            <span className="font-poppins text-xs text-plum font-medium">{tech.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.outcomes && (
                    <div className="bg-gradient-to-br from-blush/40 to-cream rounded-2xl p-5 border border-rose/20 mb-5">
                      <p className="font-poppins text-xs uppercase tracking-widest text-dusty font-semibold mb-2">Outcomes</p>
                      <p className="font-poppins text-sm text-plum/70 leading-relaxed">{project.outcomes}</p>
                    </div>
                  )}

                  {project.url && (
                    <a href={project.url} target="_blank" rel="noopener noreferrer"
                      className="btn-primary inline-flex items-center gap-2 text-sm">
                      <ExternalLink size={14}/>View Project
                    </a>
                  )}

                </div>
              </div>

            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <ImageLightbox images={allImages} startIndex={lightboxIndex} onClose={() => setLightboxIndex(null)}/>
        )}
      </AnimatePresence>
    </>
  )
}
