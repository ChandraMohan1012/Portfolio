'use client'

import { useEffect, useRef, useState } from 'react'
import { User, Brain, Smartphone, Code2, Rocket, Target, Database, Briefcase } from 'lucide-react'

const HIGHLIGHTS = [
  { icon: Brain, label: 'AI/ML Expert', value: 'Deep Learning' },
  { icon: Smartphone, label: 'Mobile Dev', value: 'Flutter' },
  { icon: Code2, label: 'Languages', value: 'Python, Dart' },
  { icon: Rocket, label: 'Projects', value: '10+ Shipped' },
]

const About = () => {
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
      id="about" 
      className="py-20 relative overflow-hidden bg-black border-t border-white/5"
      ref={ref}
    >
      {/* Background accent */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] bg-white/[0.02] rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4 tracking-tight">
            About <span className="text-gray-400">Me</span>
          </h2>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Profile visual */}
          <div className={`relative transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
          }`} style={{ transitionDelay: '200ms' }}>
            <div className="relative flex justify-center">
              
              {/* Main avatar */}
              <div className="relative group">
                <div className="relative w-72 h-72 bg-gradient-to-br from-white via-gray-200 to-gray-400 rounded-2xl flex items-center justify-center overflow-hidden shadow-2xl">
                  <span className="text-8xl font-display font-bold text-black/90">CM</span>
                </div>
              </div>

              {/* Badges */}
              <div className="absolute -top-4 -right-4 w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-lg">
                <Code2 className="w-7 h-7 text-black" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-14 h-14 bg-gray-200 rounded-xl flex items-center justify-center shadow-lg">
                <Brain className="w-7 h-7 text-black" />
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-12">
              {HIGHLIGHTS.map((item, index) => {
                const IconComponent = item.icon
                return (
                  <div 
                    key={index}
                    className="flex flex-col items-center p-3.5 bg-white/5 rounded-xl border border-white/10"
                  >
                    <IconComponent className="w-5 h-5 text-white mb-1.5" />
                    <span className="text-white font-semibold text-xs text-center">{item.value}</span>
                    <span className="text-gray-400 text-[11px] text-center">{item.label}</span>
                  </div>
                )
              })}
            </div>
          </div>
          
          {/* Right side - Content */}
          <div className={`space-y-6 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
          }`} style={{ transitionDelay: '400ms' }}>
            <div className="space-y-4">
              <div className="p-6 bg-white/[0.03] rounded-2xl border border-white/10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center">
                    <Target className="w-5 h-5 text-black" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Focus & Specialization</h3>
                </div>
                <p className="text-gray-400 leading-relaxed text-sm">
                  I&apos;m a <span className="text-white font-semibold">Prompt Engineer and AI Developer</span> navigating Python, NLP, Generative AI, and AI-assisted application development. I specialize in crafting structured prompts, optimizing LLM reasoning, and deploying data-driven applications.
                </p>
              </div>

              <div className="p-6 bg-white/[0.03] rounded-2xl border border-white/10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center">
                    <Database className="w-5 h-5 text-black" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Technical Background</h3>
                </div>
                <p className="text-gray-400 leading-relaxed text-sm">
                  I&apos;ve developed real-world systems in agriculture, retail billing, and trading analytics. My stack spans Python, SQL, and Flutter with Hive and Supabase. Solid experience with NLP, sentiment analysis, and model fine-tuning.
                </p>
              </div>

              <div className="p-6 bg-white/[0.03] rounded-2xl border border-white/10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-black" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Industry Experience</h3>
                </div>
                <p className="text-gray-400 leading-relaxed text-sm">
                  Developer experience at <span className="text-white font-medium">Crescent Moon Consulting Services</span>, <span className="text-white font-medium">ScableIndia Pvt. Ltd.</span>, and <span className="text-white font-medium">GU DataLogic</span> as a Generative AI Intern focusing on AI product engineering and automated workflows.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
