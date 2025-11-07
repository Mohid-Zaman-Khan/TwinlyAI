"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Sparkles, GraduationCap, BookOpen } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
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

export function StudentOnboardingForm() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const totalSteps = 3

  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [age, setAge] = useState("")
  const [parentEmail, setParentEmail] = useState("")

  const [educationLevel, setEducationLevel] = useState("")
  const [specificYear, setSpecificYear] = useState("")

  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([])

  // ensure this is always a boolean (age may be an empty string while typing)
  const isUnder14 = age ? Number.parseInt(age) < 14 : false

  const toggleSubject = (subject: string) => {
    if (selectedSubjects.includes(subject)) {
      setSelectedSubjects(selectedSubjects.filter((s) => s !== subject))
    } else {
      setSelectedSubjects([...selectedSubjects, subject])
    }
  }

  const handleComplete = () => {
    // Navigate to student dashboard or matching page
    router.push("/student/dashboard")
  }

  const progress = (step / totalSteps) * 100

  const getYearOptions = () => {
    switch (educationLevel) {
      case "highschool":
        return ["9th Grade", "10th Grade", "11th Grade", "12th Grade"]
      case "uni":
        return ["Freshman", "Sophomore", "Junior", "Senior", "Graduate"]
      case "past-highschool":
        return []
      case "other":
        return []
      default:
        return []
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <Card className="p-6 bg-gradient-to-br from-card to-primary/5 border-primary/20 shadow-lg">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-primary">
              Step {step} of {totalSteps}
            </span>
            <span className="text-sm font-medium text-muted-foreground">{Math.round(progress)}% complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {step === 1 && (
          <div className="space-y-6 animate-scale-in">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Create your account</h2>
              <p className="text-sm text-muted-foreground">Let's get to know you</p>
            </div>

            <div>
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                placeholder="Jane Smith"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="jane@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2"
              />
            </div>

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
              />
            </div>

            {isUnder14 && (
              <div className="animate-scale-in">
                <Label htmlFor="parentEmail">Parent's Email Address</Label>
                <Input
                  id="parentEmail"
                  type="email"
                  placeholder="parent@example.com"
                  value={parentEmail}
                  onChange={(e) => setParentEmail(e.target.value)}
                  className="mt-2"
                />
                <p className="text-xs text-muted-foreground mt-1.5">Required for users under 14 years old</p>
              </div>
            )}

            <Button
              className="w-full shadow-md hover:shadow-lg transition-all"
              size="lg"
              onClick={() => setStep(2)}
              disabled={!fullName || !email || !age || (isUnder14 && !parentEmail)}
            >
              Continue
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-scale-in">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
                <GraduationCap className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Your education level</h2>
              <p className="text-sm text-muted-foreground">Help us match you with the right tutors</p>
            </div>

            <div>
              <Label htmlFor="educationLevel">What level of education are you at?</Label>
              <Select value={educationLevel} onValueChange={setEducationLevel}>
                <SelectTrigger id="educationLevel" className="mt-2">
                  <SelectValue placeholder="Select your education level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="highschool">High School</SelectItem>
                  <SelectItem value="uni">University</SelectItem>
                  <SelectItem value="past-highschool">Past High School</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {educationLevel && getYearOptions().length > 0 && (
              <div className="animate-scale-in">
                <Label htmlFor="specificYear">
                  {educationLevel === "highschool" ? "What grade are you in?" : "What year are you in?"}
                </Label>
                <Select value={specificYear} onValueChange={setSpecificYear}>
                  <SelectTrigger id="specificYear" className="mt-2">
                    <SelectValue placeholder={`Select your ${educationLevel === "highschool" ? "grade" : "year"}`} />
                  </SelectTrigger>
                  <SelectContent>
                    {getYearOptions().map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {educationLevel && (educationLevel === "past-highschool" || educationLevel === "other") && (
              <div className="animate-scale-in">
                <Label htmlFor="specificYearText">Please specify (optional)</Label>
                <Input
                  id="specificYearText"
                  placeholder="e.g., Working professional, Self-learner"
                  value={specificYear}
                  onChange={(e) => setSpecificYear(e.target.value)}
                  className="mt-2"
                />
              </div>
            )}

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1 bg-background hover:bg-muted" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button
                className="flex-1 shadow-md hover:shadow-lg transition-all"
                onClick={() => setStep(3)}
                disabled={!educationLevel}
              >
                Continue
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-scale-in">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-2">What subjects do you need help with?</h2>
              <p className="text-sm text-muted-foreground">Select all that apply</p>
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
              {subjects.map((subject) => (
                <Card
                  key={subject}
                  className={`p-4 cursor-pointer transition-all hover:scale-[1.02] ${
                    selectedSubjects.includes(subject)
                      ? "border-primary bg-primary/10 shadow-md"
                      : "hover:border-primary/50 hover:shadow-sm"
                  }`}
                  onClick={() => toggleSubject(subject)}
                >
                  <div className="flex items-center gap-3">
                    <Checkbox
                      checked={selectedSubjects.includes(subject)}
                      onCheckedChange={() => toggleSubject(subject)}
                      className="pointer-events-none"
                    />
                    <Label className="cursor-pointer font-medium flex-1">{subject}</Label>
                  </div>
                </Card>
              ))}
            </div>

            <Card className="p-4 bg-muted/50">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Don't worry, you can always update your preferences later or request help in other subjects.
              </p>
            </Card>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1 bg-background hover:bg-muted" onClick={() => setStep(2)}>
                Back
              </Button>
              <Button
                className="flex-1 shadow-lg hover:shadow-xl transition-all"
                size="lg"
                onClick={handleComplete}
                disabled={selectedSubjects.length === 0}
              >
                Complete Signup
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}