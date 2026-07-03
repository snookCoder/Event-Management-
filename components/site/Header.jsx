'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, MessageCircle } from 'lucide-react'
import Logo from './Logo'
import { waLink } from '@/lib/site'

const nav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact Us' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-[#FBF7F2]/95 backdrop-blur-md shadow-sm border-b border-[#C9A96E]/20' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          <Link href="/"><Logo dark={!scrolled} size="md" /></Link>

          <nav className="hidden lg:flex items-center gap-1">
            {nav.map((n) => {
              const active = pathname === n.href
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`px-5 py-2 rounded-full text-sm font-medium tracking-wide transition-all duration-300 ${active ? 'bg-[#6B1A2C] text-[#FBF7F2]' : scrolled ? 'text-[#4A0E1F] hover:bg-[#6B1A2C]/10' : 'text-[#FBF7F2] hover:bg-white/10'}`}
                >
                  {n.label}
                </Link>
              )
            })}
          </nav>

          <div className="hidden lg:block">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#4A0E1F] to-[#6B1A2C] text-[#FBF7F2] text-sm font-medium ring-1 ring-[#C9A96E]/40 shadow-lg shadow-[#4A0E1F]/25 hover:shadow-xl hover:shadow-[#4A0E1F]/40 transition-all"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className={`lg:hidden p-2 rounded-full ${scrolled ? 'text-[#4A0E1F]' : 'text-[#FBF7F2]'}`}
            aria-label="Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile */}
      {open && (
        <div className="lg:hidden bg-[#FBF7F2] border-t border-[#C9A96E]/20 shadow-xl">
          <div className="px-6 py-6 space-y-2">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className={`block px-4 py-3 rounded-lg text-base font-medium ${pathname === n.href ? 'bg-[#6B1A2C] text-[#FBF7F2]' : 'text-[#4A0E1F] hover:bg-[#6B1A2C]/10'}`}
              >
                {n.label}
              </Link>
            ))}
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 mt-4 w-full px-6 py-3 rounded-full bg-gradient-to-r from-[#4A0E1F] to-[#6B1A2C] text-[#FBF7F2] text-sm font-medium"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
