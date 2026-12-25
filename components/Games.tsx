'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

interface Game {
  id: number
  title: string
  description: string
  icon: string
  tags: string[]
  image: string
  downloadLink: string
  rating?: number
  downloads?: string
  reviews?: number
}

const games: Game[] = [
  {
    id: 1,
    title: 'Tile Match 3 - Puzzle Game',
    description: 'Relax your mind and sharpen your brain with this addictive and fun tile-matching puzzle adventure. Match 3 of the same tiles to clear the board and beat the level! Enjoy colorful tiles with delightful themes, exciting power-ups, thousands of fun levels, and daily rewards. Perfect for unwinding with calm visuals and relaxing sounds.',
    icon: '🧩',
    image: '/tile-match-game.png',
    downloadLink: 'https://play.google.com/store/apps/details?id=com.playcity.tile.match3.puzzle.game&hl=en_IN',
    tags: ['Puzzle', 'Match-3', 'Offline', 'Free'],
    rating: 4.1,
    downloads: '1K+',
    reviews: 28,
  },
  {
    id: 2,
    title: 'Screw Puzzle: Nuts & Bolts Jam',
    description: 'Twist, turn and unscrew your way through a world of nuts, bolts and wooden puzzles. Find the correct sequence, move screws into empty holes and clear the wooden boards to complete each level. Plan your moves carefully, take on increasingly challenging levels and become a Screw Master!',
    icon: '🔩',
    image: '/screw-puzzle-game.webp',
    downloadLink: 'https://play.google.com/store/apps/details?id=com.playcity.screw.puzzle.nuts.bolts&hl=en_IN',
    tags: ['Puzzle', 'Screw', 'Brain Training', 'Free'],
  },
  {
    id: 3,
    title: 'Picture Puzzle SolitaireJigsaw',
    description: 'Relax, match and solve beautiful jigsaw puzzles! Drag and arrange the pieces to complete colorful pictures in a refreshing mix of jigsaw and solitaire-style challenges. Collect coins, fill your piggy bank and use helpful boosters as you unlock more levels.',
    icon: '🐧',
    image: '/picture-puzzle-game.webp',
    downloadLink: 'https://play.google.com/store/apps/details?id=com.playcity.picture.puzzle.solitaire.jigsaw&hl=en_IN',
    tags: ['Puzzle', 'Jigsaw', 'Solitaire', 'Free'],
  },
]

function GameCard({ game }: { game: Game }) {
  const cardRef = useRef<HTMLDivElement | null>(null)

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

    if (cardRef.current) {
      observer.observe(cardRef.current)
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current)
      }
    }
  }, [])

  return (
    <div
      ref={cardRef}
      className="relative h-full opacity-100 translate-y-0 transition-all duration-500"
    >
      {/* Single Unified Glassmorphism Card - Landscape Layout */}
      <div 
        className="relative h-full rounded-2xl overflow-hidden backdrop-blur-md border dark:bg-white/5 bg-gray-900/5 dark:border-white/10 border-gray-300/20"
        style={{
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
        }}
      >

        {/* Landscape Layout - All in One Section */}
        <div className="grid h-full grid-cols-1 grid-rows-[auto_1fr] lg:grid-rows-1 lg:grid-cols-[1fr_1.5fr] gap-0">
          {/* Left Side - Game Preview */}
          <div className="relative p-6 lg:p-8 flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
            {/* Phone Mockup */}
            <div className="relative w-full max-w-[200px] lg:max-w-[240px] aspect-[9/16]">
              <div 
                className="relative w-full h-full rounded-[2rem] overflow-hidden"
                style={{
                  background: 'linear-gradient(145deg, #1a1a1a 0%, #0a0a0a 50%, #1a1a1a 100%)',
                  boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.1), 0 10px 30px rgba(0,0,0,0.6)',
                  padding: '8px',
                }}
              >
                {/* Screen Content */}
                <div 
                  className="relative w-full h-full rounded-[1.5rem] overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.15) 0%, rgba(255, 0, 255, 0.15) 100%)',
                  }}
                >
                  {/* Game Image Display */}
                  <div className="absolute inset-0">
                    <Image
                      src={game.image}
                      alt={game.title}
                      fill
                      className="object-cover object-top"
                      style={{
                        objectFit: 'cover',
                      }}
                      onError={(e) => {
                        // Fallback to icon if image doesn't exist
                        const target = e.target as HTMLImageElement
                        target.style.display = 'none'
                        const fallback = target.parentElement?.querySelector('.game-icon-fallback')
                        if (fallback) {
                          (fallback as HTMLElement).style.display = 'flex'
                        }
                      }}
                    />
                    {/* Fallback Icon Display */}
                    <div className="game-icon-fallback absolute inset-0 flex items-center justify-center" style={{ display: 'none' }}>
                      <div className="text-6xl lg:text-7xl animate-pulse-slow">{game.icon}</div>
                    </div>
                  </div>
                  
                  {/* Overlay Gradient for Better Visibility */}
                  <div 
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.1) 100%)',
                    }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Floating Decorative Elements */}
            <div className="absolute top-4 right-4 w-16 h-16 rounded-full dark:bg-primary/10 bg-primary-light-mode/10 backdrop-blur-md dark:border-primary/20 border-primary-light-mode/20 animate-pulse-slow"></div>
            <div className="absolute bottom-4 left-4 w-12 h-12 rounded-full dark:bg-secondary/10 bg-secondary-light-mode/10 backdrop-blur-md dark:border-secondary/20 border-secondary-light-mode/20 animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
          </div>

          {/* Right Side - Game Information */}
          <div className="p-6 lg:p-8 lg:pr-10 flex flex-col justify-between">
            <div>
              {/* Game Title */}
              <h3 className="text-3xl lg:text-4xl font-bold mb-4 dark:text-text-primary text-text-primary-light">
                {game.title}
              </h3>

              {/* Rating Section */}
              {game.rating !== undefined && (
                <div className="flex items-center gap-3 mb-4 flex-wrap">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span 
                          key={i} 
                          className="text-xl lg:text-2xl" 
                          style={{ color: i < Math.floor(game.rating || 5) ? '#ffd700' : '#666' }}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="dark:text-text-primary text-text-primary-light font-bold text-lg lg:text-xl">{game.rating}</span>
                  </div>
                  <span className="dark:text-text-secondary text-text-secondary-light font-medium text-sm lg:text-base">
                    {game.reviews} reviews • {game.downloads} downloads
                  </span>
                </div>
              )}

              {/* Description */}
              <div 
                className="mb-6 p-4 lg:p-5 rounded-xl backdrop-blur-sm border"
                style={{
                  background: 'rgba(0, 240, 255, 0.05)',
                  borderColor: 'rgba(0, 240, 255, 0.2)',
                }}
              >
                <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed text-sm lg:text-base">
                  {game.description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex gap-2 lg:gap-3 mb-6 flex-wrap">
                {game.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 lg:px-4 py-1.5 lg:py-2 rounded-xl text-xs lg:text-sm font-medium backdrop-blur-md border transition-all duration-200 hover:scale-105 dark:bg-primary/10 bg-primary-light-mode/10 dark:border-primary/30 border-primary-light-mode/30 dark:text-primary-light text-primary-light-mode"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Google Play Download Button */}
            <div className="relative">
              <a
                href={game.downloadLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-2.5 w-full px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-base text-white overflow-visible transition-all duration-300 hover:scale-[1.02]"
                style={{
                  background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.9) 0%, rgba(0, 180, 220, 0.9) 50%, rgba(255, 0, 255, 0.85) 100%)',
                  boxShadow: '0 4px 15px rgba(0, 240, 255, 0.3)',
                }}
              >
                {/* Google Play Icon */}
                <div className="relative z-10 flex items-center justify-center w-6 h-6 bg-white/20 rounded-lg">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                  </svg>
                </div>
                
                {/* Button Text */}
                <span className="relative z-10">Download on Google Play</span>
                
                {/* Subtle Animated Shadow on Hover */}
                <div 
                  className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none -z-10"
                  style={{
                    background: 'radial-gradient(circle, rgba(0, 240, 255, 0.4) 0%, rgba(255, 0, 255, 0.3) 50%, transparent 70%)',
                    transform: 'scale(1.3)',
                    filter: 'blur(15px)',
                  }}
                ></div>
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default function Games() {
  const scrollerRef = useRef<HTMLDivElement | null>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return

    const update = () => {
      setCanScrollLeft(el.scrollLeft > 4)
      setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
    }

    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  // Move by exactly one game card
  const scrollByCard = (direction: 1 | -1) => {
    const el = scrollerRef.current
    if (!el || el.children.length < 2) return
    const [first, second] = Array.from(el.children) as HTMLElement[]
    el.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft), behavior: 'smooth' })
  }

  const arrowClass =
    'flex items-center justify-center w-11 h-11 rounded-full border text-xl transition-all duration-200 dark:bg-primary/10 bg-primary-light-mode/10 dark:border-primary/30 border-primary-light-mode/30 dark:text-primary-light text-primary-light-mode enabled:hover:scale-105 disabled:opacity-30 disabled:cursor-not-allowed'

  return (
    <section id="games" className="relative pt-0 pb-10 sm:pb-12 md:pb-16 lg:pb-20 dark:bg-dark-bg bg-light-bg overflow-hidden" style={{ scrollMarginTop: '100px' }}>
      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 mx-auto">
          <h2 className="font-display text-[clamp(2.5rem,6vw,4rem)] font-bold mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent text-center">
            Featured Games
          </h2>
        </div>

        {/* Game Cards - Horizontal Scroller */}
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-end gap-3 mb-4">
            <button type="button" aria-label="Previous game" className={arrowClass} disabled={!canScrollLeft} onClick={() => scrollByCard(-1)}>
              ←
            </button>
            <button type="button" aria-label="Next game" className={arrowClass} disabled={!canScrollRight} onClick={() => scrollByCard(1)}>
              →
            </button>
          </div>
          <div
            ref={scrollerRef}
            role="region"
            aria-label="Games list"
            tabIndex={0}
            className="games-scroller flex gap-5 lg:gap-8 overflow-x-auto snap-x snap-mandatory pb-6"
          >
            {games.map((game) => (
              <div key={game.id} className="snap-start shrink-0 w-[88%]">
                <GameCard game={game} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
