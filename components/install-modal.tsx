"use client"

import { X } from 'lucide-react'

import { Button } from "@/components/ui/button"

interface InstallModalProps {

  isOpen: boolean

  onClose: () => void

}

export default function InstallModal({ isOpen, onClose }: InstallModalProps) {

  if (!isOpen) return null

  return (

    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">

      {/* Backdrop */}

      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}

      <div className="relative w-full max-w-md bg-[#1a1a1a] rounded-2xl border border-white/10 shadow-2xl">

        {/* Close button */}

        <button

          onClick={onClose}

          className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"

        >

          <X className="h-5 w-5" />

        </button>

        {/* Content */}

        <div className="p-8">

          <h2 className="text-2xl font-semibold text-white mb-2 font-sans">

            Install Twinly

          </h2>

          <p className="text-white/60 mb-6 font-mono text-sm">

            Get started with Twinly by installing our desktop app or browser extension.

          </p>

          <div className="space-y-4">

            <Button

              className="w-full bg-white text-black hover:bg-white/90 font-mono font-semibold h-11"

              onClick={() => window.open("https://x.com/jackjack_eth", "_blank")}

            >

              Download Desktop App

            </Button>

            <Button

              variant="outline"

              className="w-full border-white/20 text-white hover:bg-white/10 font-mono font-semibold h-11"

              onClick={() => window.open("https://x.com/jackjack_eth", "_blank")}

            >

              Install Browser Extension

            </Button>

          </div>

        </div>

      </div>

    </div>

  )

}

