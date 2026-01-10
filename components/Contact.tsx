'use client'

import { useEffect, useRef, useState, FormEvent } from 'react'

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const formRef = useRef<HTMLDivElement | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      alert('Thank you for your message! We will get back to you soon.')
      setFormData({ name: '', email: '', message: '' })
      setIsSubmitting(false)
    }, 1500)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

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

    if (formRef.current) {
      observer.observe(formRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
      if (formRef.current) {
        observer.unobserve(formRef.current)
      }
    }
  }, [])

  return (
    <section id="contact" className="relative pt-0 pb-10 sm:pb-12 md:pb-16 lg:pb-20 dark:bg-dark-bg bg-light-bg overflow-hidden">
      <div className="container relative z-10">
        {/* Header Section */}
          <div
            ref={sectionRef}
            className="max-w-4xl mx-auto text-center opacity-100 translate-y-0 transition-all duration-500 mb-12"
          >
          {/* Main Title */}
          <h2 className="font-display text-[clamp(2.5rem,6vw,4rem)] font-bold mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent">
            Contact Us
          </h2>

          {/* Subtitle */}
          <p className="text-lg dark:text-text-secondary text-text-secondary-light leading-relaxed max-w-2xl mx-auto">
            Have a question or feedback? We'd love to hear from you!
          </p>
        </div>

        {/* Contact Form */}
        <div className="max-w-2xl mx-auto">
            <div
              ref={formRef}
              className="opacity-100 translate-y-0 transition-all duration-500"
            >
            <div 
              className="p-8 rounded-2xl backdrop-blur-md border dark:bg-white/5 bg-gray-900/5 dark:border-white/10 border-gray-300/20"
              style={{
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
              }}
            >
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl backdrop-blur-md border dark:text-text-primary text-text-primary-light dark:placeholder-text-muted placeholder-text-muted-light transition-all duration-300 focus:outline-none dark:bg-white/5 bg-gray-900/5 dark:border-white/10 border-gray-300/20"
                    onFocus={(e) => {
                      const isDark = document.documentElement.classList.contains('dark')
                      e.currentTarget.style.borderColor = isDark ? 'rgba(0, 240, 255, 0.5)' : 'rgba(59, 130, 246, 0.5)'
                      e.currentTarget.style.background = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(59, 130, 246, 0.08)'
                      e.currentTarget.style.boxShadow = isDark ? '0 0 0 2px rgba(0, 240, 255, 0.2)' : '0 0 0 2px rgba(59, 130, 246, 0.2)'
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                  />
                </div>

                <div>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl backdrop-blur-md border dark:text-text-primary text-text-primary-light dark:placeholder-text-muted placeholder-text-muted-light transition-all duration-300 focus:outline-none dark:bg-white/5 bg-gray-900/5 dark:border-white/10 border-gray-300/20"
                    onFocus={(e) => {
                      const isDark = document.documentElement.classList.contains('dark')
                      e.currentTarget.style.borderColor = isDark ? 'rgba(0, 240, 255, 0.5)' : 'rgba(59, 130, 246, 0.5)'
                      e.currentTarget.style.background = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(59, 130, 246, 0.08)'
                      e.currentTarget.style.boxShadow = isDark ? '0 0 0 2px rgba(0, 240, 255, 0.2)' : '0 0 0 2px rgba(59, 130, 246, 0.2)'
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                  />
                </div>

                <div>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl backdrop-blur-md border dark:text-text-primary text-text-primary-light dark:placeholder-text-muted placeholder-text-muted-light resize-y min-h-[120px] transition-all duration-300 focus:outline-none"
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      borderColor: 'rgba(255, 255, 255, 0.1)',
                    }}
                    onFocus={(e) => {
                      const isDark = document.documentElement.classList.contains('dark')
                      e.currentTarget.style.borderColor = isDark ? 'rgba(0, 240, 255, 0.5)' : 'rgba(59, 130, 246, 0.5)'
                      e.currentTarget.style.background = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(59, 130, 246, 0.08)'
                      e.currentTarget.style.boxShadow = isDark ? '0 0 0 2px rgba(0, 240, 255, 0.2)' : '0 0 0 2px rgba(59, 130, 246, 0.2)'
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative w-full px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-base text-white overflow-visible transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  style={{
                    background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.9) 0%, rgba(0, 180, 220, 0.9) 50%, rgba(255, 0, 255, 0.85) 100%)',
                    boxShadow: '0 4px 15px rgba(0, 240, 255, 0.3)',
                  }}
                >
                  <span className="relative z-10">
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </span>
                  
                  {/* Subtle Animated Shadow on Hover */}
                  <div 
                    className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none -z-10"
                    style={{
                      background: 'radial-gradient(circle, rgba(0, 240, 255, 0.4) 0%, rgba(255, 0, 255, 0.3) 50%, transparent 70%)',
                      transform: 'scale(1.3)',
                      filter: 'blur(15px)',
                    }}
                  ></div>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
