"use client"

import { useState, useRef, useEffect } from "react"

interface FeatureVideoProps {

  src: string

  alt: string

  fallbackSrc?: string

  fixedAspectRatio?: boolean

}

export default function FeatureVideo({ src, alt, fallbackSrc, fixedAspectRatio = false }: FeatureVideoProps) {

  const [isPlaying, setIsPlaying] = useState(false)

  const [hasError, setHasError] = useState(false)

  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {

    const video = videoRef.current

    if (!video) return

    const handleError = () => {

      if (fallbackSrc && !hasError) {

        setHasError(true)

        video.src = fallbackSrc

      }

    }

    video.addEventListener("error", handleError)

    return () => {

      video.removeEventListener("error", handleError)

    }

  }, [fallbackSrc, hasError])

  return (

    <div className={`relative w-full ${fixedAspectRatio ? "aspect-video" : ""}`}>

      <video

        ref={videoRef}

        src={src}

        className="w-full h-auto rounded-t-lg"

        autoPlay

        loop

        muted

        playsInline

        onPlay={() => setIsPlaying(true)}

        onPause={() => setIsPlaying(false)}

      />

      {!isPlaying && (

        <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-t-lg">

          <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center cursor-pointer hover:bg-white transition-colors">

            <svg

              className="w-6 h-6 text-black ml-1"

              fill="currentColor"

              viewBox="0 0 24 24"

              onClick={() => videoRef.current?.play()}

            >

              <path d="M8 5v14l11-7z" />

            </svg>

          </div>

        </div>

      )}

    </div>

  )

}

