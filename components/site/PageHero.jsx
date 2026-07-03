import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export default function PageHero({ image, eyebrow, title, subtitle, breadcrumb }) {
  return (
    <section className="relative h-[60vh] min-h-[420px] w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="absolute inset-0 hero-mask" />
      <div className="absolute inset-0 noise-overlay opacity-40" />

      <div className="relative h-full max-w-7xl mx-auto px-6 lg:px-10 flex flex-col justify-end pb-16">
        <div className="animate-fade-up">
          {eyebrow && (
            <div className="text-[#C9A96E] text-xs uppercase tracking-[0.4em] mb-4">— {eyebrow}</div>
          )}
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-[#FBF7F2] leading-tight max-w-3xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 text-[#FBF7F2]/85 max-w-2xl text-base md:text-lg">{subtitle}</p>
          )}
          <nav className="mt-6 flex items-center gap-2 text-xs text-[#E4D5B7]/90">
            <Link href="/" className="hover:text-[#C9A96E]">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-[#FBF7F2]">{breadcrumb}</span>
          </nav>
        </div>
      </div>
    </section>
  )
}
