import { useState, useEffect } from 'react'
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion'

import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import BubbleIntro from './components/BubbleIntro'
import Footer from './components/Footer'
import Lanyard from './components/Lanyard'

import HeroSection from './sections/HeroSection'
import AboutSection from './sections/AboutSection'
import SkillsSection from './sections/SkillsSection'
import ProjectsSection from './sections/ProjectsSection'
import CertificationsSection from './sections/CertificationsSection'
import ContactSection from './sections/ContactSection'

import { useSanityQuery } from './hooks/useSanity'
import {
  portfolioInfoQuery,
  skillsQuery,
  projectsQuery,
  galleryQuery,
  certificationsQuery,
  experienceQuery,
} from './sanity/queries'

import {
  fallbackPortfolioInfo,
  fallbackSkills,
  fallbackProjects,
  fallbackExperiences,
} from './utils/fallbackData'

import { urlFor } from './sanity/client'

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-dusty via-rose to-blush origin-left z-[200]"
      style={{ scaleX }}
    />
  )
}

// Lanyard lives here at the top level so its canvas starts at top:0
function HeroLanyard({ info, visible }) {
  const photoUrl = info?.heroPhoto
    ? urlFor(info.heroPhoto).width(800).height(1000).url()
    : info?.aboutPhoto
    ? urlFor(info.aboutPhoto).width(800).height(1000).url()
    : null

  const { scrollY } = useScroll()
  // Move up as user scrolls — gone by the time next section appears (~100vh)
  // translateY goes from 0 to -110vh so the card fully exits the screen
  const y = useTransform(scrollY, [0, 600], [0, -window.innerHeight * 1.1])
  // Also hide with display:none once fully scrolled past so it doesn't overlap at all
  const opacity = useTransform(scrollY, [500, 601], [1, 0])

  if (!visible) return null

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0,
        right: 0,
        width: '48vw',
        maxWidth: 680,
        height: '100vh',
        zIndex: 10,
        pointerEvents: 'none',
        y,
        opacity,
      }}
    >
      {/* pointer-events re-enabled on inner canvas so lanyard stays interactive */}
      <div style={{ width: '100%', height: '100%', pointerEvents: 'auto' }}>
        <Lanyard
          frontImage={photoUrl || '/card-front.png'}
          backImage="/card-back.png"
          strapImage="/band.png"
          imageFit="cover"
          cardColor="#F8E8EF"
          orientation="portrait"
          finish="glossy"
          cornerRadius={0.3}
          size={0.52}
          anchor="center"
          strapLength={0.82}
          strapColor="#C987A5"
          strapWidth={0.65}
          metal="silver"
          gravity={1}
          damping={0.5}
          elasticity={0.5}
          breeze={0.3}
          interactive
          intro
        />
      </div>
    </motion.div>
  )
}

export default function App() {
  const [bubblePopped, setBubblePopped] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mq.matches)
    if (mq.matches) setBubblePopped(true)
  }, [])

  const { data: portfolioInfo } = useSanityQuery(portfolioInfoQuery)
  const { data: skills }        = useSanityQuery(skillsQuery)
  const { data: projects }      = useSanityQuery(projectsQuery)
  const { data: galleryItems }  = useSanityQuery(galleryQuery)
  const { data: certifications } = useSanityQuery(certificationsQuery)
  const { data: experiences }   = useSanityQuery(experienceQuery)

  const info        = portfolioInfo || fallbackPortfolioInfo
  const skillList   = skills?.length  > 0 ? skills      : fallbackSkills
  const projectList = projects?.length > 0 ? projects    : fallbackProjects
  const galleryList = galleryItems    || []
  const certList    = certifications  || []
  const expList     = experiences?.length > 0 ? experiences : fallbackExperiences

  const showLanyard = (bubblePopped || prefersReducedMotion) && !prefersReducedMotion

  return (
    <>
      <CustomCursor isMagicWand={!bubblePopped && !prefersReducedMotion} />

      <AnimatePresence>
        {!bubblePopped && !prefersReducedMotion && (
          <BubbleIntro onPopped={() => setBubblePopped(true)} />
        )}
      </AnimatePresence>

      {/* Lanyard fixed at top-right of viewport — strap genuinely starts from top:0 */}
      <HeroLanyard info={info} visible={showLanyard} />

      <ScrollProgress />
      <Navbar resumeUrl={info?.resumePdf?.asset?.url} />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: bubblePopped || prefersReducedMotion ? 1 : 0.15 }}
        transition={{ duration: 0.8 }}
      >
        <HeroSection info={info} />
        <AboutSection info={info} experiences={expList} />
        <SkillsSection skills={skillList} />
        <ProjectsSection projects={projectList} galleryItems={galleryList} />
        <CertificationsSection certifications={certList} />
        <ContactSection info={info} />
      </motion.main>

      <Footer text={info?.footerText} />
    </>
  )
}
