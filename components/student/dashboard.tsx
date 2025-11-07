"use client"

import type React from "react"
import Image from "next/image"
import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Plus, MessageSquare, Settings, Send, Star, CreditCard, Paperclip, Clock, DollarSign } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TooltipProvider } from "@/components/ui/tooltip"

// --- Mock Data ---
const pastStudentSessions = [
  {
    id: "1",
    tutor: "David L.",
    subject: "Computer Science",
    topic: "Algorithm Complexity",
    date: "2024-01-15",
    duration: "23 min",
    cost: "$8.00",
    rating: 5,
  },
  {
    id: "2",
    tutor: "Sarah K.",
    subject: "Mathematics",
    topic: "Integration by Parts",
    date: "2024-01-14",
    duration: "30 min",
    cost: "$12.00",
    rating: 4,
  },
  {
    id: "3",
    tutor: "Michael R.",
    subject: "Physics",
    topic: "Quantum Mechanics",
    date: "2024-01-12",
    duration: "30 min",
    cost: "$12.00",
    rating: 5,
  },
]

// --- Main Dashboard Component ---

export function StudentDashboard() {
  const [selectedSession, setSelectedSession] = useState<string | null>(null)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [question, setQuestion] = useState("")
  const [subject, setSubject] = useState("")
  const [duration, setDuration] = useState("")
  const [attachedFiles, setAttachedFiles] = useState<File[]>([])
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isSidebarHovering, setIsSidebarHovering] = useState(false)
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const sidebarMode: SidebarMode = isSidebarOpen ? "open" : isSidebarHovering ? "hover" : "closed"

  const handleFileAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setAttachedFiles(Array.from(e.target.files))
    }
  }

  const handleSubmit = () => {
    console.log("[v0] Submitting question:", { question, subject, duration, files: attachedFiles })
    // Reset form
    setQuestion("")
    setSubject("")
    setDuration("")
    setAttachedFiles([])
  }

  const widthClass = isSidebarOpen ? "w-72" : isSidebarHovering ? "w-48" : "w-20"
  const marginClass = isSidebarOpen ? "ml-72" : isSidebarHovering ? "ml-48" : "ml-20"

  return (
    <TooltipProvider>
      <div className="flex h-screen bg-background">
        <nav
          onMouseEnter={() => setIsSidebarHovering(true)}
          onMouseLeave={() => {
            setIsSidebarHovering(false)
            setHoveredId(null)
          }}
          className={`fixed top-0 left-0 h-full bg-card border-r flex flex-col z-10 transition-all duration-500 ease-in-out ${widthClass}`}
        >
          <div
            className="p-4 h-16 border-b flex items-center justify-center cursor-pointer"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            onMouseEnter={() => setHoveredId("logo")}
            onMouseLeave={() => {
              if (!isSidebarHovering) setHoveredId(null)
            }}
          >
            <div className="flex items-center transition-all duration-500 ease-in-out">
              <Image src="/tuno-logo.webp" alt="Tuno" width={32} height={32} className="flex-shrink-0" />
            </div>
          </div>

          {/* New Session Button */}
          <div className="p-4 border-b">
            <Button
              className={`w-full transition-all duration-500 ease-in-out hover:bg-accent ${isSidebarOpen ? "justify-start gap-2" : "justify-center"}`}
              onClick={() => setSelectedSession(null)}
            >
              <Plus className="h-4 w-4" />
              {isSidebarOpen && <span>New Session</span>}
            </Button>
          </div>

          {/* Session History */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {isSidebarOpen && <h3 className="text-sm font-medium text-muted-foreground mb-3">Recent Sessions</h3>}
            {pastStudentSessions.map((session) => (
              <button
                key={session.id}
                onClick={() => setSelectedSession(session.id)}
                className={`w-full text-left p-3 rounded-lg transition-all duration-500 ease-in-out ${
                  selectedSession === session.id ? "bg-secondary" : "hover:bg-secondary/50"
                }`}
              >
                {isSidebarOpen ? (
                  <>
                    <div className="font-medium text-sm truncate">{session.topic}</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {session.subject} • {session.date}
                    </div>
                  </>
                ) : (
                  <div className="flex justify-center">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Settings Button */}
          <div className="p-4 border-t">
            <Button
              variant="ghost"
              className={`w-full overflow-hidden transition-all duration-500 ease-in-out hover:bg-accent ${!isSidebarOpen && hoveredId === "settings" ? "justify-start px-3" : "justify-center"}`}
              onClick={() => setIsSettingsOpen(true)}
              onMouseEnter={() => setHoveredId("settings")}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div
                className={`flex items-center transition-all duration-500 ease-in-out ${!isSidebarOpen && hoveredId === "settings" ? "-translate-x-1.5" : "translate-x-0"}`}
              >
                <Settings className="h-4 w-4" />
                <span
                  className={`ml-2 text-sm whitespace-nowrap overflow-hidden transition-all duration-500 ease-in-out ${
                    !isSidebarOpen && hoveredId === "settings" ? "max-w-[12rem] opacity-100" : "max-w-0 opacity-0"
                  }`}
                >
                  Settings
                </span>
              </div>
            </Button>
          </div>
        </nav>

        {/* Main Content Area */}
        <main className={`flex-1 flex flex-col transition-all duration-500 ease-in-out ${marginClass}`}>
          {selectedSession ? (
            <SessionView session={pastStudentSessions.find((s) => s.id === selectedSession)!} />
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8">
              <div className="w-full max-w-3xl space-y-6">
                <div className="text-center mb-8">
                  <h1 className="text-4xl font-bold mb-2">Find a Tutor</h1>
                  <p className="text-muted-foreground">
                    Connect with verified tutors in ~30 seconds. Pay by the minute — only 40 cents.
                  </p>
                </div>

                {/* Question Input */}
                <Card className="p-6 space-y-4">
                  <div>
                    <Label htmlFor="question">What do you need help with?</Label>
                    <Textarea
                      id="question"
                      placeholder="Describe your question or topic..."
                      className="min-h-[120px] resize-none"
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                    />
                  </div>

                  {/* Subject Selection */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="subject">Subject</Label>
                      <Select value={subject} onValueChange={setSubject}>
                        <SelectTrigger id="subject">
                          <SelectValue placeholder="Select subject" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="math">Mathematics</SelectItem>
                          <SelectItem value="science">Science</SelectItem>
                          <SelectItem value="cs">Computer Science</SelectItem>
                          <SelectItem value="english">English</SelectItem>
                          <SelectItem value="history">History</SelectItem>
                          <SelectItem value="physics">Physics</SelectItem>
                          <SelectItem value="chemistry">Chemistry</SelectItem>
                          <SelectItem value="biology">Biology</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="duration">Session Duration</Label>
                      <Select value={duration} onValueChange={setDuration}>
                        <SelectTrigger id="duration">
                          <SelectValue placeholder="Select duration" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15">15 minutes - $6.00</SelectItem>
                          <SelectItem value="30">30 minutes - $12.00</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* File Upload */}
                  <div>
                    <Label>Attach Files (Optional)</Label>
                    <div className="mt-2">
                      <input type="file" id="file-upload" className="hidden" multiple onChange={handleFileAttach} />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => document.getElementById("file-upload")?.click()}
                        className="w-full"
                      >
                        <Paperclip className="h-4 w-4 mr-2" />
                        {attachedFiles.length > 0
                          ? `${attachedFiles.length} file(s) attached`
                          : "Attach images or documents"}
                      </Button>
                    </div>
                    {attachedFiles.length > 0 && (
                      <div className="mt-2 space-y-1">
                        {attachedFiles.map((file, i) => (
                          <div key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                            <Paperclip className="h-3 w-3" />
                            {file.name}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Submit Button */}
                  <Button
                    className="w-full"
                    size="lg"
                    onClick={handleSubmit}
                    disabled={!question || !subject || !duration}
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Find Tutor Now
                  </Button>
                </Card>

                {/* Info Cards */}
                <div className="grid grid-cols-3 gap-4 mt-8">
                  <Card className="p-4 text-center">
                    <Clock className="h-6 w-6 mx-auto mb-2 text-primary" />
                    <div className="text-sm font-medium">~30 Seconds</div>
                    <div className="text-xs text-muted-foreground">Match Time</div>
                  </Card>
                  <Card className="p-4 text-center">
                    <DollarSign className="h-6 w-6 mx-auto mb-2 text-primary" />
                    <div className="text-sm font-medium">$0.40/min</div>
                    <div className="text-xs text-muted-foreground">Simple Pricing</div>
                  </Card>
                  <Card className="p-4 text-center">
                    <Star className="h-6 w-6 mx-auto mb-2 text-primary" />
                    <div className="text-sm font-medium">Verified</div>
                    <div className="text-xs text-muted-foreground">Expert Tutors</div>
                  </Card>
                </div>
              </div>
            </div>
          )}
        </main>

        <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
      </div>
    </TooltipProvider>
  )
}

// --- Session View Component ---
function SessionView({ session }: { session: (typeof pastStudentSessions)[0] }) {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="p-8 max-w-4xl mx-auto">
        {/* Session Header */}
        <div className="mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">{session.topic}</h1>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span>Tutor: {session.tutor}</span>
                <span>•</span>
                <span>{session.subject}</span>
                <span>•</span>
                <span>{new Date(session.date).toLocaleDateString()}</span>
              </div>
            </div>
            <Badge variant="secondary">{session.duration}</Badge>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              {Array.from({ length: session.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-primary text-primary" />
              ))}
              {Array.from({ length: 5 - session.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 text-muted-foreground" />
              ))}
            </div>
            <Badge variant="default">{session.cost}</Badge>
          </div>
        </div>

        {/* Session Content */}
        <Card className="p-6 mb-6">
          <h3 className="font-semibold mb-4">Session Notes</h3>
          <div className="prose prose-sm max-w-none">
            <p className="text-muted-foreground">
              Session notes and transcript would appear here. This includes the conversation history, key concepts
              discussed, and any resources shared during the tutoring session.
            </p>
          </div>
        </Card>

        {/* Recording Section */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Session Recording</h3>
          <div className="aspect-video bg-secondary rounded-lg flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <MessageSquare className="h-12 w-12 mx-auto mb-2" />
              <p>Video recording available</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

// --- Settings Modal Component ---
function SettingsModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>Manage your account and preferences</DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Profile</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" defaultValue="Alex Johnson" />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue="alex.j@school.edu" />
              </div>
              <div>
                <Label htmlFor="age">Age</Label>
                <Input id="age" type="number" defaultValue="19" />
              </div>
              <Button>Save Profile</Button>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Payment Method</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 border rounded-lg bg-secondary/50">
                <CreditCard className="h-5 w-5" />
                <span className="font-mono">**** **** **** 4242</span>
                <span className="ml-auto text-sm text-muted-foreground">Expires 12/26</span>
              </div>
              <Button variant="outline">Update Payment</Button>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Notifications</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="promo-emails" className="font-normal">
                  Promotional Emails
                </Label>
                <Switch id="promo-emails" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="session-reminders" className="font-normal">
                  Session Reminders
                </Label>
                <Switch id="session-reminders" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="tutor-match" className="font-normal">
                  Tutor Match Notifications
                </Label>
                <Switch id="tutor-match" defaultChecked />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Security</h3>
            <div className="space-y-4">
              <Button variant="outline">Change Password</Button>
              <Button variant="outline">Two-Factor Authentication</Button>
            </div>
          </Card>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

type SidebarMode = "closed" | "hover" | "open"
