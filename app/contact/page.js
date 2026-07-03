'use client'

import { useState } from 'react'
import { MessageCircle, Phone, Mail, MapPin, Clock, Send, Instagram, Facebook } from 'lucide-react'
import Header from '@/components/site/Header'
import Footer from '@/components/site/Footer'
import WhatsAppFloat from '@/components/site/WhatsAppFloat'
import PageHero from '@/components/site/PageHero'
import { site, waLink, images } from '@/lib/site'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', event: 'Wedding', date: '', message: '' })

  const submitViaWhatsApp = (e) => {
    e.preventDefault()
    const msg = `Hi Regalia Events,\n\nI'd like to enquire about planning an event.\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nEvent Type: ${form.event}\nPreferred Date: ${form.date}\n\nMessage: ${form.message}`
    window.open(waLink(msg), '_blank')
  }

  const contactCards = [
    { icon: Phone, label: 'Call us', value: site.phone, href: `tel:${site.phone.replace(/\s/g, '')}` },
    { icon: Mail, label: 'Email us', value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: 'Visit studio', value: site.address, href: '#' },
    { icon: Clock, label: 'Working hours', value: site.hours, href: '#' },
  ]

  return (
    <>
      <Header />
      <main>
        <PageHero
          image={images.ctaBanquet}
          eyebrow="Contact Us"
          title={<>Let's start planning your <em className="italic text-gradient-gold">next great moment.</em></>}
          subtitle="Reach us on WhatsApp for the fastest response — or drop your details below and we'll get back within 24 hours."
          breadcrumb="Contact Us"
        />

        {/* Contact cards */}
        <section className="py-16 bg-[#FBF7F2]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactCards.map((c) => (
              <a key={c.label} href={c.href} className="card-hover bg-gradient-to-b from-[#FBF7F2] to-[#F3E9DC] rounded-2xl p-8 border border-[#C9A96E]/25 block">
                <div className="h-12 w-12 rounded-xl gradient-maroon flex items-center justify-center mb-5">
                  <c.icon className="h-5 w-5 text-[#C9A96E]" />
                </div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-[#8B2A3E] mb-2">{c.label}</div>
                <div className="font-serif text-lg text-[#4A0E1F] leading-snug">{c.value}</div>
              </a>
            ))}
          </div>
        </section>

        {/* Form + WhatsApp CTA */}
        <section className="py-20 bg-gradient-to-b from-[#FBF7F2] to-[#F3E9DC]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-5 gap-10">
            {/* Form */}
            <div className="lg:col-span-3 bg-[#FBF7F2] rounded-3xl p-8 md:p-12 border border-[#C9A96E]/25 shadow-xl shadow-[#4A0E1F]/5">
              <div className="text-[#8B2A3E] text-xs uppercase tracking-[0.4em] mb-3">— Enquiry Form</div>
              <h2 className="font-serif text-3xl md:text-4xl text-[#4A0E1F] mb-8">Tell us about your event</h2>

              <form onSubmit={submitViaWhatsApp} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-xs uppercase tracking-widest text-[#4A0E1F]/70 mb-2 block">Full Name</label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#C9A96E]/40 bg-white focus:outline-none focus:ring-2 focus:ring-[#8B2A3E]/40 focus:border-[#8B2A3E] transition"
                      placeholder="Priya Sharma"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-widest text-[#4A0E1F]/70 mb-2 block">Phone</label>
                    <input
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#C9A96E]/40 bg-white focus:outline-none focus:ring-2 focus:ring-[#8B2A3E]/40 focus:border-[#8B2A3E] transition"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-widest text-[#4A0E1F]/70 mb-2 block">Email</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#C9A96E]/40 bg-white focus:outline-none focus:ring-2 focus:ring-[#8B2A3E]/40 focus:border-[#8B2A3E] transition"
                    placeholder="you@email.com"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-xs uppercase tracking-widest text-[#4A0E1F]/70 mb-2 block">Event Type</label>
                    <select
                      value={form.event}
                      onChange={(e) => setForm({ ...form, event: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#C9A96E]/40 bg-white focus:outline-none focus:ring-2 focus:ring-[#8B2A3E]/40 focus:border-[#8B2A3E] transition"
                    >
                      <option>Wedding</option>
                      <option>Corporate Event</option>
                      <option>Birthday / Celebration</option>
                      <option>Anniversary</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-widest text-[#4A0E1F]/70 mb-2 block">Preferred Date</label>
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#C9A96E]/40 bg-white focus:outline-none focus:ring-2 focus:ring-[#8B2A3E]/40 focus:border-[#8B2A3E] transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-widest text-[#4A0E1F]/70 mb-2 block">Tell us about your vision</label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#C9A96E]/40 bg-white focus:outline-none focus:ring-2 focus:ring-[#8B2A3E]/40 focus:border-[#8B2A3E] transition resize-none"
                    placeholder="Guest count, venue preferences, style, budget range..."
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    className="btn-shine inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#4A0E1F] to-[#6B1A2C] text-[#FBF7F2] text-sm font-semibold shadow-lg shadow-[#4A0E1F]/25 hover:shadow-xl transition"
                  >
                    <Send className="h-4 w-4" />
                    Send via WhatsApp
                  </button>
                  <a
                    href={waLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#4A0E1F]/30 text-[#4A0E1F] text-sm font-medium hover:bg-[#4A0E1F]/5 transition"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Quick Chat
                  </a>
                </div>
                <p className="text-xs text-[#4A0E1F]/50 pt-1">By submitting, you'll be redirected to WhatsApp with your enquiry pre-filled.</p>
              </form>
            </div>

            {/* Side panel */}
            <div className="lg:col-span-2 space-y-6">
              <div className="relative gradient-maroon rounded-3xl p-8 md:p-10 text-[#FBF7F2] overflow-hidden">
                <div className="absolute inset-0 gradient-radial-gold" />
                <div className="relative">
                  <div className="text-[#C9A96E] text-xs uppercase tracking-[0.4em] mb-3">— Prefer WhatsApp?</div>
                  <h3 className="font-serif text-3xl leading-tight">Chat with us in seconds.</h3>
                  <p className="mt-4 text-[#FBF7F2]/85 text-sm leading-relaxed">
                    Our planners are online and ready to help. Get instant answers, share inspiration, and book your consultation on WhatsApp.
                  </p>
                  <a
                    href={waLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shine mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#C9A96E] to-[#A88750] text-[#4A0E1F] text-sm font-semibold shadow-lg"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Open WhatsApp
                  </a>
                </div>
              </div>

              <div className="bg-[#FBF7F2] rounded-3xl p-8 border border-[#C9A96E]/25">
                <div className="text-[#8B2A3E] text-xs uppercase tracking-[0.4em] mb-3">— Follow us</div>
                <h3 className="font-serif text-2xl text-[#4A0E1F] mb-5">Behind the scenes</h3>
                <div className="flex gap-3">
                  <a href={site.social.instagram} className="h-12 w-12 rounded-full gradient-maroon flex items-center justify-center text-[#C9A96E] hover:scale-110 transition"><Instagram className="h-5 w-5" /></a>
                  <a href={site.social.facebook} className="h-12 w-12 rounded-full gradient-maroon flex items-center justify-center text-[#C9A96E] hover:scale-110 transition"><Facebook className="h-5 w-5" /></a>
                </div>
                <p className="mt-5 text-sm text-[#4A0E1F]/70">Follow along for real-time peeks into our latest events, mood boards, and moments.</p>
              </div>

              <div className="rounded-3xl overflow-hidden aspect-[4/3]">
                <img src={images.florals} alt="Florals" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* Map placeholder */}
        <section className="py-20 bg-[#FBF7F2]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="text-center mb-10">
              <div className="text-[#8B2A3E] text-xs uppercase tracking-[0.4em] mb-3">— Find Us</div>
              <h2 className="font-serif text-4xl md:text-5xl text-[#4A0E1F]">Our studio</h2>
              <p className="mt-3 text-[#4A0E1F]/70">{site.address}</p>
            </div>
            <div className="rounded-3xl overflow-hidden border border-[#C9A96E]/25 shadow-lg">
              <iframe
                title="Studio location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=72.80%2C18.90%2C72.90%2C19.00&amp;layer=mapnik"
                className="w-full h-[420px] border-0"
                loading="lazy"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
