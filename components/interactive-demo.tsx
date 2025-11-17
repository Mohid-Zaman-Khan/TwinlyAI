"use client"

import { useEffect, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function InteractiveDemo() {
  const [step, setStep] = useState(0)
  const [userQuestion, setUserQuestion] = useState("")
  const [aiResponse, setAiResponse] = useState("")
  const [isPlaying, setIsPlaying] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const hasTriggered = useRef(false)

  const fullQuestion = "Can you help me understand calculus derivatives?"
  const fullResponse = "Absolutely! Let me explain derivatives step by step. A derivative tells you the rate of change of a function at any point. For example, if you have f(x) = x², the derivative f'(x) = 2x shows how fast the function is changing. Think of it like speed - if position is the function, speed is the derivative!"

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasTriggered.current) {
          hasTriggered.current = true
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current)
    }
  }, [])

  useEffect(() => {
    if (!isVisible) return

    if (step === 0 && userQuestion.length < fullQuestion.length) {
      const timeout = setTimeout(() => {
        setUserQuestion(fullQuestion.slice(0, userQuestion.length + 1))
      }, 50)
      return () => clearTimeout(timeout)
    } else if (step === 0 && userQuestion.length === fullQuestion.length) {
      setTimeout(() => setStep(1), 800)
    }

    if (step === 1) {
      const timeout = setTimeout(() => setStep(2), 1000)
      return () => clearTimeout(timeout)
    }

    if (step === 2 && aiResponse.length < fullResponse.length) {
      const timeout = setTimeout(() => {
        setAiResponse(fullResponse.slice(0, aiResponse.length + 1))
      }, 30)
      return () => clearTimeout(timeout)
    }
  }, [step, userQuestion, aiResponse, isVisible, fullQuestion, fullResponse])

  const handlePlay = () => {
    setStep(0)
    setUserQuestion("")
    setAiResponse("")
    setIsPlaying(true)
    setTimeout(() => setIsPlaying(false), 15000)
  }

  const handleReset = () => {
    setStep(0)
    setUserQuestion("")
    setAiResponse("")
    setIsPlaying(false)
  }

  return (
    <section 
      ref={sectionRef} 
      className="relative py-20 sm:py-28 md:py-36 bg-gradient-to-b from-[#f5f3f0] to-[#faf9f6] overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className={`text-center mb-12 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-amber-900 mb-4">
              See It In Action
            </h2>
            <p className="text-xl md:text-2xl text-amber-800/70">
              Click play to watch a real conversation
            </p>
          </div>

          <Card className={`bg-white border-2 border-amber-200 shadow-2xl transition-all duration-1000 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}>
            <div className="p-8 md:p-12">
              {/* Demo Chat Interface */}
              <div className="space-y-6 min-h-[400px]">
                {/* User Message */}
                {userQuestion && (
                  <div className="flex gap-4 justify-end animate-in fade-in slide-in-from-right">
                    <div className="max-w-[80%] bg-amber-700 text-white rounded-2xl px-6 py-4 shadow-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-full bg-amber-600 flex items-center justify-center">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="text-xs font-semibold">You</span>
                      </div>
                      <p className="text-base leading-relaxed">{userQuestion}</p>
                      {userQuestion.length < fullQuestion.length && (
                        <span className="inline-block w-2 h-4 bg-white animate-pulse ml-1"></span>
                      )}
                    </div>
                  </div>
                )}

                {/* AI Response */}
                {aiResponse && (
                  <div className="flex gap-4 justify-start animate-in fade-in slide-in-from-left">
                    <div className="w-8 h-8 rounded-full bg-amber-600 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                    <div className="max-w-[80%] bg-amber-50 border border-amber-200 rounded-2xl px-6 py-4 shadow-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-semibold text-amber-900">Twinly AI</span>
                      </div>
                      <p className="text-base text-amber-900 leading-relaxed whitespace-pre-wrap">{aiResponse}</p>
                      {aiResponse.length < fullResponse.length && (
                        <span className="inline-block w-2 h-4 bg-amber-700 animate-pulse ml-1"></span>
                      )}
                    </div>
                  </div>
                )}

                {/* Empty State */}
                {!userQuestion && !aiResponse && (
                  <div className="flex items-center justify-center h-[400px]">
                    <p className="text-amber-700/60 text-lg">Click play to start the demo</p>
                  </div>
                )}
              </div>

              {/* Controls */}
              <div className="mt-8 flex justify-center gap-4">
                <Button
                  onClick={handlePlay}
                  disabled={isPlaying}
                  className="bg-amber-700 hover:bg-amber-800 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-lg"
                >
                  {isPlaying ? "Playing..." : "▶ Play Demo"}
                </Button>
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="border-2 border-amber-700 text-amber-700 hover:bg-amber-50 px-8 py-6 text-lg font-semibold rounded-full"
                >
                  Reset
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
