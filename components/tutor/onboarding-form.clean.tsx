"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Upload, X, CheckCircle2, AlertCircle, Sparkles } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { useRouter } from "next/navigation"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const languages = ["English", "Spanish", "French", "Mandarin", "Other"]

const availableCourses = [
  { code: "CS 101", name: "Intro to Computer Science" },
  { code: "CS 102", name: "Data Structures" },
  { code: "MATH 221", name: "Calculus I" },
  { code: "PHYS 201", name: "Physics I" },
  { code: "OTHER", name: "Other Subject" }, // Added "Other"
]

export function TutorOnboardingForm() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const totalSteps = 7

  // Step 1: Personal Info
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [birthday, setBirthday] = useState<Date | undefined>(undefined)
  const [location, setLocation] = useState("")
  const [selectedLangs, setSelectedLangs] = useState<string[]>([])

  // Step 2: ID Verification
  const [idDocument, setIdDocument] = useState<File | null>(null)
  const [idVerified, setIdVerified] = useState(false)

  // Step 3: Experience
  const [teachingExperience, setTeachingExperience] = useState<string>("")
  const [experienceProof, setExperienceProof] = useState<File | null>(null)

  // Step 4: University Status
  const [isUniversityStudent, setIsUniversityStudent] = useState<string>("")

  // Step 5: School Verification
  const [verificationDocument, setVerificationDocument] = useState<File | null>(null)
  
  // Step 6: Course Selection
  const [selectedCourses, setSelectedCourses] = useState<string[]>([])
  const [otherCourse, setOtherCourse] = useState("")

  // Step 7: Policies
  const [agreedToTerms, setAgreedToTerms] = useState(false)

  // --- Logic for Rejection ---
  const isDeclined = teachingExperience === "none" && isUniversityStudent === "no"
  
  // --- Handlers ---
  const handleIdUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setIdDocument(e.target.files[0])
      setTimeout(() => setIdVerified(true), 1500)
    }
  }

  const handleExperienceProofUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setExperienceProof(e.target.files[0])
    }
  }

  const handleVerificationDocumentUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setVerificationDocument(e.target.files[0])
    }
  }

  const toggleCourse = (courseCode: string) => {
    setSelectedCourses(prev => 
      prev.includes(courseCode) 
        ? prev.filter(c => c !== courseCode) 
        : [...prev, courseCode]
    )
  }

  const handleComplete = () => {
    if (isDeclined) return; // Failsafe
    router.push("/tutor/dashboard")
  }

  const progress = (step / totalSteps) * 100

  return (
    <div className="space-y-6 animate-fade-in">
      <Card className="p-6">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-primary">Step {step} of {totalSteps}</span>
            <span className="text-sm font-medium text-muted-foreground">{Math.round(progress)}% complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* --- Step 1: Personal Info --- */}
        {step === 1 && (
          <div className="space-y-6 animate-scale-in">
            <h2 className="text-2xl font-bold">Tell us about yourself</h2>
            <Input placeholder="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
            <Input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} />
            <Input type="tel" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <Input type="date" placeholder="Birthday" onChange={(e) => setBirthday(e.target.valueAsDate || undefined)} />
            <Input placeholder="Location (e.g., Toronto, ON)" value={location} onChange={(e) => setLocation(e.target.value)} />
            <Select onValueChange={(val) => setSelectedLangs([val])}>
              <SelectTrigger><SelectValue placeholder="Primary Language" /></SelectTrigger>
              <SelectContent>
                {languages.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
              </SelectContent>
            </Select>
            <Button onClick={() => setStep(2)} disabled={!fullName || !email || !phone || !birthday || !location || selectedLangs.length === 0}>
              Continue
            </Button>
          </div>
        )}

        {/* --- Step 2: ID Verification --- */}
        {step === 2 && (
          <div className="space-y-6 animate-scale-in">
            <h2 className="text-2xl font-bold">Verify your identity</h2>
            <Card className="p-4">
              {idDocument ? (
                <div className="flex items-center justify-between">
                  <span>{idDocument.name}</span>
                  {idVerified ? <CheckCircle2 className="text-primary" /> : <AlertCircle className="animate-pulse" />}
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center h-32 border-2 border-dashed rounded-lg cursor-pointer">
                  <Upload className="h-8 w-8 text-muted-foreground" />
                  <span>Upload ID Document</span>
                  <input type="file" className="hidden" onChange={handleIdUpload} />
                </label>
              )}
            </Card>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
              <Button onClick={() => setStep(3)} disabled={!idVerified}>Continue</Button>
            </div>
          </div>
        )}

        {/* --- Step 3: Teaching Experience --- */}
        {step === 3 && (
          <div className="space-y-6 animate-scale-in">
            <h2 className="text-2xl font-bold">What is your teaching experience?</h2>
            <RadioGroup value={teachingExperience} onValueChange={setTeachingExperience} className="space-y-3">
              <Label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer">
                <RadioGroupItem value="teacher" /> <span>I am a teacher / ex-teacher</span>
              </Label>
              <Label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer">
                <RadioGroupItem value="tutor" /> <span>I am a tutor / ex-tutor</span>
              </Label>
              <Label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer">
                <RadioGroupItem value="student" /> <span>I am a university student</span>
              </Label>
              <Label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer">
                <RadioGroupItem value="none" /> <span>None of the above</span>
              </Label>
            </RadioGroup>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
              <Button onClick={() => setStep(4)} disabled={!teachingExperience}>Continue</Button>
            </div>
          </div>
        )}

        {/* --- Step 4: University Status & Proof --- */}
        {step === 4 && (
          <div className="space-y-6 animate-scale-in">
            <h2 className="text-2xl font-bold">Academic & Professional Background</h2>
            <Label>Are you a current or former university student?</Label>
            <RadioGroup value={isUniversityStudent} onValueChange={setIsUniversityStudent} className="space-y-3">
              <Label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer">
                <RadioGroupItem value="current" /> <span>Yes, I'm a current student</span>
              </Label>
              <Label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer">
                <RadioGroupItem value="former" /> <span>Yes, I'm a graduate</span>
              </Label>
              <Label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer">
                <RadioGroupItem value="no" /> <span>No, I have not attended university</span>
              </Label>
            </RadioGroup>

            {/* Rejection Message */}
            {isDeclined && (
              <Card className="p-4 border-destructive bg-destructive/10">
                <p className="text-destructive font-medium">
                  Unfortunately, we cannot accept your application at this time. We require tutors to have either university-level academic experience or formal teaching/tutoring experience.
                </p>
              </Card>
            )}
            
            {/* Experience Proof Upload */}
            {(teachingExperience === "teacher" || teachingExperience === "tutor") && (
              <div className="space-y-2">
                <Label>Upload Proof of Experience (Resume, Referrals, etc.)</Label>
                <Card className="p-4">
                  {experienceProof ? (
                    <div className="flex items-center justify-between">
                      <span>{experienceProof.name}</span>
                      <CheckCircle2 className="text-primary" />
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center h-24 border-2 border-dashed rounded-lg cursor-pointer">
                      <Upload className="h-6 w-6 text-muted-foreground" />
                      <span>Upload Resume or Proof</span>
                      <input type="file" className="hidden" onChange={handleExperienceProofUpload} />
                    </label>
                  )}
                </Card>
              </div>
            )}

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(3)}>Back</Button>
              <Button onClick={() => setStep(5)} disabled={!isUniversityStudent || isDeclined}>Continue</Button>
            </div>
          </div>
        )}

        {/* --- Step 5: School Verification --- */}
        {step === 5 && (isUniversityStudent === "current" || isUniversityStudent === "former") && (
          <div className="space-y-6 animate-scale-in">
            <h2 className="text-2xl font-bold">School Verification</h2>
            <Label>Please upload one of the following (transcript, degree, student card, or other proof)</Label>
            <p className="text-sm text-primary">
              Note: Transcripts allow for instant verification. Other documents may require manual review.
            </p>
            <Card className="p-4">
              {verificationDocument ? (
                <div className="flex items-center justify-between">
                  <span>{verificationDocument.name}</span>
                  <CheckCircle2 className="text-primary" />
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center h-32 border-2 border-dashed rounded-lg cursor-pointer">
                  <Upload className="h-8 w-8 text-muted-foreground" />
                  <span>Upload Document</span>
                  <input type="file" className="hidden" onChange={handleVerificationDocumentUpload} />
                </label>
              )}
            </Card>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(4)}>Back</Button>
              <Button onClick={() => setStep(6)} disabled={!verificationDocument}>Continue</Button>
            </div>
          </div>
        )}
        {/* Skip step 5 if not a uni student */}
        {step === 5 && isUniversityStudent === "no" && (
          <>{setStep(6)}</>
        )}

        {/* --- Step 6: Course Selection --- */}
        {step === 6 && (
          <div className="space-y-6 animate-scale-in">
            <h2 className="text-2xl font-bold">Choose your courses</h2>
            <div className="space-y-3">
              {availableCourses.map((course) => (
                <Card
                  key={course.code}
                  className={`p-5 cursor-pointer ${selectedCourses.includes(course.code) ? "border-primary" : ""}`}
                  onClick={() => toggleCourse(course.code)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{course.code}</p>
                      <p className="text-sm text-muted-foreground">{course.name}</p>
                    </div>
                    {selectedCourses.includes(course.code) && <CheckCircle2 className="text-primary" />}
                  </div>
                </Card>
              ))}
              {/* "Other" course input */}
              {selectedCourses.includes("OTHER") && (
                <Input
                  placeholder="Please specify other course(s)"
                  value={otherCourse}
                  onChange={(e) => setOtherCourse(e.target.value)}
                  className="mt-2"
                />
              )}
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(5)}>Back</Button>
              <Button onClick={() => setStep(7)} disabled={selectedCourses.length === 0}>Continue</Button>
            </div>
          </div>
        )}

        {/* --- Step 7: Policies --- */}
        {step === 7 && (
          <div className="space-y-6 animate-scale-in">
            <h2 className="text-2xl font-bold">Review & Accept</h2>
            <div className="flex items-start gap-3 p-4 border rounded-lg">
              <Checkbox id="terms" checked={agreedToTerms} onCheckedChange={(c) => setAgreedToTerms(Boolean(c))} />
              <Label htmlFor="terms" className="cursor-pointer">
                I agree to the Terms of Service, Background Check Consent, and Code of Conduct.
              </Label>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(6)}>Back</Button>
              <Button onClick={handleComplete} disabled={!agreedToTerms}>Complete Signup</Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}