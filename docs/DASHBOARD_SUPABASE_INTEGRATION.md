# Dashboard Supabase Integration

## Overview

The dashboard now fully integrates with Supabase to save and load chats, messages, and whiteboard states.

## Features

1. **Chat Persistence**: All chats are saved to Supabase and loaded on dashboard mount
2. **Message History**: Messages are saved automatically when sent or received
3. **Whiteboard State**: Whiteboard snapshots are saved per chat and loaded when selecting a chat
4. **Real-time Updates**: Chat list updates when new chats are created

## Database Schema Requirements

Make sure your Supabase database has these tables:

### `chats` table
```sql
CREATE TABLE chats (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id TEXT NOT NULL, -- Clerk user ID (TEXT type, not UUID)
  title TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_chats_user_id ON chats(user_id);
CREATE INDEX idx_chats_updated_at ON chats(updated_at DESC);
```

### `messages` table
```sql
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  chat_id UUID NOT NULL REFERENCES chats(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_messages_chat_id ON messages(chat_id);
CREATE INDEX idx_messages_created_at ON messages(created_at);
```

### `board_states` table
```sql
CREATE TABLE board_states (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  chat_id UUID NOT NULL UNIQUE REFERENCES chats(id) ON DELETE CASCADE,
  snapshot JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_board_states_chat_id ON board_states(chat_id);
```

## Row Level Security (RLS)

Since we're using Clerk for authentication (not Supabase Auth), you have two options:

### Option 1: Disable RLS (Recommended for now)

```sql
ALTER TABLE chats DISABLE ROW LEVEL SECURITY;
ALTER TABLE messages DISABLE ROW LEVEL SECURITY;
ALTER TABLE board_states DISABLE ROW LEVEL SECURITY;
```

The API routes already handle authorization by checking that `user_id` matches the authenticated Clerk user.

### Option 2: Use Service Role Key

For production, you may want to use Supabase's service role key (server-side only) that bypasses RLS while still maintaining authorization checks in your API code.

## How It Works

1. **On Dashboard Load**: 
   - Checks Clerk authentication
   - Loads all user's chats from Supabase
   - Displays them in the sidebar

2. **On Chat Selection**:
   - Loads messages for the selected chat
   - Loads whiteboard snapshot if available
   - Updates the UI with the loaded data

3. **On Message Send**:
   - Sends message to Vapi AI
   - Saves messages to Supabase via `/api/chat/save`
   - Creates new chat if this is the first message
   - Updates chat list

4. **On Assistant Response**:
   - Receives response from Vapi
   - Saves all messages (including assistant response) to Supabase
   - Updates chat list

5. **On Whiteboard Change**:
   - Debounced save (after 2 seconds of no changes)
   - Saves whiteboard snapshot to Supabase via `/api/chat/save`

## API Endpoints

### `GET /api/chat/list`
Returns all chats for the authenticated user.

### `GET /api/chat/[chatId]`
Returns a specific chat with its messages and board state.

### `POST /api/chat/save`
Saves messages and/or board snapshot:
- Creates new chat if `chatId` is missing
- Inserts new messages
- Upserts board snapshot

## Notes

- All API routes use Clerk authentication (`auth()` from `@clerk/nextjs/server`)
- The `user_id` field stores Clerk user IDs (strings like `user_2abc123...`)
- Whiteboard state is saved as JSONB in Supabase
- Chat list updates automatically when new chats are created

