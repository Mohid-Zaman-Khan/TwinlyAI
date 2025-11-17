"use client";

import { useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import dynamic from 'next/dynamic';

// Dynamically import tldraw with SSR disabled
// Try different possible exports from tldraw
const Tldraw = dynamic(
  () => import('tldraw').then((mod) => {
    // tldraw v4 might export Tldraw, TldrawEditor, or Editor
    return mod.Tldraw || mod.TldrawEditor || mod.Editor || (mod as any).default;
  }),
  { ssr: false }
);

interface TwinlyBoardProps {
  socketUrl?: string;
}

const TwinlyBoard: React.FC<TwinlyBoardProps> = ({ socketUrl = 'http://localhost:5000' }) => {
  const socketRef = useRef<Socket | null>(null);
  const editorRef = useRef<any>(null);

  useEffect(() => {
    // Initialize socket connection
    console.log('Connecting to socket server:', socketUrl);
    socketRef.current = io(socketUrl, {
      transports: ['websocket', 'polling'],
    });

    const socket = socketRef.current;

    socket.on('connect', () => {
      console.log('Socket connected!', socket.id);
    });

    socket.on('disconnect', () => {
      console.log('Socket disconnected');
    });

    // Listen for draw events from the backend
    socket.on('draw_event', (data: any) => {
      console.log('Received draw_event:', data);
      
      if (!editorRef.current) {
        console.warn('Editor not ready yet');
        return;
      }

      try {
        const editor = editorRef.current;
        
        // Handle different types of drawing commands
        if (data.action === 'draw_text' || data.text || data.latex) {
          // Draw text on the canvas
          const textId = `text_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
          const textToDraw = data.text || data.latex || '';
          
          // Try different possible methods for creating shapes
          // tldraw v4 API might use createShape, createShapes, or addShape
          if (editor.createShape) {
            editor.createShape({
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
            });
          } else if (editor.createShapes) {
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
          } else if (editor.store) {
            // If editor has a store property
            editor.store.createShape({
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
            });
          } else {
            console.warn('Unknown editor API - cannot create shape');
          }
        } else if (data.action === 'draw_shape') {
          // Draw a shape (circle, rectangle, etc.)
          const shapeId = `shape_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
          
          if (editor.createShape) {
            editor.createShape({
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
            });
          } else if (editor.createShapes) {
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
          } else if (editor.store) {
            editor.store.createShape({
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
            });
          }
        }
      } catch (error) {
        console.error('Error drawing on canvas:', error);
      }
    });

    socket.on('error', (error) => {
      console.error('Socket error:', error);
    });

    // Cleanup on unmount
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, [socketUrl]);

  return (
    <div className="w-full h-full">
      <Tldraw
        onMount={(editor: any) => {
          // Store the editor instance for later use
          editorRef.current = editor;
          console.log('Tldraw editor mounted', editor);
        }}
      />
    </div>
  );
};

export default TwinlyBoard;
