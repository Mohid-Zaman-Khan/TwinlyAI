import { createClient } from '@/utils/supabase/server'
import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  request: NextRequest,
  { params }: { params: { chatId: string } }
) {
  try {
    // Get the current user from Clerk
    const { userId } = await auth()

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { chatId } = params

    // Create Supabase client for data operations
    const supabase = await createClient()

    // Verify the chat belongs to the user
    const { data: chat, error: chatError } = await supabase
      .from('chats')
      .select('id, title, user_id')
      .eq('id', chatId)
      .single()

    if (chatError || !chat) {
      return NextResponse.json(
        { error: 'Chat not found' },
        { status: 404 }
      )
    }

    if (chat.user_id !== userId) {
      return NextResponse.json(
        { error: 'Forbidden: Chat does not belong to user' },
        { status: 403 }
      )
    }

    // Fetch messages for this chat
    const { data: messages, error: messagesError } = await supabase
      .from('messages')
      .select('id, role, content, created_at')
      .eq('chat_id', chatId)
      .order('created_at', { ascending: true })

    if (messagesError) {
      console.error('Error fetching messages:', messagesError)
      return NextResponse.json(
        { error: 'Failed to fetch messages', details: messagesError.message },
        { status: 500 }
      )
    }

    // Fetch board state for this chat
    const { data: boardState, error: boardError } = await supabase
      .from('board_states')
      .select('snapshot')
      .eq('chat_id', chatId)
      .single()

    if (boardError && boardError.code !== 'PGRST116') {
      // PGRST116 is "not found" which is okay
      console.error('Error fetching board state:', boardError)
      // Continue anyway, just won't have board state
    }

    // Format messages for the frontend (preserve IDs from database)
    const formattedMessages = (messages || []).map(msg => ({
      id: msg.id, // Include ID from database
      role: msg.role as 'user' | 'assistant',
      content: msg.content,
    }))

    return NextResponse.json(
      {
        chat: {
          id: chat.id,
          title: chat.title,
        },
        messages: formattedMessages,
        boardSnapshot: boardState?.snapshot || null,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Unexpected error in get chat:', error)
    return NextResponse.json(
      {
        error: 'Internal server error',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}

