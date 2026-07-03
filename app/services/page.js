import Link from 'next/link'
import { MessageCircle, Heart, Building2, Cake, Flower2, Camera, Music4, Utensils, Palette, MapPin, CheckCircle2, ArrowRight } from 'lucide-react'
import Header from '@/components/site/Header'
import Footer from '@/components/site/Footer'
import WhatsAppFloat from '@/components/site/WhatsAppFloat'
import PageHero from '@/components/site/PageHero'
import { waLink, images } from '@/lib/site'

const mainServices = [
  {
    icon: Heart,
    title: 'Weddings',
    tag: 'Signature',
    image: images.serviceMandap,
    desc: 'From intimate courthouse ceremonies to lavish 5-day destination weddings — we design weddings that feel deeply personal and unmistakably grand.',
    features: ['Full pre-wedding planning', 'Venue & vendor curation', 'Bespoke décor & floral design', 'On-day coordination team'],
  },
  {
    icon: Building2,
    title: 'Corporate Events',
    tag: 'Executive',
    image: images.serviceChandelier,
    desc: 'Product launches, annual galas, investor summits, and luxury retreats — orchestrated with precision and polished with sophistication.',
    features: ['Brand-aligned design', 'AV & production', 'Guest logistics', 'Executive concierge service'],
  },
  {
    icon: Cake,
    title: 'Private Celebrations',
    tag: 'Personal',
    image: images.serviceOutdoor,
    desc: 'Birthdays, anniversaries, engagements, and milestone soirées — celebrations tailored to the people who matter most to you.',
    features: ['Themed styling', 'Custom entertainment', 'Curated menu design', 'Photo & video capture'],
  },
  {
    icon: Flower2,
    title: 'Floral & Decor Styling',
    tag: 'Artisan',
    image: images.florals,
    desc: 'Our in-house floral atelier and design studio create signature installations that transform any venue into a scene from a dream.',
    features: ['Bespoke floral installations', 'Lighting & ambience design', 'Bespoke furniture rentals', 'Tablescape styling'],
  },
]

const addOns = [
  { icon: Camera, title: 'Photography & Film' },
  { icon: Music4, title: 'Entertainment & DJs' },
  { icon: Utensils, title: 'Catering Curation' },
  { icon: Palette, title: 'Invitation Design' },
  { icon: MapPin, title: 'Destination Planning' },
  { icon: Building2, title: 'Venue Sourcing' },
]

const process = [
  { step: '01', title: 'Discover', desc: 'A relaxed conversation to understand your vision, guests, and story.' },
  { step: '02', title: 'Design', desc: 'Mood boards, sketches, and a curated proposal aligned to your budget.' },
  { step: '03', title: 'Deliver', desc: 'Precise execution — every vendor, every detail, orchestrated by us.' },
  { step: '04', title: 'Delight', desc: 'You show up, be present, and enjoy every moment. We handle the rest.' },
]

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          image={images.serviceChandelier}
          eyebrow="Our Services"
          title={<>Every kind of moment, <em className="italic text-gradient-gold">beautifully crafted.</em></>}
          subtitle="Weddings, corporate galas, private celebrations, and the finest floral design — all under one roof, all held to one standard: unforgettable."
          breadcrumb="Services"
        />

        {/* Main Services */}
        <section className="py-24 bg-[#FBF7F2]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="divider-ornament text-[#8B2A3E] text-xs uppercase tracking-[0.4em] mb-4">Signature Offerings</div>
              <h2 className="font-serif text-4xl md:text-5xl text-[#4A0E1F]">Our four pillars of celebration</h2>
            </div>

            <div className="space-y-16">
              {mainServices.map((s, i) => (
                <div key={s.title} className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'lg:direction-rtl' : ''}`}>
                  <div className={`relative ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-[#4A0E1F]/25">
                      <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-[#FBF7F2]/90 backdrop-blur-md text-[10px] uppercase tracking-[0.3em] text-[#8B2A3E] font-semibold">
                      {s.tag}
                    </div>
                  </div>
                  <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                    <div className="h-14 w-14 rounded-2xl gradient-maroon flex items-center justify-center shadow-lg shadow-[#4A0E1F]/20 mb-6">
                      <s.icon className="h-6 w-6 text-[#C9A96E]" />
                    </div>
                    <h3 className="font-serif text-3xl md:text-4xl text-[#4A0E1F] mb-4">{s.title}</h3>
                    <p className="text-[#4A0E1F]/70 leading-relaxed mb-6">{s.desc}</p>
                    <ul className="grid sm:grid-cols-2 gap-3 mb-8">
                      {s.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-[#4A0E1F]/80">
                          <CheckCircle2 className="h-4 w-4 mt-0.5 text-[#8B2A3E]" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={waLink(`Hi Regalia, I'd like to enquire about your ${s.title} service.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-shine inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-[#4A0E1F] to-[#6B1A2C] text-[#FBF7F2] text-sm font-medium shadow-lg shadow-[#4A0E1F]/25"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Enquire on WhatsApp
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Add-ons */}
        <section className="py-24 bg-gradient-to-b from-[#FBF7F2] to-[#F3E9DC]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <div className="text-[#8B2A3E] text-xs uppercase tracking-[0.4em] mb-3">— Additional Services</div>
              <h2 className="font-serif text-4xl md:text-5xl text-[#4A0E1F]">A full toolkit at your service</h2>
              <p className="mt-4 text-[#4A0E1F]/70">Curated vendor partners across every category — so you never have to make a compromise.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {addOns.map((a) => (
                <div key={a.title} className="card-hover bg-[#FBF7F2] rounded-2xl p-6 border border-[#C9A96E]/20 flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl gradient-maroon flex items-center justify-center shrink-0">
                    <a.icon className="h-5 w-5 text-[#C9A96E]" />
                  </div>
                  <span className="font-serif text-lg text-[#4A0E1F]">{a.title}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-24 bg-[#FBF7F2]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="divider-ornament text-[#8B2A3E] text-xs uppercase tracking-[0.4em] mb-4">How We Work</div>
              <h2 className="font-serif text-4xl md:text-5xl text-[#4A0E1F]">A simple, thoughtful process</h2>
            </div>
            <div className="grid md:grid-cols-4 gap-6">
              {process.map((p) => (
                <div key={p.step} className="relative card-hover bg-gradient-to-b from-[#FBF7F2] to-[#F3E9DC] rounded-2xl p-8 border border-[#C9A96E]/25">
                  <div className="font-serif text-6xl text-[#8B2A3E]/20 leading-none">{p.step}</div>
                  <h3 className="font-serif text-2xl text-[#4A0E1F] mt-4">{p.title}</h3>
                  <p className="text-sm text-[#4A0E1F]/70 mt-3 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-28 overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center scale-105" style={{ backgroundImage: `url(${images.ctaBanquet})` }} />
          <div className="absolute inset-0 hero-mask" />
          <div className="relative max-w-3xl mx-auto px-6 text-center">
            <div className="text-[#C9A96E] text-xs uppercase tracking-[0.4em] mb-5">— Bespoke Packages</div>
            <h2 className="font-serif text-4xl md:text-5xl text-[#FBF7F2] leading-tight">Every event deserves a <span className="italic text-gradient-gold">tailored plan.</span></h2>
            <p className="mt-6 text-[#FBF7F2]/85">Share a few details on WhatsApp and we'll craft a proposal made just for you.</p>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#C9A96E] to-[#A88750] text-[#4A0E1F] font-semibold text-sm shadow-2xl shadow-black/50"
            >
              <MessageCircle className="h-5 w-5" />
              Request a Custom Proposal
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
