"use client"

import { useEffect, useState, useRef } from "react"
import { Headphones, Eye, Palette, Zap, MessageSquare, BookOpen } from "lucide-react"
import { Card } from "@/components/ui/card"

export function WhyTwinly() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const benefits = [
    {
      icon: Headphones,
      title: "Learn as You Listen",
      description: "Studies show that auditory learning enhances memory retention by up to 40%. Twinly uses voice-first learning so you absorb information faster than reading alone."
    },
    {
      icon: Palette,
      title: "Interactive Whiteboard",
      description: "See concepts come to life on our integrated whiteboard. Visual learners get the best of both worlds - hear explanations while watching them drawn out in real-time."
    },
    {
      icon: Zap,
      title: "Instant Responses",
      description: "No more waiting for office hours or scheduling sessions. Get help instantly, anytime you need it. Your AI tutor is always available."
    },
    {
      icon: MessageSquare,
      title: "Natural Conversation",
      description: "Ask questions naturally, just like talking to a real tutor. Twinly understands context and builds on previous conversations for personalized learning."
    },
    {
      icon: BookOpen,
      title: "All Subjects Covered",
      description: "From calculus to chemistry, literature to physics - Twinly helps with every subject. One tutor for everything you need to learn."
    }
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current)
    }
  }, [])

  return (
    <section 
      ref={sectionRef} 
      className="relative py-20 sm:py-28 md:py-36 bg-gradient-to-b from-[#faf9f6] to-[#f5f3f0] overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-amber-900 mb-4">
              Why Twinly?
            </h2>
            <p className="text-xl md:text-2xl text-amber-800/70 max-w-3xl mx-auto">
              The fastest, most effective way to learn. Built for how your brain actually works.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <Card
                  key={index}
                  className={`bg-white border-2 border-amber-200 shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 ${
                    isVisible 
                      ? "opacity-100 translate-y-0" 
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="p-8">
                    <div className="w-14 h-14 rounded-xl bg-amber-100 flex items-center justify-center mb-6">
                      <Icon className="w-7 h-7 text-amber-700" />
                    </div>
                    <h3 className="text-2xl font-bold text-amber-900 mb-3">
                      {benefit.title}
                    </h3>
                    <p className="text-base text-amber-800/80 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </Card>
              )
            })}
          </div>

          {/* Key Differentiator */}
          <div className={`mt-16 text-center transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
            <Card className="bg-gradient-to-br from-amber-50 to-amber-100 border-2 border-amber-300 shadow-xl p-10">
              <h3 className="text-3xl md:text-4xl font-bold text-amber-900 mb-4">
                Learning That Fits Your Style
              </h3>
              <p className="text-xl text-amber-800/80 max-w-3xl mx-auto leading-relaxed">
                Traditional study methods force you to read and reread. Twinly combines voice learning with visual tools, 
                so you understand concepts the first time. No more endless note-taking or confusing textbooks - just natural 
                conversations that stick in your memory.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

