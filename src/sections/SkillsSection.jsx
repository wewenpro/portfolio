import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionWrapper from '../components/SectionWrapper'
import SectionHeader from '../components/SectionHeader'
import { urlFor } from '../sanity/client'
import { fallbackSkills } from '../utils/fallbackData'

const GROUPS = [
  {
    key: 'datascience',
    label: 'Data Science & Analytics',
    categories: ['datascience', 'ml'],
  },
  {
    key: 'software',
    label: 'Web & Software Development',
    categories: ['software', 'programming', 'webdev'],
  },
  {
    key: 'tools',
    label: 'Tools & Environment',
    categories: ['tools'],
  },
]

function SkillBubble({ skill, index }) {
  const [hovered, setHovered] = useState(false)
  const iconSrc = skill.iconUrl || (skill.icon ? urlFor(skill.icon).width(80).height(80).url() : null)

  // Slight random float offset per bubble so they look scattered
  const floatY = (index % 3 === 0) ? [0, -6, 0] : (index % 3 === 1) ? [0, -10, 0] : [0, -4, 0]
  const floatDuration = 2.8 + (index % 5) * 0.4
  const floatDelay = (index * 0.18) % 2

  return (
    <motion.div
      className="relative flex flex-col items-center"
      initial={{ opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: 'backOut' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Floating bubble */}
      <motion.div
        className="relative cursor-default"
        animate={{ y: floatY }}
        transition={{ duration: floatDuration, delay: floatDelay, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.18 }}
        style={{ width: 64, height: 64 }}
      >
        {/* Outer bubble glow */}
        {hovered && (
          <motion.div
            className="absolute -inset-2 rounded-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ background: 'radial-gradient(circle, rgba(201,135,165,0.25) 0%, transparent 70%)' }}
          />
        )}

        {/* Bubble sphere */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.88) 0%, rgba(248,232,239,0.55) 38%, rgba(201,135,165,0.28) 68%, rgba(117,68,95,0.12) 100%)',
            border: '1.5px solid rgba(255,255,255,0.75)',
            boxShadow: `
              inset 0 0 14px rgba(255,255,255,0.45),
              inset -5px -5px 12px rgba(201,135,165,0.22),
              0 6px 20px rgba(201,135,165,${hovered ? '0.45' : '0.28'})
            `,
            transition: 'box-shadow 0.3s',
          }}
        />

        {/* Specular highlight */}
        <div className="absolute rounded-full pointer-events-none" style={{ width: '36%', height: '20%', top: '13%', left: '17%', background: 'radial-gradient(ellipse, rgba(255,255,255,0.92) 0%, transparent 70%)', transform: 'rotate(-28deg)' }} />

        {/* Sparkle dots */}
        {[
          { size: 4,   top: '-7px',  left: '44px', delay: '0s'   },
          { size: 3,   top: '1px',   left: '-6px', delay: '0.5s' },
          { size: 3.5, top: '52px',  left: '48px', delay: '0.9s' },
          { size: 2.5, top: '50px',  left: '-5px', delay: '0.3s' },
          { size: 2,   top: '-5px',  left: '10px', delay: '1.2s' },
        ].map((s, i) => (
          <div key={i} className="absolute pointer-events-none"
            style={{ top: s.top, left: s.left, opacity: hovered ? 1 : 0.45, transition: 'opacity 0.3s' }}>
            <svg width={s.size * 2} height={s.size * 2} viewBox="0 0 8 8" fill="none"
              style={{ animation: `sparkle ${1.3 + i * 0.3}s ease-in-out infinite`, animationDelay: s.delay }}>
              <path d="M4 0L4.6 3.4L8 4L4.6 4.6L4 8L3.4 4.6L0 4L3.4 3.4L4 0Z" fill="#C987A5" opacity="0.9"/>
            </svg>
          </div>
        ))}

        {/* Icon */}
        <div className="absolute inset-0 flex items-center justify-center z-10 p-3">
          {iconSrc ? (
            <img src={iconSrc} alt={skill.name} className="w-full h-full object-contain" loading="lazy"
              style={{ filter: 'none' }}
              onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
            />
          ) : null}
          <div className="w-full h-full items-center justify-center text-dusty font-playfair font-bold text-sm"
            style={{ display: iconSrc ? 'none' : 'flex' }}>
            {skill.name[0]}
          </div>
        </div>
      </motion.div>

      {/* Name tooltip below */}
      <motion.span
        className="font-poppins text-xs text-dusty font-semibold text-center mt-2 whitespace-nowrap"
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : -4 }}
        transition={{ duration: 0.2 }}
        style={{ pointerEvents: 'none', minHeight: 16 }}
      >
        {skill.name}
      </motion.span>
    </motion.div>
  )
}

function SkillGroup({ group, skills, groupIndex }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const groupSkills = skills.filter(s => group.categories.includes(s.category))
  if (groupSkills.length === 0) return null

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: groupIndex * 0.15 }}
      className="mb-14"
    >
      {/* Group title */}
      <div className="flex items-center gap-3 mb-8">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-rose/40" />
        <span className="font-poppins text-xs font-semibold text-dusty uppercase tracking-widest px-1">
          {group.label}
        </span>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-rose/40" />
      </div>

      {/* Bubbles — scattered with flex-wrap */}
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-10 px-4">
        {groupSkills.map((skill, i) => (
          <SkillBubble key={skill._id || i} skill={skill} index={i} />
        ))}
      </div>
    </motion.div>
  )
}

export default function SkillsSection({ skills }) {
  const list = skills?.length > 0 ? skills : fallbackSkills

  return (
    <SectionWrapper id="skills" className="bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="✦ What I Work With" title="Technical Skills" />

        {GROUPS.map((group, i) => (
          <SkillGroup key={group.key} group={group} skills={list} groupIndex={i} />
        ))}
      </div>
    </SectionWrapper>
  )
}
