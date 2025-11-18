"use client"

import { ArrowUp } from 'lucide-react'

import Link from 'next/link'

export default function Footer() {

  const scrollToTop = () => {

    window.scrollTo({ top: 0, behavior: 'smooth' })

  }

  return (

    <footer className="bg-black text-white py-12">

      <div className="container mx-auto px-6">

        {/* Top row with links */}

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pb-8 border-b border-white/10">

          {/* Left links */}

          <div className="flex gap-8">

            <Link 

              href="/terms" 

              className="text-white/80 hover:text-white transition-colors"

            >

              Terms & Policies

            </Link>

            <Link 

              href="/privacy" 

              className="text-white/80 hover:text-white transition-colors"

            >

              Privacy Policy

            </Link>

          </div>

          {/* Right social links */}

          <div className="flex gap-8">

            <Link 

              href="https://instagram.com" 

              target="_blank"

              rel="noopener noreferrer"

              className="text-white/80 hover:text-white transition-colors"

            >

              Instagram

            </Link>

            <Link 

              href="https://linkedin.com" 

              target="_blank"

              rel="noopener noreferrer"

              className="text-white/80 hover:text-white transition-colors"

            >

              LinkedIn

            </Link>

          </div>

        </div>

        {/* Copyright and back to top */}

        <div className="flex flex-col items-center gap-4 pt-8">

          <p className="text-white/60 text-sm">

            © 2025 Tuno. All Rights Reserved.

          </p>

          <button 

            onClick={scrollToTop}

            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors group"

          >

            <span>Back to Top</span>

            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />

          </button>

        </div>

      </div>

    </footer>

  )

}
