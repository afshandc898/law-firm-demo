import { useState } from 'react'
import { motion } from 'framer-motion'
import { Globe, Users, Home, Briefcase, ArrowRight, Check } from 'lucide-react'

const services = [
  { icon: Globe, title: 'Web Development', description: 'Professional websites for law firms. Build trust and credibility with potential clients online.', price: 'From $500', features: ['Professional design', 'Mobile-friendly', 'SEO optimized', 'Contact forms', 'Fast delivery'], cta: 'See Packages', color: 'from-blue-800 to-blue-700', bgColor: 'bg-blue-50' },
  { icon: Users, title: 'Family Law', description: 'Compassionate legal support for divorce, custody, property settlements, and family disputes.', price: 'Fixed fees available', features: ['Divorce & separation', 'Child custody', 'Property settlements', 'Spousal maintenance', 'Mediation'], cta: 'Learn More', color: 'from-blue-700 to-blue-600', bgColor: 'bg-blue-50' },
  { icon: Home, title: 'Property Law', description: 'Expert guidance for property transactions, conveyancing, leases, and property disputes.', price: 'Fixed fees available', features: ['Conveyancing', 'Commercial leases', 'Property disputes', 'Strata matters', 'Contract review'], cta: 'Learn More', color: 'from-slate-700 to-blue-700', bgColor: 'bg-slate-50' },
  { icon: Briefcase, title: 'Commercial Law', description: 'Business legal services including contracts, disputes, employment, and corporate matters.', price: 'Fixed fees available', features: ['Contract drafting', 'Business disputes', 'Employment law', 'Debt recovery', 'Compliance'], cta: 'Learn More', color: 'from-blue-600 to-blue-500', bgColor: 'bg-blue-50' },
]

const Services = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const scrollToPricing = () => document.querySelector('#pricing')?.scrollIntoView({ behavior: 'smooth' })
  const scrollToContact = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="services" className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-slate-50 to-white" />
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-100/50 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-block px-4 py-2 bg-blue-100 text-blue-800 text-sm font-semibold rounded-full mb-4">Our Services</motion.span>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">Comprehensive <span className="text-gradient">Legal Services</span></motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-lg text-slate-600">From web development to complex litigation, we provide professional legal and digital services.</motion.p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div key={service.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} onMouseEnter={() => setHoveredIndex(index)} onMouseLeave={() => setHoveredIndex(null)} className={`relative group bg-white rounded-3xl p-8 border-2 transition-all duration-500 ${hoveredIndex === index ? 'border-blue-800 shadow-2xl shadow-blue-500/10 scale-[1.02]' : 'border-slate-100 shadow-xl shadow-slate-200/50'}`}>
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}><service.icon className="w-8 h-8 text-white" /></div>
              <h3 className="text-2xl font-bold text-blue-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 mb-6">{service.description}</p>
              <div className="mb-6"><span className="text-3xl font-bold text-blue-700">{service.price}</span></div>
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, i) => (<li key={i} className="flex items-center gap-3 text-sm text-slate-600"><div className={`w-5 h-5 rounded-full bg-gradient-to-br ${service.color} flex items-center justify-center flex-shrink-0`}><Check className="w-3 h-3 text-white" /></div>{feature}</li>))}
              </ul>
              <button onClick={service.title === 'Web Development' ? scrollToPricing : scrollToContact} className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 group/btn ${hoveredIndex === index ? 'bg-gradient-to-r from-blue-800 to-blue-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>{service.cta}<ArrowRight className={`w-5 h-5 transition-transform duration-300 ${hoveredIndex === index ? 'translate-x-1' : ''}`} /></button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
export default Services