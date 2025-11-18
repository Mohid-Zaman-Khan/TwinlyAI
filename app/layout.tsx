import type React from "react"
import "./globals.css"
import type { Metadata } from "next"
import { ThemeProvider } from "@/components/theme-provider"
import { GeistSans } from "geist/font/sans"
import { ClerkProvider } from "@clerk/nextjs"

export const metadata: Metadata = {
  title: "Twinly – Your AI Tutor with Voice, Whiteboard & Step-by-Step Reasoning | Learn Any Subject 24/7",
  description:
    "Twinly is your personal AI tutor that explains concepts through live conversation, automatic whiteboard drawings, and step-by-step reasoning. Master math, physics, coding, languages, and more. Available 24/7 on any device. Smarter, faster, and clearer than any human tutor.",
  keywords:
    "AI tutor, online tutoring, learn math, physics tutor, chemistry help, coding tutor, step-by-step learning, whiteboard AI, voice tutoring, 24/7 tutoring, personalized learning, AI learning assistant, homework help, study assistant",
  authors: [{ name: "Twinly Team" }],
  creator: "Twinly",
  publisher: "Twinly",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://runyoyo.com",
    siteName: "Twinly - AI Tutor",
    title: "Twinly – Your 24/7 AI Tutor with Voice & Whiteboard",
    description:
      "Learn anything with your personal AI tutor. Get instant explanations through live voice, automatic whiteboard drawings, and step-by-step problem solving. Smarter than any human tutor. Available 24/7.",
    images: [
      {
        url: "https://runyoyo.com/images/og-new.jpeg",
        width: 1200,
        height: 630,
        alt: "Twinly AI Tutor interface showing whiteboard explanation and voice interaction",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Twinly – Your 24/7 AI Tutor with Voice & Whiteboard",
    description:
      "Get instant help with homework, projects, and learning. Your AI tutor explains concepts through voice, draws on a whiteboard, and solves problems step-by-step. Try it free.",
    images: ["https://runyoyo.com/images/og-new.jpeg"],
    creator: "@jackjack_eth",
    site: "@yoyo_dev",
  },
  alternates: {
    canonical: "https://runyoyo.com",
  },
  category: "Education",
  classification: "Educational Technology",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    other: [{ rel: "manifest", url: "/site.webmanifest" }],
  },
  generator: "Next.js",
  applicationName: "Twinly - AI Tutor",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={GeistSans.className} suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@geist-ui/core@latest/dist/geist-ui.css" />
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://hebbkx1anhila5yf.public.blob.vercel-storage.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Software Application JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "Twinly - AI Tutor",
              description:
                "Twinly is your personal AI tutor that teaches any subject through live voice conversation, automatic whiteboard explanations, and step-by-step reasoning. Available 24/7 on any device.",
              url: "https://runyoyo.com",
              applicationCategory: "EducationalApplication",
              operatingSystem: "Windows, macOS, Linux, iOS, Android",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
              author: {
                "@type": "Organization",
                name: "Twinly",
                url: "https://runyoyo.com",
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                ratingCount: "50000",
              },
              featureList: [
                "Live voice conversation with AI tutor",
                "Automatic whiteboard drawings and diagrams",
                "Step-by-step problem solving",
                "Learn any subject: math, physics, coding, languages",
                "24/7 availability",
                "Cross-device compatibility",
                "Personalized learning paths",
                "Real-time clarifications",
              ],
              audience: {
                "@type": "Audience",
                audienceType: "Students, learners, professionals seeking knowledge",
              },
            }),
          }}
        />
        {/* FAQ JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "How does Twinly explain concepts?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Twinly uses three powerful methods: live voice conversation (you can talk and ask follow-up questions), automatic whiteboard drawings (visual explanations appear as the AI speaks), and step-by-step reasoning (breaking complex problems into simple, clear steps).",
                  },
                },
                {
                  "@type": "Question",
                  name: "Is it really free?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes — Twinly offers a generous free tier with unlimited basic tutoring. Premium plans with advanced features are available for power learners.",
                  },
                },
                {
                  "@type": "Question",
                  name: "What subjects can Twinly teach?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Everything. Math, physics, chemistry, biology, computer science, engineering, history, literature, economics, languages — if you can learn it, Twinly can teach it. The AI adapts to any subject and any level.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How is Twinly better than a human tutor?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Twinly is available 24/7, never gets tired or impatient, explains concepts at your exact pace, costs a fraction of human tutors, and can visualize any concept instantly on a whiteboard. It's infinitely patient and adapts to your learning style in real-time.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Does it work with voice?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Absolutely. You can speak your questions naturally, and Twinly responds with clear, conversational voice explanations. It's like having a real tutor sitting next to you — but smarter and always available.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Can I use it for homework help?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. Twinly doesn't just give you answers — it teaches you how to solve problems step-by-step. You'll understand the concepts, not just copy solutions. Perfect for homework, test prep, and deep learning.",
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <ClerkProvider>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
            {children}
          </ThemeProvider>
        </ClerkProvider>
      </body>
    </html>
  )
}
