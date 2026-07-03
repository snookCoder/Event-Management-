import Link from 'next/link'
import { MessageCircle, Sparkles, Heart, Building2, Cake, Flower2, Users, Star, ArrowRight, CheckCircle2 } from 'lucide-react'
import Header from '@/components/site/Header'
import Footer from '@/components/site/Footer'
import WhatsAppFloat from '@/components/site/WhatsAppFloat'
import { site, waLink, images } from '@/lib/site'

const services = [
  { icon: Heart, title: 'Weddings', desc: 'Traditional to destination — designed with love.' },
  { icon: Building2, title: 'Corporate', desc: 'Conferences, launches & luxury retreats.' },
  { icon: Cake, title: 'Celebrations', desc: 'Birthdays, anniversaries & private soirées.' },
  { icon: Flower2, title: 'Floral & Decor', desc: 'Bespoke styling with signature florals.' },
]

const stats = [
  { n: '500+', l: 'Events Curated' },
  { n: '12+', l: 'Years of Craft' },
  { n: '98%', l: 'Happy Clients' },
  { n: '40+', l: 'Cities Served' },
]

const testimonials = [
  { name: 'Ananya & Rohan', role: 'Wedding · Udaipur', quote: 'Regalia turned our dream wedding into a fairytale. Every petal, every light — flawless.' },
  { name: 'Meera Kapoor', role: 'Product Launch · Mumbai', quote: 'The most seamless event we\'ve hosted. Sophisticated, precise, and utterly memorable.' },
  { name: 'The Sharma Family', role: '25th Anniversary · Jaipur', quote: 'They didn\'t just plan an event — they crafted an experience our family will never forget.' },
]

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        {/* HERO */}
        <section className="relative min-h-screen w-full overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center scale-105"
            style={{ backgroundImage: `url(${images.hero})` }}
          />
          <div className="absolute inset-0 hero-mask" />
          <div className="absolute inset-0 noise-overlay opacity-30" />

          <div className="relative min-h-screen max-w-7xl mx-auto px-6 lg:px-10 flex flex-col justify-center pt-24">
            <div className="max-w-3xl animate-fade-up">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FBF7F2]/10 backdrop-blur-md border border-[#C9A96E]/30 text-[#E4D5B7] text-xs uppercase tracking-[0.3em] mb-6">
                <Sparkles className="h-3 w-3" /> Premium Event Planners
              </div>
              <h1 className="font-serif text-[#FBF7F2] text-5xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight">
                Crafting <span className="italic text-gradient-gold">unforgettable</span> moments.
              </h1>
              <p className="mt-6 text-lg md:text-xl text-[#FBF7F2]/85 max-w-xl leading-relaxed">
                From intimate ceremonies to grand celebrations — we design and orchestrate events that live long in memory.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#C9A96E] to-[#A88750] text-[#4A0E1F] font-semibold text-sm ring-1 ring-[#E4D5B7]/40 shadow-2xl shadow-black/40 hover:shadow-[#C9A96E]/40 transition-all"
                >
                  <MessageCircle className="h-5 w-5" />
                  Plan Your Event on WhatsApp
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
                </a>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-[#FBF7F2]/40 text-[#FBF7F2] backdrop-blur-md hover:bg-[#FBF7F2]/10 transition text-sm font-medium"
                >
                  Explore Our Services
                </Link>
              </div>

              <div className="mt-16 flex items-center gap-8">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="h-10 w-10 rounded-full bg-gradient-to-br from-[#C9A96E] to-[#8B2A3E] ring-2 ring-[#FBF7F2] flex items-center justify-center text-[#4A0E1F] text-xs font-bold">
                      {['A','R','M','K'][i-1]}
                    </div>
                  ))}
                </div>
                <div className="text-[#FBF7F2]/90 text-sm">
                  <div className="flex items-center gap-1 text-[#C9A96E]">
                    {[1,2,3,4,5].map(i => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
                  </div>
                  <div className="mt-1 text-xs tracking-wide">Rated 4.9/5 by 500+ happy couples &amp; brands</div>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll cue */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#FBF7F2]/70 text-xs tracking-[0.3em] uppercase">
            <div className="flex flex-col items-center gap-2">
              <span>Scroll</span>
              <div className="h-8 w-px bg-gradient-to-b from-[#C9A96E] to-transparent"></div>
            </div>
          </div>
        </section>

        {/* INTRO / VALUE */}
        <section className="py-24 bg-[#FBF7F2] relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="text-[#8B2A3E] text-xs uppercase tracking-[0.4em] mb-4">— Who We Are</div>
                <h2 className="font-serif text-4xl md:text-5xl text-[#4A0E1F] leading-tight">
                  A boutique studio where every event becomes a <em className="text-[#8B2A3E]">masterpiece.</em>
                </h2>
                <p className="mt-6 text-[#4A0E1F]/70 leading-relaxed">
                  At {site.name}, we blend timeless elegance with modern flair. Our team of designers, coordinators, and stylists work in perfect harmony to bring your vision to life — down to the last flame on the last candle.
                </p>
                <ul className="mt-8 grid sm:grid-cols-2 gap-4">
                  {['Signature Design Language','Dedicated Event Manager','Curated Vendor Network','Stress-Free Execution'].map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-[#4A0E1F]/80">
                      <CheckCircle2 className="h-5 w-5 text-[#8B2A3E]" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/about" className="mt-10 inline-flex items-center gap-2 text-[#4A0E1F] font-medium border-b border-[#C9A96E] pb-1 hover:gap-3 transition-all">
                  Discover our story <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="relative">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl shadow-[#4A0E1F]/25">
                  <img src={images.aboutHall} alt="Elegant venue" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-8 -left-8 w-48 aspect-square rounded-2xl overflow-hidden ring-8 ring-[#FBF7F2] shadow-xl hidden md:block animate-float-slow">
                  <img src={images.florals} alt="Florals" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -top-6 -right-6 gradient-maroon text-[#FBF7F2] rounded-2xl px-6 py-5 shadow-xl hidden md:block">
                  <div className="font-serif text-4xl text-[#C9A96E]">12+</div>
                  <div className="text-xs uppercase tracking-widest mt-1">Years of craft</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="py-24 bg-gradient-to-b from-[#FBF7F2] to-[#F3E9DC]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="divider-ornament text-[#8B2A3E] text-xs uppercase tracking-[0.4em] mb-4">What We Do</div>
              <h2 className="font-serif text-4xl md:text-5xl text-[#4A0E1F]">Signature Services</h2>
              <p className="mt-4 text-[#4A0E1F]/70">Four pillars of unforgettable experiences — each crafted with obsessive attention to detail.</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((s) => (
                <div key={s.title} className="card-hover group relative bg-[#FBF7F2] rounded-2xl p-8 border border-[#C9A96E]/20 overflow-hidden">
                  <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br from-[#8B2A3E]/10 to-transparent group-hover:from-[#8B2A3E]/20 transition"></div>
                  <div className="relative">
                    <div className="h-14 w-14 rounded-2xl gradient-maroon flex items-center justify-center shadow-lg shadow-[#4A0E1F]/20 mb-6">
                      <s.icon className="h-6 w-6 text-[#C9A96E]" />
                    </div>
                    <h3 className="font-serif text-2xl text-[#4A0E1F] mb-2">{s.title}</h3>
                    <p className="text-sm text-[#4A0E1F]/70 leading-relaxed">{s.desc}</p>
                    <Link href="/services" className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8B2A3E] group-hover:gap-3 transition-all">
                      Learn more <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* STATS BAND */}
        <section className="relative py-20 gradient-maroon text-[#FBF7F2] overflow-hidden">
          <div
            className="absolute inset-0 opacity-10 bg-cover bg-center"
            style={{ backgroundImage: `url(${images.ctaBanquet})` }}
          />
          <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.l} className="text-center">
                <div className="font-serif text-5xl md:text-6xl text-gradient-gold">{s.n}</div>
                <div className="mt-2 text-xs uppercase tracking-[0.3em] text-[#E4D5B7]/80">{s.l}</div>
              </div>
            ))}
          </div>
        </section>

        {/* GALLERY STRIP */}
        <section className="py-24 bg-[#FBF7F2]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
              <div>
                <div className="text-[#8B2A3E] text-xs uppercase tracking-[0.4em] mb-3">— Our Portfolio</div>
                <h2 className="font-serif text-4xl md:text-5xl text-[#4A0E1F]">Moments we've crafted</h2>
              </div>
              <Link href="/services" className="mt-4 md:mt-0 text-sm text-[#4A0E1F] border-b border-[#C9A96E] pb-1 hover:border-[#4A0E1F] transition">View services →</Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[images.serviceMandap, images.serviceChandelier, images.floralsAlt, images.serviceOutdoor].map((img, i) => (
                <div key={i} className={`group relative overflow-hidden rounded-2xl ${i % 2 === 0 ? 'row-span-2 aspect-[3/5]' : 'aspect-[4/5]'}`}>
                  <img src={img} alt="Event" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#4A0E1F]/70 via-transparent to-transparent" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-24 bg-gradient-to-b from-[#F3E9DC] to-[#FBF7F2]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="text-[#8B2A3E] text-xs uppercase tracking-[0.4em] mb-3">— Kind Words</div>
              <h2 className="font-serif text-4xl md:text-5xl text-[#4A0E1F]">Loved by hosts everywhere</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <div key={t.name} className="bg-[#FBF7F2] rounded-2xl p-8 border border-[#C9A96E]/25 shadow-sm card-hover">
                  <div className="flex text-[#C9A96E] mb-4">
                    {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-current" />)}
                  </div>
                  <p className="font-serif italic text-lg text-[#4A0E1F] leading-relaxed">"{t.quote}"</p>
                  <div className="mt-6 pt-6 border-t border-[#C9A96E]/20">
                    <div className="font-medium text-[#4A0E1F]">{t.name}</div>
                    <div className="text-xs text-[#8B2A3E] uppercase tracking-widest mt-1">{t.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-28 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center scale-105"
            style={{ backgroundImage: `url(${images.heroAlt})` }}
          />
          <div className="absolute inset-0 hero-mask" />
          <div className="relative max-w-4xl mx-auto px-6 text-center">
            <div className="text-[#C9A96E] text-xs uppercase tracking-[0.4em] mb-5">— Ready when you are</div>
            <h2 className="font-serif text-4xl md:text-6xl text-[#FBF7F2] leading-tight">
              Let's design your <span className="italic text-gradient-gold">next great moment</span>.
            </h2>
            <p className="mt-6 text-[#FBF7F2]/85 max-w-xl mx-auto">Free consultation. Personalised proposal. Zero pressure. Reach us instantly on WhatsApp.</p>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine mt-10 inline-flex items-center gap-3 px-10 py-5 rounded-full bg-gradient-to-r from-[#C9A96E] to-[#A88750] text-[#4A0E1F] font-semibold text-sm ring-1 ring-[#E4D5B7]/40 shadow-2xl shadow-black/50 hover:scale-105 transition"
            >
              <MessageCircle className="h-5 w-5" />
              Start Planning on WhatsApp
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
