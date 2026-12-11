function GithubIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
    </svg>
  )
}

function LinkedinIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  )
}

function MailIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2"/>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>
  )
}

function PhoneIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.65 3.5 2 2 0 0 1 3.62 1.5h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.1a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z"/>
    </svg>
  )
}

const NAV_LINKS = [
  { label: 'Home',         href: '#home' },
  { label: 'About Me',     href: '#about' },
  { label: 'Projects',     href: '#projects' },
  { label: 'Certificates', href: '#certifications' },
  { label: 'Contact',      href: '#contact' },
]

const scrollTo = (href) => {
  document.getElementById(href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-plum text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand */}
          <div className="flex flex-col gap-4">
            <span className="font-playfair text-2xl font-bold tracking-tight">
              FLOREINE<span className="text-dusty">.</span>
            </span>
            <p className="font-poppins text-white/55 text-sm leading-relaxed max-w-xs">
              Aspiring Data Scientist passionate about turning data into meaningful insights.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-4">
            <h4 className="font-poppins text-xs font-semibold uppercase tracking-widest text-white/40">
              Navigation
            </h4>
            <ul className="flex flex-col gap-2.5">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <button
                    onClick={() => scrollTo(href)}
                    className="font-poppins text-sm text-white/55 hover:text-white transition-colors text-left"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="flex flex-col gap-4">
            <h4 className="font-poppins text-xs font-semibold uppercase tracking-widest text-white/40">
              Connect
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a href="mailto:floreine.santos.work@gmail.com"
                  className="flex items-center gap-2.5 font-poppins text-sm text-white/55 hover:text-white transition-colors group">
                  <span className="text-dusty/70 group-hover:text-dusty transition-colors"><MailIcon /></span>
                  floreine.santos.work@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:09478316574"
                  className="flex items-center gap-2.5 font-poppins text-sm text-white/55 hover:text-white transition-colors group">
                  <span className="text-dusty/70 group-hover:text-dusty transition-colors"><PhoneIcon /></span>
                  09478316574
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/floreine-santos-724215394/" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2.5 font-poppins text-sm text-white/55 hover:text-white transition-colors group">
                  <span className="text-dusty/70 group-hover:text-dusty transition-colors"><LinkedinIcon /></span>
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://github.com/loavv" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2.5 font-poppins text-sm text-white/55 hover:text-white transition-colors group">
                  <span className="text-dusty/70 group-hover:text-dusty transition-colors"><GithubIcon /></span>
                  GitHub
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      <div className="border-t border-white/10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-poppins text-xs text-white/35">
          &copy; {year} Floreine Santos. All rights reserved.
        </p>
        <p className="font-poppins text-xs text-white/35">
          Designed &amp; developed by Floreine Santos
        </p>
      </div>
    </footer>
  )
}
