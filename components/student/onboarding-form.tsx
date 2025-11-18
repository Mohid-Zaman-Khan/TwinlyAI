"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter } from "next/navigation"
import { Checkbox } from "@/components/ui/checkbox"

const subjects = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "Computer Science",
  "English",
  "History",
  "Economics",
  "Psychology",
  "Statistics",
  "Engineering",
  "Foreign Languages",
]

const educationLevels = [
  "High School",
  "University",
  "Graduate School",
  "Other",
]

export function StudentOnboardingForm() {
  const router = useRouter()
  
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [age, setAge] = useState("")
  const [educationLevel, setEducationLevel] = useState<string | undefined>(undefined)
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([])

  const toggleSubject = useCallback((subject: string) => {
    setSelectedSubjects(prev => {
      const isCurrentlySelected = prev.includes(subject)
      if (isCurrentlySelected) {
        return prev.filter((s) => s !== subject)
      } else {
        return [...prev, subject]
      }
    })
  }, [])
  
  const handleEducationLevelChange = useCallback((value: string) => {
    setEducationLevel(value)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate all fields are filled
    if (!fullName || !email || !age || !educationLevel || selectedSubjects.length === 0) {
      alert("Please fill in all fields and select at least one subject")
      return
    }

    // Here you would typically save to database
    // For now, just navigate to dashboard
    console.log("Onboarding data:", {
      fullName,
      email,
      age,
      educationLevel,
      selectedSubjects,
    })

    // Set admin bypass for development
    localStorage.setItem('admin_bypass', 'true')
    router.push("/dashboard")
  }

  const isFormValid = fullName && email && age && educationLevel !== undefined && selectedSubjects.length > 0

  return (
    <div className="space-y-6 animate-fade-in">
      <Card className="p-6 bg-gradient-to-br from-card to-primary/5 border-primary/20 shadow-lg">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-2">Create your account</h2>
          <p className="text-sm text-muted-foreground">Tell us a bit about yourself</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <Label htmlFor="fullName">Full Name</Label>
            <Input
              id="fullName"
              placeholder="Jane Smith"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-2"
              required
            />
          </div>

          {/* Email */}
          <div>
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              placeholder="jane@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2"
              required
            />
          </div>

          {/* Age */}
          <div>
            <Label htmlFor="age">Age</Label>
            <Input
              id="age"
              type="number"
              placeholder="18"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="mt-2"
              min="1"
              max="120"
              required
            />
          </div>

          {/* Education Level */}
          <div>
            <Label>Education Level</Label>
            <Select value={educationLevel} onValueChange={handleEducationLevelChange}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Select your education level" />
              </SelectTrigger>
              <SelectContent>
                {educationLevels.map((level) => (
                  <SelectItem key={level} value={level}>
                    {level}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Subjects */}
          <div>
            <Label>What subjects do you need help with?</Label>
            <p className="text-sm text-muted-foreground mb-3">Select all that apply</p>
            <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
              {subjects.map((subject) => {
                const isSelected = selectedSubjects.includes(subject)
                return (
                  <Card
                    key={subject}
                    className={`p-4 transition-all ${
                      isSelected
                        ? "border-primary bg-primary/10 shadow-md"
                        : "hover:border-primary/50 hover:shadow-sm"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Checkbox
                        checked={isSelected}
                        onCheckedChange={() => toggleSubject(subject)}
                        id={`subject-${subject}`}
                      />
                      <Label 
                        htmlFor={`subject-${subject}`}
                        className="cursor-pointer font-medium flex-1"
                      >
                        {subject}
                      </Label>
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full shadow-lg hover:shadow-xl transition-all"
            size="lg"
            disabled={!isFormValid}
          >
            Get Started
          </Button>
        </form>
      </Card>
    </div>
  )
}
