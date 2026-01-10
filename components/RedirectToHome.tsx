'use client'

import { useEffect, useRef } from 'react'
import { useRouter, usePathname } from 'next/navigation'

export default function RedirectToHome() {
  const router = useRouter()
  const pathname = usePathname()
  const hasRedirected = useRef(false)

  useEffect(() => {
    // Ensure we're in the browser
    if (typeof window === 'undefined') return
    
    // Only redirect once on initial load/refresh
    if (hasRedirected.current) return

    // Check if we're on a different route or have a hash
    const currentPath = window.location.pathname
    const hasHash = window.location.hash && window.location.hash.length > 0

    if (currentPath !== '/' || hasHash) {
      hasRedirected.current = true
      
      // Remove hash from URL if present
      if (hasHash) {
        window.history.replaceState(null, '', '/')
      }
      
      // Redirect to home if not already there
      if (currentPath !== '/') {
        router.replace('/')
      }
    }
    
    // Always scroll to top on page load/refresh
    window.scrollTo({ top: 0, behavior: 'instant' })
    
    // Handle browser refresh (F5 or reload button)
    const handleBeforeUnload = () => {
      hasRedirected.current = false
    }
    
    window.addEventListener('beforeunload', handleBeforeUnload)
    
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload)
    }
  }, [pathname, router])

  // Reset redirect flag when pathname changes to allow redirect on next refresh
  useEffect(() => {
    if (pathname === '/') {
      hasRedirected.current = false
    }
  }, [pathname])

  return null
}

