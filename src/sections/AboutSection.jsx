import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { GraduationCap, MapPin, Calendar, Briefcase, Camera, Trophy, Star } from 'lucide-react'
import SectionWrapper from '../components/SectionWrapper'
import SectionHeader from '../components/SectionHeader'
import BubblePhotoReveal from '../components/BubblePhotoReveal'
import ReflectiveCard from '../components/ReflectiveCard'
import ScrollStack, { ScrollStackItem } from '../components/ScrollStack'
import { urlFor } from '../sanity/client'
import { PortableText } from '@portabletext/react'

function ExperienceCard({ exp, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const isWork = exp.position?.toLowerCase().includes('trainee') || exp.position?.toLowerCase().includes('intern')
  const Icon = isWork ? Briefcase : Camera

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="relative pl-14"
    >
      <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-dusty/10 border-2 border-dusty flex items-center justify-center">
        <Icon size={16} className="text-dusty" />
      </div>
      <div className="absolute left-5 top-10 bottom-0 w-px bg-gradient-to-b from-dusty/40 to-transparent" />

      <div className="bg-white rounded-2xl p-6 shadow-card border border-rose/20 mb-6">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
          <h4 className="font-playfair text-lg text-plum font-semibold">{exp.position}</h4>
          <span className="font-poppins text-xs text-dusty bg-blush px-3 py-1 rounded-full whitespace-nowrap">
            {exp.startDate}{exp.endDate ? ` – ${exp.endDate}` : ''}
          </span>
        </div>
        <p className="font-poppins font-medium text-dusty text-sm mb-1">{exp.organization}</p>
        {exp.location && (
          <p className="font-poppins text-plum/50 text-xs flex items-center gap-1 mb-3">
            <MapPin size={12} /> {exp.location}
          </p>
        )}
        {exp.responsibilities?.length > 0 && (
          <ul className="space-y-1">
            {exp.responsibilities.map((r, i) => (
              <li key={i} className="font-poppins text-sm text-plum/65 flex items-start gap-2">
                <span className="text-dusty mt-0.5 flex-shrink-0">✦</span>
                {r}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  )
}

export default function AboutSection({ info, experiences }) {
  const name = info?.fullName || 'Floreine Santos'
  const photoUrl = info?.aboutPhoto
    ? urlFor(info.aboutPhoto).width(700).height(700).url()
    : null

  const expList = experiences?.length > 0 ? experiences : [
    { _id: 'e1', organization: 'Adamson University – Architecture Dept.', position: 'Work Immersion Trainee', location: 'Manila, Philippines', startDate: 'February 2023', endDate: 'March 2023', responsibilities: ['Assisted daily administrative operations', 'Managed physical and digital records', 'Provided support to faculty and staff'] },
    { _id: 'e2', organization: 'HARAYA Organization', position: 'Photographer', startDate: 'February 2024', endDate: 'May 2024', responsibilities: ['Documented organizational activities and events through photography'] },
  ]

  return (
    <SectionWrapper id="about" className="bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="✦ Get to Know Me" title="About Me" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          {/* Photo — Reflective card with tilt/glare effect */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center items-center"
          >
            <ReflectiveCard
              theme="pink"
              tint="#F8E8EF"
              metalness={0.6}
              roughness={0.35}
              blurStrength={8}
              shine={0.9}
              glare={0.6}
              grayscale={0}
              warp={0.4}
              warpScale={1}
              bevel={4}
              tiltStrength={14}
              radius={24}
              width={300}
              height={380}
              enableTilt
              intro
            >
              {/* Photo fills the card */}
              <div style={{ position: 'absolute', inset: 0, borderRadius: 24, overflow: 'hidden' }}>
                {photoUrl ? (
                  <img
                    src={photoUrl}
                    alt={name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                ) : (
                  <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg,#F8E8EF,#E8C5D3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="rgba(201,135,165,0.45)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                    </svg>
                  </div>
                )}
              </div>
              {/* Verified + Active header */}
              <div style={{ position: 'absolute', top: 14, left: 16, right: 16, display: 'flex', alignItems: 'center', gap: 8, zIndex: 10 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(8px)', borderRadius: 20, padding: '4px 10px', fontSize: 11, fontFamily: 'Poppins,sans-serif', fontWeight: 500, color: '#75445F' }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#C987A5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  Verified
                </span>
                <span style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(8px)', borderRadius: 20, padding: '4px 10px', fontSize: 11, fontFamily: 'Poppins,sans-serif', fontWeight: 500, color: '#75445F' }}>
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }}/>
                  Active
                </span>
              </div>
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(117,68,95,0.7) 0%, transparent 100%)', padding: '24px 16px 16px', borderRadius: '0 0 24px 24px' }}>
                <p style={{ fontFamily: '"Playfair Display",serif', color: 'white', fontWeight: 600, fontSize: 18, margin: 0 }}>{name}</p>
                <p style={{ fontFamily: 'Poppins,sans-serif', color: 'rgba(255,255,255,0.75)', fontSize: 12, margin: '2px 0 0' }}>Aspiring Data Scientist</p>
              </div>
            </ReflectiveCard>
          </motion.div>

          {/* Content */}
          <div className="flex flex-col gap-7">

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-playfair text-3xl text-plum font-semibold mb-4">{name}</h3>
            <p className="font-poppins text-plum/65 leading-relaxed text-base">
              {info?.aboutMeDescription ? (
                <PortableText value={info.aboutMeDescription} />
              ) : (
                <>
                  Hey there! I&apos;m a fourth-year BS Computer Science student majoring in Data Science at Adamson University. I&apos;m passionate about turning complex datasets into clear, actionable insights, and I love collaborating with others, sharing ideas with the team, and always finding ways to grow — whether it&apos;s through curiosity, responsibility, or just being a reliable teammate.
                </>
              )}
            </p>
          </motion.div>

          {/* Education card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-gradient-to-br from-blush to-cream rounded-2xl border border-rose/25 shadow-soft overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b border-rose/20">
              <div className="w-9 h-9 rounded-xl bg-dusty/15 flex items-center justify-center flex-shrink-0">
                <GraduationCap size={18} className="text-dusty" />
              </div>
              <div>
                <p className="font-poppins text-xs text-dusty font-medium uppercase tracking-widest">Education</p>
                <p className="font-playfair text-plum font-semibold text-base leading-tight">
                  BS Computer Science — Major in Data Science
                </p>
              </div>
            </div>
            <div className="px-5 py-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin size={13} className="text-dusty/70" />
                  <span className="font-poppins text-sm text-plum font-medium">Adamson University</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar size={12} className="text-dusty/60" />
                  <span className="font-poppins text-xs text-plum/50">2023 – Present</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-soft border border-rose/20">
                  <Trophy size={14} className="text-dusty flex-shrink-0" />
                  <span className="font-poppins text-xs font-medium text-plum">Consistent Dean&apos;s Lister</span>
                </div>
                <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-soft border border-rose/20">
                  <Star size={14} className="text-dusty flex-shrink-0" />
                  <span className="font-poppins text-xs font-medium text-plum">Academic Scholar</span>
                </div>
              </div>
            </div>
          </motion.div>

          </div>
        </div>

        {/* Experience — ScrollStack pinned to window scroll */}
        <div className="mt-10">
          <SectionHeader eyebrow="✦ Background" title="Experience" />
          <div className="flex justify-center">
            <div style={{ width: '100%', maxWidth: 560 }}>
              <ScrollStack
                useWindowScroll={true}
                itemDistance={60}
                itemStackDistance={16}
                stackPosition="120px"
                itemScale={0.03}
                baseScale={0.94}
                dimAmount={0.15}
                smoothScroll={false}
              >
                {expList.map((exp, i) => {
                  const isWork = exp.position?.toLowerCase().includes('trainee') || exp.position?.toLowerCase().includes('intern')
                  return (
                    <ScrollStackItem
                      key={exp._id || i}
                      style={{
                        background: 'white',
                        border: '1.5px solid rgba(232,197,211,0.4)',
                        boxShadow: '0 6px 24px rgba(117,68,95,0.1)',
                        borderRadius: 18,
                        padding: '22px 24px',
                        height: 190,
                        boxSizing: 'border-box',
                        overflow: 'hidden',
                      }}
                    >
                      <div className="flex flex-col gap-2 h-full">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <span className="font-poppins text-xs text-dusty bg-blush px-3 py-0.5 rounded-full font-medium">
                            {isWork ? 'Work Immersion' : 'Organization'}
                          </span>
                          <span className="font-poppins text-xs text-dusty/60 whitespace-nowrap">
                            {exp.startDate}{exp.endDate ? ` – ${exp.endDate}` : ''}
                          </span>
                        </div>
                        <h4 className="font-playfair text-lg text-plum font-semibold leading-tight">{exp.position}</h4>
                        <p className="font-poppins font-medium text-dusty text-sm">{exp.organization}</p>
                        {exp.location && (
                          <p className="font-poppins text-plum/45 text-xs flex items-center gap-1">
                            <MapPin size={10}/> {exp.location}
                          </p>
                        )}
                        {exp.responsibilities?.length > 0 && (
                          <ul className="space-y-0.5 mt-1">
                            {exp.responsibilities.slice(0, 2).map((r, ri) => (
                              <li key={ri} className="font-poppins text-xs text-plum/60 flex items-start gap-1.5">
                                <span className="text-dusty flex-shrink-0 text-xs">✦</span>{r}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </ScrollStackItem>
                  )
                })}
              </ScrollStack>
            </div>
          </div>
        </div>

      </div>
    </SectionWrapper>
  )
}
