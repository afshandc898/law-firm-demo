import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Code, Globe, Scale, Phone, BookOpen, Shield, Clock, CheckCircle, Award } from 'lucide-react'

function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  useEffect(() => { window.addEventListener('scroll', () => setIsScrolled(window.scrollY > 50), { passive: true }) }, [])
  return (
    <>
      <div className="demo-banner">✨ Demo by CrateWeb — Get Your Website <a href="https://crateweb.com.au">→</a></div>
      <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} className={`fixed top-[40px] left-0 right-0 z-50 transition-all ${isScrolled ? 'bg-[#1E293B] shadow-lg py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="flex items-center gap-2"><Code className="w-8 h-8 text-[#D4AF37]" /><span className="font-bold text-xl text-white">CrateWeb</span></a>
          <div className="hidden md:flex items-center gap-8">
            {['Services', 'Pricing', 'Contact'].map((item) => (<button key={item} onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })} className="text-white/80 hover:text-[#D4AF37] font-medium">{item}</button>))}
            <a href="tel:1800123456" className="bg-[#D4AF37] text-[#1E293B] px-6 py-2.5 rounded font-semibold">Free Quote</a>
          </div>
        </div>
      </motion.nav>
    </>
  )
}

function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-32 pb-20 bg-gradient-to-br from-[#1E293B] via-[#374151] to-[#111827]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/20 text-[#D4AF37] px-4 py-2 rounded-full text-sm font-semibold mb-6"><Scale className="w-4 h-4" /> Websites for Law Firms</div>
          <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">Professional Websites for <span className="text-[#D4AF37]">Law Firms</span></h1>
          <p className="text-lg text-white/80 mb-8">Establish credibility and attract clients with a sophisticated website. Built for trust, SEO-optimized, and designed to convert visitors into consultations.</p>
          <div className="flex flex-wrap gap-4">
            <a href="tel:1800123456" className="bg-[#D4AF37] text-[#1E293B] px-8 py-4 rounded font-semibold text-lg">Get Free Quote</a>
            <button onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 border-2 border-white/30 text-white rounded font-semibold hover:bg-white/10">View Pricing</button>
          </div>
          <div className="flex gap-8 mt-8 text-white/60 text-sm">
            <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#D4AF37]" /> Client Portal Ready</div>
            <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#D4AF37]" /> SEO for Lawyers</div>
            <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[#D4AF37]" /> Secure & Fast</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Services() {
  const services = [
    { icon: Scale, title: 'Professional Design', desc: 'Sophisticated layouts that convey trust and authority' },
    { icon: BookOpen, title: 'Practice Areas', desc: 'Dedicated pages for each area of law' },
    { icon: Shield, title: 'Secure Hosting', desc: 'SSL encryption and secure contact forms' },
    { icon: Clock, title: 'Appointment Booking', desc: 'Online consultation scheduling' },
  ]
  return (
    <section id="services" className="py-24 bg-[#FAFAF9]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16"><span className="text-[#7C2D12] font-semibold">WEBSITES FOR LAWYERS</span><h2 className="text-4xl font-bold text-[#1E293B] mt-4">Built for Legal Practices</h2></div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div key={service.title} className="bg-white rounded-lg p-6 shadow-lg border-t-4 border-[#D4AF37]" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div className="w-14 h-14 bg-[#1E293B]/10 rounded-xl flex items-center justify-center mb-4"><service.icon className="w-7 h-7 text-[#1E293B]" /></div>
              <h3 className="text-xl font-bold text-[#1E293B] mb-2">{service.title}</h3>
              <p className="text-[#6B7280]">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Pricing() {
  const plans = [
    { name: 'Solo', price: '$800', features: ['3-page site', 'Professional design', 'Contact form', 'Google Maps', 'Mobile responsive'] },
    { name: 'Practice', price: '$1,800', popular: true, features: ['Up to 8 pages', 'Practice area pages', 'Team profiles', 'Blog setup', 'SEO optimization', '6 months support'] },
    { name: 'Firm', price: '$3,200', features: ['Unlimited pages', 'Client portal integration', 'Case studies', 'Resource library', 'Speed optimization', '12 months support'] },
  ]
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16"><span className="text-[#7C2D12] font-semibold">LAW FIRM WEBSITES</span><h2 className="text-4xl font-bold text-[#1E293B] mt-4">Pricing Packages</h2></div>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div key={plan.name} className={`rounded-lg p-8 ${plan.popular ? 'bg-[#1E293B] text-white' : 'bg-[#FAFAF9] border border-gray-200'}`} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              {plan.popular && <span className="bg-[#D4AF37] text-[#1E293B] text-xs font-bold px-3 py-1 rounded-full">POPULAR</span>}
              <h3 className={`text-xl font-bold mt-4 ${plan.popular ? '' : 'text-[#1E293B]'}`}>{plan.name}</h3>
              <p className={`text-4xl font-bold mt-2 ${plan.popular ? '' : 'text-[#1E293B]'}`}>{plan.price}</p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (<li key={f} className="flex items-center gap-2"><CheckCircle className={`w-5 h-5 ${plan.popular ? 'text-[#D4AF37]' : 'text-[#1E293B]'}`} /> <span className={plan.popular ? '' : 'text-[#6B7280]'}>{f}</span></li>))}
              </ul>
              <button className={`w-full mt-8 py-3 rounded font-semibold ${plan.popular ? 'bg-[#D4AF37] text-[#1E293B]' : 'bg-[#1E293B] text-white'}`}>Get Started</button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  return (
    <section id="contact" className="py-24 bg-[#1E293B]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="text-white">
            <h2 className="text-4xl font-bold mb-6">Elevate Your Practice</h2>
            <p className="text-white/80 mb-8">A professional website that builds trust and attracts clients.</p>
            <div className="flex items-center gap-4"><Phone className="w-6 h-6 text-[#D4AF37]" /><div><p className="text-white/60 text-sm">Call us</p><p className="text-xl font-bold">1800 123 456</p></div></div>
          </div>
          <div className="bg-white rounded-lg p-8">
            {submitted ? <div className="text-center py-12"><CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" /><h3 className="text-2xl font-bold text-[#1E293B]">Request Sent!</h3></div> : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="space-y-4">
                <input type="text" placeholder="Firm Name" className="w-full px-4 py-3 border rounded" required />
                <input type="text" placeholder="Your Name" className="w-full px-4 py-3 border rounded" required />
                <input type="tel" placeholder="Phone" className="w-full px-4 py-3 border rounded" required />
                <button type="submit" className="w-full py-4 bg-[#7C2D12] text-white rounded font-semibold">Get Free Quote</button>
                <p className="text-xs text-center text-gray-400">Demo form — routes to hello@crateweb.com.au</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main><Hero /><Services /><Pricing /><Contact /></main>
      <footer className="bg-[#111827] text-white py-8 text-center">
        <p>© 2024 CrateWeb — Websites for Law Firms</p>
      </footer>
    </div>
  )
}

export default App