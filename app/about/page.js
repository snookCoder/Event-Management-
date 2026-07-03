import Link from 'next/link'
import { MessageCircle, Award, Users, Sparkles, Heart, Compass, Gem } from 'lucide-react'
import Header from '@/components/site/Header'
import Footer from '@/components/site/Footer'
import WhatsAppFloat from '@/components/site/WhatsAppFloat'
import PageHero from '@/components/site/PageHero'
import { site, waLink, images } from '@/lib/site'

const values = [
  { icon: Gem, title: 'Timeless Craft', desc: 'We design with intention. Every element is deliberate, refined, and made to last in memory.' },
  { icon: Heart, title: 'Heartfelt Service', desc: 'Your celebration is personal. We listen deeply, plan meticulously, and execute with warmth.' },
  { icon: Compass, title: 'Guided Journey', desc: 'From first sketch to final farewell — we walk with you every step of the way.' },
]

const team = [
  { name: 'Aditi Malhotra', role: 'Founder & Creative Director', initial: 'A' },
  { name: 'Vikram Shah', role: 'Head of Operations', initial: 'V' },
  { name: 'Priya Nair', role: 'Lead Floral Designer', initial: 'P' },
  { name: 'Kabir Sen', role: 'Event Producer', initial: 'K' },
]

const timeline = [
  { year: '2013', title: 'A humble beginning', desc: 'Started as a passion project designing intimate weddings in Mumbai.' },
  { year: '2017', title: 'Going pan-India', desc: 'Expanded to 40+ cities across India, curating destination weddings & corporate galas.' },
  { year: '2020', title: 'Hybrid excellence', desc: 'Pioneered luxury hybrid events blending physical and virtual experiences.' },
  { year: '2025', title: 'A milestone year', desc: '500+ events curated, 98% client satisfaction, and a global vendor network.' },
]

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          image={images.aboutChandelier}
          eyebrow="About Us"
          title={<>Our story is <em className="italic text-gradient-gold">your celebration.</em></>}
          subtitle="A boutique event studio built on twelve years of craft, thousands of details, and one unwavering promise — to make your moments extraordinary."
          breadcrumb="About Us"
        />

        {/* Story */}
        <section className="py-24 bg-[#FBF7F2]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl shadow-[#4A0E1F]/25">
                <img src={images.aboutHall} alt="Our studio" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-8 -right-8 gradient-maroon text-[#FBF7F2] rounded-2xl px-8 py-6 shadow-xl hidden md:block max-w-[220px]">
                <Sparkles className="h-6 w-6 text-[#C9A96E] mb-2" />
                <div className="font-serif text-xl leading-snug">"Detail is the difference between good and unforgettable."</div>
              </div>
            </div>
            <div>
              <div className="text-[#8B2A3E] text-xs uppercase tracking-[0.4em] mb-4">— Our Story</div>
              <h2 className="font-serif text-4xl md:text-5xl text-[#4A0E1F] leading-tight">
                Twelve years, five hundred moments, one obsession — <em className="text-[#8B2A3E]">yours.</em>
              </h2>
              <div className="mt-6 space-y-4 text-[#4A0E1F]/75 leading-relaxed">
                <p>
                  {site.name} began in 2013 as a single wedding, planned entirely by a small team of dreamers who believed events could be more than logistics — they could be art.
                </p>
                <p>
                  Today, we are a full-service event studio trusted by 500+ families and brands across India. But at heart, we are still that small team of dreamers — obsessed with the tiniest details that turn a good event into an unforgettable one.
                </p>
                <p>
                  Whether it's a candlelit intimate ceremony or a 2000-guest corporate gala, our approach never changes: <span className="font-semibold text-[#4A0E1F]">listen deeply, design fearlessly, execute flawlessly.</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 bg-gradient-to-b from-[#FBF7F2] to-[#F3E9DC]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="divider-ornament text-[#8B2A3E] text-xs uppercase tracking-[0.4em] mb-4">Our Values</div>
              <h2 className="font-serif text-4xl md:text-5xl text-[#4A0E1F]">What guides every event we craft</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {values.map((v) => (
                <div key={v.title} className="card-hover bg-[#FBF7F2] rounded-2xl p-10 border border-[#C9A96E]/25">
                  <div className="h-14 w-14 rounded-2xl gradient-maroon flex items-center justify-center shadow-lg shadow-[#4A0E1F]/20 mb-6">
                    <v.icon className="h-6 w-6 text-[#C9A96E]" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#4A0E1F] mb-3">{v.title}</h3>
                  <p className="text-[#4A0E1F]/70 leading-relaxed text-sm">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-24 bg-[#FBF7F2]">
          <div className="max-w-5xl mx-auto px-6 lg:px-10">
            <div className="text-center mb-16">
              <div className="text-[#8B2A3E] text-xs uppercase tracking-[0.4em] mb-3">— Our Journey</div>
              <h2 className="font-serif text-4xl md:text-5xl text-[#4A0E1F]">A decade of craft</h2>
            </div>
            <div className="relative">
              <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#C9A96E] to-transparent"></div>
              {timeline.map((t, i) => (
                <div key={t.year} className={`relative mb-12 md:grid md:grid-cols-2 md:gap-16 ${i % 2 === 0 ? '' : 'md:direction-rtl'}`}>
                  <div className={`pl-16 md:pl-0 ${i % 2 === 0 ? 'md:text-right md:pr-12' : 'md:col-start-2 md:pl-12'}`}>
                    <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 h-4 w-4 rounded-full gradient-maroon ring-4 ring-[#FBF7F2] shadow-lg shadow-[#4A0E1F]/30"></div>
                    <div className="font-serif text-4xl text-[#8B2A3E]">{t.year}</div>
                    <h3 className="font-serif text-xl text-[#4A0E1F] mt-2">{t.title}</h3>
                    <p className="text-sm text-[#4A0E1F]/70 mt-2 leading-relaxed">{t.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-24 gradient-maroon text-[#FBF7F2] relative overflow-hidden">
          <div className="absolute inset-0 gradient-radial-gold" />
          <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="text-[#C9A96E] text-xs uppercase tracking-[0.4em] mb-3">— The People</div>
              <h2 className="font-serif text-4xl md:text-5xl">Meet the makers</h2>
              <p className="mt-4 text-[#FBF7F2]/80">The dreamers, designers, and doers behind every celebration.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((m) => (
                <div key={m.name} className="bg-[#FBF7F2]/5 backdrop-blur-sm rounded-2xl p-8 border border-[#C9A96E]/25 text-center card-hover">
                  <div className="h-24 w-24 mx-auto rounded-full bg-gradient-to-br from-[#C9A96E] to-[#8B2A3E] flex items-center justify-center font-serif text-3xl text-[#4A0E1F] ring-4 ring-[#C9A96E]/30">
                    {m.initial}
                  </div>
                  <h3 className="font-serif text-xl mt-6">{m.name}</h3>
                  <p className="text-xs uppercase tracking-widest text-[#C9A96E] mt-2">{m.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-[#FBF7F2] text-center">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-[#8B2A3E] text-xs uppercase tracking-[0.4em] mb-4">— Let's Talk</div>
            <h2 className="font-serif text-4xl md:text-5xl text-[#4A0E1F]">Have a moment in mind? So do we.</h2>
            <p className="mt-4 text-[#4A0E1F]/70">Reach out on WhatsApp for a complimentary consultation — we'd love to hear your story.</p>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine mt-10 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#4A0E1F] to-[#6B1A2C] text-[#FBF7F2] font-semibold text-sm ring-1 ring-[#C9A96E]/40 shadow-xl shadow-[#4A0E1F]/30 hover:shadow-2xl transition"
            >
              <MessageCircle className="h-5 w-5" />
              Say Hello on WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
