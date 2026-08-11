'use client'

import { useEffect, useRef, useState } from 'react'
import { Award, FlaskConical, Network, Brain, Cloud } from 'lucide-react'

const CERTIFICATIONS = [
  {
    title: 'Test Engineer',
    provider: 'Infosys Foundation / ICT Academy',
    description: 'Completed employability training in QA practices and automation.',
    icon: FlaskConical,
    gradient: 'from-white to-gray-300'
  },
  {
    title: 'Introduction to Internet of Things',
    provider: 'NPTEL',
    description: 'IoT fundamentals, sensor networks, and edge computing.',
    icon: Network,
    gradient: 'from-gray-200 to-white'
  },
  {
    title: 'Generative AI Landscape',
    provider: 'Wingspan',
    description: 'LLMs, prompt engineering, and AI application development.',
    icon: Brain,
    gradient: 'from-white to-gray-400'
  },
  {
    title: 'Cloud Computing',
    provider: 'NPTEL',
    description: 'Cloud service models (IaaS, PaaS, SaaS) and virtualization.',
    icon: Cloud,
    gradient: 'from-gray-300 to-white'
  }
]

const Certifications = () => {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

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

  return (
    <section 
      id="certifications" 
      className="py-16 relative overflow-hidden bg-black border-t border-white/5"
      ref={ref}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4 tracking-tight">
            My <span className="text-gray-400">Certifications</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Technical accreditations and specialized domain certifications.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert, index) => {
            const CertIcon = cert.icon
            return (
              <div
                key={index}
                className={`group relative transition-all duration-500 ${
                  isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ 
                  transitionDelay: isVisible ? `${200 + (index * 100)}ms` : '0ms' 
                }}
              >
                {/* Glow effect */}
                <div className={`absolute -inset-1 bg-gradient-to-r ${cert.gradient} rounded-2xl blur-lg opacity-0 group-hover:opacity-30 transition-all duration-500`}></div>
                
                <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/20 hover:-translate-y-2 transition-all duration-500 h-full">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${cert.gradient} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                      <CertIcon className="w-6 h-6 text-black" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white group-hover:text-gray-200 transition-all duration-300">
                        {cert.title}
                      </h3>
                      <p className="text-gray-400 text-sm font-medium">
                        {cert.provider}
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Certifications
