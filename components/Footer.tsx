'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, section: string) => {
    e.preventDefault()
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

  return (
    <footer className="dark:bg-dark-bg bg-light-bg pt-10 sm:pt-12 md:pt-16 lg:pt-20 pb-10 sm:pb-12 md:pb-16 lg:pb-20 relative overflow-hidden">
        {/* Background Gradient Effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-secondary/15"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary rounded-full blur-[120px] opacity-15"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary rounded-full blur-[120px] opacity-15"></div>
      </div>

      <div className="container relative z-10">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <Link 
                href="#home" 
                className="flex items-center gap-3 md:gap-4 group relative mb-4"
                onClick={(e) => handleSectionClick(e, 'home')}
              >
                <div className="relative group/logo">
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
              <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed mb-6 text-sm md:text-base">
                Creating exceptional gaming experiences that inspire and entertain players worldwide. Match your joy with captivating puzzle adventures.
              </p>

              {/* Contact Information */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 dark:text-primary-light text-primary-light-mode flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a
                    href="tel:+919023232622"
                    className="dark:text-text-secondary text-text-secondary-light text-sm md:text-base dark:hover:text-primary-light hover:text-primary-light-mode transition-colors duration-200"
                  >
                    +91 90232 32622
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 dark:text-primary-light text-primary-light-mode flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a
                    href="mailto:wecare.playcity@gmail.com?subject=Contact%20PlayCity%20Support&body=Hello%20PlayCity%20Team,%0D%0A%0D%0A"
                    onClick={(e) => {
                      e.preventDefault()
                      window.location.href = 'mailto:wecare.playcity@gmail.com?subject=Contact%20PlayCity%20Support&body=Hello%20PlayCity%20Team,%0D%0A%0D%0A'
                    }}
                    className="dark:text-text-secondary text-text-secondary-light text-sm md:text-base dark:hover:text-primary-light hover:text-primary-light-mode transition-colors duration-200 cursor-pointer"
                  >
                    wecare.playcity@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Links Column */}
            <div>
              <h4 className="text-lg font-semibold mb-4 dark:text-text-primary text-text-primary-light font-display">Quick Links</h4>
              <ul className="flex flex-col gap-3">
                <li>
                  <Link 
                    href="#home" 
                    className="dark:text-text-secondary text-text-secondary-light text-sm md:text-base transition-all duration-200 dark:hover:text-primary-light hover:text-primary-light-mode hover:translate-x-1 inline-block"
                    onClick={(e) => handleSectionClick(e, 'home')}
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link 
                    href="#about" 
                    className="dark:text-text-secondary text-text-secondary-light text-sm md:text-base transition-all duration-200 dark:hover:text-primary-light hover:text-primary-light-mode hover:translate-x-1 inline-block"
                    onClick={(e) => handleSectionClick(e, 'about')}
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link 
                    href="#games" 
                    className="dark:text-text-secondary text-text-secondary-light text-sm md:text-base transition-all duration-200 dark:hover:text-primary-light hover:text-primary-light-mode hover:translate-x-1 inline-block"
                    onClick={(e) => handleSectionClick(e, 'games')}
                  >
                    Featured Games
                  </Link>
                </li>
                <li>
                  <Link 
                    href="#contact" 
                    className="dark:text-text-secondary text-text-secondary-light text-sm md:text-base transition-all duration-200 dark:hover:text-primary-light hover:text-primary-light-mode hover:translate-x-1 inline-block"
                    onClick={(e) => handleSectionClick(e, 'contact')}
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal Column */}
            <div>
              <h4 className="text-lg font-semibold mb-4 dark:text-text-primary text-text-primary-light font-display">Legal</h4>
              <ul className="flex flex-col gap-3">
                <li>
                  <Link 
                    href="/privacy-policy" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dark:text-text-secondary text-text-secondary-light text-sm md:text-base transition-all duration-200 dark:hover:text-primary-light hover:text-primary-light-mode hover:translate-x-1 inline-block"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/terms-of-service" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dark:text-text-secondary text-text-secondary-light text-sm md:text-base transition-all duration-200 dark:hover:text-primary-light hover:text-primary-light-mode hover:translate-x-1 inline-block"
                  >
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>

            {/* Social Links Column */}
            <div>
              <h4 className="text-lg font-semibold mb-4 dark:text-text-primary text-text-primary-light font-display">Follow Us</h4>
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap gap-3">
                  {/* Facebook */}
                  <a
                    href="https://www.facebook.com/profile.php?id=61587307291278"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 dark:bg-white/5 bg-gray-900/5 dark:border-white/10 border-gray-300/20"
                    aria-label="Facebook"
                  >
                    <svg className="w-5 h-5 dark:text-text-secondary text-text-secondary-light dark:group-hover:text-primary-light group-hover:text-primary-light-mode transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>

                  {/* Twitter/X */}
                  <a
                    href="https://x.com/PlayCity13750"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 dark:bg-white/5 bg-gray-900/5 dark:border-white/10 border-gray-300/20"
                    aria-label="Twitter"
                  >
                    <svg className="w-5 h-5 dark:text-text-secondary text-text-secondary-light dark:group-hover:text-primary-light group-hover:text-primary-light-mode transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </a>

                  {/* Instagram */}
                  <a
                    href="https://www.instagram.com/wecare.playcity/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 dark:bg-white/5 bg-gray-900/5 dark:border-white/10 border-gray-300/20"
                    aria-label="Instagram"
                  >
                    <svg className="w-5 h-5 dark:text-text-secondary text-text-secondary-light dark:group-hover:text-primary-light group-hover:text-primary-light-mode transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>

                  {/* YouTube */}
                  <a
                    href="https://www.youtube.com/@PlayCity-t3z"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 dark:bg-white/5 bg-gray-900/5 dark:border-white/10 border-gray-300/20"
                    aria-label="YouTube"
                  >
                    <svg className="w-5 h-5 dark:text-text-secondary text-text-secondary-light dark:group-hover:text-primary-light group-hover:text-primary-light-mode transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  </a>
                </div>
                <p className="dark:text-text-secondary text-text-secondary-light text-xs">
                  Stay connected with us for updates and news
                </p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8"></div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-center md:text-left">
              <p className="dark:text-text-muted text-text-muted-light text-sm">
                &copy; {new Date().getFullYear()} PlayCity. All rights reserved.
              </p>
              <span className="hidden md:inline dark:text-text-muted text-text-muted-light">•</span>
              <p className="dark:text-text-muted text-text-muted-light text-sm">
                Made with <span className="dark:text-primary text-primary-light-mode">♥</span> for gamers
              </p>
            </div>

            {/* Scroll to Top Button */}
            <button
              className={`group relative w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                showScrollTop ? 'opacity-100 visible' : 'opacity-0 invisible'
              }`}
              style={{
                background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.2) 0%, rgba(255, 0, 255, 0.15) 100%)',
                border: '1px solid rgba(0, 240, 255, 0.4)',
                boxShadow: '0 4px 15px rgba(0, 240, 255, 0.2)',
              }}
              onClick={scrollToTop}
              aria-label="Scroll to top"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 240, 255, 0.4)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 240, 255, 0.2)'
              }}
            >
              <svg 
                width="20" 
                height="20" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5"
                className="dark:text-primary-light text-primary-light-mode transition-transform duration-300 group-hover:-translate-y-1"
              >
                <path d="M18 15l-6-6-6 6"/>
              </svg>
            </button>
          </div>
        </div>
      </footer>
  )
}
