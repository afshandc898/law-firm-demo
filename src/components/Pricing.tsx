import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Star, ArrowRight, HelpCircle } from 'lucide-react'

const webPackages = [
  { name: 'Starter', price: '$500', description: 'Professional web presence for solo practitioners', features: ['Up to 3 pages', 'Mobile-friendly', 'Contact form', 'Basic SEO', '1 week delivery'], popular: false, cta: 'Get Started' },
  { name: 'Professional', price: '$1,000', description: 'Full website for established law firms', features: ['Up to 5 pages', 'Practice areas', 'Team profiles', 'Blog setup', 'Google Analytics', '2 weeks delivery'], popular: true, cta: 'Most Popular' },
  { name: 'Premium', price: '$1,500', description: 'Comprehensive site for growing firms', features: ['Up to 8 pages', 'Case studies', 'Testimonials', 'Booking integration', 'Advanced SEO', '3 weeks delivery'], popular: false, cta: 'Go Premium' },
]

const faqItems = [
  { question: 'Do you specialize in legal websites?', answer: 'Yes, we understand the unique needs of law firms including compliance requirements, professional tone, and client confidentiality considerations.' },
  { question: 'Can I update the website myself?', answer: 'Yes, we build on user-friendly platforms that allow you to easily update content, add blog posts, and manage your site.' },
  { question: 'What about ongoing maintenance?', answer: 'We offer monthly maintenance packages starting at $49/month including hosting, security updates, and content changes.' },
]

const Pricing = () => {
  const scrollToContact = () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  return (
    <section id="pricing" className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-50/50 to-transparent" />
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.span initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-block px-4 py-2 bg-blue-100 text-blue-800 text-sm font-semibold rounded-full mb-4">Web Development</motion.span>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">Professional <span className="text-gradient">Websites</span> for Law Firms</motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-lg text-slate-600">Establish credibility and attract new clients with a professional web presence.</motion.p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {webPackages.map((pkg, index) => (
            <motion.div key={pkg.name} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className={`relative rounded-3xl p-8 transition-all duration-500 ${pkg.popular ? 'bg-gradient-to-br from-blue-800 to-blue-700 text-white shadow-2xl shadow-blue-500/30 scale-105 z-10' : 'bg-white border-2 border-slate-100 shadow-xl shadow-slate-200/50 hover:border-blue-200'}`}>
              {pkg.popular && <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-amber-400 to-amber-500 text-white text-sm font-bold rounded-full flex items-center gap-1"><Star className="w-4 h-4 fill-current" />Most Popular</div>}
              <h3 className={`text-xl font-bold mb-2 ${pkg.popular ? 'text-white' : 'text-blue-900'}`}>{pkg.name}</h3>
              <p className={`text-sm mb-6 ${pkg.popular ? 'text-blue-100' : 'text-slate-500'}`}>{pkg.description}</p>
              <div className="mb-8"><span className={`text-5xl font-bold ${pkg.popular ? 'text-white' : 'text-blue-900'}`}>{pkg.price}</span><span className={`text-sm ${pkg.popular ? 'text-blue-100' : 'text-slate-400'}`}> one-time</span></div>
              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature, i) => (<li key={i} className="flex items-start gap-3"><div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${pkg.popular ? 'bg-white/20' : 'bg-blue-100'}`}><Check className={`w-3 h-3 ${pkg.popular ? 'text-white' : 'text-blue-600'}`} /></div><span className={`text-sm ${pkg.popular ? 'text-blue-50' : 'text-slate-600'}`}>{feature}</span></li>))}
              </ul>
              <button onClick={scrollToContact} className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${pkg.popular ? 'bg-white text-blue-800 hover:bg-blue-50' : 'bg-gradient-to-r from-blue-800 to-blue-700 text-white hover:shadow-lg'}`}>{pkg.cta}<ArrowRight className="w-5 h-5" /></button>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-20 max-w-3xl mx-auto">
          <div className="text-center mb-8"><h3 className="text-2xl font-bold text-blue-900">Frequently Asked Questions</h3></div>
          <div className="space-y-4">{faqItems.map((item, index) => (<div key={index} className="bg-blue-50 rounded-xl p-5 border border-blue-100"><h4 className="font-semibold text-blue-900 mb-2">{item.question}</h4><p className="text-sm text-slate-600">{item.answer}</p></div>))}</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-slate-50 rounded-full text-sm text-slate-600"><HelpCircle className="w-4 h-4" /><span>Questions? </span><button onClick={scrollToContact} className="font-semibold text-blue-800 hover:underline">Contact us</button></div>
        </motion.div>
      </div>
    </section>
  )
}
export default Pricing