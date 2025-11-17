"use client"

import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabaseClient"
import StudentDashboard from "@/components/student/dashboard"

export default function StudentDashboardPage() {
  const router = useRouter()

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut()
      router.push("/")
    } catch (error) {
      console.error("Error signing out:", error)
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#343541]">
      {/* Logout Header */}
      <header className="h-16 border-b border-gray-700 bg-[#343541] flex items-center justify-end px-6">
        <button
          onClick={handleLogout}
          className="px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-700 rounded-lg transition-colors font-medium"
        >
          Log out
        </button>
      </header>
      <main className="flex-1">
        <StudentDashboard />
      </main>
    </div>
  )
}
