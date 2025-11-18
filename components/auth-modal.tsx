"use client"

import { useState } from "react"

import { X } from 'lucide-react'

import { Button } from "@/components/ui/button"

import { Input } from "@/components/ui/input"

import { Label } from "@/components/ui/label"

interface AuthModalProps {

  isOpen: boolean

  onClose: () => void

  mode: "signup" | "login"

  onSuccess: () => void

}

export default function AuthModal({ isOpen, onClose, mode, onSuccess }: AuthModalProps) {

  const [email, setEmail] = useState("")

  const [password, setPassword] = useState("")

  const [name, setName] = useState("")

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {

    e.preventDefault()

    // Here you would normally handle authentication

    // For now, we'll just trigger the success callback

    onSuccess()

  }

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

            {mode === "signup" ? "Create your account" : "Welcome back"}

          </h2>

          <p className="text-white/60 mb-6 font-mono text-sm">

            {mode === "signup" ? "Start saving your code versions today" : "Continue your coding journey"}

          </p>

          <form onSubmit={handleSubmit} className="space-y-4">

            {mode === "signup" && (

              <div className="space-y-2">

                <Label htmlFor="name" className="text-white/80 font-mono text-sm">

                  Name

                </Label>

                <Input

                  id="name"

                  type="text"

                  placeholder="John Doe"

                  value={name}

                  onChange={(e) => setName(e.target.value)}

                  className="bg-black/50 border-white/20 text-white placeholder:text-white/40 focus:border-white/40"

                  required

                />

              </div>

            )}

            <div className="space-y-2">

              <Label htmlFor="email" className="text-white/80 font-mono text-sm">

                Email

              </Label>

              <Input

                id="email"

                type="email"

                placeholder="you@example.com"

                value={email}

                onChange={(e) => setEmail(e.target.value)}

                className="bg-black/50 border-white/20 text-white placeholder:text-white/40 focus:border-white/40"

                required

              />

            </div>

            <div className="space-y-2">

              <Label htmlFor="password" className="text-white/80 font-mono text-sm">

                Password

              </Label>

              <Input

                id="password"

                type="password"

                placeholder="••••••••"

                value={password}

                onChange={(e) => setPassword(e.target.value)}

                className="bg-black/50 border-white/20 text-white placeholder:text-white/40 focus:border-white/40"

                required

              />

            </div>

            <Button

              type="submit"

              className="w-full bg-white text-black hover:bg-white/90 font-mono font-semibold h-11 mt-6"

            >

              {mode === "signup" ? "Sign up" : "Log in"}

            </Button>

          </form>

          <div className="mt-6 text-center">

            <p className="text-white/60 text-sm font-mono">

              {mode === "signup" ? "Already have an account?" : "Don't have an account?"}{" "}

              <button

                onClick={() => {

                  // This would toggle between signup and login

                  onClose()

                }}

                className="text-white hover:underline"

              >

                {mode === "signup" ? "Log in" : "Sign up"}

              </button>

            </p>

          </div>

          {/* Admin Bypass */}
          <div className="mt-6 pt-6 border-t border-white/10">
            <button
              onClick={() => {
                localStorage.setItem('admin_bypass', 'true')
                onSuccess()
              }}
              className="w-full text-white/60 hover:text-white text-sm font-mono py-2 px-4 rounded-lg border border-white/20 hover:border-white/40 transition-colors"
            >
              Admin Bypass (Dev Only)
            </button>
          </div>

        </div>

      </div>

    </div>

  )

}

