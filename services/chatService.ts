interface Message {
  id?: string
  role: 'user' | 'assistant'
  content: string
}

interface SaveChatParams {
  chatId?: string | null
  messages: Message[]
  boardSnapshot?: any
}

interface SaveChatResponse {
  chatId: string
  success: boolean
}

/**
 * Saves chat messages and/or board snapshot to Supabase
 * Uses upsert to prevent duplicates based on message ID
 */
export async function saveChat({
  chatId,
  messages,
  boardSnapshot,
}: SaveChatParams): Promise<SaveChatResponse> {
  try {
    const response = await fetch('/api/chat/save', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chatId: chatId || undefined,
        messages: messages, // Messages should include IDs from client
        boardSnapshot: boardSnapshot,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'Failed to save chat' }))
      throw new Error(errorData.error || 'Failed to save chat')
    }

    const data: SaveChatResponse = await response.json()
    return data
  } catch (error) {
    console.error('Error saving chat:', error)
    throw error
  }
}

