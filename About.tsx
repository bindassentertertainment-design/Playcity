'use client'

import { useEffect, useRef } from 'react'

const specialFeatures = [
  {
    icon: '🧩',
    title: 'Puzzle Mastery',
    description: 'Creating addictive tile-matching puzzle games that relax your mind and sharpen your brain',
  },
  {
    icon: '🎨',
    title: 'Colorful Themes',
    description: 'Delightful themes with colorful tiles, exciting power-ups, and thousands of fun levels',
  },
  {
    icon: '🎯',
    title: 'Daily Rewards',
    description: 'Engaging gameplay with daily rewards and relaxing sounds for the perfect unwinding experience',
  },
  {
    icon: '⭐',
    title: 'Quality Focus',
    description: 'High-quality graphics, smooth performance, and offline gameplay for seamless enjoyment',
  },
]

export default function About() {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const featureRefs = useRef<(HTMLDivElement | null)[]>([])
  const statRefs = useRef<(HTMLDivElement | null)[]>([]) // Ref for stats cards

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up-fast', 'opacity-100', 'translate-y-0')
            entry.target.classList.remove('opacity-0', 'translate-y-8')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    featureRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
      featureRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref)
      })
    }
  }, [])

  return (
    <section id="about" className="relative py-10 sm:py-12 md:py-16 lg:py-20 dark:bg-dark-bg bg-light-bg overflow-hidden" style={{ scrollMarginTop: '100px' }}>
      <div className="container relative z-10">
        {/* Header Section */}
          <div
            ref={sectionRef}
            className="max-w-4xl mx-auto text-center opacity-100 translate-y-0 transition-all duration-500 mb-16"
          >
          {/* Main Title */}
          <h2 className="font-display text-[clamp(2.5rem,6vw,4rem)] font-bold mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent">
            About PlayCity
          </h2>

          {/* Subtitle */}
          <p className="text-xl dark:text-text-secondary text-text-secondary-light mb-6 font-medium">
            A passionate game development studio creating addictive puzzle games
          </p>

          {/* Introduction Description */}
          <p className="text-lg dark:text-text-secondary text-text-secondary-light leading-relaxed mb-4 max-w-3xl mx-auto">
            At PlayCity, we specialize in creating delightful tile-matching puzzle games that relax your mind and sharpen your brain. Our games combine colorful themes, exciting power-ups, thousands of fun levels, and daily rewards to deliver engaging experiences.
          </p>
          <p className="text-lg dark:text-text-secondary text-text-secondary-light leading-relaxed max-w-3xl mx-auto">
            Perfect for unwinding with calm visuals and relaxing sounds. Match your joy with captivating puzzle adventures that keep you coming back for more.
          </p>
        </div>

        {/* What Makes Us Special Section */}
        <div className="max-w-6xl mx-auto mb-20">
          <h3 className="text-2xl md:text-3xl font-bold dark:text-text-primary text-text-primary-light text-center mb-12">
            What Makes Us Special
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {specialFeatures.map((feature, index) => (
              <div
                key={index}
                ref={(el: HTMLDivElement | null) => { featureRefs.current[index] = el }}
                className="group opacity-100 translate-y-0 transition-all duration-500 p-6 rounded-2xl backdrop-blur-md border relative overflow-hidden dark:bg-white/5 bg-gray-900/5 dark:border-white/10 border-gray-300/20"
                style={{
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                }}
                onMouseEnter={(e) => {
                  const isDark = document.documentElement.classList.contains('dark')
                  e.currentTarget.style.transform = 'translateY(-8px)'
                  e.currentTarget.style.borderColor = isDark ? 'rgba(0, 240, 255, 0.5)' : 'rgba(59, 130, 246, 0.5)'
                  e.currentTarget.style.boxShadow = isDark ? '0 12px 40px rgba(0, 240, 255, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)' : '0 12px 40px rgba(59, 130, 246, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
                  e.currentTarget.style.background = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.05)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.borderColor = ''
                  e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                  e.currentTarget.style.background = ''
                }}
              >
                {/* Hover Glow Effect */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle at center, rgba(0, 240, 255, 0.15) 0%, transparent 70%)',
                  }}
                ></div>
                
                {/* Shimmer Effect on Hover */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                  style={{
                    background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.1) 50%, transparent 100%)',
                    animation: 'shimmer 3s linear infinite',
                  }}
                ></div>
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="text-5xl mb-4 text-center transition-transform duration-300 group-hover:scale-110">{feature.icon}</div>
                  
                  {/* Title */}
                  <h4 className="text-xl font-semibold dark:text-text-primary text-text-primary-light mb-3 text-center transition-colors duration-300 dark:group-hover:text-primary-light group-hover:text-primary-light-mode">
                    {feature.title}
                  </h4>
                  
                  {/* Description */}
                  <p className="dark:text-text-secondary text-text-secondary-light text-sm leading-relaxed text-center transition-colors duration-300 group-hover:dark:text-text-primary group-hover:text-text-primary-light">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Our Mission Section */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-bold dark:text-text-primary text-text-primary-light text-center mb-8">
            Our Mission
          </h3>
          
          {/* Mission Statement */}
          <p className="text-lg dark:text-text-secondary text-text-secondary-light leading-relaxed text-center mb-12 max-w-3xl mx-auto">
            To create innovative, entertaining, and relaxing puzzle games that challenge minds while providing a calming escape. We are dedicated to building high-quality, offline-accessible games with smooth performance, delightful visuals, and engaging gameplay that players can enjoy anytime, anywhere.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div 
              className="group p-6 rounded-xl backdrop-blur-md border text-center relative overflow-hidden transition-all duration-300 dark:bg-white/5 bg-gray-900/5 dark:border-white/10 border-gray-300/20"
              style={{
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
              }}
              onMouseEnter={(e) => {
                const isDark = document.documentElement.classList.contains('dark')
                e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)'
                e.currentTarget.style.borderColor = isDark ? 'rgba(0, 240, 255, 0.5)' : 'rgba(59, 130, 246, 0.5)'
                e.currentTarget.style.boxShadow = isDark ? '0 12px 40px rgba(0, 240, 255, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)' : '0 12px 40px rgba(59, 130, 246, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
                e.currentTarget.style.background = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.05)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)'
                e.currentTarget.style.borderColor = ''
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                e.currentTarget.style.background = ''
              }}
            >
              {/* Hover Glow */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at center, rgba(0, 240, 255, 0.15) 0%, transparent 70%)',
                }}
              ></div>
              <div className="text-3xl mb-2 relative z-10 transition-transform duration-300 group-hover:scale-110">🎮</div>
              <div className="font-display text-3xl font-bold dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent mb-2 relative z-10">
                1+
              </div>
              <div className="dark:text-text-secondary text-text-secondary-light text-sm font-medium relative z-10 transition-colors duration-300 group-hover:dark:text-text-primary group-hover:text-text-primary-light">Games Launched</div>
            </div>
            
            <div 
              className="group p-6 rounded-xl backdrop-blur-md border text-center relative overflow-hidden transition-all duration-300 dark:bg-white/5 bg-gray-900/5 dark:border-white/10 border-gray-300/20"
              style={{
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
              }}
              onMouseEnter={(e) => {
                const isDark = document.documentElement.classList.contains('dark')
                e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)'
                e.currentTarget.style.borderColor = isDark ? 'rgba(0, 240, 255, 0.5)' : 'rgba(59, 130, 246, 0.5)'
                e.currentTarget.style.boxShadow = isDark ? '0 12px 40px rgba(0, 240, 255, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)' : '0 12px 40px rgba(59, 130, 246, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
                e.currentTarget.style.background = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.05)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)'
                e.currentTarget.style.borderColor = ''
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                e.currentTarget.style.background = ''
              }}
            >
              {/* Hover Glow */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at center, rgba(0, 240, 255, 0.15) 0%, transparent 70%)',
                }}
              ></div>
              <div className="text-3xl mb-2 relative z-10 transition-transform duration-300 group-hover:scale-110">📥</div>
              <div className="font-display text-3xl font-bold dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent mb-2 relative z-10">
                1K+
              </div>
              <div className="dark:text-text-secondary text-text-secondary-light text-sm font-medium relative z-10 transition-colors duration-300 group-hover:dark:text-text-primary group-hover:text-text-primary-light">Downloads</div>
            </div>
            
            <div 
              className="group p-6 rounded-xl backdrop-blur-md border text-center relative overflow-hidden transition-all duration-300 dark:bg-white/5 bg-gray-900/5 dark:border-white/10 border-gray-300/20"
              style={{
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
              }}
              onMouseEnter={(e) => {
                const isDark = document.documentElement.classList.contains('dark')
                e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)'
                e.currentTarget.style.borderColor = isDark ? 'rgba(0, 240, 255, 0.5)' : 'rgba(59, 130, 246, 0.5)'
                e.currentTarget.style.boxShadow = isDark ? '0 12px 40px rgba(0, 240, 255, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)' : '0 12px 40px rgba(59, 130, 246, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
                e.currentTarget.style.background = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.05)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)'
                e.currentTarget.style.borderColor = ''
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                e.currentTarget.style.background = ''
              }}
            >
              {/* Hover Glow */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at center, rgba(0, 240, 255, 0.15) 0%, transparent 70%)',
                }}
              ></div>
              <div className="text-3xl mb-2 relative z-10 transition-transform duration-300 group-hover:scale-110">⭐</div>
              <div className="font-display text-3xl font-bold dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent mb-2 relative z-10">
                4.1
              </div>
              <div className="dark:text-text-secondary text-text-secondary-light text-sm font-medium relative z-10 transition-colors duration-300 group-hover:dark:text-text-primary group-hover:text-text-primary-light">Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
