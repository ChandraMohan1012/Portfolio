'use client'

import { useState, useEffect } from 'react'
import { Rocket, FileText, Mail } from 'lucide-react'

const ROLES = [
  'Prompt Engineer',
  'AI Developer',
  'Mobile App Developer',
  'Full Stack Developer',
  'Problem Solver'
]

const Hero = () => {
  const [currentRole, setCurrentRole] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const typeWriter = () => {
      const currentRoleText = ROLES[roleIndex]
      
      if (isDeleting) {
        setCurrentRole(currentRoleText.substring(0, charIndex - 1))
        setCharIndex(prev => prev - 1)
      } else {
        setCurrentRole(currentRoleText.substring(0, charIndex + 1))
        setCharIndex(prev => prev + 1)
      }
      
      if (!isDeleting && charIndex === currentRoleText.length) {
        setTimeout(() => setIsDeleting(true), 2000)
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % ROLES.length)
      }
    }

    const typingSpeed = isDeleting ? 80 : 120
    const timer = setTimeout(typeWriter, typingSpeed)

    return () => clearTimeout(timer)
  }, [charIndex, isDeleting, roleIndex])

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-black">
      {/* Subtle Background Accent */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-white/[0.03] rounded-full blur-[140px]" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Availability indicator */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-gray-300 text-sm font-medium">Available for new opportunities</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 tracking-tight">
          <span className="text-white">Hi, I&apos;m </span>
          <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
            Chandra Mohan
          </span>
        </h1>
        
        <div className="text-xl md:text-2xl lg:text-3xl mb-10 h-10 flex items-center justify-center">
          <span className="text-gray-400 mr-2">Specializing in</span>
          <span className="text-white font-semibold underline decoration-white/30 underline-offset-8">
            {currentRole}
          </span>
          <span className="border-r-2 border-white animate-pulse ml-1 inline-block h-6"></span>
        </div>
        
        <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
          <a
            href="#projects"
            className="focus-ring inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-black font-semibold rounded-2xl hover:bg-gray-200 transition-colors duration-200 shadow-lg shadow-white/5"
          >
            <Rocket className="w-5 h-5" />
            <span>Explore My Work</span>
          </a>
          <a
            href="/Chandru_Resume.pdf"
            download="Chandru_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white font-semibold rounded-2xl hover:bg-white/10 hover:border-white/40 transition-colors duration-200"
          >
            <FileText className="w-5 h-5" />
            <span>Resume</span>
          </a>
          <a
            href="#contact"
            className="focus-ring inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white font-semibold rounded-2xl hover:bg-white/10 hover:border-white/40 transition-colors duration-200"
          >
            <Mail className="w-5 h-5" />
            <span>Contact</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
