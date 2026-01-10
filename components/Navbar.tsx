'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import ThemeToggle from './ThemeToggle'

// Custom Gaming Logo Component with Image
const PlayCityLogo = ({ className }: { className?: string }) => {
  return (
    <div className={`relative ${className}`}>
      <div className="relative w-12 h-12 md:w-14 md:h-14 transition-all duration-300 group-hover:scale-110">
        {/* Logo Image with gaming theme filters */}
        <div className="relative w-full h-full">
          <Image 
            src="/playcity-logo.png" 
            alt="PlayCity Logo" 
            width={56}
            height={56}
            className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(0,240,255,0.6)] transition-all duration-300 group-hover:drop-shadow-[0_0_25px_rgba(0,240,255,0.9)]"
            style={{ 
              filter: 'brightness(1.05) contrast(1.1) saturate(1.15)',
            }}
            priority
          />
        </div>
        
        {/* Animated glow effect behind logo - gaming theme colors */}
        <div className="absolute -inset-1 dark:bg-gradient-1 bg-gradient-1-light opacity-30 blur-xl -z-10 animate-pulse-slow group-hover:opacity-50 transition-opacity duration-300 rounded-lg"></div>
        <div className="absolute -inset-0.5 dark:bg-gradient-2 bg-gradient-2-light opacity-15 blur-lg -z-10 animate-pulse-slow group-hover:opacity-25 transition-opacity duration-300 rounded-lg" style={{ animationDelay: '0.5s' }}></div>
        
        {/* Shimmer effect on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent animate-shimmer"></div>
        </div>
      </div>
    </div>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

            // Update active section
            const sections = ['home', 'about', 'games', 'contact']
      const current = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })

      if (current) {
        setActiveSection(current)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, section: string) => {
    e.preventDefault()
    setMobileMenuOpen(false)
    setActiveSection(section)
    
    const element = document.getElementById(section)
    if (element) {
      const offset = 80 // Navbar height
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  const navLinks = [
    { href: '#home', label: 'Home', section: 'home' },
    { href: '#about', label: 'About Us', section: 'about' },
    { href: '#games', label: 'Games', section: 'games' },
    { href: '#contact', label: 'Contact', section: 'contact' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'backdrop-blur-xl dark:bg-dark-bg/90 bg-light-bg/90 border-b dark:border-white/20 border-gray-300/20 shadow-[0_8px_32px_0_rgba(99,102,241,0.15)]'
          : 'backdrop-blur-md dark:bg-dark-bg/70 bg-light-bg/70 border-b dark:border-white/10 border-gray-300/10'
      }`}
    >
      <div className="container h-[80px] flex justify-between items-center relative">
        {/* Logo with custom gaming design */}
        <Link 
          href="#home" 
          className="flex items-center gap-3 md:gap-4 group relative z-10 px-3 py-2 rounded-xl transition-all duration-300 hover:dark:bg-white/5 hover:bg-gray-100/50"
          onClick={(e) => handleLinkClick(e, 'home')}
        >
          <div className="relative group/logo">
            <PlayCityLogo />
            {/* Rotating glow ring on hover */}
            <div className="absolute inset-0 rounded-full border-2 border-primary/30 opacity-0 group-hover/logo:opacity-100 transition-opacity duration-300 animate-spin-slow -z-10" style={{ animationDuration: '3s' }}></div>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-xl md:text-2xl dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300 tracking-tight drop-shadow-[0_0_10px_rgba(99,102,241,0.3)]">
              PlayCity
            </span>
            <span className="text-[10px] md:text-xs dark:text-primary-light/80 text-primary-light-mode/80 font-medium tracking-wider">
              Your Gaming Universe
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-4 relative z-10">
          <ul className="flex items-center gap-2">
            {navLinks.map((link, index) => (
            <li key={link.section} className="relative">
              <Link
                href={link.href}
                className={`
                  relative px-6 py-3 rounded-xl font-semibold text-sm uppercase tracking-wide
                  transition-all duration-300 group/nav
                  ${activeSection === link.section
                    ? 'dark:text-text-primary text-text-primary-light'
                    : 'dark:text-text-secondary text-text-secondary-light hover:dark:text-text-primary hover:text-text-primary-light'
                  }
                  before:absolute before:inset-0 before:rounded-xl
                  before:backdrop-blur-md before:bg-white/0
                  before:border before:border-white/0
                  before:transition-all before:duration-300
                  ${
                    activeSection === link.section
                      ? 'before:bg-white/10 before:border-white/20 before:shadow-[0_8px_32px_0_rgba(99,102,241,0.3)]'
                      : 'hover:before:bg-white/5 hover:before:border-white/10 hover:before:shadow-[0_8px_32px_0_rgba(99,102,241,0.2)]'
                  }
                  after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2
                  after:h-0.5 after:w-0 dark:after:bg-gradient-1 after:bg-gradient-1-light
                  after:transition-all after:duration-300 after:rounded-full
                  ${
                    activeSection === link.section
                      ? 'after:w-3/4'
                      : 'group-hover/nav:after:w-3/4'
                  }
                `}
                onClick={(e) => handleLinkClick(e, link.section)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="relative z-10">{link.label}</span>
                
                {/* Glow effect on active/hover */}
                {activeSection === link.section && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-1 opacity-20 blur-xl -z-10 animate-pulse-slow"></div>
                )}
              </Link>
            </li>
          ))}
          </ul>
          {/* Theme Toggle */}
          <ThemeToggle />
        </div>

        {/* Mobile Menu Button and Theme Toggle */}
        <div className="md:hidden flex items-center gap-3 relative z-50">
          <ThemeToggle />
          <button
            className={`flex flex-col gap-1.5 bg-transparent border-none cursor-pointer p-2 group/menu ${
              mobileMenuOpen ? 'active' : ''
            }`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
          <span
            className={`w-6 h-0.5 dark:bg-text-primary bg-text-primary-light rounded-full transition-all duration-300 ${
              mobileMenuOpen ? 'rotate-45 translate-y-2 dark:bg-primary bg-primary-light-mode' : ''
            } dark:group-hover/menu:bg-primary group-hover/menu:bg-primary-light-mode`}
          ></span>
          <span
            className={`w-6 h-0.5 dark:bg-text-primary bg-text-primary-light rounded-full transition-all duration-300 ${
              mobileMenuOpen ? 'opacity-0' : ''
            } dark:group-hover/menu:bg-primary group-hover/menu:bg-primary-light-mode`}
          ></span>
          <span
            className={`w-6 h-0.5 dark:bg-text-primary bg-text-primary-light rounded-full transition-all duration-300 ${
              mobileMenuOpen ? '-rotate-45 -translate-y-2 dark:bg-primary bg-primary-light-mode' : ''
            } dark:group-hover/menu:bg-primary group-hover/menu:bg-primary-light-mode`}
          ></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu with glassmorphism */}
      <div
        className={`md:hidden fixed top-[80px] left-0 right-0 transition-all duration-500 ${
          mobileMenuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="backdrop-blur-xl dark:bg-dark-bg/95 bg-light-bg/95 border-b dark:border-white/20 border-gray-300/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]">
          <div className="container py-6 flex flex-col gap-2">
            {navLinks.map((link, index) => (
              <Link
                key={link.section}
                href={link.href}
                className={`
                  relative px-6 py-4 rounded-xl font-semibold text-base uppercase tracking-wide
                  transition-all duration-300 group/mobile
                  ${activeSection === link.section
                    ? 'dark:text-text-primary text-text-primary-light'
                    : 'dark:text-text-secondary text-text-secondary-light hover:dark:text-text-primary hover:text-text-primary-light'
                  }
                  before:absolute before:inset-0 before:rounded-xl
                  before:backdrop-blur-md before:bg-white/0
                  before:border before:border-white/0
                  before:transition-all before:duration-300
                  ${
                    activeSection === link.section
                      ? 'before:bg-white/10 before:border-white/20 before:shadow-[0_8px_32px_0_rgba(99,102,241,0.3)]'
                      : 'active:before:bg-white/5 active:before:border-white/10'
                  }
                `}
                onClick={(e) => handleLinkClick(e, link.section)}
                style={{ 
                  animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`,
                  animationFillMode: 'both'
                }}
              >
                <span className="relative z-10">{link.label}</span>
                
                {activeSection === link.section && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-1 rounded-r-full"></div>
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}
