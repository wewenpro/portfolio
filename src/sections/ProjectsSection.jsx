import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, ExternalLink, X, ChevronLeft, ChevronRight } from 'lucide-react'
import SectionWrapper from '../components/SectionWrapper'
import SectionHeader from '../components/SectionHeader'
import ProjectDetailModal from '../components/ProjectDetailModal'
import ChromaGrid from '../components/ChromaGrid'
import { urlFor } from '../sanity/client'

// Glare card — glossy streak follows cursor direction
function GlareCard({ project, onClick, index }) {
  const ref = useRef(null)
  const glareRef = useRef(null)
  const coverSrc = project.coverImage ? urlFor(project.coverImage).width(600).height(400).url() : null

  const handleMouseMove = (e) => {
    const card = ref.current
    const glare = glareRef.current
    if (!card || !glare) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    // Angle of cursor from center
    const angle = Math.atan2(y - cy, x - cx) * (180 / Math.PI)
    glare.style.background = `linear-gradient(${angle}deg, rgba(255,255,255,0.0) 0%, rgba(255,255,255,0.45) 50%, rgba(255,255,255,0.0) 100%)`
    glare.style.opacity = '1'
    glare.style.transform = `translateX(${(x / rect.width) * 60 - 30}%) translateY(${(y / rect.height) * 60 - 30}%)`
  }

  const handleMouseLeave = () => {
    if (glareRef.current) glareRef.current.style.opacity = '0'
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative bg-white rounded-2xl overflow-hidden shadow-card border border-rose/15 hover:shadow-pink-lg transition-shadow duration-300 flex flex-col cursor-none"
      style={{ isolation: 'isolate' }}
    >
      {/* Glare overlay */}
      <div
        ref={glareRef}
        className="absolute inset-0 z-10 pointer-events-none rounded-2xl transition-opacity duration-300"
        style={{ opacity: 0, mixBlendMode: 'overlay', width: '150%', height: '150%', top: '-25%', left: '-25%' }}
      />

      {/* Cover */}
      <div className="relative aspect-video bg-gradient-to-br from-blush to-rose overflow-hidden">
        {coverSrc ? (
          <img src={coverSrc} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" loading="lazy"/>
        ) : (
          <div className="w-full h-full flex items-center justify-center opacity-20">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#C987A5" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
          </div>
        )}
        {project.category && (
          <div className="absolute top-3 left-3">
            <span className="font-poppins text-xs bg-white/90 backdrop-blur-sm text-dusty px-3 py-1 rounded-full font-medium">{project.category}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 relative z-20">
        <div className="flex items-center gap-2 text-plum/40 text-xs font-poppins mb-2">
          <Calendar size={12}/>{project.date}
        </div>
        <h3 className="font-playfair text-base text-plum font-semibold leading-tight mb-2 line-clamp-2">{project.title}</h3>
        <p className="font-poppins text-xs text-plum/55 leading-relaxed mb-4 flex-1 line-clamp-2">{project.shortDescription}</p>
        <button
          onClick={() => onClick(project)}
          className="btn-primary w-full flex items-center justify-center gap-2 text-sm"
        >
          <ExternalLink size={13}/>View Project
        </button>
      </div>
    </motion.div>
  )
}

// Gallery modal for DS/analytics items
function GalleryModal({ item, onClose }) {
  const [current, setCurrent] = useState(0)
  const images = item.images || []
  const total = images.length
  const imgSrc = (img) => img?.asset ? urlFor(img).width(1000).url() : img?.url || null

  // Lock body scroll without layout shift
  useEffect(() => {
    const scrollY = window.scrollY
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    const body = document.body
    body.style.overflow = 'hidden'
    body.style.paddingRight = `${scrollbarWidth}px`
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
    const h = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onClose])

  return (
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
        style={{ padding: 20 }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      >
        {/* Wrapper for modal + floating close */}
        <div style={{ position: 'relative', width: '100%', maxWidth: 680 }} onClick={e => e.stopPropagation()}>

          {/* Close button — outside modal */}
          <button
            onClick={onClose}
            aria-label="Close"
            style={{
              position: 'absolute', top: -16, right: -16, zIndex: 200,
              width: 36, height: 36, borderRadius: '50%',
              background: 'white', border: '2px solid rgba(201,135,165,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 16px rgba(117,68,95,0.25)', cursor: 'none',
            }}
            className="text-plum hover:bg-rose hover:text-white transition-colors"
          >
            <X size={16}/>
          </button>

          {/* Modal */}
          <motion.div
            style={{
              background: 'white', borderRadius: 24, width: '100%',
              maxHeight: 'calc(100dvh - 40px)',
              display: 'flex', flexDirection: 'column',
              boxShadow: '0 24px 80px rgba(117,68,95,0.3)',
              overflow: 'hidden',
            }}
            initial={{ opacity: 0, y: 28, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.95 }}
            transition={{ duration: 0.32, ease: 'easeOut' }}
          >
            {/* Image */}
            {total > 0 && (
              <div style={{ flexShrink: 0 }}>
                <div style={{
                  position: 'relative',
                  height: 'clamp(200px, 36vh, 360px)',
                  background: '#F8E8EF',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  overflow: 'hidden',
                }}>
                  {imgSrc(images[current]) ? (
                    <img
                      src={imgSrc(images[current])}
                      alt={images[current]?.caption || item.title}
                      style={{ maxWidth: '100%', maxHeight: '100%', width: 'auto', height: 'auto', objectFit: 'contain', display: 'block' }}
                    />
                  ) : (
                    <div className="text-dusty/30 font-poppins text-sm">No image</div>
                  )}
                  {total > 1 && (
                    <>
                      <button onClick={() => setCurrent(c => (c - 1 + total) % total)}
                        style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}
                        className="w-9 h-9 bg-white/85 hover:bg-white rounded-full flex items-center justify-center text-plum shadow-soft transition-colors">
                        <ChevronLeft size={18}/>
                      </button>
                      <button onClick={() => setCurrent(c => (c + 1) % total)}
                        style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}
                        className="w-9 h-9 bg-white/85 hover:bg-white rounded-full flex items-center justify-center text-plum shadow-soft transition-colors">
                        <ChevronRight size={18}/>
                      </button>
                      <div style={{ position: 'absolute', bottom: 10, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 6, zIndex: 10 }}>
                        {images.map((_, i) => (
                          <button key={i} onClick={() => setCurrent(i)} style={{ height: 6, width: i === current ? 20 : 6, borderRadius: 3, background: i === current ? 'white' : 'rgba(255,255,255,0.5)', border: 'none', cursor: 'none', transition: 'all 0.2s', padding: 0 }}/>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {/* Thumbnails */}
                {total > 1 && (
                  <div className="scrollbar-hidden" style={{ display: 'flex', gap: 8, padding: '8px 16px', overflowX: 'auto', background: '#FFF9F5', borderBottom: '1px solid rgba(232,197,211,0.3)' }}>
                    {images.map((img, i) => (
                      <button key={i} onClick={() => setCurrent(i)} style={{ cursor: 'none', flexShrink: 0, width: 56, height: 40, borderRadius: 8, overflow: 'hidden', border: `2px solid ${i === current ? '#C987A5' : 'transparent'}`, opacity: i === current ? 1 : 0.5, transition: 'all 0.2s', padding: 0 }}>
                        {imgSrc(img) ? <img src={imgSrc(img)} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}/> : <div style={{ width: '100%', height: '100%', background: '#F8E8EF' }}/>}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Scrollable content */}
            <div style={{ flex: 1, overflowY: 'auto', overscrollBehavior: 'contain' }}>
              <div style={{ padding: '24px 28px 32px', display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  {item.category && <span className="font-poppins text-xs text-dusty bg-blush px-3 py-1 rounded-full inline-block mb-2">{item.category}</span>}
                  <h3 className="font-playfair text-xl text-plum font-semibold">{item.title}</h3>
                </div>
                {item.shortDescription && <p className="font-poppins text-sm text-plum/65 leading-relaxed">{item.shortDescription}</p>}
                {item.keyInsights?.length > 0 && (
                  <div>
                    <p className="font-poppins text-xs text-dusty uppercase tracking-widest font-semibold mb-2">Key Insights</p>
                    <ul className="space-y-1.5">{item.keyInsights.map((k, i) => <li key={i} className="flex items-start gap-2 font-poppins text-sm text-plum/65"><span className="text-dusty flex-shrink-0">✦</span>{k}</li>)}</ul>
                  </div>
                )}
                {item.recommendations?.length > 0 && (
                  <div>
                    <p className="font-poppins text-xs text-dusty uppercase tracking-widest font-semibold mb-2">Recommendations</p>
                    <ul className="space-y-1.5">{item.recommendations.map((r, i) => <li key={i} className="flex items-start gap-2 font-poppins text-sm text-plum/65"><span className="text-dusty flex-shrink-0">✦</span>{r}</li>)}</ul>
                  </div>
                )}
                {item.tools?.length > 0 && (
                  <div>
                    <p className="font-poppins text-xs text-dusty uppercase tracking-widest font-semibold mb-2">Tools Used</p>
                    <div className="flex flex-wrap gap-2">{item.tools.map((t, i) => <span key={i} className="font-poppins text-xs bg-blush text-plum px-3 py-1 rounded-full border border-rose/20">{t}</span>)}</div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

function GalleryCard({ item, onClick, index }) {
  const firstImg = item.images?.[0]
  const imgSrc = firstImg?.asset ? urlFor(firstImg).width(400).height(280).url() : null

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl overflow-hidden shadow-card border border-rose/15 hover:shadow-pink transition-all duration-300 group cursor-pointer"
      onClick={() => onClick(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter') onClick(item) }}
    >
      <div className="relative aspect-video bg-gradient-to-br from-blush to-rose overflow-hidden">
        {imgSrc ? (
          <img src={imgSrc} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
        ) : (
          <div className="w-full h-full flex items-center justify-center opacity-20"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#C987A5" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg></div>
        )}
        {item.images?.length > 1 && (
          <div className="absolute bottom-2 right-2 bg-white/80 backdrop-blur-sm text-plum font-poppins text-xs px-2 py-1 rounded-full">
            +{item.images.length - 1} more
          </div>
        )}
      </div>
      <div className="p-4">
        <h4 className="font-playfair text-plum font-semibold text-base leading-tight mb-2 line-clamp-2">{item.title}</h4>
        {item.shortDescription && (
          <p className="font-poppins text-sm text-plum/55 line-clamp-2 mb-3">{item.shortDescription}</p>
        )}
        {item.tools?.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {item.tools.slice(0, 3).map((t, i) => (
              <span key={i} className="font-poppins text-xs bg-blush/70 text-dusty px-2 py-0.5 rounded-full">{t}</span>
            ))}
            {item.tools.length > 3 && (
              <span className="font-poppins text-xs text-plum/40">+{item.tools.length - 3}</span>
            )}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default function ProjectsSection({ projects, galleryItems }) {
  const [activeProject, setActiveProject] = useState(null)
  const [activeGallery, setActiveGallery] = useState(null)

  const projectList = projects?.length > 0 ? projects : []
  const gallery = galleryItems?.length > 0 ? galleryItems : []

  return (
    <SectionWrapper id="projects" className="bg-pink-mesh">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionHeader eyebrow="✦ What I've Built" title="Projects" />

        {/* ── Pink folder ── */}
        <div className="mb-24">
          {/* Folder tab */}
          <div className="flex items-center gap-0 mb-0">
            <div
              className="relative flex items-center gap-2 px-6 py-2.5 font-poppins font-semibold text-sm text-white"
              style={{
                background: 'linear-gradient(135deg, #C987A5 0%, #B06080 100%)',
                borderRadius: '12px 12px 0 0',
                boxShadow: '0 -2px 12px rgba(201,135,165,0.3)',
                letterSpacing: '0.12em',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
              </svg>
              ARCHIVED
            </div>
          </div>

          {/* Folder body */}
          <div
            style={{
              background: 'linear-gradient(145deg, #F8E8EF 0%, #FFF4FB 50%, #F0D8E8 100%)',
              borderRadius: '0 16px 16px 16px',
              border: '2px solid rgba(201,135,165,0.35)',
              boxShadow: '0 8px 40px rgba(201,135,165,0.2), inset 0 1px 0 rgba(255,255,255,0.8)',
              padding: '24px',
            }}
          >
            {projectList.length === 0 ? (
              <div className="text-center py-16 text-plum/40 font-poppins text-sm">
                Add your projects through Sanity Studio to display them here.
              </div>
            ) : (
              /* Scrollable inner area */
              <div
                style={{
                  maxHeight: 520,
                  overflowY: 'auto',
                  overflowX: 'hidden',
                  paddingRight: 8,
                  scrollbarWidth: 'thin',
                  scrollbarColor: '#C987A5 transparent',
                }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {projectList.map((p, i) => (
                    <GlareCard key={p._id} project={p} onClick={setActiveProject} index={i} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* DS Gallery */}
        <SectionHeader
          eyebrow="✦ Analytics Work"
          title="Dashboard Gallery"
        />

        {gallery.length === 0 ? (
          <div className="text-center py-16 text-plum/40 font-poppins text-sm">
            Add gallery items through Sanity Studio to display them here.
          </div>
        ) : (
          <ChromaGrid
            items={gallery.map(item => ({
              ...item,
              image: item.images?.[0]?.asset
                ? urlFor(item.images[0]).width(600).height(450).url()
                : null,
              subtitle: item.category || '',
              accent: '#C987A5',
            }))}
            columns={3}
            minCardWidth={220}
            gap={14}
            radius={300}
            softness={0.55}
            damping={0.45}
            fadeOut={0.6}
            grayscale={1}
            dim={0.08}
            glow={0.5}
            borderGlow={1}
            aspectRatio="4 / 3"
            cardRadius={18}
            onCardClick={setActiveGallery}
          />
        )}
      </div>

      <AnimatePresence>
        {activeProject && (
          <ProjectDetailModal project={activeProject} onClose={() => setActiveProject(null)} />
        )}
        {activeGallery && (
          <GalleryModal item={activeGallery} onClose={() => setActiveGallery(null)} />
        )}
      </AnimatePresence>
    </SectionWrapper>
  )
}
