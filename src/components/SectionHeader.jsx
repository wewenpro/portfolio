export default function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="text-center mb-14">
      {eyebrow && (
        <p className="section-subheading mb-3">{eyebrow}</p>
      )}
      <h2 className="section-heading mb-4">{title}</h2>
      {subtitle && (
        <p className="font-poppins text-plum/60 text-base max-w-xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="flex items-center justify-center gap-2 mt-5">
        <div className="h-px w-16 bg-gradient-to-r from-transparent to-dusty/50" />
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M6 0L7 5L12 6L7 7L6 12L5 7L0 6L5 5L6 0Z" fill="#C987A5" />
        </svg>
        <div className="h-px w-16 bg-gradient-to-l from-transparent to-dusty/50" />
      </div>
    </div>
  )
}
