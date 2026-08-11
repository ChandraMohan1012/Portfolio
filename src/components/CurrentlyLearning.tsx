'use client'

import { useEffect, useRef, useState } from 'react'
import { Loader2, Container, Cloud, Brain, Code2 } from 'lucide-react'

const LEARNING_ITEMS = [
  {
    icon: Container,
    title: 'Docker & Containerization',
    description: 'Learning containerization and DevOps practices for scalable application deployment',
    gradient: 'from-white to-gray-300',
    progress: 65
  },
  {
    icon: Cloud,
    title: 'Cloud Computing (AWS)',
    description: 'Exploring cloud services and infrastructure for modern application development',
    gradient: 'from-gray-200 to-white',
    progress: 45
  },
  {
    icon: Brain,
    title: 'Advanced AI/ML',
    description: 'Diving deeper into transformer models, computer vision, and reinforcement learning',
    gradient: 'from-white to-gray-400',
    progress: 70
  },
  {
    icon: Code2,
    title: 'React & Node.js',
    description: 'Expanding web development skills with modern JavaScript frameworks',
    gradient: 'from-gray-300 to-white',
    progress: 55
  }
]

const CurrentlyLearning = () => {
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
      id="learning" 
      className="py-16 relative overflow-hidden bg-black border-t border-white/5"
      ref={ref}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4 tracking-tight">
            Currently <span className="text-gray-400">Learning</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Technical domains and methodologies actively being explored.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {LEARNING_ITEMS.map((item, index) => {
            const ItemIcon = item.icon
            return (
              <div
                key={index}
                className={`group relative transition-all duration-500 ${
                  isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ 
                  transitionDelay: isVisible ? `${200 + (index * 150)}ms` : '0ms' 
                }}
              >
                {/* Glow effect */}
                <div className={`absolute -inset-1 bg-gradient-to-r ${item.gradient} rounded-2xl blur-lg opacity-0 group-hover:opacity-30 transition-all duration-500`}></div>
                
                <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-center hover:border-white/20 hover:-translate-y-2 transition-all duration-500 h-full flex flex-col">
                  {/* Icon */}
                  <div className={`w-16 h-16 mx-auto mb-5 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                    <ItemIcon className="w-7 h-7 text-black" />
                  </div>
                  
                  <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-gray-200 transition-all duration-300">
                    {item.title}
                  </h3>
                  
                  <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">
                    {item.description}
                  </p>
                  
                  {/* Progress bar */}
                  <div className="mt-auto">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs text-gray-500">Progress</span>
                      <span className="text-xs text-white font-medium">{item.progress}%</span>
                    </div>
                    <div className="h-1.5 bg-black/50 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${item.gradient} rounded-full transition-all duration-1000 ease-out`}
                        style={{ 
                          width: isVisible ? `${item.progress}%` : '0%',
                          transitionDelay: `${400 + (index * 150)}ms`
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default CurrentlyLearning
