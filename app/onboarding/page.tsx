import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { GraduationCap, BookOpen } from "lucide-react"

export default function OnboardingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center">
            <Image src="/tuno-logo.webp" alt="Tuno" width={80} height={40} className="h-8 w-auto" />
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-4xl">
          {/* Title Section */}
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">Join Tuno</h1>
            <p className="text-lg text-muted-foreground">Choose how you'd like to get started</p>
          </div>

          {/* Role Selection Cards */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* Tutor Card */}
            <Link href="/onboarding/tutor">
              <Card className="group relative overflow-hidden border-2 border-border bg-card p-8 transition-all hover:border-foreground hover:shadow-xl h-full">
                {/* UPDATED: Added h-full flex flex-col */}
                <div className="relative z-10 h-full flex flex-col">
                  {/* UPDATED: Added flex-grow wrapper div */}
                  <div className="flex-grow">
                    <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-foreground text-background transition-transform group-hover:scale-110">
                      <GraduationCap className="h-8 w-8" />
                    </div>

                    <h2 className="mb-3 text-2xl font-bold text-foreground">Become a Tutor</h2>

                    <p className="mb-6 text-muted-foreground leading-relaxed">
                      Share your knowledge and earn money helping students succeed. Set your own schedule and get paid by
                      the minute.
                    </p>

                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-foreground" />
                        <span>Flexible hours</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-foreground" />
                        <span>Earn $0.40/minute</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-foreground" />
                        <span>Help students learn</span>
                      </div>
                    </div>
                  </div>

                  {/* This block is now pushed to the bottom */}
                  <div className="mt-8">
                    <Button className="w-full bg-foreground text-background hover:bg-foreground/90">
                      Apply as Tutor
                    </Button>
                  </div>
                </div>
              </Card>
            </Link>

            {/* Student Card */}
            <Link href="/onboarding/student">
              <Card className="group relative overflow-hidden border-2 border-border bg-card p-8 transition-all hover:border-foreground hover:shadow-xl h-full">
                {/* UPDATED: Added h-full flex flex-col */}
                <div className="relative z-10 h-full flex flex-col">
                  {/* UPDATED: Added flex-grow wrapper div */}
                  <div className="flex-grow">
                    <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-foreground text-background transition-transform group-hover:scale-110">
                      <BookOpen className="h-8 w-8" />
                    </div>

                    <h2 className="mb-3 text-2xl font-bold text-foreground">I'm a Student</h2>

                    <p className="mb-6 text-muted-foreground leading-relaxed">
                      Get instant help from verified tutors. Connect in ~30 seconds and only pay for the time you need.
                    </p>

                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-foreground" />
                        <span>Connect in ~30 seconds</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-foreground" />
                        <span>Pay by the minute</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-foreground" />
                        <span>Verified tutors only</span>
                      </div>
                    </div>
                  </div>

                  {/* This block is now pushed to the bottom */}
                  <div className="mt-8">
                    <Button className="w-full bg-foreground text-background hover:bg-foreground/90">Get Started</Button>
                  </div>
                </div>
              </Card>
            </Link>
          </div>

          {/* Footer Text */}
          <p className="mt-12 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-foreground underline underline-offset-4 hover:text-foreground/80"
            >
              Sign in
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}