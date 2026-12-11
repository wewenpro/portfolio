import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import SectionWrapper from '../components/SectionWrapper'
import SectionHeader from '../components/SectionHeader'

function LinkedinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  )
}

function GithubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
    </svg>
  )
}

const INFO_ITEMS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'floreine.santos.work@gmail.com',
    href: 'mailto:floreine.santos.work@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '09478316574',
    href: 'tel:09478316574',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Imus, Cavite',
    href: null,
  },
]

const SOCIALS = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/floreine-santos-724215394/',
    Icon: LinkedinIcon,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/loavv',
    Icon: GithubIcon,
  },
]

export default function ContactSection({ info }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const email = info?.email || 'floreine.santos.work@gmail.com'
  const linkedin = info?.linkedinUrl || 'https://www.linkedin.com/in/floreine-santos-724215394/'
  const github = info?.githubUrl || 'https://github.com/loavv'

  const socials = [
    { label: 'LinkedIn', href: linkedin, Icon: LinkedinIcon },
    { label: 'GitHub',   href: github,   Icon: GithubIcon   },
  ]

  const infoItems = [
    { icon: Mail,    label: 'Email',    value: email,          href: `mailto:${email}` },
    { icon: Phone,   label: 'Phone',    value: '09478316574',  href: 'tel:09478316574' },
    { icon: MapPin,  label: 'Location', value: 'Imus, Cavite', href: null },
  ]

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setSending(true)
    const subject = encodeURIComponent(`Portfolio Message from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`)
    window.open(`mailto:floreine.santos.work@gmail.com?subject=${subject}&body=${body}`, '_blank')
    // Clear fields immediately and re-enable button
    setForm({ name: '', email: '', message: '' })
    setSending(false)
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  const isComplete = form.name.trim() && form.email.trim() && form.message.trim()

  return (
    <SectionWrapper id="contact" className="bg-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="✦ Get In Touch"
          title="Let's Connect"
          subtitle="Open to opportunities, internships, collaborations, and inquiries. Feel free to reach out!"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* Left — info + socials */}
          <motion.div
            className="flex flex-col gap-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Info cards */}
            <div className="flex flex-col gap-3">
              {infoItems.map(({ icon: Icon, label, value, href }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  {href ? (
                    <a
                      href={href}
                      className="flex items-center gap-4 bg-white rounded-2xl px-5 py-4 shadow-soft border border-rose/20 hover:shadow-pink hover:border-dusty/30 transition-all group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-blush flex items-center justify-center flex-shrink-0 group-hover:bg-dusty/15 transition-colors">
                        <Icon size={18} className="text-dusty" />
                      </div>
                      <div>
                        <p className="font-poppins text-xs text-dusty/70 font-medium uppercase tracking-wide">{label}</p>
                        <p className="font-poppins text-sm text-plum font-medium">{value}</p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 bg-white rounded-2xl px-5 py-4 shadow-soft border border-rose/20">
                      <div className="w-10 h-10 rounded-xl bg-blush flex items-center justify-center flex-shrink-0">
                        <Icon size={18} className="text-dusty" />
                      </div>
                      <div>
                        <p className="font-poppins text-xs text-dusty/70 font-medium uppercase tracking-wide">{label}</p>
                        <p className="font-poppins text-sm text-plum font-medium">{value}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.35 }}
              className="flex gap-3"
            >
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 bg-white rounded-2xl px-5 py-3 shadow-soft border border-rose/20 hover:shadow-pink hover:border-dusty/30 hover:text-dusty text-plum/60 transition-all font-poppins text-sm font-medium"
                >
                  <Icon />
                  {label}
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-3xl p-7 shadow-card border border-rose/20 flex flex-col gap-5"
            >
              <h3 className="font-playfair text-plum text-xl font-semibold">Send a Message</h3>

              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label className="font-poppins text-xs text-dusty/80 font-medium uppercase tracking-wide">Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="font-poppins text-sm text-plum bg-blush/40 border border-rose/30 rounded-xl px-4 py-3 outline-none focus:border-dusty focus:bg-white transition-all placeholder:text-plum/30"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label className="font-poppins text-xs text-dusty/80 font-medium uppercase tracking-wide">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                  className="font-poppins text-sm text-plum bg-blush/40 border border-rose/30 rounded-xl px-4 py-3 outline-none focus:border-dusty focus:bg-white transition-all placeholder:text-plum/30"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label className="font-poppins text-xs text-dusty/80 font-medium uppercase tracking-wide">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="What would you like to say?"
                  required
                  rows={5}
                  className="font-poppins text-sm text-plum bg-blush/40 border border-rose/30 rounded-xl px-4 py-3 outline-none focus:border-dusty focus:bg-white transition-all placeholder:text-plum/30 resize-none"
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={!isComplete || sending}
                whileHover={isComplete ? { scale: 1.03 } : {}}
                whileTap={isComplete ? { scale: 0.97 } : {}}
                className="btn-primary flex items-center justify-center gap-2 mt-1 disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none transition-opacity"
              >
                {sent ? (
                  '✦ Sent! Check your mail app'
                ) : sending ? (
                  'Opening mail...'
                ) : (
                  <>
                    <Send size={15} />
                    Send Message
                  </>
                )}
              </motion.button>

              {sent && (
                <p className="font-poppins text-xs text-dusty/70 text-center">
                  Your mail app opened with the message pre-filled. Just hit send!
                </p>
              )}
            </form>
          </motion.div>

        </div>
      </div>
    </SectionWrapper>
  )
}
