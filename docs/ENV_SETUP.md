# Environment Variables Setup

Create a `.env.local` file in your project root with the following variables:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
CLERK_SECRET_KEY=YOUR_SECRET_KEY

# Supabase (you should already have these)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Vapi - YOUR KEYS ✅
NEXT_PUBLIC_VAPI_PUBLIC_KEY=25e7fdb7-b780-426b-84bb-1d92f3d7bf46
NEXT_PUBLIC_VAPI_ASSISTANT_ID=9f406af5-2e8b-403d-a834-473849e941dd

# Backend Server
# For local development:
NEXT_PUBLIC_BACKEND_URL=http://localhost:5000
# For production (after deploying backend):
# NEXT_PUBLIC_BACKEND_URL=https://your-backend.onrender.com
```

## Getting Your Vapi Keys:

1. Go to https://dashboard.vapi.ai
2. Navigate to "Settings" → "API Keys"
3. Copy your Public Key
4. Go to your Assistant and copy the Assistant ID from the URL or settings

## Getting Your Clerk Keys:

1. Go to https://dashboard.clerk.com
2. Open the [API keys page](https://dashboard.clerk.com/last-active?path=api-keys)
3. Copy your Publishable Key and Secret Key
4. Paste them into `.env.local` as shown above

## Getting Your Supabase Keys:

1. Go to https://supabase.com/dashboard
2. Select your project
3. Go to "Settings" → "API"
4. Copy the Project URL and anon/public key

