# Environment Variables Setup - QUICK START

## ✅ Your Vapi Keys (Ready to Use)

- **Public Key**: `25e7fdb7-b780-426b-84bb-1d92f3d7bf46` ✅
- **Private Key**: `aa9ec60c-dfa4-40b2-8bce-b1b953836c5e` (backend only)

## 📝 Create `.env.local` File

Create a `.env.local` file in your project root (same folder as `package.json`) with the following:

```env
# Supabase - ADD YOUR VALUES HERE
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# Vapi - YOUR KEYS ✅
NEXT_PUBLIC_VAPI_PUBLIC_KEY=25e7fdb7-b780-426b-84bb-1d92f3d7bf46
NEXT_PUBLIC_VAPI_ASSISTANT_ID=9f406af5-2e8b-403d-a834-473849e941dd

# Backend Server (for local development)
NEXT_PUBLIC_BACKEND_URL=http://localhost:5000
```

## 🔍 Get Your Missing Values

### 1. Supabase Keys
1. Go to https://supabase.com/dashboard
2. Select your project
3. Go to **Settings** → **API**
4. Copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon/public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 2. Vapi Assistant ID ✅
**Already configured!** Your Assistant ID is: `9f406af5-2e8b-403d-a834-473849e941dd`

## ⚡ Quick Copy-Paste

Copy this into your `.env.local` file and fill in the missing values:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
NEXT_PUBLIC_VAPI_PUBLIC_KEY=25e7fdb7-b780-426b-84bb-1d92f3d7bf46
NEXT_PUBLIC_VAPI_ASSISTANT_ID=9f406af5-2e8b-403d-a834-473849e941dd
NEXT_PUBLIC_BACKEND_URL=http://localhost:5000
```

## ✅ After Setup

1. Save the `.env.local` file
2. Restart your Next.js dev server (`npm run dev`)
3. Your Vapi keys are now configured! 🎉

## 🔐 Security Note

- `.env.local` is automatically ignored by git (already in `.gitignore`)
- Never commit your `.env.local` file to GitHub
- The **private key** is only for backend use (not needed in frontend)

