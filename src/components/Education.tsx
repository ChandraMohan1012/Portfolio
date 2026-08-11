'use client'

import { useEffect, useRef, useState } from 'react'
import { GraduationCap, Building2, MapPin, Calendar, Star, BookOpen } from 'lucide-react'

const COURSES = [
  'Data Structures & Algorithms',
  'Database Management Systems',
  'Computer Networks',
  'Operating Systems',
  'Machine Learning',
  'Software Engineering',
  'Object-Oriented Programming',
  'Web Technologies'
]

const Education = () => {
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
      id="education" 
      className="py-20 relative overflow-hidden bg-black border-t border-white/5"
      ref={ref}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4 tracking-tight">
            My <span className="text-gray-400">Education</span>
          </h2>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className={`group relative transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-white via-gray-200 to-gray-400 rounded-3xl blur-xl opacity-0 group-hover:opacity-10 transition-all duration-500"></div>
            
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:border-white/20 transition-all duration-500">
              {/* Header with gradient */}
              <div className="p-8 bg-gradient-to-r from-white/5 via-gray-200/5 to-white/5">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-white to-gray-300 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500">
                      <Building2 className="w-7 h-7 text-black" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-gray-200 transition-all duration-300">
                        Bachelor of Engineering - Computer Science
                      </h3>
                      <p className="text-gray-400 text-lg flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-white shrink-0" />
                        Velalar College of Engineering and Technology, Erode
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="px-4 py-2 bg-white/10 border border-white/20 text-white font-medium rounded-full flex items-center gap-2 whitespace-nowrap">
                      <Calendar className="w-4 h-4" />
                      2022 - 2026
                    </span>
                    <span className="px-4 py-2 bg-white/5 border border-white/10 text-gray-300 font-medium rounded-full flex items-center gap-2 whitespace-nowrap text-sm">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      CGPA: 8.11
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="p-8">
                <h4 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-white" />
                  Relevant Coursework
                </h4>
                <div className="flex flex-wrap gap-3">
                  {COURSES.map((course, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/5 text-gray-300 text-sm rounded-xl hover:bg-white/10 hover:border-white/20 hover:text-white transition-all duration-300 cursor-default"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
