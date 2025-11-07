"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from "next/image"
import {
  DollarSign,
  Star,
  CheckCircle2,
  LayoutGrid,
  Power,
  ImageIcon,
  Clock,
  AlertCircle,
  Settings,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { TooltipProvider } from "@/components/ui/tooltip"

// --- Data (Mock) ---
const verifiedCourses = [
  { code: "CS 101", name: "Intro to CS" },
  { code: "CS 102", name: "Data Structures" },
  { code: "MATH 221", name: "Calculus I" },
]
const studentRequests = [
  {
    id: "1",
    name: "Alex J.",
    age: 19,
    subject: "CS 101",
    time: "15 min",
    earnings: "$8.00",
    topic: "Python dictionary methods",
    context: "I don't get how .items() is different from .keys()",
    image: true,
  },
  {
    id: "2",
    name: "Samantha K.",
    age: 21,
    subject: "MATH 221",
    time: "30 min",
    earnings: "$12.00",
    topic: "Integration by Parts",
    context: "Stuck on problem 5, my 'u' substitution isn't working.",
    image: false,
  },
]
const pastSessions = [
  {
    id: "1",
    student: "Sarah Chen",
    course: "CS 101",
    topic: "Algorithm Complexity",
    date: "2024-01-15",
    duration: "23 min",
    earnings: "$28.75",
    rating: 5,
    tip: "$5.00",
  },
  {
    id: "2",
    student: "Marcus Johnson",
    course: "CS 102",
    topic: "Binary Trees",
    date: "2024-01-15",
    duration: "18 min",
    earnings: "$22.50",
    rating: 5,
    tip: null,
  },
]

// --- Type Definitions ---
type View = "online" | "dashboard"

type SidebarMode = "closed" | "hover" | "open"

const viewTitles: Record<View, string> = {
  online: "Go Online",
  dashboard: "Dashboard & History",
}

// --- Main Dashboard Component ---

export function TutorDashboard() {
  const [activeView, setActiveView] = useState<View>("online")
  const [selectedRequest, setSelectedRequest] = useState<(typeof studentRequests)[0] | null>(null)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isSidebarHovering, setIsSidebarHovering] = useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)

  const sidebarMode: SidebarMode = isSidebarOpen ? "open" : isSidebarHovering ? "hover" : "closed"

  return (
    <TooltipProvider>
      <div className="flex h-screen bg-background">
        {/* Sidebar Navigation */}
        <Sidebar
          activeView={activeView}
          setActiveView={setActiveView}
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
          isSidebarHovering={isSidebarHovering}
          setIsSidebarHovering={setIsSidebarHovering}
          onOpenSettings={() => setIsSettingsOpen(true)}
        />

        {/* Main Content Area */}
        <MainContent
          activeView={activeView}
          onViewRequest={(req) => setSelectedRequest(req)}
          sidebarMode={sidebarMode}
        />

        {/* Student Request Modal */}
        {selectedRequest && (
          <StudentRequestModal
            request={selectedRequest}
            onClose={() => setSelectedRequest(null)}
            onAccept={() => {
              console.log("Accepted request", selectedRequest.id)
              setSelectedRequest(null)
            }}
          />
        )}

        <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
      </div>
    </TooltipProvider>
  )
}

// --- Sidebar Component ---

function Sidebar({
  activeView,
  setActiveView,
  isSidebarOpen,
  setIsSidebarOpen,
  isSidebarHovering,
  setIsSidebarHovering,
  onOpenSettings,
}: {
  activeView: View
  setActiveView: (view: View) => void
  isSidebarOpen: boolean
  setIsSidebarOpen: (isOpen: boolean) => void
  isSidebarHovering: boolean
  setIsSidebarHovering: (v: boolean) => void
  onOpenSettings: () => void
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const widthClass = isSidebarOpen ? "w-72" : isSidebarHovering ? "w-48" : "w-20"

  return (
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
        <Image
          src="/tuno-logo.webp"
          alt="Tuno"
          width={32}
          height={32}
          className="flex-shrink-0 transition-all duration-500 ease-in-out"
        />
      </div>

      <div className="flex-1 p-4 space-y-2">
        <NavButton
          id="online"
          icon={Power}
          label="Go Online"
          isActive={activeView === "online"}
          onClick={() => setActiveView("online")}
          showLabel={isSidebarOpen}
          peekVisible={!isSidebarOpen && hoveredId === "online"}
          setHovering={(v) => setHoveredId(v ? "online" : null)}
        />
        <NavButton
          id="dashboard"
          icon={LayoutGrid}
          label="Dashboard & History"
          isActive={activeView === "dashboard"}
          onClick={() => setActiveView("dashboard")}
          showLabel={isSidebarOpen}
          peekVisible={!isSidebarOpen && hoveredId === "dashboard"}
          setHovering={(v) => setHoveredId(v ? "dashboard" : null)}
        />
      </div>
      <div className="p-4 mt-auto border-t">
        <NavButton
          id="settings"
          icon={Settings}
          label="Settings"
          isActive={false}
          onClick={onOpenSettings}
          showLabel={isSidebarOpen}
          peekVisible={!isSidebarOpen && hoveredId === "settings"}
          setHovering={(v) => setHoveredId(v ? "settings" : null)}
        />
      </div>
    </nav>
  )
}

// --- Sidebar Navigation Button ---

function NavButton({
  id,
  icon: Icon,
  label,
  isActive,
  onClick,
  showLabel,
  peekVisible,
  setHovering,
}: {
  id: string
  icon: React.ElementType
  label: string
  isActive: boolean
  onClick: () => void
  showLabel: boolean
  peekVisible: boolean
  setHovering: (v: boolean) => void
}) {
  if (showLabel) {
    return (
      <Button
        variant={isActive ? "secondary" : "ghost"}
        className="w-full justify-start gap-3 transition-all duration-500 ease-in-out hover:bg-accent"
        onClick={onClick}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        <Icon className="h-4 w-4" />
        <span>{label}</span>
      </Button>
    )
  }

  return (
    <Button
      variant={isActive ? "secondary" : "ghost"}
      className={`w-full overflow-hidden transition-all duration-700 ease-in-out hover:bg-accent ${peekVisible ? "justify-start px-3" : "justify-center"}`}
      onClick={onClick}
      aria-label={label}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div
        className={`flex items-center transition-all duration-700 ease-in-out ${peekVisible ? "-translate-x-1.5" : "translate-x-0"}`}
      >
        <Icon className="h-4 w-4" />
        <span
          className={`ml-2 text-sm whitespace-nowrap overflow-hidden transition-all duration-700 ease-in-out ${
            peekVisible ? "max-w-[12rem] opacity-100" : "max-w-0 opacity-0"
          }`}
        >
          {label}
        </span>
      </div>
    </Button>
  )
}

// --- Main Content Component ---

function MainContent({
  activeView,
  onViewRequest,
  sidebarMode,
}: {
  activeView: View
  onViewRequest: (req: (typeof studentRequests)[0]) => void
  sidebarMode: SidebarMode
}) {
  const marginClass = sidebarMode === "open" ? "ml-72" : sidebarMode === "hover" ? "ml-48" : "ml-20"

  return (
    <main className={`flex-1 h-screen overflow-y-auto transition-all duration-500 ease-in-out ${marginClass}`}>
      <div className="py-8 px-8 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold tracking-tight mb-8">{viewTitles[activeView]}</h1>

        {activeView === "online" && <GoOnlineTab onViewRequest={onViewRequest} />}
        {activeView === "dashboard" && <DashboardTab />}
      </div>
    </main>
  )
}

// --- Content: "Go Online" Tab ---
function GoOnlineTab({ onViewRequest }: { onViewRequest: (req: (typeof studentRequests)[0]) => void }) {
  const [isOnline, setIsOnline] = useState(false)
  const [toggledSubjects, setToggledSubjects] = useState<string[]>(verifiedCourses.map((c) => c.code))

  const toggleSubject = (code: string) => {
    setToggledSubjects((prev) => (prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]))
  }

  return (
    <div className="space-y-8">
      {/* 1. Go Online Process */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">{isOnline ? "You are Online" : "You are Offline"}</h2>
            <p className="text-muted-foreground">
              {isOnline ? "You are now receiving student requests." : "Toggle on to start receiving requests."}
            </p>
          </div>
          <Switch checked={isOnline} onCheckedChange={setIsOnline} className="w-12 h-6" />
        </div>

        {isOnline && (
          <div className="pt-6 mt-6 border-t">
            <h3 className="font-semibold mb-3">Toggle Subjects</h3>
            <div className="flex flex-wrap gap-2">
              {verifiedCourses.map((course) => (
                <Badge
                  key={course.code}
                  variant={toggledSubjects.includes(course.code) ? "default" : "outline"}
                  onClick={() => toggleSubject(course.code)}
                  className="cursor-pointer"
                >
                  {toggledSubjects.includes(course.code) && <CheckCircle2 className="h-3 w-3 mr-1.5" />}
                  {course.name}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </Card>

      {/* 2. Student Request Queue */}
      {isOnline && (
        <div>
          <h2 className="text-xl font-semibold mb-4">Student Request Queue</h2>
          <div className="space-y-4">
            {studentRequests.map((req) => (
              <Card key={req.id} className="p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="font-semibold">
                      {req.name} - {req.subject}
                    </p>
                    <p className="text-sm text-muted-foreground truncate">{req.topic}</p>
                  </div>
                  <div className="text-right mx-4">
                    <p className="font-semibold">{req.earnings}</p>
                    <p className="text-sm text-muted-foreground">{req.time}</p>
                  </div>
                  <Button onClick={() => onViewRequest(req)}>View Details</Button>
                </div>
              </Card>
            ))}
            {studentRequests.length === 0 && (
              <Card className="p-6 text-center text-muted-foreground">No student requests at the moment.</Card>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

// --- Combined Dashboard Stats and Session History Tab ---
function DashboardTab() {
  return (
    <div className="space-y-8">
      {/* Earnings Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="p-6">
          <span className="text-sm font-medium text-muted-foreground">Available Balance</span>
          <p className="text-3xl font-bold">$342.50</p>
        </Card>
        <Card className="p-6">
          <span className="text-sm font-medium text-muted-foreground">This Week</span>
          <p className="text-3xl font-bold">$156.25</p>
        </Card>
        <Card className="p-6">
          <span className="text-sm font-medium text-muted-foreground">Total Sessions</span>
          <p className="text-3xl font-bold">179</p>
        </Card>
        <Card className="p-6">
          <span className="text-sm font-medium text-muted-foreground">Student Satisfaction</span>
          <p className="text-3xl font-bold">96%</p>
        </Card>
      </div>

      {/* Session History */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Session History</h2>
        <div className="space-y-4">
          {pastSessions.map((session) => (
            <Card key={session.id} className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold mb-1">{session.topic}</h3>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span>{session.student}</span>
                    <span>•</span>
                    <span>{session.course}</span>
                    <span>•</span>
                    <span>{new Date(session.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="secondary" className="text-xs">
                      {session.duration}
                    </Badge>
                    <Badge variant="default" className="text-xs">
                      {session.earnings}
                    </Badge>
                    {session.tip && (
                      <Badge variant="outline" className="text-xs border-accent text-accent">
                        +{session.tip} tip
                      </Badge>
                    )}
                    <div className="flex items-center gap-1">
                      {Array.from({ length: session.rating }).map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-primary text-primary" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

// --- Student Request Modal ---
function StudentRequestModal({
  request,
  onClose,
  onAccept,
}: {
  request: (typeof studentRequests)[0]
  onClose: () => void
  onAccept: () => void
}) {
  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New Student Request</DialogTitle>
          <DialogDescription>
            {request.name} (Age {request.age}) needs help with {request.subject}.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <Card className="p-4">
            <h4 className="font-semibold">Topic</h4>
            <p>{request.topic}</p>
          </Card>
          <Card className="p-4">
            <h4 className="font-semibold">Context</h4>
            <p className="text-muted-foreground">{request.context || "No context provided."}</p>
          </Card>
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-4">
              <h4 className="font-semibold">Time</h4>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4" /> {request.time}
              </p>
            </Card>
            <Card className="p-4">
              <h4 className="font-semibold">Est. Earnings</h4>
              <p className="flex items-center gap-2">
                <DollarSign className="h-4 w-4" /> {request.earnings}
              </p>
            </Card>
          </div>
          {request.image && (
            <Button variant="outline" className="w-full gap-2 bg-transparent">
              <ImageIcon className="h-4 w-4" /> View Attached Image
            </Button>
          )}

          {/* The Warning */}
          <Card className="p-4 border-destructive bg-destructive/10">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0" />
              <p className="text-sm text-destructive font-medium">
                By accepting, you confirm you are an expert on this **specific topic**. Failing to provide quality help
                may result in a moderator review and a potential strike.
              </p>
            </div>
          </Card>
        </div>

        <DialogFooter className="grid grid-cols-2 gap-3">
          <Button variant="outline" onClick={onClose}>
            Decline
          </Button>
          <Button onClick={onAccept}>Accept Session</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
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
                <Label htmlFor="tutor-name">Full Name</Label>
                <Input id="tutor-name" defaultValue="John Doe" />
              </div>
              <div>
                <Label htmlFor="tutor-email">Email</Label>
                <Input id="tutor-email" type="email" defaultValue="john.doe@university.edu" />
              </div>
              <div>
                <Label htmlFor="tutor-phone">Phone Number</Label>
                <Input id="tutor-phone" type="tel" defaultValue="+1 (555) 123-4567" />
              </div>
              <Button>Save Profile</Button>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Payment Settings</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="bank-account">Bank Account</Label>
                <Input id="bank-account" defaultValue="**** **** **** 5678" disabled />
              </div>
              <Button variant="outline">Update Payment Method</Button>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Notifications</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="new-requests" className="font-normal">
                  New Student Requests
                </Label>
                <Switch id="new-requests" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="session-reminders" className="font-normal">
                  Session Reminders
                </Label>
                <Switch id="session-reminders" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="earnings-updates" className="font-normal">
                  Earnings Updates
                </Label>
                <Switch id="earnings-updates" defaultChecked />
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
