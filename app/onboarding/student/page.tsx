import { StudentOnboardingForm } from "@/components/student/onboarding-form"
import Image from "next/image"
import Link from "next/link"

export default function StudentOnboardingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center">
            <Image src="/tuno-logo.webp" alt="Tuno" width={80} height={40} className="h-8 w-auto" />
          </Link>
          <Link href="/onboarding" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Back to role selection
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-2xl">
          <StudentOnboardingForm />
        </div>
      </main>
    </div>
  )
}