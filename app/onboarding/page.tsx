import { StudentOnboardingForm } from "@/components/student/onboarding-form"
import Link from "next/link"
import Image from "next/image"

export default function OnboardingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center">
            <Image src="/tuno-logo.webp" alt="Twinly" width={80} height={40} className="h-8 w-auto" />
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-2xl">
          {/* Title Section */}
          <div className="mb-8 text-center">
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">Join Twinly</h1>
            <p className="text-lg text-muted-foreground">Let's get you started</p>
          </div>

          {/* Onboarding Form */}
          <StudentOnboardingForm />

          {/* Footer Text */}
          <p className="mt-8 text-center text-sm text-muted-foreground">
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
