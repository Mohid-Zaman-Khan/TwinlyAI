"use client";

import React, { useEffect, useState, useRef } from 'react';
import Vapi from '@vapi-ai/web';

// --- Types ---
interface Session {
  id: string;
  tutor: string;
  subject: string;
  topic: string;
  date: string;
  duration: string;
  cost: string;
  rating: number;
  history?: Message[];
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

// --- Past Sessions Data ---
const pastSessions: Session[] = [
  {
    id: "1",
    tutor: "Llama 3.3 70B",
    subject: "Computer Science",
    topic: "Algorithm Complexity",
    date: "2024-01-15",
    duration: "23 min",
    cost: "$0.80",
    rating: 5,
    history: [
      { role: 'user', content: 'Can you explain Big O notation?' },
      { role: 'assistant', content: 'For sure! Think of it like..."' }
    ]
  },
  {
    id: "2",
    tutor: "Llama 3.3 70B",
    subject: "Mathematics",
    topic: "Integration by Parts",
    date: "2024-01-14",
    duration: "30 min",
    cost: "$1.20",
    rating: 4,
    history: [
      { role: 'user', content: 'I am stuck on this integral...' },
      { role: 'assistant', content: 'Ah, that one looks tricky. Let\'s try integration by parts.' }
    ]
  },
];

// --- VAPI INITIALIZATION ---
const VAPI_PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY || '';
const VAPI_ASSISTANT_ID = process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID || '';
const vapi = new Vapi(VAPI_PUBLIC_KEY);

// --- Dashboard Component ---
const Dashboard: React.FC = () => {
  // State
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [activeSession, setActiveSession] = useState<Session | null>(null);
  const [chatHistory, setChatHistory] = useState<Message[]>([]);
  const [currentMessage, setCurrentMessage] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isAiSpeaking, setIsAiSpeaking] = useState(false);
  const [isCallActive, setIsCallActive] = useState(false);
  
  const chatHistoryRef = useRef<HTMLDivElement>(null);

  // Effects
  useEffect(() => {
    const animeScript = document.createElement('script');
    animeScript.src = "https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.1/anime.min.js";
    animeScript.async = true;
    document.body.appendChild(animeScript);

    const typedScript = document.createElement('script');
    typedScript.src = "https://cdn.jsdelivr.net/npm/typed.js@2.0.12";
    typedScript.async = true;
    document.body.appendChild(typedScript);
    
    // VAPI EVENT LISTENERS
    vapi.on('call-start', () => {
      setIsAiSpeaking(false);
      setIsCallActive(true);
    });

    vapi.on('call-end', () => {
      setIsAiSpeaking(false);
      setIsCallActive(false);
      setIsRecording(false);
    });

    vapi.on('speech-start', () => {
      setIsAiSpeaking(true);
    });

    vapi.on('speech-end', () => {
      setIsAiSpeaking(false);
    });

    vapi.on('message', (message) => {
      if (message.type === 'transcript' && message.role === 'user' && message.transcriptType === 'final') {
        setChatHistory(prev => [...prev, { role: 'user', content: message.transcript }]);
      } else if (message.type === 'transcript' && message.role === 'assistant' && message.transcriptType === 'final') {
        setChatHistory(prev => [...prev, { role: 'assistant', content: message.transcript }]);
      }
    });

    vapi.on('error', (e) => {
      console.error(e);
      setIsCallActive(false);
      setIsAiSpeaking(false);
    });
    
    return () => {
      if (document.body.contains(animeScript)) {
        document.body.removeChild(animeScript);
      }
      if (document.body.contains(typedScript)) {
        document.body.removeChild(typedScript);
      }
      vapi.removeAllListeners();
    }
  }, []);

  // Auto-scroll chat
  useEffect(() => {
    if (chatHistoryRef.current) {
      chatHistoryRef.current.scrollTop = chatHistoryRef.current.scrollHeight;
    }
  }, [chatHistory]);

  // Handlers
  const handleStartSession = () => {
    setActiveSession(null);
    setChatHistory([
      { role: 'assistant', content: 'Hey there! I\'m Twinly. What subject are we tackling today?' }
    ]);
    vapi.start(VAPI_ASSISTANT_ID);
  };

  const handleEndSession = () => {
    vapi.stop();
    setChatHistory([]);
  };

  const handleSendMessage = () => {
    if (!currentMessage.trim()) return;

    // Start session if not active
    if (!isCallActive) {
      handleStartSession();
    }

    const newUserMessage: Message = { role: 'user', content: currentMessage };
    setChatHistory(prev => [...prev, newUserMessage]);
    const messageToSend = currentMessage;
    setCurrentMessage("");
    
    // Send message after a short delay to ensure session is started
    setTimeout(() => {
      vapi.send({ type: 'add-message', message: { role: 'user', content: messageToSend } });
    }, 100);
  };
  
  const handlePushToTalkStart = () => {
    if (!isCallActive) handleStartSession();
    setIsRecording(true);
    vapi.setMuted(false);
  };
  
  const handlePushToTalkEnd = () => {
    setIsRecording(false);
    vapi.setMuted(true);
  };

  const handleSelectPastSession = (session: Session) => {
    if (isCallActive) handleEndSession();
    setActiveSession(session);
    setChatHistory(session.history || []);
  };

  const handleNewChat = () => {
    if (isCallActive) handleEndSession();
    setActiveSession(null);
    setChatHistory([]);
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-[#343541] text-white">
      {/* Left Sidebar - Past Sessions */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-16'} bg-[#202123] border-r border-gray-700 flex flex-col transition-all duration-300`}>
        {/* New Chat Button */}
        <div className="p-3 border-b border-gray-700">
          <button
            onClick={handleNewChat}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-700 transition-colors ${
              !sidebarOpen ? 'justify-center' : ''
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            {sidebarOpen && <span className="text-sm font-medium">New chat</span>}
          </button>
        </div>

        {/* Sessions List */}
        <div className="flex-1 overflow-y-auto p-2">
          {sidebarOpen && (
            <div className="text-xs font-semibold text-gray-400 uppercase px-3 py-2 mb-1">
              Recent Sessions
            </div>
          )}
          {pastSessions.map(session => (
            <button
              key={session.id}
              onClick={() => handleSelectPastSession(session)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-700 transition-colors mb-1 ${
                activeSession?.id === session.id ? 'bg-gray-700' : ''
              } ${!sidebarOpen ? 'justify-center' : ''}`}
            >
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              {sidebarOpen && (
                <div className="flex-1 min-w-0 text-left">
                  <div className="text-sm text-gray-200 truncate">{session.topic}</div>
                  <div className="text-xs text-gray-400 truncate">{session.subject}</div>
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Toggle Sidebar */}
        <div className="p-2 border-t border-gray-700">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-700 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={sidebarOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
            {sidebarOpen && <span className="text-sm">Collapse</span>}
          </button>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col bg-[#343541] overflow-hidden">
        {!activeSession && chatHistory.length === 0 ? (
          // Empty State
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center max-w-2xl px-4">
              <h1 className="text-4xl font-bold mb-4 text-gray-100">Twinly</h1>
              <p className="text-lg text-gray-400 mb-8">Your personal AI tutor. Ask me anything!</p>
            </div>
          </div>
        ) : (
          // Chat Messages
          <div ref={chatHistoryRef} className="flex-1 overflow-y-auto px-4 py-6">
            <div className="max-w-3xl mx-auto space-y-6">
              {chatHistory.map((msg, index) => (
                <div
                  key={index}
                  className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                  )}
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                      msg.role === 'user'
                        ? 'bg-gray-700 text-gray-100'
                        : 'bg-[#444654] text-gray-100'
                    }`}
                  >
                    <div className="prose prose-invert max-w-none">
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </div>
                  {msg.role === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
              {isAiSpeaking && (
                <div className="flex gap-4 justify-start">
                  <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                  <div className="bg-[#444654] rounded-2xl px-4 py-3">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="border-t border-gray-700 bg-[#343541] px-4 py-4">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-end gap-3">
              {/* Text Input */}
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={currentMessage}
                  onChange={(e) => setCurrentMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  placeholder="Message Twinly..."
                  className="w-full bg-[#40414f] text-gray-100 rounded-lg px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-gray-600"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!currentMessage.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>

              {/* Push-to-Talk Mic Button */}
              <button
                onMouseDown={handlePushToTalkStart}
                onMouseUp={handlePushToTalkEnd}
                onMouseLeave={handlePushToTalkEnd}
                onTouchStart={(e) => {
                  e.preventDefault();
                  handlePushToTalkStart();
                }}
                onTouchEnd={(e) => {
                  e.preventDefault();
                  handlePushToTalkEnd();
                }}
                className={`flex items-center justify-center w-11 h-11 rounded-lg transition-all ${
                  isRecording
                    ? 'bg-red-600 hover:bg-red-700 animate-pulse'
                    : 'bg-gray-700 hover:bg-gray-600'
                }`}
                title="Hold to talk (Push-to-talk)"
              >
                <svg
                  className={`w-5 h-5 ${isRecording ? 'text-white' : 'text-gray-300'}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
            <div className="mt-2 text-xs text-gray-500 text-center">
              {isRecording ? 'Recording... Release to send' : 'Type a message or hold the mic button to talk'}
            </div>
          </div>
        </div>
      </main>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#202123] rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto border border-gray-700">
            <div className="p-6 border-b border-gray-700">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-100">Settings</h2>
                <button
                  onClick={() => setShowSettings(false)}
                  className="text-gray-400 hover:text-gray-200"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="p-6">
              <p className="text-gray-400">Settings content goes here...</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
