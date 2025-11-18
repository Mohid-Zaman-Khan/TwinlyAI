"use client"

import { useState, useEffect, useRef } from "react"

import { useRouter } from "next/navigation"

import { v4 as uuidv4 } from 'uuid'

import { Send, Plus, Settings, Sun, Moon, Mic, ChevronRight, X, User, Bell, Lock, CreditCard, LogOut, Maximize2, Minimize2, Minus, GripVertical, Menu } from 'lucide-react'

import { Button } from "@/components/ui/button"

import { Input } from "@/components/ui/input"

import { UserButton, useUser } from "@clerk/nextjs"

import TwinlyBoard from "@/components/TwinlyBoard"
import Vapi from '@vapi-ai/web'

// Environment variables
const VAPI_PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY || 'YOUR_VAPI_PUBLIC_KEY'

const VAPI_ASSISTANT_ID = process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID || 'YOUR_ASSISTANT_ID'

const BACKEND_SOCKET_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000'

export default function Dashboard() {
  const router = useRouter()
  const { user, isLoaded } = useUser()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [showWhiteboard, setShowWhiteboard] = useState(false)
  const [isWhiteboardMinimized, setIsWhiteboardMinimized] = useState(false)
  const [vapiInstance, setVapiInstance] = useState<Vapi | null>(null)
  const [isVoiceActive, setIsVoiceActive] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [callId, setCallId] = useState<string | null>(null)
  const [isSending, setIsSending] = useState(false)

  const [messages, setMessages] = useState<Array<{ id?: string; role: "user" | "assistant"; content: string }>>([])
  
  // Strict mode locks to prevent double-mounting issues
  const hasStartedRef = useRef(false)
  const vapiInitializedRef = useRef(false)

  const [inputValue, setInputValue] = useState("")

  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false)
  const [isSidebarHovered, setIsSidebarHovered] = useState(false)

  const [chats, setChats] = useState<Array<{
    id: string | number
    title: string
    time: string
    messageCount: number
    createdAt?: string
    updatedAt?: string
  }>>([])

  const [selectedChat, setSelectedChat] = useState<{
    id: string | number
    title: string
    time: string
    messageCount: number
  } | null>(null)

  const [currentChatId, setCurrentChatId] = useState<string | null>(null)
  const [boardSnapshot, setBoardSnapshot] = useState<any>(null)
  const boardSnapshotTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const [searchQuery, setSearchQuery] = useState("")

  const [isPinnedExpanded, setIsPinnedExpanded] = useState(true)

  const [isRecentExpanded, setIsRecentExpanded] = useState(true)

  const [isLightMode, setIsLightMode] = useState(false)

  const [isSettingsOpen, setIsSettingsOpen] = useState(false)

  const [activeSettingsTab, setActiveSettingsTab] = useState("account")

  const [userSettings, setUserSettings] = useState({

    name: "John Doe",

    email: "john.doe@example.com",

    workspace: "Pro workspace",

    notifications: true,

    emailNotifications: true,

    soundEnabled: true,

  })

  // Initialize Vapi (with strict mode lock)
  useEffect(() => {
    // Prevent double initialization in React Strict Mode
    if (vapiInitializedRef.current) return
    if (!VAPI_PUBLIC_KEY || VAPI_PUBLIC_KEY === 'YOUR_VAPI_PUBLIC_KEY') return
    
    vapiInitializedRef.current = true
    const vapi = new Vapi(VAPI_PUBLIC_KEY);
    setVapiInstance(vapi);
      
      // Set up event listeners (cast to any to access all events)
      const vapiAny = vapi as any;
      
      vapiAny.on('call-start', (call: any) => {
        console.log('Voice call started', call)
        setIsVoiceActive(true)
        setIsMuted(true)
        // Store call ID from multiple possible sources
        const id = call?.id || call?.callId || (vapi as any).callId || (vapi as any).call?.id
        if (id) {
          console.log('Call ID set:', id)
          setCallId(id)
        } else {
          // If not in the event, try to get it from the instance after a short delay
          setTimeout(() => {
            const delayedId = (vapi as any).callId || (vapi as any).call?.id || (vapi as any).activeCall?.id
            if (delayedId) {
              console.log('Call ID set (delayed):', delayedId)
              setCallId(delayedId)
            }
          }, 500)
        }
      })

      vapiAny.on('call-end', () => {
        console.log('Voice call ended')
        setIsVoiceActive(false)
        setIsMuted(true)
        setCallId(null)
      });

      vapiAny.on('message', (message: any) => {
        console.log('Vapi message event:', message.type, message)
        
        // Handle different types of messages from Vapi
        // IMPORTANT: Filter out user transcripts - only process assistant messages
        if (message.type === 'transcript') {
          // Check if it's an assistant transcript or user transcript
          // Assistant transcripts have role: 'assistant' or transcriptType: 'final'
          const isAssistantTranscript = message.role === 'assistant' || 
                                        message.transcriptType === 'final' ||
                                        !message.role // If no role specified, assume assistant
          
          if (isAssistantTranscript) {
            const content = message.transcript || message.content || message.text
            if (content) {
              setMessages(prev => {
                const lastMessage = prev[prev.length - 1]
                // Update last assistant message (for streaming responses)
                const updatedMessages = lastMessage && lastMessage.role === 'assistant'
                  ? [...prev.slice(0, -1), { id: lastMessage.id || uuidv4(), role: "assistant" as const, content: content }]
                  : [...prev, { id: uuidv4(), role: "assistant" as const, content: content }]
                // Save messages after assistant responds (async, don't wait)
                saveMessages(updatedMessages).catch(err => console.error('Error saving messages:', err))
                return updatedMessages
              })
            }
          } else {
            // User transcript from voice - add as user message if not already added
            const userContent = message.transcript || message.content || message.text
            if (userContent) {
              setMessages(prev => {
                const lastMessage = prev[prev.length - 1]
                // Only add if the last message isn't the same user message
                if (lastMessage?.role !== 'user' || lastMessage?.content !== userContent) {
                  return [...prev, { id: uuidv4(), role: "user" as const, content: userContent }]
                }
                return prev
              })
            }
          }
        } else if (message.type === 'assistant-message' || message.type === 'function-call') {
          // Definitely an assistant message
          const content = message.transcript || message.content || message.text
          if (content) {
            setMessages(prev => {
              const lastMessage = prev[prev.length - 1]
              if (lastMessage && lastMessage.role === 'assistant') {
                return [...prev.slice(0, -1), { id: lastMessage.id || uuidv4(), role: "assistant" as const, content: content }]
              } else {
                return [...prev, { id: uuidv4(), role: "assistant" as const, content: content }]
              }
            })
          }
        }
      })

      // Listen for speech events to capture user voice input
      vapiAny.on('speech-start', () => {
        console.log('User started speaking')
      });

      vapiAny.on('speech-end', () => {
        console.log('User stopped speaking')
      });

      // Listen for user transcript specifically
      vapiAny.on('user-transcript', (transcript: any) => {
        console.log('User transcript:', transcript)
        const userContent = transcript.transcript || transcript.text || transcript.content
        if (userContent) {
          setMessages(prev => {
            const lastMessage = prev[prev.length - 1]
            // Only add if not a duplicate
            if (lastMessage?.role !== 'user' || lastMessage?.content !== userContent) {
              return [...prev, { id: uuidv4(), role: "user" as const, content: userContent }]
            }
            return prev
          })
        }
      })

      // Listen for any event that might contain call ID
      vapiAny.on('status-update', (status: any) => {
        if (status?.callId) {
          setCallId(currentId => {
            if (!currentId) {
              console.log('Call ID found in status-update:', status.callId)
              return status.callId
            }
            return currentId
          })
        }
      })

      // Periodically check for call ID if we don't have it yet (fallback)
      // Store interval reference for cleanup
      const callIdCheckInterval = setInterval(() => {
        // Use a function to get current state since we're in useEffect
        setCallId(currentCallId => {
          if (isVoiceActive && !currentCallId) {
            const possibleId = (vapi as any).callId || 
                              (vapi as any).call?.id || 
                              (vapi as any).activeCall?.id ||
                              (vapi as any)._callId
            if (possibleId) {
              console.log('Call ID found via periodic check:', possibleId)
              return possibleId
            }
          }
          return currentCallId
        })
      }, 1000)

      // Store interval for cleanup
      if (!(window as any).__vapiIntervals) {
        (window as any).__vapiIntervals = []
      }
      (window as any).__vapiIntervals.push(callIdCheckInterval)

      return () => {
        vapi.removeAllListeners()
        // Clear any intervals
        const intervals = (window as any).__vapiIntervals || []
        intervals.forEach((interval: any) => clearInterval(interval))
      }
  }, [])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!inputValue.trim() || isSending) return

    setIsSending(true)
    // Generate UUID for the user message
    const userMessage = { 
      id: uuidv4(),
      role: "user" as const, 
      content: inputValue 
    }
    setMessages(prev => [...prev, userMessage])
    const currentInput = inputValue
    setInputValue("")

    // Send to Vapi AI
    try {
      if (!vapiInstance) {
        throw new Error("Vapi instance not initialized")
      }

      // Ensure a call is active for text messages
      // If not active, start a call but keep it muted (text-only mode)
      if (!isVoiceActive) {
        // Prevent double-start in React Strict Mode
        if (hasStartedRef.current) {
          console.log("Vapi call already started (strict mode protection)")
        } else {
          console.log("Starting Vapi call for text messaging...")
          hasStartedRef.current = true
          vapiInstance.start(VAPI_ASSISTANT_ID)
        }
        
        // Wait for the call to fully start and get the call ID
        let callStarted = false
        await new Promise<void>((resolve) => {
          const timeout = setTimeout(() => {
            console.warn("Call start timeout, proceeding anyway...")
            resolve()
          }, 5000) // 5 second timeout
          
          const onCallStart = (callData?: any) => {
            if (!callStarted) {
              callStarted = true
              clearTimeout(timeout)
              ;(vapiInstance as any)?.off('call-start', onCallStart)
              console.log("Call started, ready to send messages", callData)
              
              // Try to get call ID from the event
              const id = callData?.id || callData?.callId || (vapiInstance as any)?.callId
              if (id && !callId) {
                setCallId(id)
              }
              
              resolve()
            }
          }
          
          if (!hasStartedRef.current) {
            ;(vapiInstance as any)?.on('call-start', onCallStart)
          } else {
            // Call already started, resolve immediately
            resolve()
          }
        })
        
        // Keep muted for text-only mode
        if (vapiInstance) {
          vapiInstance.setMuted(true)
          setIsMuted(true)
        }
        
        // Wait a bit more to ensure the call is fully initialized and we have the call ID
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // Double-check that call is now active
        if (!isVoiceActive) {
          // Give it one more moment
          await new Promise(resolve => setTimeout(resolve, 500))
        }
      } else {
        // If call is already active, ensure it's fully joined
        // Wait a moment to ensure the connection is stable
        await new Promise(resolve => setTimeout(resolve, 100))
      }

      // Verify call is active before proceeding
      if (!vapiInstance) {
        throw new Error("Vapi instance not initialized. Please refresh the page.")
      }
      
      // Send text message to Vapi
      // Use REST API as primary method since it's more reliable and doesn't require the call to be "joined"
      if (vapiInstance) {
        try {
          // Get the call ID from state or instance - check multiple sources
          let activeCallId = callId || (vapiInstance as any).callId || (vapiInstance as any).call?.id || (vapiInstance as any).activeCall?.id
          
          // If we still don't have it, wait a moment and check again (for rapid successive messages)
          if (!activeCallId) {
            console.log('Call ID not immediately available, waiting briefly...')
            await new Promise(resolve => setTimeout(resolve, 300))
            activeCallId = callId || (vapiInstance as any).callId || (vapiInstance as any).call?.id || (vapiInstance as any).activeCall?.id
          }
          
          if (activeCallId) {
            console.log('Sending message to Vapi with call ID:', activeCallId)
            // Send message via Vapi REST API to active call
            // This is the most reliable method and works even if the call isn't fully "joined" yet
            const response = await fetch(`https://api.vapi.ai/call/${activeCallId}/message`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${VAPI_PUBLIC_KEY}`
              },
              body: JSON.stringify({
                type: 'user-message',
                message: currentInput
              })
            })
            
            if (!response.ok) {
              const errorText = await response.text()
              console.error('Failed to send message to Vapi API:', response.status, errorText)
              
              // Check if it's a 404 (call not found) or other error
              if (response.status === 404) {
                throw new Error('Call not found. The connection may have been lost. Please try sending again.')
              } else if (response.status === 401 || response.status === 403) {
                throw new Error('Authentication error. Please check your Vapi API key.')
              } else {
                throw new Error(`API error (${response.status}): ${errorText || 'Unknown error'}`)
              }
            } else {
              console.log('Message sent to Vapi successfully via REST API')
            }
          } else {
            // If no call ID yet, wait and retry multiple times
            console.warn('No active call ID found, waiting for call to initialize...')
            let retryCallId: string | null = null
            const maxRetries = 5
            const retryDelay = 500
            
            for (let i = 0; i < maxRetries; i++) {
              await new Promise(resolve => setTimeout(resolve, retryDelay))
              
              // Try multiple sources for call ID
              retryCallId = callId || 
                           (vapiInstance as any).callId || 
                           (vapiInstance as any).call?.id || 
                           (vapiInstance as any).activeCall?.id ||
                           (vapiInstance as any)._callId
              
              if (retryCallId) {
                console.log(`Call ID found on retry ${i + 1}:`, retryCallId)
                // Update state with the found call ID
                if (!callId && retryCallId) {
                  setCallId(retryCallId)
                }
                break
              }
            }
            
            if (retryCallId) {
              const response = await fetch(`https://api.vapi.ai/call/${retryCallId}/message`, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${VAPI_PUBLIC_KEY}`
                },
                body: JSON.stringify({
                  type: 'user-message',
                  message: currentInput
                })
              })
              
              if (!response.ok) {
                const errorText = await response.text()
                throw new Error(`Failed to send message: ${errorText}`)
              } else {
                console.log('Message sent successfully after retry')
              }
            } else {
              // If we still don't have a call ID, try to get it from the Vapi instance one more time
              // Sometimes the call ID is available but not in the expected properties
              console.warn('Call ID still not found, checking all possible sources...')
              const allPossibleIds = [
                callId,
                (vapiInstance as any).callId,
                (vapiInstance as any).call?.id,
                (vapiInstance as any).activeCall?.id,
                (vapiInstance as any)._callId,
                (vapiInstance as any).currentCall?.id
              ].filter(Boolean)
              
              if (allPossibleIds.length > 0) {
                const finalCallId = allPossibleIds[0] as string
                console.log('Found call ID from alternative source:', finalCallId)
                setCallId(finalCallId)
                
                const response = await fetch(`https://api.vapi.ai/call/${finalCallId}/message`, {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${VAPI_PUBLIC_KEY}`
                  },
                  body: JSON.stringify({
                    type: 'user-message',
                    message: currentInput
                  })
                })
                
                if (!response.ok) {
                  throw new Error(`Failed to send message: ${await response.text()}`)
                }
              } else {
                // Last resort: the message will be queued and sent when call is ready
                console.warn('Call ID not available yet. The message will be sent once the call is fully initialized.')
                // Don't throw an error - just log and let the user know
                // The message is already in the UI, and Vapi might process it when ready
                throw new Error('Call is still initializing. Please wait a moment and try again.')
              }
            }
          }
        } catch (apiError) {
          console.error('Error sending message via API:', apiError)
          throw apiError
        }
      }

      // Note: The AI response will come through the 'message' event handler
      // which is already set up in the useEffect above
      
    } catch (error: any) {
      console.error('Error sending message to Vapi:', error)
      // Provide more specific error messages
      let errorContent = "Sorry, I encountered an error sending your message. Please try again."
      
      if (error?.message) {
        if (error.message.includes('Call ID') || error.message.includes('initializing')) {
          errorContent = "The call is still connecting. Please wait a moment and try again."
        } else if (error.message.includes('API error')) {
          errorContent = "There was an issue connecting to the AI. Please try again."
        } else {
          // Log the full error for debugging
          console.error('Full error details:', error)
          errorContent = `Error: ${error.message}. Please try again.`
        }
      }
      
      const errorMessage = { id: uuidv4(), role: "assistant" as const, content: errorContent }
      setMessages(prev => {
        const updated = [...prev, errorMessage]
        // Save messages including error
        saveMessages(updated).catch(err => console.error('Error saving messages:', err))
        return updated
      })
    } finally {
      setIsSending(false)
    }
    
    // Save messages after successful send (will be called when assistant responds)
    // The messages will be saved when assistant message arrives via Vapi events
  }

  const handleNewChat = async () => {
    // Reset state for new chat
    setSelectedChat(null)
    setMessages([])
    setCurrentChatId(null)
    setBoardSnapshot(null)
  }

  // Load chats from Supabase
  const loadChats = async () => {
    try {
      const response = await fetch('/api/chat/list')
      if (!response.ok) {
        throw new Error('Failed to load chats')
      }
      const data = await response.json()
      setChats(data.chats || [])
    } catch (error) {
      console.error('Error loading chats:', error)
    }
  }

  // Load a specific chat with messages and board state
  const loadChat = async (chatId: string) => {
    try {
      const response = await fetch(`/api/chat/${chatId}`)
      if (!response.ok) {
        throw new Error('Failed to load chat')
      }
      const data = await response.json()
      
      // Update messages (preserve IDs from database)
      // Messages from API already have IDs, so we keep them
      setMessages((data.messages || []).map((msg: any) => ({
        id: msg.id || uuidv4(), // Use existing ID or generate new one
        role: msg.role,
        content: msg.content,
      })))
      
      // Update board snapshot
      if (data.boardSnapshot) {
        setBoardSnapshot(data.boardSnapshot)
      } else {
        setBoardSnapshot(null)
      }
      
      // Update current chat ID
      setCurrentChatId(chatId)
      
      // Find and set selected chat
      const chat = chats.find(c => c.id === chatId)
      if (chat) {
        setSelectedChat(chat)
      }
    } catch (error) {
      console.error('Error loading chat:', error)
    }
  }

  // Save messages to Supabase using chat service
  const saveMessages = async (messagesToSave: Array<{ id?: string; role: 'user' | 'assistant', content: string }>) => {
    if (messagesToSave.length === 0) return

    try {
      // Ensure all messages have IDs before saving (fallback for any missing IDs)
      const messagesWithIds = messagesToSave.map(msg => ({
        ...msg,
        id: msg.id || uuidv4(), // Generate ID if missing
      }))

      // Import and use the chat service
      const { saveChat } = await import('@/services/chatService')
      const response = await saveChat({
        chatId: currentChatId,
        messages: messagesWithIds, // All messages now have IDs
        boardSnapshot: boardSnapshot,
      })

      // Update current chat ID if it's a new chat
      if (!currentChatId && response.chatId) {
        setCurrentChatId(response.chatId)
        // Reload chats to get the new one
        await loadChats()
        // Reload the chat to get its details
        await loadChat(response.chatId)
      }
    } catch (error) {
      console.error('Error saving messages:', error)
    }
  }

  // Save whiteboard state to Supabase
  const saveBoardState = async (snapshot: any) => {
    if (!currentChatId) return // Can't save without a chat ID

    // Debounce board saves - clear existing timeout
    if (boardSnapshotTimeoutRef.current) {
      clearTimeout(boardSnapshotTimeoutRef.current)
    }

    // Save after 2 seconds of no changes
    boardSnapshotTimeoutRef.current = setTimeout(async () => {
      try {
        // Import and use the chat service
        const { saveChat } = await import('@/services/chatService')
        await saveChat({
          chatId: currentChatId,
          messages: [], // Don't update messages, just board state
          boardSnapshot: snapshot,
        })
      } catch (error) {
        console.error('Error saving board state:', error)
      }
    }, 2000)
  }

  // Authentication check with Clerk and load chats
  useEffect(() => {
    if (!isLoaded) return

    // Check for admin bypass flag
    const adminBypass = localStorage.getItem('admin_bypass') === 'true'
    
    if (adminBypass) {
      setIsAuthenticated(true)
      setIsLoading(false)
      // Load chats for admin bypass
      loadChats()
      return
    }

    if (user) {
      setIsAuthenticated(true)
      // Load user data from Clerk
      setUserSettings(prev => ({
        ...prev,
        name: user.fullName || user.firstName || user.emailAddresses[0]?.emailAddress?.split('@')[0] || prev.name,
        email: user.emailAddresses[0]?.emailAddress || prev.email,
      }))
      // Load chats after authentication
      loadChats()
    } else {
      router.push('/login')
    }

    setIsLoading(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, isLoaded, router])

  const filteredChats = chats.filter(chat => 

    chat.title.toLowerCase().includes(searchQuery.toLowerCase())

  )

  const settingsTabs = [

    { id: "account", label: "Account", icon: User },

    { id: "notifications", label: "Notifications", icon: Bell },

    { id: "security", label: "Security", icon: Lock },

    { id: "billing", label: "Billing", icon: CreditCard },

  ]

  // Show loading state
  if (isLoading) {
    return (
      <div className={`flex items-center justify-center h-screen ${isLightMode ? 'bg-white' : 'bg-black'}`}>
        <div className="text-center">
          <div className={`animate-spin rounded-full h-12 w-12 border-b-2 ${isLightMode ? 'border-gray-900' : 'border-white'} mx-auto mb-4`}></div>
          <p className={isLightMode ? 'text-gray-900' : 'text-white'}>Loading...</p>
        </div>
      </div>
    )
  }

  // Redirect if not authenticated (handled by useEffect, but show nothing while redirecting)
  if (!isAuthenticated) {
    return null
  }

  return (

    <div className={`flex h-screen transition-colors duration-200 ${isLightMode ? 'bg-white text-gray-900' : 'bg-black text-white'}`}>

      {/* Sidebar */}

      <aside 

        className={`${isSidebarExpanded ? 'w-[280px]' : 'w-[60px]'} ${isLightMode ? 'bg-gray-50 border-gray-200' : 'bg-[#0d0d0d] border-white/10'} border-r flex flex-col transition-all duration-500 ease-out ${
          isSidebarHovered && !isSidebarExpanded ? 'animate-[wiggle_2s_ease-in-out_infinite] cursor-pointer' : ''
        }`}

        onMouseEnter={() => setIsSidebarHovered(true)}

        onMouseLeave={() => setIsSidebarHovered(false)}

        onClick={() => {
          // Toggle sidebar when clicking anywhere on it
          setIsSidebarExpanded(!isSidebarExpanded)
        }}

      >
        <div className="flex-1 flex flex-col h-full">
        {/* Header */}

        <div className={`p-4 border-b ${isLightMode ? 'border-gray-200' : 'border-white/10'}`}>

          <div className="flex items-center justify-end mb-4">

            {/* Hamburger/Close Menu Icon */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                setIsSidebarExpanded(!isSidebarExpanded)
              }}
              className={`flex items-center justify-center h-8 w-8 rounded-md transition-colors ${
                isLightMode 
                  ? 'hover:bg-gray-200 text-gray-700' 
                  : 'hover:bg-white/10 text-white/70'
              }`}
              aria-label={isSidebarExpanded ? "Close sidebar" : "Open sidebar"}
            >
              {isSidebarExpanded ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>

          </div>

          {/* Search */}

          {isSidebarExpanded && (

            <div className="mb-3" onClick={(e) => e.stopPropagation()}>

              <Input

                placeholder="Search..."

                value={searchQuery}

                onChange={(e) => setSearchQuery(e.target.value)}

                className={`h-9 text-sm ${isLightMode ? 'bg-white border-gray-300 text-gray-900 placeholder:text-gray-400' : 'bg-black/50 border-white/10 text-white placeholder:text-white/40'}`}

              />

            </div>

          )}

          {/* New Chat Button */}

          <Button 

            className={`w-full h-9 text-sm font-medium justify-center ${isLightMode ? 'bg-gray-900 text-white hover:bg-gray-800' : 'bg-white text-black hover:bg-white/90'}`}

            onClick={(e) => {
              e.stopPropagation()
              handleNewChat()
            }}

          >

            <Plus className="h-4 w-4" />

            {isSidebarExpanded && <span className="ml-2">Start New Chat</span>}

          </Button>

        </div>

        {/* Pinned Chats */}

        {isSidebarExpanded && (

          <div className="px-3 py-2">

            <button 

              className={`flex items-center gap-2 text-xs font-medium w-full py-1 ${isLightMode ? 'text-gray-600 hover:text-gray-900' : 'text-white/60 hover:text-white'}`}

              onClick={(e) => {
                e.stopPropagation()
                setIsPinnedExpanded(!isPinnedExpanded)
              }}

            >

              <span className={`transition-transform ${isPinnedExpanded ? '' : '-rotate-90'}`}>▼</span>

              <span>PINNED CHATS</span>

            </button>

          </div>

        )}

        {/* Recent Chats */}

        <div className="flex-1 overflow-y-auto">

          {isSidebarExpanded && (

            <div className="px-3 py-2">

              <button 

                className={`flex items-center gap-2 text-xs font-medium w-full py-1 ${isLightMode ? 'text-gray-600 hover:text-gray-900' : 'text-white/60 hover:text-white'}`}

                onClick={(e) => {
                  e.stopPropagation()
                  setIsRecentExpanded(!isRecentExpanded)
                }}

              >

                <span className={`transition-transform ${isRecentExpanded ? '' : '-rotate-90'}`}>▼</span>

                <span>RECENT</span>

              </button>

            </div>

          )}

          

          {isRecentExpanded && (

            <div className="space-y-1 px-2">

              {filteredChats.map((chat) => (

                <button

                  key={chat.id}

                  onClick={(e) => {
                    e.stopPropagation()
                    if (typeof chat.id === 'string') {
                      loadChat(chat.id)
                    } else {
                      setSelectedChat(chat)
                    }
                  }}

                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${

                    selectedChat?.id === chat.id

                      ? isLightMode 

                        ? "bg-gray-200 text-gray-900" 

                        : "bg-white/10 text-white"

                      : isLightMode

                        ? "text-gray-700 hover:bg-gray-100"

                        : "text-white/80 hover:bg-white/5"

                  }`}

                  title={isSidebarExpanded ? chat.title : ''}

                >

                  {isSidebarExpanded ? (

                    <>

                      <div className="font-medium truncate">{chat.title}</div>

                      <div className={`text-xs mt-0.5 ${isLightMode ? 'text-gray-500' : 'text-white/40'}`}>

                        {chat.time} · {chat.messageCount} messages

                      </div>

                    </>

                  ) : (

                    <div className="flex justify-center">

                      <div className={`w-2 h-2 rounded-full ${isLightMode ? 'bg-gray-600' : 'bg-white/60'}`}></div>

                    </div>

                  )}

                </button>

              ))}

            </div>

          )}

        </div>

        {/* User Profile */}

        <div className={`p-4 border-t ${isLightMode ? 'border-gray-200' : 'border-white/10'}`}>

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-3 min-w-0">

              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0">

                <span className="text-white text-sm font-semibold">JD</span>

              </div>

              {isSidebarExpanded && (

                <div className="min-w-0">

                  <div className="text-sm font-medium truncate">{userSettings.name}</div>

                  <div className={`text-xs ${isLightMode ? 'text-gray-500' : 'text-white/40'}`}>{userSettings.workspace}</div>

                </div>

              )}

            </div>

            {isSidebarExpanded && (
              <div onClick={(e) => e.stopPropagation()}>
                <UserButton />
              </div>
            )}

          </div>

          {isSidebarExpanded && (

            <Button 

              variant="ghost" 

              className={`w-full mt-3 justify-start h-9 ${isLightMode ? 'text-gray-700 hover:text-gray-900 hover:bg-gray-200' : 'text-white/60 hover:text-white hover:bg-white/5'}`}

              onClick={(e) => {
                e.stopPropagation()
                setIsLightMode(!isLightMode)
              }}

            >

              {isLightMode ? <Moon className="h-4 w-4 mr-2" /> : <Sun className="h-4 w-4 mr-2" />}

              {isLightMode ? 'Dark' : 'Light'}

            </Button>

          )}

        </div>
        </div>

      </aside>

      {/* Main Chat Area */}

      <main className="flex-1 flex flex-col">

        {/* Chat Content */}

        <div className="flex-1 overflow-y-auto">

          {messages.length === 0 ? (

            <div className="flex flex-col items-center justify-center h-full px-4">

              <div className="max-w-2xl w-full">

                <h1 className="text-3xl font-semibold mb-2">{selectedChat?.title || 'New Chat'}</h1>

                <p className={`text-sm mb-8 ${isLightMode ? 'text-gray-500' : 'text-white/40'}`}>
                  {selectedChat ? `Updated ${selectedChat.time} · ${selectedChat.messageCount} messages` : 'Start a new conversation'}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">

                  {['Certified', 'Personalized', 'Experienced', 'Helpful'].map((badge) => (

                    <span key={badge} className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${isLightMode ? 'bg-gray-100 border-gray-300 text-gray-700' : 'bg-white/5 border-white/10'}`}>

                      {badge}

                    </span>

                  ))}

                </div>

                <div className={`border border-dashed rounded-xl p-8 text-center ${isLightMode ? 'border-gray-300' : 'border-white/20'}`}>

                  <p className={isLightMode ? 'text-gray-500' : 'text-white/60'}>No messages yet. Say hello to start.</p>

                </div>

              </div>

            </div>

          ) : (

            <div className="max-w-3xl mx-auto px-4 py-8">

              {messages.map((message, index) => (

                <div key={index} className="mb-6">

                  <div className="flex gap-4">

                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0">

                      <span className="text-white text-sm font-semibold">

                        {message.role === "user" ? "U" : "AI"}

                      </span>

                    </div>

                    <div className="flex-1">

                      <p className={`leading-relaxed ${isLightMode ? 'text-gray-800' : 'text-white/90'}`}>{message.content}</p>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

        {/* Input Area */}

        <div className={`border-t p-4 ${isLightMode ? 'border-gray-200' : 'border-white/10'}`}>

          <div className="max-w-3xl mx-auto">

            <form onSubmit={handleSendMessage} className="relative">

              <div className={`flex items-end gap-3 border rounded-2xl p-3 ${isLightMode ? 'bg-gray-100 border-gray-300' : 'bg-[#1a1a1a] border-white/10'}`}>
                <Input

                  value={inputValue}

                  onChange={(e) => setInputValue(e.target.value)}

                  placeholder="How can I help you today?"

                  className={`flex-1 bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 h-auto py-2 ${isLightMode ? 'text-gray-900 placeholder:text-gray-500' : 'text-white placeholder:text-white/40'}`}

                  onKeyDown={(e) => {

                    if (e.key === 'Enter' && !e.shiftKey) {

                      e.preventDefault()

                      handleSendMessage(e)

                    }

                  }}

                />

                <div className="flex items-center gap-2 flex-shrink-0">
                  {/* Whiteboard Toggle Button */}
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className={`h-8 w-8 flex-shrink-0 ${isLightMode ? 'text-gray-600 hover:text-gray-900 hover:bg-gray-200' : 'text-white/60 hover:text-white hover:bg-white/10'}`}
                    onClick={() => setShowWhiteboard(!showWhiteboard)}
                    title="Toggle Whiteboard"
                  >
                    {showWhiteboard ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
                  </Button>

                  {/* Voice Button */}
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className={`h-8 w-8 ${isVoiceActive 
                      ? isMuted 
                        ? (isLightMode ? 'text-orange-600 hover:text-orange-700 hover:bg-orange-100' : 'text-orange-400 hover:text-orange-300 hover:bg-orange-900/20')
                        : (isLightMode ? 'text-red-600 hover:text-red-700 hover:bg-red-100 animate-pulse' : 'text-red-400 hover:text-red-300 hover:bg-red-900/20 animate-pulse')
                      : (isLightMode ? 'text-gray-600 hover:text-gray-900 hover:bg-gray-200' : 'text-white/60 hover:text-white hover:bg-white/10')
                    }`}
                    onClick={(e) => {
                      // Double click or click when active to end call
                      if (isVoiceActive && vapiInstance) {
                        vapiInstance.stop()
                      }
                    }}
                    onMouseDown={(e) => {
                      // Only handle push-to-talk if not ending call
                      if (!isVoiceActive && vapiInstance) {
                        // Prevent double-start in React Strict Mode
                        if (!hasStartedRef.current) {
                          hasStartedRef.current = true
                          vapiInstance.start(VAPI_ASSISTANT_ID)
                        }
                        setTimeout(() => {
                          if (vapiInstance) {
                            vapiInstance.setMuted(false)
                            setIsMuted(false)
                          }
                        }, 500)
                      } else if (vapiInstance && isVoiceActive && isMuted) {
                        // Only unmute if already muted (push-to-talk)
                        vapiInstance.setMuted(false)
                        setIsMuted(false)
                      }
                    }}
                    onMouseUp={() => {
                      if (vapiInstance && isVoiceActive && !isMuted) {
                        vapiInstance.setMuted(true)
                        setIsMuted(true)
                      }
                    }}
                    onMouseLeave={() => {
                      if (vapiInstance && isVoiceActive && !isMuted) {
                        vapiInstance.setMuted(true)
                        setIsMuted(true)
                      }
                    }}
                    onTouchStart={(e) => {
                      e.preventDefault()
                      if (!isVoiceActive && vapiInstance) {
                        // Prevent double-start in React Strict Mode
                        if (!hasStartedRef.current) {
                          hasStartedRef.current = true
                          vapiInstance.start(VAPI_ASSISTANT_ID)
                        }
                        setTimeout(() => {
                          if (vapiInstance) {
                            vapiInstance.setMuted(false)
                            setIsMuted(false)
                          }
                        }, 500)
                      } else if (vapiInstance && isVoiceActive && isMuted) {
                        vapiInstance.setMuted(false)
                        setIsMuted(false)
                      }
                    }}
                    onTouchEnd={(e) => {
                      e.preventDefault()
                      if (vapiInstance && isVoiceActive && !isMuted) {
                        vapiInstance.setMuted(true)
                        setIsMuted(true)
                      }
                    }}
                    title={isVoiceActive ? (isMuted ? 'Hold to talk (click to end call)' : 'Release to mute (click to end call)') : 'Start voice session'}
                  >
                    {isMuted ? <Mic className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                  </Button>

                  <Button

                    type="submit"

                    size="icon"

                    className={`h-8 w-8 rounded-lg ${isLightMode ? 'bg-gray-900 text-white hover:bg-gray-800' : 'bg-white text-black hover:bg-white/90'}`}

                    disabled={!inputValue.trim() || isSending}

                  >

                    <Send className="h-4 w-4" />

                  </Button>

                </div>

              </div>

            </form>

            

            <p className={`text-center text-xs mt-3 ${isLightMode ? 'text-gray-500' : 'text-white/40'}`}>

              Press <kbd className={`px-1.5 py-0.5 rounded text-[10px] ${isLightMode ? 'bg-gray-200' : 'bg-white/10'}`}>Enter</kbd> to send ·{" "}

              <kbd className={`px-1.5 py-0.5 rounded text-[10px] ${isLightMode ? 'bg-gray-200' : 'bg-white/10'}`}>Shift</kbd> + <kbd className={`px-1.5 py-0.5 rounded text-[10px] ${isLightMode ? 'bg-gray-200' : 'bg-white/10'}`}>Enter</kbd> for newline

            </p>

          </div>

        </div>

      </main>

      {isSettingsOpen && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">

          <div className={`w-full max-w-4xl h-[600px] rounded-xl shadow-2xl flex overflow-hidden ${isLightMode ? 'bg-white' : 'bg-[#0d0d0d]'}`}>

            {/* Settings Sidebar */}

            <div className={`w-64 border-r p-6 ${isLightMode ? 'border-gray-200 bg-gray-50' : 'border-white/10 bg-black'}`}>

              <div className="flex items-center justify-between mb-6">

                <h2 className="text-lg font-semibold">Settings</h2>

                <Button

                  variant="ghost"

                  size="icon"

                  onClick={() => setIsSettingsOpen(false)}

                  className={`h-8 w-8 ${isLightMode ? 'hover:bg-gray-200' : 'hover:bg-white/10'}`}

                >

                  <X className="h-4 w-4" />

                </Button>

              </div>

              <nav className="space-y-1">

                {settingsTabs.map((tab) => {

                  const Icon = tab.icon

                  return (

                    <button

                      key={tab.id}

                      onClick={() => setActiveSettingsTab(tab.id)}

                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${

                        activeSettingsTab === tab.id

                          ? isLightMode

                            ? 'bg-gray-200 text-gray-900'

                            : 'bg-white/10 text-white'

                          : isLightMode

                            ? 'text-gray-600 hover:bg-gray-100'

                            : 'text-white/60 hover:bg-white/5'

                      }`}

                    >

                      <Icon className="h-4 w-4" />

                      {tab.label}

                    </button>

                  )

                })}

              </nav>

            </div>

            {/* Settings Content */}

            <div className="flex-1 p-6 overflow-y-auto">

              {activeSettingsTab === "account" && (

                <div className="space-y-6">

                  <div>

                    <h3 className="text-xl font-semibold mb-4">Account Settings</h3>

                    <p className={`text-sm mb-6 ${isLightMode ? 'text-gray-600' : 'text-white/60'}`}>

                      Manage your personal information and preferences

                    </p>

                  </div>

                  <div className="space-y-4">

                    <div>

                      <label className={`text-sm font-medium mb-2 block ${isLightMode ? 'text-gray-700' : 'text-white/80'}`}>

                        Full Name

                      </label>

                      <Input

                        value={userSettings.name}

                        onChange={(e) => setUserSettings({ ...userSettings, name: e.target.value })}

                        className={`${isLightMode ? 'bg-white border-gray-300' : 'bg-black border-white/10'}`}

                      />

                    </div>

                    <div>

                      <label className={`text-sm font-medium mb-2 block ${isLightMode ? 'text-gray-700' : 'text-white/80'}`}>

                        Email Address

                      </label>

                      <Input

                        type="email"

                        value={userSettings.email}

                        onChange={(e) => setUserSettings({ ...userSettings, email: e.target.value })}

                        className={`${isLightMode ? 'bg-white border-gray-300' : 'bg-black border-white/10'}`}

                      />

                    </div>

                    <div>

                      <label className={`text-sm font-medium mb-2 block ${isLightMode ? 'text-gray-700' : 'text-white/80'}`}>

                        Workspace

                      </label>

                      <Input

                        value={userSettings.workspace}

                        onChange={(e) => setUserSettings({ ...userSettings, workspace: e.target.value })}

                        className={`${isLightMode ? 'bg-white border-gray-300' : 'bg-black border-white/10'}`}

                      />

                    </div>

                    <Button className={`mt-4 ${isLightMode ? 'bg-gray-900 hover:bg-gray-800' : 'bg-white hover:bg-white/90 text-black'}`}>

                      Save Changes

                    </Button>

                  </div>

                </div>

              )}

              {activeSettingsTab === "notifications" && (

                <div className="space-y-6">

                  <div>

                    <h3 className="text-xl font-semibold mb-4">Notification Settings</h3>

                    <p className={`text-sm mb-6 ${isLightMode ? 'text-gray-600' : 'text-white/60'}`}>

                      Control how you receive notifications

                    </p>

                  </div>

                  <div className="space-y-4">

                    <div className={`flex items-center justify-between p-4 rounded-lg border ${isLightMode ? 'border-gray-200 bg-gray-50' : 'border-white/10 bg-white/5'}`}>

                      <div>

                        <div className="font-medium">Push Notifications</div>

                        <div className={`text-sm ${isLightMode ? 'text-gray-600' : 'text-white/60'}`}>

                          Receive notifications in your browser

                        </div>

                      </div>

                      <label className="relative inline-flex items-center cursor-pointer">

                        <input

                          type="checkbox"

                          checked={userSettings.notifications}

                          onChange={(e) => setUserSettings({ ...userSettings, notifications: e.target.checked })}

                          className="sr-only peer"

                        />

                        <div className="w-11 h-6 bg-gray-400 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>

                      </label>

                    </div>

                    <div className={`flex items-center justify-between p-4 rounded-lg border ${isLightMode ? 'border-gray-200 bg-gray-50' : 'border-white/10 bg-white/5'}`}>

                      <div>

                        <div className="font-medium">Email Notifications</div>

                        <div className={`text-sm ${isLightMode ? 'text-gray-600' : 'text-white/60'}`}>

                          Get updates via email

                        </div>

                      </div>

                      <label className="relative inline-flex items-center cursor-pointer">

                        <input

                          type="checkbox"

                          checked={userSettings.emailNotifications}

                          onChange={(e) => setUserSettings({ ...userSettings, emailNotifications: e.target.checked })}

                          className="sr-only peer"

                        />

                        <div className="w-11 h-6 bg-gray-400 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>

                      </label>

                    </div>

                    <div className={`flex items-center justify-between p-4 rounded-lg border ${isLightMode ? 'border-gray-200 bg-gray-50' : 'border-white/10 bg-white/5'}`}>

                      <div>

                        <div className="font-medium">Sound Effects</div>

                        <div className={`text-sm ${isLightMode ? 'text-gray-600' : 'text-white/60'}`}>

                          Play sounds for notifications

                        </div>

                      </div>

                      <label className="relative inline-flex items-center cursor-pointer">

                        <input

                          type="checkbox"

                          checked={userSettings.soundEnabled}

                          onChange={(e) => setUserSettings({ ...userSettings, soundEnabled: e.target.checked })}

                          className="sr-only peer"

                        />

                        <div className="w-11 h-6 bg-gray-400 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>

                      </label>

                    </div>

                  </div>

                </div>

              )}

              {activeSettingsTab === "security" && (

                <div className="space-y-6">

                  <div>

                    <h3 className="text-xl font-semibold mb-4">Security Settings</h3>

                    <p className={`text-sm mb-6 ${isLightMode ? 'text-gray-600' : 'text-white/60'}`}>

                      Manage your password and security preferences

                    </p>

                  </div>

                  <div className="space-y-4">

                    <div>

                      <label className={`text-sm font-medium mb-2 block ${isLightMode ? 'text-gray-700' : 'text-white/80'}`}>

                        Current Password

                      </label>

                      <Input

                        type="password"

                        placeholder="Enter current password"

                        className={`${isLightMode ? 'bg-white border-gray-300' : 'bg-black border-white/10'}`}

                      />

                    </div>

                    <div>

                      <label className={`text-sm font-medium mb-2 block ${isLightMode ? 'text-gray-700' : 'text-white/80'}`}>

                        New Password

                      </label>

                      <Input

                        type="password"

                        placeholder="Enter new password"

                        className={`${isLightMode ? 'bg-white border-gray-300' : 'bg-black border-white/10'}`}

                      />

                    </div>

                    <div>

                      <label className={`text-sm font-medium mb-2 block ${isLightMode ? 'text-gray-700' : 'text-white/80'}`}>

                        Confirm New Password

                      </label>

                      <Input

                        type="password"

                        placeholder="Confirm new password"

                        className={`${isLightMode ? 'bg-white border-gray-300' : 'bg-black border-white/10'}`}

                      />

                    </div>

                    <Button className={`mt-4 ${isLightMode ? 'bg-gray-900 hover:bg-gray-800' : 'bg-white hover:bg-white/90 text-black'}`}>

                      Update Password

                    </Button>

                  </div>

                </div>

              )}

              {activeSettingsTab === "billing" && (

                <div className="space-y-6">

                  <div>

                    <h3 className="text-xl font-semibold mb-4">Billing & Subscription</h3>

                    <p className={`text-sm mb-6 ${isLightMode ? 'text-gray-600' : 'text-white/60'}`}>

                      Manage your subscription and payment methods

                    </p>

                  </div>

                  <div className={`p-6 rounded-lg border ${isLightMode ? 'border-gray-200 bg-gray-50' : 'border-white/10 bg-white/5'}`}>

                    <div className="flex items-center justify-between mb-4">

                      <div>

                        <div className="text-lg font-semibold">Pro Plan</div>

                        <div className={`text-sm ${isLightMode ? 'text-gray-600' : 'text-white/60'}`}>

                          $20/month • Renews on Jan 1, 2026

                        </div>

                      </div>

                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${isLightMode ? 'bg-green-100 text-green-700' : 'bg-green-900/30 text-green-400'}`}>

                        Active

                      </span>

                    </div>

                    <Button variant="outline" className={`w-full ${isLightMode ? 'border-gray-300' : 'border-white/10'}`}>

                      Manage Subscription

                    </Button>

                  </div>

                  <div>

                    <h4 className="font-medium mb-3">Payment Method</h4>

                    <div className={`p-4 rounded-lg border ${isLightMode ? 'border-gray-200 bg-gray-50' : 'border-white/10 bg-white/5'}`}>

                      <div className="flex items-center justify-between">

                        <div className="flex items-center gap-3">

                          <div className={`w-10 h-7 rounded flex items-center justify-center ${isLightMode ? 'bg-gray-200' : 'bg-white/10'}`}>

                            <CreditCard className="h-4 w-4" />

                          </div>

                          <div>

                            <div className="font-medium">•••• •••• •••• 4242</div>

                            <div className={`text-sm ${isLightMode ? 'text-gray-600' : 'text-white/60'}`}>

                              Expires 12/2026

                            </div>

                          </div>

                        </div>

                        <Button variant="ghost" size="sm">Edit</Button>

                      </div>

                    </div>

                  </div>

                  <Button 

                    variant="outline" 

                    className={`w-full text-red-500 hover:text-red-600 ${isLightMode ? 'border-red-200 hover:bg-red-50' : 'border-red-900/30 hover:bg-red-900/10'}`}

                  >

                    <LogOut className="h-4 w-4 mr-2" />

                    Cancel Subscription

                  </Button>

                </div>

              )}

            </div>

          </div>

        </div>

      )}

      {/* Whiteboard Modal/Overlay */}
      {showWhiteboard && (
        <>
          {isWhiteboardMinimized ? (
            <WhiteboardMinimized
              onMaximize={() => setIsWhiteboardMinimized(false)}
              onClose={() => {
                setShowWhiteboard(false)
                setIsWhiteboardMinimized(false)
              }}
            />
          ) : (
            <div 
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm" 
              style={{ width: '100vw', height: '100vh' }}
            >
              {/* Buttons - Fixed position, always on top - outside tldraw container */}
              <div 
                className="whiteboard-controls fixed top-4 left-1/2 transform -translate-x-1/2 flex gap-2"
                style={{ 
                  pointerEvents: 'auto',
                  zIndex: 99999,
                  position: 'fixed',
                  isolation: 'isolate'
                }}
                onMouseEnter={(e) => {
                  e.stopPropagation()
                }}
                onMouseLeave={(e) => {
                  e.stopPropagation()
                }}
              >
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation()
                    e.preventDefault()
                    setIsWhiteboardMinimized(true)
                  }}
                  onMouseDown={(e) => {
                    e.stopPropagation()
                    e.preventDefault()
                  }}
                  onMouseEnter={(e) => e.stopPropagation()}
                  className="bg-white hover:bg-gray-100 text-gray-900 shadow-xl border-2 border-gray-300"
                  title="Minimize"
                  style={{ 
                    pointerEvents: 'auto', 
                    zIndex: 99999,
                    position: 'relative'
                  }}
                >
                  <Minus className="h-5 w-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation()
                    e.preventDefault()
                    setShowWhiteboard(false)
                    setIsWhiteboardMinimized(false)
                  }}
                  onMouseDown={(e) => {
                    e.stopPropagation()
                    e.preventDefault()
                  }}
                  onMouseEnter={(e) => e.stopPropagation()}
                  className="bg-white hover:bg-gray-100 text-gray-900 shadow-xl border-2 border-gray-300"
                  title="Close"
                  style={{ 
                    pointerEvents: 'auto', 
                    zIndex: 99999,
                    position: 'relative'
                  }}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <div 
                className="absolute inset-0" 
                style={{ width: '100%', height: '100%', zIndex: 50 }}
              >
                <TwinlyBoard 
                  socketUrl={BACKEND_SOCKET_URL}
                  initialSnapshot={boardSnapshot}
                  onSnapshotChange={saveBoardState}
                />
              </div>
            </div>
          )}
        </>
      )}


    </div>

  )

}

// Minimized Whiteboard Component
function WhiteboardMinimized({ onMaximize, onClose }: { onMaximize: () => void; onClose: () => void }) {
  const [position, setPosition] = useState({ x: 20, y: typeof window !== 'undefined' ? window.innerHeight - 420 : 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Set initial position on mount
    if (typeof window !== 'undefined') {
      setPosition({ x: 20, y: window.innerHeight - 420 })
    }
  }, [])

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button')) return
    setIsDragging(true)
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    })
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return
      
      const newX = e.clientX - dragStart.x
      const newY = e.clientY - dragStart.y
      
      // Constrain to viewport
      const maxX = window.innerWidth - 400
      const maxY = window.innerHeight - 400
      
      setPosition({
        x: Math.max(0, Math.min(newX, maxX)),
        y: Math.max(0, Math.min(newY, maxY))
      })
    }

    const handleMouseUp = () => {
      if (!isDragging) return
      setIsDragging(false)
      
      // Snap to corners
      const snapThreshold = 50
      const cornerPositions = [
        { x: 20, y: 20 }, // Top left
        { x: window.innerWidth - 420, y: 20 }, // Top right
        { x: 20, y: window.innerHeight - 420 }, // Bottom left
        { x: window.innerWidth - 420, y: window.innerHeight - 420 }, // Bottom right
      ]

      let closestCorner = cornerPositions[0]
      let minDistance = Infinity

      cornerPositions.forEach(corner => {
        const distance = Math.sqrt(
          Math.pow(position.x - corner.x, 2) + Math.pow(position.y - corner.y, 2)
        )
        if (distance < minDistance) {
          minDistance = distance
          closestCorner = corner
        }
      })

      if (minDistance < snapThreshold) {
        setPosition(closestCorner)
      }
    }

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging, dragStart, position])

  return (
    <div
      ref={containerRef}
      className="fixed z-[10000] bg-white rounded-lg shadow-2xl border border-gray-200"
      style={{
        width: '400px',
        height: '400px',
        left: `${position.x}px`,
        top: `${position.y}px`,
        cursor: isDragging ? 'grabbing' : 'default',
        userSelect: 'none',
        zIndex: 10000
      }}
    >
      {/* Header with drag handle */}
      <div 
        className="whiteboard-minimized-header flex items-center justify-between p-3 bg-gray-200 border-b-2 border-gray-300 rounded-t-lg cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        style={{ 
          zIndex: 10001, 
          pointerEvents: 'auto',
          position: 'relative',
          minHeight: '44px'
        }}
      >
        <div className="flex items-center gap-2 text-gray-700">
          <GripVertical className="h-5 w-5" />
          <span className="text-sm font-semibold">Whiteboard</span>
        </div>
        <div 
          className="flex gap-2 items-center" 
          style={{ 
            pointerEvents: 'auto', 
            zIndex: 10002,
            position: 'relative',
            flexShrink: 0
          }}
          onClick={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
        >
          <button
            onClick={(e) => {
              e.stopPropagation()
              e.preventDefault()
              onMaximize()
            }}
            onMouseDown={(e) => {
              e.stopPropagation()
              e.preventDefault()
            }}
            className="h-9 w-9 flex items-center justify-center hover:bg-blue-100 hover:text-blue-700 bg-white border-2 border-blue-300 rounded-md shadow-md transition-all"
            title="Maximize"
            style={{ 
              pointerEvents: 'auto', 
              zIndex: 10002,
              position: 'relative',
              cursor: 'pointer'
            }}
          >
            <Maximize2 className="h-4 w-4 text-blue-600" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              e.preventDefault()
              onClose()
            }}
            onMouseDown={(e) => {
              e.stopPropagation()
              e.preventDefault()
            }}
            className="h-9 w-9 flex items-center justify-center hover:bg-red-100 hover:text-red-700 bg-white border-2 border-red-300 rounded-md shadow-md transition-all"
            title="Close"
            style={{ 
              pointerEvents: 'auto', 
              zIndex: 10002,
              position: 'relative',
              cursor: 'pointer'
            }}
          >
            <X className="h-4 w-4 text-red-600" />
          </button>
        </div>
      </div>
      
      {/* Whiteboard content */}
      <div className="w-full h-[calc(100%-40px)] overflow-hidden rounded-b-lg relative" style={{ zIndex: 50 }}>
        <TwinlyBoard socketUrl={BACKEND_SOCKET_URL} />
      </div>
    </div>
  )
}

