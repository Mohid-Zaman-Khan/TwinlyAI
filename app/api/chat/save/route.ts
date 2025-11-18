import { createClient } from '@/utils/supabase/server'
import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'

interface SaveChatRequest {
  chatId?: string
  messages: Array<{
    id?: string // Client-generated UUID
    role: 'user' | 'assistant'
    content: string
  }>
  boardSnapshot?: Record<string, any>
}

export async function POST(request: NextRequest) {
  try {
    // Get the current user from Clerk
    const { userId } = await auth()

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Create Supabase client for data operations (no auth needed)
    const supabase = await createClient()

    // Parse request body
    const body: SaveChatRequest = await request.json()
    const { chatId, messages, boardSnapshot } = body

    // Validate that we have either messages or boardSnapshot
    if ((!messages || !Array.isArray(messages) || messages.length === 0) && boardSnapshot === undefined) {
      return NextResponse.json(
        { error: 'Either messages or boardSnapshot must be provided' },
        { status: 400 }
      )
    }

    let currentChatId = chatId

    // Create a new chat if chatId is not provided
    if (!currentChatId) {
      // Generate a title from the first user message (first 50 chars) if available
      // Otherwise use a default title
      const firstUserMessage = messages?.find(m => m.role === 'user')
      const title = firstUserMessage
        ? firstUserMessage.content.slice(0, 50) || 'New Chat'
        : boardSnapshot 
          ? 'Whiteboard' 
          : 'New Chat'

      const { data: newChat, error: chatError } = await supabase
        .from('chats')
        .insert({
          user_id: userId, // Use Clerk user ID
          title,
        })
        .select('id')
        .single()

      if (chatError) {
        console.error('Error creating chat:', chatError)
        return NextResponse.json(
          { error: 'Failed to create chat', details: chatError.message },
          { status: 500 }
        )
      }

      currentChatId = newChat.id
    } else {
      // Verify the chat belongs to the user
      const { data: existingChat, error: chatError } = await supabase
        .from('chats')
        .select('id, user_id')
        .eq('id', currentChatId)
        .single()

      if (chatError || !existingChat) {
        return NextResponse.json(
          { error: 'Chat not found' },
          { status: 404 }
        )
      }

      if (existingChat.user_id !== userId) {
        return NextResponse.json(
          { error: 'Forbidden: Chat does not belong to user' },
          { status: 403 }
        )
      }
    }

    // Upsert messages if provided (using id to prevent duplicates)
    if (messages && Array.isArray(messages) && messages.length > 0) {
      // Import crypto for UUID generation if needed (Node.js built-in)
      const crypto = await import('crypto')
      
      const messagesToUpsert = messages.map((message, index) => ({
        id: message.id || crypto.randomUUID(), // Use client-provided UUID or generate one
        chat_id: currentChatId,
        role: message.role,
        content: message.content,
        created_at: new Date().toISOString(),
      }))

      // Upsert all messages (now all have IDs)
      const { error: messagesError } = await supabase
        .from('messages')
        .upsert(messagesToUpsert, {
          onConflict: 'id',
          ignoreDuplicates: false, // Update existing if id matches
        })

      if (messagesError) {
        console.error('Error upserting messages:', messagesError)
        return NextResponse.json(
          { error: 'Failed to save messages', details: messagesError.message },
          { status: 500 }
        )
      }
    }

    // Upsert board snapshot if provided
    if (boardSnapshot !== undefined) {
      const { error: boardError } = await supabase
        .from('board_states')
        .upsert(
          {
            chat_id: currentChatId,
            snapshot: boardSnapshot,
          },
          {
            onConflict: 'chat_id',
          }
        )

      if (boardError) {
        console.error('Error upserting board snapshot:', boardError)
        // Don't fail the whole request if board snapshot fails
        // Just log it and continue
      }
    }

    return NextResponse.json(
      { 
        chatId: currentChatId,
        success: true,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Unexpected error in save chat:', error)
    return NextResponse.json(
      { 
        error: 'Internal server error',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}

