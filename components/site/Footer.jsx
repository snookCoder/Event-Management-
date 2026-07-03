import Link from 'next/link'
import { Instagram, Facebook, Mail, Phone, MapPin, Clock } from 'lucide-react'
import Logo from './Logo'
import { site, waLink } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="relative gradient-maroon text-[#FBF7F2] overflow-hidden">
      <div className="absolute inset-0 gradient-radial-gold pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-4">
            <Logo dark size="md" />
            <p className="text-sm text-[#E4D5B7]/80 leading-relaxed">
              Premium event planning — weddings, corporate soirées, and unforgettable celebrations across India.
            </p>
            <div className="flex gap-3 pt-2">
              <a href={site.social.instagram} className="h-10 w-10 rounded-full border border-[#C9A96E]/40 flex items-center justify-center hover:bg-[#C9A96E]/20 transition"><Instagram className="h-4 w-4" /></a>
              <a href={site.social.facebook} className="h-10 w-10 rounded-full border border-[#C9A96E]/40 flex items-center justify-center hover:bg-[#C9A96E]/20 transition"><Facebook className="h-4 w-4" /></a>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="h-10 w-10 rounded-full border border-[#C9A96E]/40 flex items-center justify-center hover:bg-[#C9A96E]/20 transition">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-4 text-[#E4D5B7]">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-[#C9A96E] transition">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#C9A96E] transition">About Us</Link></li>
              <li><Link href="/services" className="hover:text-[#C9A96E] transition">Services</Link></li>
              <li><Link href="/contact" className="hover:text-[#C9A96E] transition">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-4 text-[#E4D5B7]">Services</h4>
            <ul className="space-y-2 text-sm text-[#FBF7F2]/80">
              <li>Wedding Planning</li>
              <li>Corporate Events</li>
              <li>Birthday &amp; Celebrations</li>
              <li>Floral &amp; Decor Styling</li>
              <li>Venue Management</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-4 text-[#E4D5B7]">Get in touch</h4>
            <ul className="space-y-3 text-sm text-[#FBF7F2]/90">
              <li className="flex items-start gap-3"><Phone className="h-4 w-4 mt-0.5 text-[#C9A96E]" /><span>{site.phone}</span></li>
              <li className="flex items-start gap-3"><Mail className="h-4 w-4 mt-0.5 text-[#C9A96E]" /><span>{site.email}</span></li>
              <li className="flex items-start gap-3"><MapPin className="h-4 w-4 mt-0.5 text-[#C9A96E]" /><span>{site.address}</span></li>
              <li className="flex items-start gap-3"><Clock className="h-4 w-4 mt-0.5 text-[#C9A96E]" /><span>{site.hours}</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#C9A96E]/20 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#E4D5B7]/70">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="font-serif italic text-[#C9A96E]">— Every detail. Every emotion. Perfectly planned. —</p>
        </div>
      </div>
    </footer>
  )
}
