"use client"

import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { Footer } from "@/components/footer"
import { InteractiveDemo } from "@/components/interactive-demo"
import { PlatformFeatures } from "@/components/platform-features"
import { FAQSection } from "@/components/faq-section"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <HeroSection />

        <div className="w-full">
          <InteractiveDemo />
        </div>

        <div className="w-full">
          <PlatformFeatures />
        </div>

        {/* The "Tutors, Join Waitlist" section you asked to remove was here.
          It has been deleted.
        */}

        <FAQSection />
      </main>

      <Footer />

      {/* The WaitlistModal and its logic have been removed from this file. */}
    </div>
  )
}