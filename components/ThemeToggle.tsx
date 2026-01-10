'use client'

import { useTheme } from '@/contexts/ThemeContext'
import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="w-12 h-6 rounded-full bg-gray-300 dark:bg-gray-700 animate-pulse"></div>
    )
  }

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    toggleTheme()
    // Remove focus after click to prevent outline
    e.currentTarget.blur()
  }

  return (
    <button
      onClick={handleClick}
      className="relative w-12 h-6 rounded-full transition-colors duration-300 focus:outline-none active:outline-none"
      onMouseDown={(e) => e.preventDefault()}
      style={{
        background: theme === 'dark' 
          ? 'linear-gradient(135deg, rgba(0, 240, 255, 0.3) 0%, rgba(255, 0, 255, 0.3) 100%)'
          : 'linear-gradient(135deg, rgba(0, 240, 255, 0.5) 0%, rgba(255, 0, 255, 0.5) 100%)',
      }}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      <div
        className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white dark:bg-dark-bg transition-transform duration-300 flex items-center justify-center shadow-lg"
        style={{
          transform: theme === 'dark' ? 'translateX(0)' : 'translateX(24px)',
        }}
      >
        {theme === 'dark' ? (
          <svg
            className="w-3.5 h-3.5 text-primary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
            />
          </svg>
        ) : (
          <svg
            className="w-3.5 h-3.5 text-primary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
        )}
      </div>
    </button>
  )
}

