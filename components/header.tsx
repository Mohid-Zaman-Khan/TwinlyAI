"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { SignInButton, SignUpButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs"

export function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "h-16 bg-transparent backdrop-blur-md" : "h-20 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12 h-full">
        <div className="flex h-full items-center justify-between">
          {/* Child 1: Logo (will be on the left) */}
          <Link href="/" className="flex items-center gap-2 group">
            <Image
              src="/tuno-logo.png"
              alt="Tuno"
              width={180}
              height={90}
              className={`object-contain transition-all duration-500 ${scrolled ? "h-12 w-auto" : "h-16 w-auto"}`}
              priority
            />
          </Link>

          {/* Child 2: Buttons (will be on the right) */}
          <div className="flex items-center gap-3">
            <SignedOut>
              <SignInButton mode="modal">
                <Button
                  size="sm"
                  variant="ghost"
                  className={`rounded-full px-4 border-2 border-foreground/10 hover:border-foreground/30 transition-all duration-300 font-medium ${
                    scrolled ? "h-8 text-sm" : "h-10 text-base"
                  }`}
                >
                  Log in
                </Button>
              </SignInButton>

              <SignUpButton mode="modal">
                <Button
                  size="sm"
                  variant="ghost"
                  className={`rounded-full px-4 border-2 border-foreground/10 hover:border-foreground/30 transition-all duration-300 font-medium ${
                    scrolled ? "h-8 text-sm" : "h-10 text-base"
                  }`}
                >
                  Sign up
                </Button>
              </SignUpButton>
            </SignedOut>

            <SignedIn>
              <Link href="/dashboard">
                <Button
                  size="sm"
                  variant="ghost"
                  className={`rounded-full px-4 border-2 border-foreground/10 hover:border-foreground/30 transition-all duration-300 font-medium ${
                    scrolled ? "h-8 text-sm" : "h-10 text-base"
                  }`}
                >
                  Dashboard
                </Button>
              </Link>
              <UserButton />
            </SignedIn>
          </div>
        </div>
      </div>
    </header>
  )
}
