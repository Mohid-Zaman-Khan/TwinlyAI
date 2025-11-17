"use client"

import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { Footer } from "@/components/footer"
import { InteractiveDemo } from "@/components/interactive-demo"
import { WhyTwinly } from "@/components/why-twinly"
import { FAQSection } from "@/components/faq-section"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf9f6]">
      <Header />

      <main className="flex-1">
        <HeroSection />

        <div className="w-full">
          <InteractiveDemo />
        </div>

        <div className="w-full">
          <WhyTwinly />
        </div>

        <FAQSection />
      </main>

      <Footer />
    </div>
  )
}
