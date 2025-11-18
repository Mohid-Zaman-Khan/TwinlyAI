import { createClient } from '@/utils/supabase/server'
import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import { formatDistanceToNow } from 'date-fns'

export async function GET() {
  try {
    // Get the current user from Clerk
    const { userId } = await auth()

    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Create Supabase client for data operations
    const supabase = await createClient()

    // Fetch all chats for this user, ordered by most recent
    const { data: chats, error: chatsError } = await supabase
      .from('chats')
      .select('id, title, created_at, updated_at')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false })

    if (chatsError) {
      console.error('Error fetching chats:', chatsError)
      return NextResponse.json(
        { error: 'Failed to fetch chats', details: chatsError.message },
        { status: 500 }
      )
    }

    // Get message counts for each chat
    const chatIds = chats?.map(chat => chat.id) || []
    const { data: messageCounts, error: countsError } = await supabase
      .from('messages')
      .select('chat_id')
      .in('chat_id', chatIds)

    if (countsError) {
      console.error('Error counting messages:', countsError)
      // Continue anyway, just won't have message counts
    }

    // Group messages by chat_id to count them
    const countsByChatId = (messageCounts || []).reduce((acc, msg) => {
      acc[msg.chat_id] = (acc[msg.chat_id] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    // Format chats for the frontend
    const formattedChats = (chats || []).map(chat => ({
      id: chat.id,
      title: chat.title,
      time: formatDistanceToNow(new Date(chat.updated_at || chat.created_at), { addSuffix: true }),
      messageCount: countsByChatId[chat.id] || 0,
      createdAt: chat.created_at,
      updatedAt: chat.updated_at,
    }))

    return NextResponse.json(
      { chats: formattedChats },
      { status: 200 }
    )
  } catch (error) {
    console.error('Unexpected error in list chats:', error)
    return NextResponse.json(
      {
        error: 'Internal server error',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}

