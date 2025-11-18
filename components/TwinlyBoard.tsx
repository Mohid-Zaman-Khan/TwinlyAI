"use client";

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';
import dynamic from 'next/dynamic';

// Dynamically import tldraw with SSR disabled
const Tldraw = dynamic(
  () => import('tldraw').then(async (mod) => {
    if (typeof window !== 'undefined') {
      try {
        // @ts-expect-error - CSS imports are not typed
        await import('tldraw/tldraw.css');
      } catch (e) {
        console.warn('Could not import tldraw CSS:', e);
      }
    }
    return mod.Tldraw;
  }),
  { 
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center h-full bg-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading whiteboard...</p>
        </div>
      </div>
    )
  }
);

interface TwinlyBoardProps {
  socketUrl?: string;
  initialSnapshot?: any;
  onSnapshotChange?: (snapshot: any) => void;
}

const TwinlyBoard: React.FC<TwinlyBoardProps> = React.memo(({ 
  socketUrl = 'http://localhost:5000',
  initialSnapshot,
  onSnapshotChange,
}) => {
  const socketRef = useRef<Socket | null>(null);
  const editorRef = useRef<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const isMountedRef = useRef(false);
  const hasInitializedRef = useRef(false); // Strict mode lock

  useEffect(() => {
    // Prevent double initialization in React Strict Mode
    if (hasInitializedRef.current) return;
    if (isMountedRef.current) return;
    
    isMountedRef.current = true;
    hasInitializedRef.current = true;

    if (!socketRef.current) {
      console.log('Connecting to socket server:', socketUrl);
      socketRef.current = io(socketUrl, {
        transports: ['websocket', 'polling'],
        reconnection: true,
        reconnectionDelay: 1000,
        autoConnect: true,
      });
    }

    const socket = socketRef.current;
    if (!socket) return;

    const handleConnect = () => {
      console.log('Socket connected!', socket.id);
    };

    const handleDisconnect = () => {
      console.log('Socket disconnected');
    };

    const handleDrawEvent = (data: any) => {
      // 1. Check if editor exists
      if (!editorRef.current) return;
      const editor = editorRef.current;

      try {
        // 2. Prevent updates if we are currently dragging/interacting to reduce jitter
        // Optional: if (editor.instanceState.isCoarsePointer) return;

        if (data.action === 'draw_text' || data.text || data.latex) {
          const textId = `text_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
          const textToDraw = data.text || data.latex || '';
          
          // Use createShape (singular) or createShapes (plural) safely
          editor.createShapes([{
            id: textId,
            type: 'text',
            x: data.x || 100,
            y: data.y || 100,
            props: {
              text: textToDraw,
              color: data.color || 'black',
              fontSize: data.fontSize || 24,
              font: data.font || 'sans',
              align: 'start',
            },
          }]);
        } else if (data.action === 'draw_shape') {
          const shapeId = `shape_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
          
          editor.createShapes([{
            id: shapeId,
            type: data.shapeType || 'rectangle',
            x: data.x || 100,
            y: data.y || 100,
            props: {
              w: data.width || 100,
              h: data.height || 100,
              color: data.color || 'black',
              fill: data.fill || 'none',
            },
          }]);
        }
      } catch (error) {
        console.error('Error drawing on canvas:', error);
      }
    };

    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    socket.on('draw_event', handleDrawEvent);

    return () => {
      if (socket) {
        socket.off('connect', handleConnect);
        socket.off('disconnect', handleDisconnect);
        socket.off('draw_event', handleDrawEvent);
      }
    };
  }, [socketUrl]);

  // FIXED: Style injection does not remove styles on cleanup to prevent flashing in Strict Mode
  useEffect(() => {
    const styleId = 'twinly-board-styles';
    if (document.getElementById(styleId)) return;
    
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      [data-testid="license-banner"], .tl-license-banner, [class*="license"] { display: none !important; }
      [data-testid="page-menu"], [class*="page-menu"], [class*="tl-page-menu"] { display: none !important; }
      .tl-container { width: 100% !important; height: 100% !important; }
      canvas { cursor: crosshair; }
      .whiteboard-controls, .whiteboard-minimized-header {
        z-index: 99999 !important;
        pointer-events: auto !important;
        visibility: visible !important;
        opacity: 1 !important;
      }
    `;
    document.head.appendChild(style);
    // Intentionally removed the cleanup function that removes the style
  }, []);

  const handleMount = useCallback((editor: any) => {
    editorRef.current = editor;
    setIsLoading(false);
    
    // Load initial snapshot if provided
    if (initialSnapshot) {
      try {
        if (editor.loadSnapshot) {
          editor.loadSnapshot(initialSnapshot);
        } else if (editor.store && editor.store.loadSnapshot) {
          editor.store.loadSnapshot(initialSnapshot);
        }
      } catch (e) {
        console.warn('Failed to load initial snapshot:', e);
      }
    }
    
    // Initialize camera once
    try {
       editor.setCamera({ x: 0, y: 0, z: 1 });
    } catch (e) {
       console.warn('Camera init failed', e);
    }
  }, [initialSnapshot]);

  // Listen for document changes and save snapshot
  useEffect(() => {
    if (!editorRef.current || !onSnapshotChange || isLoading) return;

    const editor = editorRef.current;
    let unsubscribe: (() => void) | null = null;
    let timeout: NodeJS.Timeout | null = null;

    const setupListener = () => {
      if (!editorRef.current?.store || typeof editorRef.current.store.listen !== 'function') {
        return;
      }

      // Clean up previous listener if it exists
      if (unsubscribe && typeof unsubscribe === 'function') {
        unsubscribe();
      }

      unsubscribe = editorRef.current.store.listen((entry: any) => {
        // Only save when shapes are created/updated/deleted (not on every camera move)
        if (entry.changes && (entry.changes.added || entry.changes.updated || entry.changes.removed)) {
          try {
            const snapshot = editorRef.current?.store?.getSnapshot();
            if (snapshot && onSnapshotChange) {
              onSnapshotChange(snapshot);
            }
          } catch (e) {
            console.warn('Error getting snapshot:', e);
          }
        }
      });
    };

    // Try to set up listener immediately
    if (editor.store && typeof editor.store.listen === 'function') {
      setupListener();
    } else {
      // Wait a bit and try again if store isn't ready
      timeout = setTimeout(setupListener, 100);
    }

    // Cleanup subscription on unmount
    return () => {
      if (timeout) {
        clearTimeout(timeout);
      }
      if (unsubscribe && typeof unsubscribe === 'function') {
        unsubscribe();
      }
    };
  }, [onSnapshotChange, isLoading]);

  // Load snapshot when initialSnapshot changes
  useEffect(() => {
    if (!editorRef.current || !initialSnapshot) return;

    const editor = editorRef.current;
    try {
      if (editor.loadSnapshot) {
        editor.loadSnapshot(initialSnapshot);
      } else if (editor.store && editor.store.loadSnapshot) {
        editor.store.loadSnapshot(initialSnapshot);
      }
    } catch (e) {
      console.warn('Failed to load snapshot:', e);
    }
  }, [initialSnapshot]);

  return (
    <div 
      className="w-full h-full relative bg-white overflow-hidden"
      style={{ pointerEvents: 'auto' }}
    >
      {error ? (
        <div className="flex items-center justify-center h-full text-red-500">
          <p>Error loading whiteboard: {error}</p>
        </div>
      ) : (
        <Tldraw
          // REMOVED: persistenceKey prop. This prevents localStorage from fighting your socket data.
          // REMOVED: key prop. This prevents React from unmounting the component unnecessarily.
          onMount={handleMount}
          hideUi={false}
          autoFocus={true}
        />
      )}
      
      {isLoading && !error && (
        <div className="absolute inset-0 flex items-center justify-center bg-white z-50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading whiteboard...</p>
          </div>
        </div>
      )}
    </div>
  );
});

TwinlyBoard.displayName = 'TwinlyBoard';

export default TwinlyBoard;