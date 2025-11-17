"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export function HeroSection() {
  const router = useRouter()
  const heroRef = useRef<HTMLElement>(null)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section 
      ref={heroRef} 
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#faf9f6] via-[#f5f3f0] to-[#ede8e0]"
    >
      {/* Diagonal Dashboard UI on Left */}
      <div className="absolute left-0 top-0 w-[600px] h-screen transform -skew-y-12 -translate-x-32 translate-y-20 opacity-90">
        <div className="w-full h-full bg-[#343541] rounded-2xl shadow-2xl transform skew-y-12">
          {/* Dashboard Preview */}
          <div className="w-full h-full p-6 flex flex-col">
            {/* Sidebar Preview */}
            <div className="absolute left-0 top-0 w-64 h-full bg-[#202123] rounded-l-2xl">
              <div className="p-4 border-b border-gray-700">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                  <span className="text-xl font-bold text-white">Twinly</span>
                </div>
              </div>
              <div className="p-4 space-y-2">
                <div className="h-10 bg-gray-700 rounded-lg"></div>
                <div className="h-8 bg-gray-700/50 rounded"></div>
                <div className="h-8 bg-gray-700/50 rounded"></div>
              </div>
            </div>

            {/* Chat Area Preview */}
            <div className="flex-1 ml-64 flex flex-col bg-[#343541] rounded-r-2xl p-6">
              {/* Chat Messages */}
              <div className="flex-1 space-y-4">
                <div className="flex gap-4 justify-start">
                  <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                  <div className="bg-[#444654] rounded-2xl px-4 py-3 max-w-[80%]">
                    <p className="text-sm text-gray-100">Hey there! I'm Twinly. What subject are we tackling today?</p>
                  </div>
                </div>
                <div className="flex gap-4 justify-end">
                  <div className="bg-gray-700 rounded-2xl px-4 py-3 max-w-[80%]">
                    <p className="text-sm text-gray-100">Can you help me with calculus derivatives?</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
                <div className="flex gap-4 justify-start">
                  <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                  <div className="bg-[#444654] rounded-2xl px-4 py-3 max-w-[80%]">
                    <p className="text-sm text-gray-100">Absolutely! Let me explain the derivative rules...</p>
                  </div>
                </div>
              </div>

              {/* Input Bar Preview */}
              <div className="border-t border-gray-700 pt-4 mt-4">
                <div className="flex items-center gap-3">
                  <Input 
                    placeholder="Message Twinly..." 
                    className="flex-1 bg-[#40414f] text-gray-100 border-gray-600"
                    disabled
                  />
                  <button className="w-11 h-11 rounded-lg bg-gray-700 hover:bg-gray-600 flex items-center justify-center">
                    <svg className="w-5 h-5 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12 py-20 ml-auto max-w-2xl mr-32">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl md:text-7xl font-black text-amber-900 leading-tight">
              Your Personal
              <br />
              <span className="text-amber-700">AI Tutor</span>
            </h1>
            <p className="text-xl md:text-2xl text-amber-800/80 font-medium leading-relaxed">
              Learn faster by listening, not just reading. Interactive whiteboard included.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/login">
              <Button 
                size="lg" 
                className="bg-amber-700 hover:bg-amber-800 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                Get Started Free
              </Button>
            </Link>
            <Link href="/login">
              <Button 
                variant="outline" 
                size="lg" 
                className="border-2 border-amber-700 text-amber-700 hover:bg-amber-50 px-8 py-6 text-lg font-semibold rounded-full"
              >
                Watch Demo
              </Button>
            </Link>
          </div>

          <div className="pt-8">
            <p className="text-sm text-amber-700/60">
              No credit card required • Start learning in seconds
            </p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <svg className="w-6 h-6 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}
