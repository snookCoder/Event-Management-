import { site } from '@/lib/site'

export default function Logo({ dark = false, size = 'md' }) {
  const sizes = {
    sm: { box: 'h-9 w-9', letter: 'text-lg', title: 'text-base', sub: 'text-[10px]' },
    md: { box: 'h-11 w-11', letter: 'text-xl', title: 'text-lg', sub: 'text-[10px]' },
    lg: { box: 'h-14 w-14', letter: 'text-2xl', title: 'text-xl', sub: 'text-xs' },
  }
  const s = sizes[size]
  return (
    <div className="flex items-center gap-3">
      <div className={`${s.box} relative flex items-center justify-center rounded-full gradient-maroon ring-2 ring-[#C9A96E]/60 shadow-lg shadow-[#4A0E1F]/30`}>
        <span className={`${s.letter} font-serif font-bold text-gradient-gold`}>{site.initial}</span>
        <span className="absolute -inset-1 rounded-full border border-[#C9A96E]/30"></span>
      </div>
      <div className="leading-tight">
        <div className={`${s.title} font-serif font-semibold tracking-wide ${dark ? 'text-[#FBF7F2]' : 'text-[#4A0E1F]'}`}>
          {site.name}
        </div>
        <div className={`${s.sub} uppercase tracking-[0.25em] ${dark ? 'text-[#E4D5B7]' : 'text-[#8B2A3E]'}`}>
          Event Planners
        </div>
      </div>
    </div>
  )
}
