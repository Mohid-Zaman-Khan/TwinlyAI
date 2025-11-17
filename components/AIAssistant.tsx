"use client";

import { useEffect, useState } from 'react';
import Vapi from '@vapi-ai/web';
import { Button } from '@/components/ui/button';
import { Mic, MicOff, Phone, PhoneOff } from 'lucide-react';

interface AIAssistantProps {
  assistantId: string;
  publicKey: string;
  onCallStart?: () => void;
  onCallEnd?: () => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ 
  assistantId, 
  publicKey,
  onCallStart,
  onCallEnd 
}) => {
  const [isSessionActive, setSessionActive] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [vapiInstance, setVapiInstance] = useState<Vapi | null>(null);

  useEffect(() => {
    // Initialize Vapi
    const vapi = new Vapi(publicKey);
    setVapiInstance(vapi);
    
    let callActive = false;

    // Event listeners
    vapi.on('call-start', () => {
      console.log('Call started');
      callActive = true;
      setSessionActive(true);
      setIsMuted(true); // Start muted (push-to-talk)
      onCallStart?.();
    });

    vapi.on('call-end', () => {
      console.log('Call ended');
      callActive = false;
      setSessionActive(false);
      setIsMuted(true);
      onCallEnd?.();
    });

    vapi.on('error', (error) => {
      console.error('Vapi error:', error);
      callActive = false;
      setSessionActive(false);
    });

    // Cleanup
    return () => {
      vapi.removeAllListeners();
      // Stop call if active
      try {
        if (callActive) {
          vapi.stop();
        }
      } catch (error) {
        // Ignore cleanup errors
      }
    };
  }, [publicKey, onCallStart, onCallEnd]);

  const handleStartCall = () => {
    if (vapiInstance && !isSessionActive) {
      console.log('Starting call with assistant:', assistantId);
      vapiInstance.start(assistantId);
    }
  };

  const handleEndCall = () => {
    if (vapiInstance && isSessionActive) {
      console.log('Ending call');
      vapiInstance.stop();
    }
  };

  const handleToggleMute = () => {
    if (vapiInstance && isSessionActive) {
      const newMutedState = !isMuted;
      setIsMuted(newMutedState);
      vapiInstance.setMuted(newMutedState);
      console.log('Mic muted:', newMutedState);
    }
  };

  // Push-to-talk handlers
  const handlePushToTalkStart = () => {
    if (vapiInstance) {
      if (!isSessionActive) {
        handleStartCall();
        // Wait a bit for call to start, then unmute
        setTimeout(() => {
          if (vapiInstance) {
            vapiInstance.setMuted(false);
            setIsMuted(false);
          }
        }, 500);
      } else {
        vapiInstance.setMuted(false);
        setIsMuted(false);
      }
    }
  };

  const handlePushToTalkEnd = () => {
    if (vapiInstance && isSessionActive) {
      vapiInstance.setMuted(true);
      setIsMuted(true);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2">
      {/* Main Call Button */}
      {!isSessionActive ? (
        <Button
          onClick={handleStartCall}
          size="lg"
          className="rounded-full w-14 h-14 shadow-lg hover:shadow-xl bg-green-600 hover:bg-green-700"
          title="Start Session"
        >
          <Phone className="w-6 h-6" />
        </Button>
      ) : (
        <Button
          onClick={handleEndCall}
          size="lg"
          className="rounded-full w-14 h-14 shadow-lg hover:shadow-xl bg-red-600 hover:bg-red-700"
          title="End Session"
        >
          <PhoneOff className="w-6 h-6" />
        </Button>
      )}

      {/* Push-to-Talk Mic Button (only shown when call is active) */}
      {isSessionActive && (
        <Button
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
          size="lg"
          className={`rounded-full w-14 h-14 shadow-lg hover:shadow-xl ${
            !isMuted
              ? 'bg-blue-600 hover:bg-blue-700 animate-pulse'
              : 'bg-gray-700 hover:bg-gray-600'
          }`}
          title={!isMuted ? 'Release to mute' : 'Hold to talk'}
        >
          {!isMuted ? (
            <Mic className="w-6 h-6" />
          ) : (
            <MicOff className="w-6 h-6" />
          )}
        </Button>
      )}
    </div>
  );
};

export default AIAssistant;

