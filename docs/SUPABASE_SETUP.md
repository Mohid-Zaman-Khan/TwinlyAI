# Supabase Setup with Clerk Authentication

This project uses **Clerk for authentication** and **Supabase for data storage**.

## Database Schema

Your Supabase database should have the following tables:

### `chats` table
```sql
CREATE TABLE chats (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id TEXT NOT NULL, -- Stores Clerk user ID
  title TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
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

## Row Level Security (RLS) Policies

Since we're using Clerk for authentication, you need to configure RLS policies that check the Clerk `user_id`:

### For `chats` table:
```sql
-- Enable RLS
ALTER TABLE chats ENABLE ROW LEVEL SECURITY;

-- Users can only see their own chats
CREATE POLICY "Users can view own chats"
  ON chats FOR SELECT
  USING (user_id = auth.jwt() ->> 'user_id');

-- Users can insert their own chats
CREATE POLICY "Users can insert own chats"
  ON chats FOR INSERT
  WITH CHECK (user_id = auth.jwt() ->> 'user_id');

-- Users can update their own chats
CREATE POLICY "Users can update own chats"
  ON chats FOR UPDATE
  USING (user_id = auth.jwt() ->> 'user_id');

-- Users can delete their own chats
CREATE POLICY "Users can delete own chats"
  ON chats FOR DELETE
  USING (user_id = auth.jwt() ->> 'user_id');
```

**IMPORTANT**: Since we're using Clerk (not Supabase Auth), the RLS policies above won't work directly. You have two options:

### Option 1: Disable RLS (Development/Simple Setup)
If you're handling authorization in your application code (which we are in the API route), you can disable RLS:

```sql
ALTER TABLE chats DISABLE ROW LEVEL SECURITY;
ALTER TABLE messages DISABLE ROW LEVEL SECURITY;
ALTER TABLE board_states DISABLE ROW LEVEL SECURITY;
```

The API route already checks that `user_id` matches the authenticated Clerk user.

### Option 2: Use Service Role Key (Recommended for Production)
Create a separate Supabase client using the service role key (server-side only) that bypasses RLS. Update your API routes to use this for database operations while still using Clerk for authentication.

However, for now, **Option 1 is simpler** and the API route already handles authorization checks.

## API Usage

### Save Chat Endpoint: `POST /api/chat/save`

**Request Body:**
```json
{
  "chatId": "optional-uuid", // If omitted, creates new chat
  "messages": [
    {
      "role": "user",
      "content": "Hello!"
    },
    {
      "role": "assistant",
      "content": "Hi there!"
    }
  ],
  "boardSnapshot": { /* optional tldraw snapshot */ }
}
```

**Response:**
```json
{
  "chatId": "uuid-of-chat",
  "success": true
}
```

**Authentication:** Uses Clerk authentication via `auth()` from `@clerk/nextjs/server`.

**Authorization:** The API route verifies that:
- User is authenticated (via Clerk)
- If `chatId` is provided, the chat belongs to the authenticated user
- All operations use the Clerk `userId` for data ownership

