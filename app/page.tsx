"use client"

import { Download } from 'lucide-react'

import { Button } from "@/components/ui/button"

import HeroImage from "@/components/hero-image"

import FeatureVideo from "@/components/feature-video"

import Navbar from "@/components/navbar"

import InstallModal from "@/components/install-modal"

import Footer from "@/components/footer"

import SaveReviewRestoreSection from "@/components/save-review-restore-section"

import WhyNotGitSection from "@/components/why-not-git-section"

import { useState, useEffect } from "react"

import { useUser } from "@clerk/nextjs"

import { useRouter } from "next/navigation"

import AnnouncementBanner from "@/components/announcement-banner"

const VIDEO_URLS = {

  savePreview:

    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/save-review-restore-g3BK0sricXTSPMzxK4iGrmXBUwPt11.mp4",

  crossIde: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/cross-ides-PZyN9x34tNJsgQrbFkY3UUaatEaePh.mp4",

}

export default function Home() {

  const { isSignedIn, isLoaded } = useUser()

  const router = useRouter()

  const [isModalOpen, setIsModalOpen] = useState(false)

  const [isBannerVisible, setIsBannerVisible] = useState(true)

  const openInstallModal = () => {

    setIsModalOpen(true)

  }

  // Redirect signed-in users to dashboard
  useEffect(() => {

    if (isLoaded && isSignedIn) {

      router.push("/dashboard")

    }

  }, [isLoaded, isSignedIn, router])

  return (

    <div

      className={`min-h-screen bg-black text-white font-geist transition-all duration-300 ${isBannerVisible ? "pt-[108px] sm:pt-28" : "pt-20"}`}

    >

      {/* Announcement Banner */}

      <AnnouncementBanner onVisibilityChange={setIsBannerVisible} />

      {/* Navigation */}

      <Navbar isBannerVisible={isBannerVisible} />

      <div className="max-w-[1920px] mx-auto relative px-6 md:px-8">

        {/* Hero Section */}

        <section className="relative rounded-[16px] rounded-all-devices mt-2 mb-6 md:h-[calc(100vh-144px)] font-geist text-white flex flex-col">

          <div className="absolute inset-0 w-full h-full overflow-hidden rounded-[16px]">

            <div

              className="absolute inset-0 w-full h-full rounded-[16px]"

              style={{

                background: "linear-gradient(135deg, #22D3EE 0%, #FF5C28 50%, #FF5C9D 100%)",

              }}

            />

            <div

              className="absolute inset-0 w-full h-full rounded-[16px]"

              style={{

                backgroundColor: "rgba(0, 0, 0, 0.35)",

              }}

            />

          </div>

          <div className="relative w-full px-4 sm:px-6 lg:px-8 text-center pt-[38px] sm:pt-[50px] pb-8 md:pt-[70px] md:pb-12 z-10 flex flex-col h-full">

            {/* Mobile Layout */}

            <div className="flex flex-col md:hidden">

              <div className="mb-4">

                <h1

                  className="font-semibold mb-2 overflow-visible select-text heading-with-selection"

                  style={{

                    fontSize: "clamp(36px, 8vw, 154px)",

                    lineHeight: "1.1",

                    letterSpacing: "clamp(-2px, -0.04em, -5.18998px)",

                    fontFamily: 'var(--font-geist-sans), "GeistSans Fallback", sans-serif',

                    height: "auto",

                    maxWidth: "100%",

                    paddingBottom: "0",

                    marginBottom: "0.2em",

                    color: "#FFFFFF",

                    textShadow: "0 1px 2px rgba(0,0,0,0.3)",

                  }}

                  aria-label="Learn Anything with AI"

                >

                  Learn Anything

                  <br />

                  with AI

                </h1>

                <p

                  className="mx-auto h-auto select-text mb-3"

                  style={{

                    fontFamily:

                      'GeistMono, ui-monospace, SFMono-Regular, "Roboto Mono", Menlo, Monaco, "Liberation Mono", "DejaVu Sans Mono", "Courier New", monospace',

                    fontSize: "clamp(14px, 4vw, 22px)",

                    lineHeight: "1.3",

                    fontWeight: "400",

                    letterSpacing: "normal",

                    maxWidth: "2xl",

                    color: "#FFFFFF",

                    backgroundColor: "transparent",

                    "--selection-text-color": "#FFFFFF",

                    "--selection-background-color": "#000000",

                  }}

                >

                  Your AI tutor explains concepts through live voice, step-by-step reasoning, and automatic whiteboard drawings.

                </p>

              </div>

              <div className="flex items-center justify-center mb-6">

                <div className="w-full">

                  <HeroImage />

                </div>

              </div>

              <div>

                <div className="flex flex-col gap-3 sm:gap-4 mb-4">

                  <a

                    href="https://x.com/jackjack_eth"

                    target="_blank"

                    rel="noopener noreferrer"

                    className="bg-black hover:bg-black/80 flex items-center justify-center px-4 sm:px-6 w-full rounded-lg shadow-lg font-mono text-xs sm:text-sm md:text-base font-semibold tracking-wider text-white h-[50px] sm:h-[60px] border border-white/10"

                  >

                    GET STARTED

                  </a>

                </div>

              </div>

            </div>

            {/* Desktop Layout */}

            <div className="hidden md:flex md:flex-col md:flex-grow">

              <h1

                className="font-semibold mb-2 whitespace-nowrap overflow-visible select-text heading-with-selection"

                style={{

                  fontSize: "clamp(36px, 8vw, 154px)",

                  lineHeight: "1.1",

                  letterSpacing: "clamp(-2px, -0.04em, -5.18998px)",

                  fontFamily: 'var(--font-geist-sans), "GeistSans Fallback", sans-serif',

                  height: "auto",

                  maxWidth: "100%",

                  paddingBottom: "0",

                  marginBottom: "0.2em",

                  color: "#FFFFFF",

                  textShadow: "0 1px 2px rgba(0,0,0,0.3)",

                }}

                aria-label="Learn Anything with AI"

              >

                Learn Anything with AI

              </h1>

              <p

                className="mb-6 sm:mb-8 mx-auto h-auto select-text"

                style={{

                  fontFamily:

                    'GeistMono, ui-monospace, SFMono-Regular, "Roboto Mono", Menlo, Monaco, "Liberation Mono", "DejaVu Sans Mono", "Courier New", monospace',

                  fontSize: "clamp(16px, 4vw, 24px)",

                  lineHeight: "1.3",

                  fontWeight: "400",

                  letterSpacing: "normal",

                  maxWidth: "2xl",

                  color: "#FFFFFF",

                  backgroundColor: "transparent",

                  "--selection-text-color": "#FFFFFF",

                  "--selection-background-color": "#000000",

                }}

              >

                Your AI tutor explains concepts through live voice, step-by-step reasoning, and automatic whiteboard drawings.

              </p>

              <div className="flex flex-row justify-center gap-3 md:gap-4 mb-8">

                <a

                  href="https://x.com/jackjack_eth"

                  target="_blank"

                  rel="noopener noreferrer"

                  className="bg-black hover:bg-black/80 flex items-center justify-center px-4 md:px-6 lg:px-8 rounded-lg shadow-lg font-mono text-sm md:text-base font-semibold tracking-wider text-white h-[50px] md:h-[60px] min-w-[180px] md:min-w-[220px] border border-white/10"

                >

                  GET STARTED

                </a>

              </div>

              <div className="relative w-full flex-grow flex items-center justify-center rounded-md overflow-hidden">

                <div className="w-full sm:w-[85%] md:max-w-[1200px] mx-auto">

                  <HeroImage />

                </div>

              </div>

            </div>

          </div>

        </section>

        <section className="pb-12 md:pb-16 bg-black mt-[60px] md:mt-[112px]">

          <div className="container mx-auto px-4 text-center">

            <p

              className="uppercase mb-6 md:mb-8"

              style={{

                fontFamily:

                  'GeistMono, ui-monospace, SFMono-Regular, "Roboto Mono", Menlo, Monaco, "Liberation Mono", "DejaVu Sans Mono", "Courier New", monospace',

                fontSize: "14px",

                lineHeight: "18px",

                fontWeight: "400",

                letterSpacing: "0.5px",

                color: "#999999",

              }}

            >

              Learn any subject

            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-y-8 sm:gap-y-12 gap-x-6 md:gap-x-8 mb-8 md:mb-12 max-w-6xl mx-auto">

              <CompanyName name="Mathematics" />

              <CompanyName name="Physics" />

              <CompanyName name="Chemistry" />

              <CompanyName name="Biology" />

              <CompanyName name="Computer Science" />

              <CompanyName name="Engineering" noWrapDesktop={true} />

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-y-8 sm:gap-y-12 gap-x-6 md:gap-x-8 max-w-4xl mx-auto">

              <CompanyName name="History" />

              <CompanyName name="Literature" noWrapDesktop={true} />

              <CompanyName name="Economics" noWrapDesktop={true} />

              <CompanyName name="Languages" noWrapDesktop={true} />

            </div>

          </div>

        </section>

        <section className="py-16 md:py-24 bg-black">

          <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center mb-12">

            <h2

              className="mb-4 font-semibold"

              style={{

                backgroundImage: "linear-gradient(rgb(245, 245, 245), rgb(245, 245, 245) 29%, rgb(153, 153, 153))",

                color: "transparent",

                fontFamily: "GeistSans, sans-serif",

                fontSize: "clamp(32px, 6vw, 52px)",

                fontWeight: 600,

                letterSpacing: "clamp(-1.5px, -0.04em, -2.08px)",

                lineHeight: "1.15",

                textAlign: "center",

                WebkitBackgroundClip: "text",

                backgroundClip: "text",

              }}

            >

              50,000+ Students Learning Smarter

            </h2>

            <p

              className="max-w-3xl mx-auto text-white/80"

              style={{

                fontFamily: "GeistMono, monospace",

                fontSize: "clamp(16px, 3vw, 22px)",

                lineHeight: "1.4",

                textAlign: "center",

              }}

            >

              From high school to grad school — students worldwide trust Twinly for clarity, speed, and deeper understanding.

            </p>

          </div>

          <div className="space-y-8 overflow-hidden">

            <div className="relative">

              <div className="flex animate-scroll-left whitespace-nowrap">

                <div className="flex items-center">

                  {[

                    { name: "University of Toronto", logo: "/university-of-toronto-logo.jpg" },

                    { name: "McGill University", logo: "/mcgill-university-logo.jpg" },

                    { name: "University of British Columbia", logo: "/ubc-logo.jpg" },

                    { name: "McMaster University", logo: "/mcmaster-logo.jpg" },

                    { name: "University of Alberta", logo: "/university-of-alberta-logo.jpg" },

                    { name: "University of Waterloo", logo: "/waterloo-logo.jpg" },

                    { name: "Western University", logo: "/western-university-logo.jpg" },

                    { name: "Queen's University", logo: "/queens-university-logo.jpg" },

                    { name: "University of Calgary", logo: "/university-of-calgary-logo.jpg" },

                    { name: "University of Ottawa", logo: "/university-of-ottawa-logo.jpg" },

                  ]

                    .concat([

                      { name: "University of Toronto", logo: "/university-of-toronto-logo.jpg" },

                      { name: "McGill University", logo: "/mcgill-university-logo.jpg" },

                      { name: "University of British Columbia", logo: "/ubc-logo.jpg" },

                      { name: "McMaster University", logo: "/mcmaster-logo.jpg" },

                      { name: "University of Alberta", logo: "/university-of-alberta-logo.jpg" },

                      { name: "University of Waterloo", logo: "/waterloo-logo.jpg" },

                      { name: "Western University", logo: "/western-university-logo.jpg" },

                      { name: "Queen's University", logo: "/queens-university-logo.jpg" },

                      { name: "University of Calgary", logo: "/university-of-calgary-logo.jpg" },

                      { name: "University of Ottawa", logo: "/university-of-ottawa-logo.jpg" },

                    ])

                    .map((university, index) => (

                      <span

                        key={index}

                        className="flex items-center gap-3"

                        style={{

                          fontFamily: 'GeistSans, "GeistSans Fallback", sans-serif',

                          fontSize: "20px",

                          lineHeight: "28px",

                          fontWeight: "700",

                          letterSpacing: "normal",

                          color: "#999999",

                          whiteSpace: "nowrap",

                          padding: "0 1.5rem",

                        }}

                      >

                        <img 

                          src={university.logo || "/placeholder.svg"} 

                          alt={`${university.name} logo`}

                          className="w-10 h-10 object-contain"

                        />

                        {university.name}

                      </span>

                    ))}

                </div>

              </div>

            </div>

            <div className="relative">

              <div className="flex animate-scroll-right whitespace-nowrap">

                <div className="flex items-center">

                  {[

                    { name: "Simon Fraser University", logo: "/sfu-logo.jpg" },

                    { name: "Dalhousie University", logo: "/dalhousie-university-logo.jpg" },

                    { name: "University of Victoria", logo: "/uvic-logo.jpg" },

                    { name: "York University", logo: "/york-university-logo.jpg" },

                    { name: "Carleton University", logo: "/carleton-university-logo.jpg" },

                    { name: "University of Saskatchewan", logo: "/usask-logo.jpg" },

                    { name: "University of Manitoba", logo: "/umanitoba-logo.jpg" },

                    { name: "Concordia University", logo: "/concordia-university-logo.jpg" },

                    { name: "Université Laval", logo: "/universite-laval-logo.jpg" },

                    { name: "University of Guelph", logo: "/university-of-guelph-logo.jpg" },

                  ]

                    .concat([

                      { name: "Simon Fraser University", logo: "/sfu-logo.jpg" },

                      { name: "Dalhousie University", logo: "/dalhousie-university-logo.jpg" },

                      { name: "University of Victoria", logo: "/uvic-logo.jpg" },

                      { name: "York University", logo: "/york-university-logo.jpg" },

                      { name: "Carleton University", logo: "/carleton-university-logo.jpg" },

                      { name: "University of Saskatchewan", logo: "/usask-logo.jpg" },

                      { name: "University of Manitoba", logo: "/umanitoba-logo.jpg" },

                      { name: "Concordia University", logo: "/concordia-university-logo.jpg" },

                      { name: "Université Laval", logo: "/universite-laval-logo.jpg" },

                      { name: "University of Guelph", logo: "/university-of-guelph-logo.jpg" },

                    ])

                    .map((university, index) => (

                      <span

                        key={index}

                        className="flex items-center gap-3"

                        style={{

                          fontFamily: 'GeistSans, "GeistSans Fallback", sans-serif',

                          fontSize: "20px",

                          lineHeight: "28px",

                          fontWeight: "700",

                          letterSpacing: "normal",

                          color: "#999999",

                          whiteSpace: "nowrap",

                          padding: "0 1.5rem",

                        }}

                      >

                        <img 

                          src={university.logo || "/placeholder.svg"} 

                          alt={`${university.name} logo`}

                          className="w-10 h-10 object-contain"

                        />

                        {university.name}

                      </span>

                    ))}

                </div>

              </div>

            </div>

          </div>

        </section>

        <SaveReviewRestoreSection onOpenInstall={openInstallModal} />

        {/* Works on Any Device, Anywhere */}

        <WhyNotGitSection onOpenInstall={openInstallModal} />

        <Footer />

      </div>

      <InstallModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

    </div>

  )

}

function CompanyName({

  name,

  noWrapDesktop = false,

  className = "",

}: { name: string; noWrapDesktop?: boolean; className?: string }) {

  return (

    <div className={`flex justify-center items-center h-10 px-2 ${className}`}>

      <span

        className={`text-[#999999] text-center ${noWrapDesktop ? "md:whitespace-nowrap" : ""}`}

        style={{

          fontFamily: 'GeistSans, "GeistSans Fallback", sans-serif',

          fontSize: "20px",

          lineHeight: "28px",

          fontWeight: "700",

          letterSpacing: "normal",

        }}

      >

        {name}

      </span>

    </div>

  )

}

function FeatureVideoSection({

  title,

  description,

  videoSrc,

  fallbackVideoSrc,

  gradientClass,

}: {

  title: string

  description: string

  videoSrc: string

  fallbackVideoSrc?: string

  gradientClass: string

}) {

  return (

    <div className="my-24">

      <div className="text-center mb-6 md:mb-12 px-4">

        <h2

          className="mb-4 font-semibold"

          style={{

            backgroundImage: "linear-gradient(rgb(245, 245, 245), rgb(245, 245, 245) 29%, rgb(153, 153, 153))",

            color: "transparent",

            fontFamily: "GeistSans, sans-serif",

            fontSize: "clamp(32px, 6vw, 52px)",

            fontWeight: 600,

            letterSpacing: "clamp(-1.5px, -0.04em, -2.08px)",

            lineHeight: "1.15",

            textAlign: "center",

            WebkitBackgroundClip: "text",

            backgroundClip: "text",

          }}

        >

          {title}

        </h2>

        <p

          className="max-w-2xl mx-auto"

          style={{

            color: "#f5f5f5",

            fontFamily: "GeistMono, monospace",

            fontSize: "clamp(16px, 3vw, 22px)",

            lineHeight: "1.3",

            textAlign: "center",

          }}

        >

          {description}

        </p>

      </div>

      <div className="flex justify-center">

        <div className={`gradient-container ${gradientClass} max-w-[1296px] w-full`}>

          <div className="absolute inset-0 bg-black/35 rounded-[16px]"></div>

          <div className="noise-texture"></div>

          <div className="relative z-10 pt-4 sm:pt-12 md:pt-16 pb-0 px-4 sm:px-6 md:px-12">

            <div className="rounded-t-lg overflow-hidden shadow-2xl max-w-4xl mx-auto border border-white/10 border-b-0">

              <FeatureVideo src={videoSrc} alt={title} fallbackSrc={fallbackVideoSrc} />

            </div>

          </div>

        </div>

      </div>

    </div>

  )

}
