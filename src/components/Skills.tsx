'use client'

import { useEffect, useRef, useState } from 'react'
import { Wrench, Code2, Cpu, Brain, Bot, Clock, CheckCircle2, Infinity as InfinityIcon } from 'lucide-react'

const SKILL_CATEGORIES = [
  {
    title: 'Programming & Development',
    icon: Code2,
    gradient: 'from-white via-gray-200 to-gray-400',
    orb: 'bg-white',
    skills: ['Python', 'SQL', 'Flutter', 'Hive', 'Supabase', 'Dart']
  },
  {
    title: 'Tools & Platforms',
    icon: Cpu,
    gradient: 'from-gray-200 via-white to-gray-300',
    orb: 'bg-gray-200',
    skills: ['VS Code', 'Google Colab', 'GitHub', 'Canva', 'Flask', 'CLI Tools']
  },
  {
    title: 'AI & Generative AI',
    icon: Brain,
    gradient: 'from-white via-gray-300 to-gray-400',
    orb: 'bg-gray-100',
    skills: ['NLP', 'Generative AI', 'Sentiment Analysis', 'Model Fine-tuning', 'LLM Optimization']
  },
  {
    title: 'Prompt Engineering',
    icon: Bot,
    gradient: 'from-gray-300 via-white to-gray-200',
    orb: 'bg-gray-300',
    skills: ['Prompt Optimization', 'Structured Reasoning', 'AI Code Generation', 'AI Debugging', 'Self-Correction']
  }
]

const STATS = [
  { value: '20+', label: 'Technologies', icon: Code2 },
  { value: '3+', label: 'Years Exploring', icon: Clock },
  { value: '10+', label: 'Projects Complete', icon: CheckCircle2 },
  { value: '∞', label: 'Curiosity', icon: InfinityIcon }
]

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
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
      id="skills" 
      className="py-16 relative overflow-hidden bg-black border-t border-white/5"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4 tracking-tight">
            Skills & <span className="text-gray-400">Technologies</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Languages, platforms, and frameworks powering full-stack AI and mobile software development.
          </p>
        </div>
        
        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category, index) => {
            const CategoryIcon = category.icon
            return (
              <div
                key={index}
                className={`relative transition-all duration-700 ${
                  isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-12'
                }`}
                style={{ 
                  transitionDelay: isVisible ? `${index * 120}ms` : '0ms' 
                }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="bg-white/[0.03] rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 h-full">
                  
                  {/* Card header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
                      <CategoryIcon className="w-6 h-6 text-black" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {category.title}
                      </h3>
                      <p className="text-gray-400 text-xs">{category.skills.length} core competencies</p>
                    </div>
                  </div>
                  
                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-white/5 text-gray-300 border border-white/10 hover:border-white/30 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom stats */}
        <div className={`mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`} style={{ transitionDelay: isVisible ? '600ms' : '0ms' }}>
          {STATS.map((stat, index) => {
            const StatIcon = stat.icon
            return (
              <div 
                key={index}
                className="text-center p-5 bg-white/[0.02] rounded-xl border border-white/5"
              >
                <StatIcon className="w-5 h-5 text-gray-400 mb-2 mx-auto" />
                <div className="text-2xl md:text-3xl font-display font-bold text-white mb-1">{stat.value}</div>
                <div className="text-gray-400 text-xs">{stat.label}</div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills
