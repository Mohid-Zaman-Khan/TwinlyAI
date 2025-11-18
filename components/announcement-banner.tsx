"use client"

import { X } from 'lucide-react'

import { useState, useEffect } from "react"

interface AnnouncementBannerProps {

  onVisibilityChange?: (isVisible: boolean) => void

}

interface BannerInfo {

  id: string

  desktopText: string

  mobileText: string

  linkText: string

  linkUrl: string

}

const bannerInfos: BannerInfo[] = [

  {

    id: "ai-tutoring-launch",

    desktopText: 'Featured on Product Hunt — "The future of personalized learning is here"',

    mobileText: 'Featured on Product Hunt',

    linkText: "See Why",

    linkUrl: "https://www.producthunt.com",

  },

  {

    id: "student-success",

    desktopText: '50,000+ students improved their grades by 2 levels in 3 months with Twinly',

    mobileText: '50K+ students improved grades',

    linkText: "Read Success Stories",

    linkUrl: "https://youtu.be/JfMcFjD-tIA?si=sSr6SIvZfGOth7QV",

  },

  {

    id: "voice-whiteboard",

    desktopText: 'Now with real-time voice + automatic whiteboard drawings. Learning just got 10× clearer.',

    mobileText: 'Voice + whiteboard now live',

    linkText: "Try It Now",

    linkUrl: "https://youtu.be/AMeMeWjQmsY?si=hqXmTiIzDWzBUkn7",

  },

]

export default function AnnouncementBanner({ onVisibilityChange }: AnnouncementBannerProps) {

  const [isVisible, setIsVisible] = useState(true)

  const [currentBannerIndex, setCurrentBannerIndex] = useState(0)

  const [isTransitioning, setIsTransitioning] = useState(false)

  const [isPaused, setIsPaused] = useState(false)

  const currentBanner = bannerInfos[currentBannerIndex]

  useEffect(() => {

    if (!isVisible || bannerInfos.length <= 1 || isPaused) return

    const interval = setInterval(() => {

      setIsTransitioning(true)

      setTimeout(() => {

        setCurrentBannerIndex((prev) => (prev + 1) % bannerInfos.length)

        setIsTransitioning(false)

      }, 300)

    }, 8000)

    return () => clearInterval(interval)

  }, [isVisible, isPaused])

  const handleClose = () => {

    setIsVisible(false)

    onVisibilityChange?.(false)

  }

  useEffect(() => {

    onVisibilityChange?.(isVisible)

  }, [isVisible, onVisibilityChange])

  if (!isVisible) return null

  const renderIcon = () => {

    if (currentBanner.id === "ai-tutoring-launch") {

      return (

        <svg className="w-4 h-4 text-white/70" fill="currentColor" viewBox="0 0 24 24">

          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />

        </svg>

      )

    }

    return (

      <svg className="w-4 h-4 text-white/70" fill="currentColor" viewBox="0 0 24 24">

        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136C4.495 20.455 12 20.455 12 20.455s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path>

      </svg>

    )

  }

  const simpleTransition = isTransitioning ? "opacity-0 transform scale-98" : "opacity-100 transform scale-100"

  return (

    <div className="fixed top-0 left-0 right-0 z-[60] bg-black border-b border-white/10">

      <div className="sr-only" aria-live="polite" aria-atomic="true" key={currentBanner.id}>

        {currentBanner.desktopText}

      </div>

      <div

        className="flex items-center justify-center px-4 py-2 sm:py-3 max-w-7xl mx-auto min-h-[44px] sm:min-h-[52px]"

        onMouseEnter={() => setIsPaused(true)}

        onMouseLeave={() => setIsPaused(false)}

      >

        <div

          className={`flex items-center gap-3 transition-all duration-600 ease-out motion-reduce:transition-none motion-reduce:transform-none ${simpleTransition}`}

        >

          <div

            className={`w-1 h-4 bg-gradient-to-b from-cyan-400 via-orange-400 to-pink-400 rounded-full transition-all duration-300 ease-out motion-reduce:transition-none ${

              isTransitioning ? "scale-110 shadow-lg shadow-cyan-400/50" : "scale-100"

            }`}

          ></div>

          <div

            className={`transition-transform duration-600 ease-out motion-reduce:transition-none motion-reduce:transform-none`}

            style={{

              transitionDelay: isTransitioning ? "50ms" : "100ms",

            }}

          >

            {renderIcon()}

          </div>

          <a

            href={currentBanner.linkUrl}

            target="_blank"

            rel="noopener noreferrer"

            className="text-white/90 text-xs sm:text-sm cursor-pointer leading-tight"

            style={{

              fontFamily: 'var(--font-geist-sans), "GeistSans", sans-serif',

              fontWeight: 500,

              letterSpacing: "-0.01em",

              lineHeight: "1.3",

            }}

          >

            <span className="hidden sm:inline">{currentBanner.desktopText} → </span>

            <span className="sm:hidden">{currentBanner.mobileText} →</span>

            <span className="text-white hover:text-white/80 transition-colors underline decoration-white/30 hover:decoration-white/60 underline-offset-2">

              {currentBanner.linkText}

            </span>

          </a>

        </div>

        {bannerInfos.length > 1 && (

          <div className="absolute right-16 hidden sm:flex items-center gap-1.5">

            {bannerInfos.map((_, index) => (

              <button

                key={index}

                onClick={() => setCurrentBannerIndex(index)}

                className={`h-1.5 rounded-full transition-all duration-500 ease-out motion-reduce:transition-none ${

                  index === currentBannerIndex ? "bg-white w-6 shadow-sm" : "bg-white/30 hover:bg-white/50 w-1.5"

                }`}

                style={{

                  transitionDelay: `${index * 50}ms`,

                }}

                aria-label={`Switch to banner ${index + 1}`}

              />

            ))}

          </div>

        )}

        <button

          onClick={handleClose}

          className="absolute right-4 p-1.5 text-white/50 hover:text-white/80 hover:bg-white/5 rounded-md transition-all duration-200 flex-shrink-0 motion-reduce:transition-none"

          aria-label="Close banner"

        >

          <X className="w-4 h-4" />

        </button>

      </div>

    </div>

  )

}

