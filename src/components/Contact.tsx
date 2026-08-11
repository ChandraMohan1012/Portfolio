'use client'

import { useEffect, useRef, useState, FormEvent } from 'react'
import {
  Satellite,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Send,
  Linkedin,
  Github,
  Rocket,
  CheckCircle2,
  Loader2,
  Sparkles
} from 'lucide-react'

const CONTACT_INFO = [
  {
    icon: Mail,
    label: 'Email',
    value: 'chandruselvam1012@gmail.com',
    link: 'mailto:chandruselvam1012@gmail.com',
    gradient: 'from-white to-gray-300',
    description: 'Send me a message'
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 6369431485',
    link: 'tel:+916369431485',
    gradient: 'from-gray-200 to-white',
    description: 'Available for calls'
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Gobichettipalayam, Erode, Tamil Nadu, India',
    link: null,
    gradient: 'from-white to-gray-400',
    description: 'Based in India'
  }
]

const SOCIAL_LINKS = [
  {
    icon: Linkedin,
    url: 'https://www.linkedin.com/in/info-chandramohan/',
    title: 'LinkedIn',
    gradient: 'from-white to-gray-300'
  },
  {
    icon: Github,
    url: 'https://github.com/ChandraMohan1012',
    title: 'GitHub',
    gradient: 'from-gray-200 to-white'
  },
  {
    icon: Send,
    url: 'https://t.me/+916369431485',
    title: 'Telegram',
    gradient: 'from-white to-gray-400'
  }
]

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  const ref = useRef(null)

  // Form state
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus('error')
      setStatusMessage('Please fill in all required fields.')
      return
    }

    setFormStatus('submitting')

    // Simulate sending message or fallback to mailto opening
    setTimeout(() => {
      setFormStatus('success')
      setStatusMessage('Thank you! Your message has been prepared.')

      // Trigger mailto with formatted values
      const mailtoUrl = `mailto:chandruselvam1012@gmail.com?subject=${encodeURIComponent(
        formData.subject || `Portfolio Inquiry from ${formData.name}`
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`

      window.open(mailtoUrl, '_blank')
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 1000)
  }

  return (
    <section 
      id="contact" 
      className="py-24 relative overflow-hidden bg-black border-t border-white/5"
      ref={ref}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4 tracking-tight">
            Get In <span className="text-gray-400">Touch</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Ready to collaborate or discuss an engineering opportunity? Send a direct inquiry below.
          </p>
        </div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left side - Interactive Contact Form */}
          <div className={`transition-all duration-700 overflow-hidden ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
          }`} style={{ transitionDelay: '200ms' }}>
            <div className="relative">
              <div className="relative bg-white/[0.03] rounded-3xl p-8 md:p-10 border border-white/10 overflow-hidden">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                    <Sparkles className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold text-white">Send a Direct Message</h3>
                    <p className="text-gray-400 text-xs">Direct response within 24 hours</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-gray-400 uppercase mb-2">Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="focus-ring w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-gray-400 uppercase mb-2">Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="focus-ring w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-400 uppercase mb-2">Subject</label>
                    <input
                      type="text"
                      placeholder="Project opportunity / Inquiry"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="focus-ring w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-400 uppercase mb-2">Message *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell me about your project or idea..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="focus-ring w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 transition-colors resize-none"
                    />
                  </div>

                  {statusMessage && (
                    <div className={`p-4 rounded-xl text-sm flex items-center gap-2 ${
                      formStatus === 'error' ? 'bg-red-500/10 border border-red-500/20 text-red-400' : 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                    }`}>
                      {formStatus === 'error' ? <Satellite className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                      <span>{statusMessage}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={formStatus === 'submitting'}
                    className="focus-ring w-full group/btn relative flex items-center justify-center gap-3 px-8 py-4 bg-white text-black font-semibold rounded-xl hover:bg-gray-200 transition-colors disabled:opacity-50 shadow-lg shadow-white/5"
                  >
                    {formStatus === 'submitting' ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Send Message</span>
                        <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>

                {/* Status indicator */}
                <div className="mt-6 flex items-center gap-3 text-gray-400">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                  </span>
                  <span className="text-xs">Available for hiring & freelance opportunities</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Contact details & cards */}
          <div className="space-y-6">
            <div className="space-y-4">
              {CONTACT_INFO.map((info, index) => {
                const InfoIcon = info.icon
                return (
                  <div
                    key={index}
                    className={`group relative transition-all duration-500 overflow-hidden ${
                      isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                    }`}
                    style={{ transitionDelay: `${(index + 2) * 150}ms` }}
                    onMouseEnter={() => setHoveredCard(index)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <div className={`absolute hidden sm:block -inset-1 bg-gradient-to-r ${info.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-all duration-500`}></div>
                    
                    <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 flex items-center gap-5">
                      <div className={`w-14 h-14 bg-gradient-to-br ${info.gradient} rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                        <InfoIcon className="w-6 h-6 text-black" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-gray-500 text-sm font-medium">{info.label}</span>
                          <span className="text-xs text-gray-600">• {info.description}</span>
                        </div>
                        {info.link ? (
                          <a
                            href={info.link}
                            className="text-white font-semibold hover:text-gray-300 transition-colors duration-300 truncate block"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-white font-semibold truncate">{info.value}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Social links */}
            <div className={`p-8 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 text-center transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`} style={{ transitionDelay: '700ms' }}>
              <p className="text-gray-400 mb-6 text-xs font-mono uppercase tracking-widest">Connect Across Networks</p>
              
              <div className="flex justify-center gap-4">
                {SOCIAL_LINKS.map((social, index) => {
                  const SocialIcon = social.icon
                  return (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative"
                      title={social.title}
                    >
                      <div className={`absolute -inset-1 bg-gradient-to-r ${social.gradient} rounded-2xl blur opacity-0 group-hover:opacity-50 transition-opacity duration-500`}></div>
                      
                      <div className="relative w-14 h-14 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center justify-center text-gray-400 transition-all duration-300 hover:text-white hover:border-white/20 hover:-translate-y-1">
                        <SocialIcon className="w-6 h-6" />
                      </div>
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom decorative element */}
        <div className={`mt-20 flex items-center justify-center gap-6 transition-all duration-700 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`} style={{ transitionDelay: '900ms' }}>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
          <div className="flex items-center gap-3 px-6 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full">
            <Rocket className="w-4 h-4 text-white" />
            <span className="text-gray-400 text-sm">Ready for new opportunities</span>
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
        </div>
      </div>
    </section>
  )
}

export default Contact
