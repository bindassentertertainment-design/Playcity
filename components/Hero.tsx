'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    // Auto-play video when component mounts
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Auto-play might fail on some browsers, handle silently
      })
    }
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-[80px] dark:bg-dark-bg bg-light-bg">

        <div className="container relative z-10 py-10 sm:py-12 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center lg:items-start">
            {/* Left Side - Hero Content */}
            <div className="text-center sm:text-left z-10 animate-fade-in-up pt-0 px-4 sm:px-0 relative">
            <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold mb-4 leading-tight relative">
              <span className="block text-[0.5em] font-normal dark:text-text-secondary text-text-secondary-light mb-2">
                Welcome to
              </span>
              <span className="block dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent relative animate-gradient-shift">
                PlayCity
                {/* Professional Text Glow */}
                <span 
                  className="absolute inset-0 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent opacity-30 -z-10"
                  style={{ filter: 'blur(15px)' }}
                >
                  PlayCity
                </span>
              </span>
            </h1>
            <p className="text-[clamp(1.2rem,2.5vw,1.6rem)] dark:text-primary-light text-primary-light-mode mb-4 font-medium">
              Match Your Joy
            </p>
            <p className="text-[clamp(1rem,1.8vw,1.2rem)] dark:text-text-secondary text-text-secondary-light mb-4 font-medium">
              with captivating puzzle adventures
            </p>
            <p className="text-[clamp(1rem,1.8vw,1.2rem)] dark:text-text-secondary text-text-secondary-light mb-8 max-w-xl leading-relaxed">
              Welcome to the world of PlayCity! We create delightful, innovative, and engaging games that ignite creativity and bring endless fun to players around the globe.
            </p>
            
            {/* Call to Action Buttons */}
            <div className="flex flex-wrap justify-center sm:justify-start gap-3 sm:gap-4 mb-6 sm:mb-8">
              <Link
                href="#games"
                onClick={(e) => {
                  e.preventDefault()
                  const element = document.getElementById('games')
                  if (element) {
                    const navbarHeight = 80
                    const elementPosition = element.getBoundingClientRect().top
                    const offsetPosition = elementPosition + window.pageYOffset - navbarHeight

                    window.scrollTo({
                      top: offsetPosition,
                      behavior: 'smooth'
                    })
                  }
                }}
                className="group relative px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-base text-white overflow-visible transition-all duration-300 hover:scale-[1.02]"
                style={{
                  background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.9) 0%, rgba(0, 180, 220, 0.9) 50%, rgba(255, 0, 255, 0.85) 100%)',
                  boxShadow: '0 4px 15px rgba(0, 240, 255, 0.3)',
                }}
              >
                <span className="relative z-10">Explore Games</span>
                
                {/* Subtle Animated Shadow on Hover */}
                <div 
                  className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none -z-10"
                  style={{
                    background: 'radial-gradient(circle, rgba(0, 240, 255, 0.4) 0%, rgba(255, 0, 255, 0.3) 50%, transparent 70%)',
                    transform: 'scale(1.3)',
                    filter: 'blur(15px)',
                  }}
                ></div>
              </Link>
              <Link
                href="#about"
                onClick={(e) => {
                  e.preventDefault()
                  const element = document.getElementById('about')
                  if (element) {
                    const navbarHeight = 80
                    const elementPosition = element.getBoundingClientRect().top
                    const offsetPosition = elementPosition + window.pageYOffset - navbarHeight

                    window.scrollTo({
                      top: offsetPosition,
                      behavior: 'smooth'
                    })
                  }
                }}
                className="group relative px-6 sm:px-8 py-3 sm:py-4 border-2 dark:border-primary/50 border-primary-light-mode/50 rounded-full font-semibold text-sm sm:text-base dark:text-primary-light text-primary-light-mode transition-all duration-300 hover:scale-[1.02] dark:hover:border-primary hover:border-primary-light-mode dark:hover:bg-primary/5 hover:bg-primary-light-mode/5"
              >
                <span className="relative z-10">Learn More</span>
                {/* Subtle Glow on Hover */}
                <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 dark:bg-primary/5 bg-primary-light-mode/5"></div>
              </Link>
            </div>
            
          </div>

          {/* Right Side - Video with Gaming Theme */}
          <div className="relative flex justify-center items-start lg:justify-end mt-8 lg:mt-0">
            <div className="relative w-full max-w-[500px] px-4 sm:px-6 md:px-8 lg:px-0 animate-fade-in-up" style={{ animationDelay: '0.2s', backgroundColor: 'transparent' }}>
              {/* Professional Gaming Effects Behind Mockup */}
              {/* Subtle Gradient Orb - Primary */}
              <div 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[400px] md:w-[450px] h-[350px] sm:h-[400px] md:h-[450px] rounded-full -z-10 animate-subtle-glow"
                style={{
                  background: 'radial-gradient(circle, rgba(0, 240, 255, 0.12) 0%, rgba(0, 128, 255, 0.08) 40%, transparent 70%)',
                  filter: 'blur(60px)',
                }}
              ></div>

              {/* Subtle Gradient Orb - Secondary */}
              <div 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[350px] md:w-[400px] h-[300px] sm:h-[350px] md:h-[400px] rounded-full -z-10 animate-subtle-glow"
                style={{
                  background: 'radial-gradient(circle, rgba(255, 0, 255, 0.12) 0%, rgba(255, 0, 255, 0.08) 40%, transparent 70%)',
                  filter: 'blur(50px)',
                  animationDelay: '2s',
                }}
              ></div>

              {/* Unique Professional Animation System Behind Mockup */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none" style={{ width: '500px', height: '500px' }}>
                
                {/* Outer Rotating Ring - Large */}
                <div 
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full"
                  style={{
                    border: '2px solid transparent',
                    background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.2), rgba(255, 0, 255, 0.2)) padding-box, linear-gradient(135deg, rgba(0, 240, 255, 0.4), rgba(255, 0, 255, 0.4)) border-box',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    boxShadow: '0 0 40px rgba(0, 240, 255, 0.3), inset 0 0 40px rgba(255, 0, 255, 0.2)',
                    animation: 'rotateRing 20s linear infinite',
                  }}
                ></div>

                {/* Medium Floating Orbs - Orbiting */}
                {[0, 1, 2, 3].map((index) => {
                  return (
                    <div
                      key={index}
                      className="absolute top-1/2 left-1/2 rounded-full"
                      style={{
                        width: '80px',
                        height: '80px',
                        background: index % 2 === 0 
                          ? 'radial-gradient(circle, rgba(0, 240, 255, 0.3) 0%, rgba(0, 240, 255, 0.1) 50%, transparent 100%)'
                          : 'radial-gradient(circle, rgba(255, 0, 255, 0.3) 0%, rgba(255, 0, 255, 0.1) 50%, transparent 100%)',
                        backdropFilter: 'blur(15px)',
                        WebkitBackdropFilter: 'blur(15px)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        boxShadow: `0 0 30px ${index % 2 === 0 ? 'rgba(0, 240, 255, 0.4)' : 'rgba(255, 0, 255, 0.4)'}`,
                        animation: `orbitFloat ${8 + index * 2}s linear infinite`,
                        animationDelay: `${index * 2}s`,
                      }}
                    >
                      {/* Inner glow */}
                      <div 
                        className="absolute inset-0 rounded-full"
                        style={{
                          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.3) 0%, transparent 70%)',
                          animation: 'pulseGlow 2s ease-in-out infinite',
                          animationDelay: `${index * 0.3}s`,
                        }}
                      ></div>
                    </div>
                  );
                })}

                {/* Central Pulsing Core */}
                <div 
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120px] h-[120px] rounded-full"
                  style={{
                    background: 'radial-gradient(circle, rgba(0, 240, 255, 0.4) 0%, rgba(255, 0, 255, 0.3) 50%, transparent 70%)',
                    backdropFilter: 'blur(25px)',
                    WebkitBackdropFilter: 'blur(25px)',
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    boxShadow: '0 0 50px rgba(0, 240, 255, 0.5), 0 0 100px rgba(255, 0, 255, 0.3), inset 0 0 30px rgba(255, 255, 255, 0.2)',
                    animation: 'corePulse 3s ease-in-out infinite',
                  }}
                >
                  {/* Rotating inner ring */}
                  <div 
                    className="absolute inset-0 rounded-full"
                    style={{
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      animation: 'rotateRing 8s linear infinite reverse',
                    }}
                  ></div>
                </div>

                {/* Floating Particles */}
                {[0, 1, 2, 3, 4, 5].map((index) => {
                  return (
                    <div
                      key={`particle-${index}`}
                      className="absolute top-1/2 left-1/2 rounded-full"
                      style={{
                        width: '12px',
                        height: '12px',
                        background: index % 2 === 0 ? 'rgba(0, 240, 255, 0.8)' : 'rgba(255, 0, 255, 0.8)',
                        boxShadow: `0 0 15px ${index % 2 === 0 ? 'rgba(0, 240, 255, 1)' : 'rgba(255, 0, 255, 1)'}`,
                        animation: `particleOrbit ${12 + index * 1.5}s linear infinite`,
                        animationDelay: `${index * 2}s`,
                      }}
                    ></div>
                  );
                })}

                {/* Shimmer Overlay */}
                <div 
                  className="absolute inset-0 rounded-full opacity-30"
                  style={{
                    background: 'conic-gradient(from 0deg, transparent, rgba(255, 255, 255, 0.1), transparent, rgba(255, 255, 255, 0.1), transparent)',
                    animation: 'shimmerRotate 6s linear infinite',
                  }}
                ></div>
              </div>

              {/* Professional Device Mockup with Nested Bezel - Fully Responsive */}
              <div className="relative w-full max-w-[220px] xs:max-w-[240px] sm:max-w-[280px] md:max-w-[320px] lg:max-w-[340px] xl:max-w-[360px] mx-auto group z-10" style={{ perspective: '1200px' }}>
                {/* Professional Glow Effect */}
                <div 
                  className="absolute -inset-6 sm:-inset-8 md:-inset-10 rounded-[2rem] sm:rounded-[2.5rem] md:rounded-[3rem] -z-10 animate-subtle-glow"
                  style={{
                    background: 'radial-gradient(circle, rgba(0, 240, 255, 0.1) 0%, rgba(255, 0, 255, 0.08) 50%, transparent 70%)',
                    filter: 'blur(50px)',
                  }}
                ></div>
                
                {/* Professional Device Frame */}
                <div 
                  className="relative mx-auto"
                  style={{ 
                    width: '100%',
                    aspectRatio: '9/16',
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {/* Outer Bezel - Realistic Device Frame - Responsive */}
                  <div 
                    className="absolute inset-0 rounded-[1.75rem] sm:rounded-[2rem] md:rounded-[2.5rem]"
                    style={{
                      background: 'linear-gradient(145deg, #1a1a1a 0%, #0a0a0a 50%, #1a1a1a 100%)',
                      boxShadow: `
                        inset 0 1px 2px rgba(255,255,255,0.1),
                        inset 0 -1px 2px rgba(0,0,0,0.5),
                        0 10px 30px rgba(0,0,0,0.6),
                        0 0 0 1px rgba(255,255,255,0.05)
                      `,
                      padding: 'clamp(6px, 1.5vw, 8px)',
                    }}
                  >
                    {/* Inner Screen Bezel - Responsive */}
                    <div 
                      className="absolute rounded-[1.5rem] sm:rounded-[1.75rem] md:rounded-[2rem] overflow-hidden"
                      style={{
                        inset: 'clamp(6px, 1.5vw, 8px)',
                        background: '#000000',
                        boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.8)',
                      }}
                    >
                      {/* Video Display */}
                      <video
                        ref={videoRef}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover relative z-10"
                        style={{
                          display: 'block',
                        }}
                      >
                        <source src="/hero-video.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                      
                      {/* Dynamic Island / Notch - Responsive */}
                      <div 
                        className="absolute top-1.5 sm:top-2 left-1/2 -translate-x-1/2 z-30"
                        style={{
                          width: 'clamp(90px, 30%, 120px)',
                          height: 'clamp(24px, 8%, 32px)',
                          background: '#000000',
                          borderRadius: '20px',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.5)',
                        }}
                      >
                        {/* Camera & Speaker - Responsive */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 sm:gap-2">
                          <div className="w-0.5 h-0.5 sm:w-1 sm:h-1 bg-gray-600 rounded-full"></div>
                          <div className="w-12 sm:w-16 h-1 sm:h-1.5 bg-gray-800 rounded-full"></div>
                          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-700 rounded-full"></div>
                        </div>
                      </div>
                      
                      {/* Subtle Screen Reflection */}
                      <div 
                        className="absolute inset-0 pointer-events-none z-20"
                        style={{
                          background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, transparent 30%, transparent 70%, rgba(255,255,255,0.02) 100%)',
                        }}
                      ></div>
                    </div>
                    
                    {/* Side Buttons - Volume & Power - Responsive */}
                    <div 
                      className="absolute left-0 top-[20%] rounded-l-sm z-40"
                      style={{
                        width: 'clamp(3px, 0.3vw, 4px)',
                        height: 'clamp(40px, 12%, 48px)',
                        background: 'linear-gradient(180deg, #2a2a2a 0%, #1a1a1a 50%, #2a2a2a 100%)',
                        boxShadow: 'inset 1px 0 2px rgba(0,0,0,0.5)',
                      }}
                    ></div>
                    <div 
                      className="absolute right-0 top-[25%] rounded-r-sm z-40"
                      style={{
                        width: 'clamp(3px, 0.3vw, 4px)',
                        height: 'clamp(32px, 10%, 40px)',
                        background: 'linear-gradient(180deg, #2a2a2a 0%, #1a1a1a 50%, #2a2a2a 100%)',
                        boxShadow: 'inset -1px 0 2px rgba(0,0,0,0.5)',
                      }}
                    ></div>
                  </div>
                  
                  {/* Professional Shadow - Responsive */}
                  <div 
                    className="absolute -bottom-4 sm:-bottom-6 left-1/2 -translate-x-1/2 w-[70%] h-6 sm:h-8 rounded-full -z-10"
                    style={{
                      background: 'radial-gradient(ellipse, rgba(0,0,0,0.4) 0%, transparent 70%)',
                      filter: 'blur(15px)',
                    }}
                  ></div>
                </div>
                
                {/* Subtle Hover Effect */}
                <div 
                  className="absolute inset-0 rounded-[1.75rem] sm:rounded-[2rem] md:rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle at center, rgba(0,240,255,0.1) 0%, transparent 70%)',
                    transform: 'scale(1.02)',
                  }}
                ></div>
              </div>

            </div>
          </div>
        </div>
      </div>

    </section>
  )
}
