# 🚀 Quick Start Guide - Twinly Setup

## Step 1: Create `.env.local` File

1. Create a new file called `.env.local` in your project root (same folder as `package.json`)
2. Copy and paste this template into it:

```env
# Supabase - ADD YOUR VALUES HERE
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# Vapi - YOUR KEYS ✅ (already filled in)
NEXT_PUBLIC_VAPI_PUBLIC_KEY=25e7fdb7-b780-426b-84bb-1d92f3d7bf46
NEXT_PUBLIC_VAPI_ASSISTANT_ID=9f406af5-2e8b-403d-a834-473849e941dd

# Backend Server (for local development)
NEXT_PUBLIC_BACKEND_URL=http://localhost:5000
```

3. Replace `your_supabase_url_here` with your Supabase Project URL
4. Replace `your_supabase_anon_key_here` with your Supabase anon/public key

**Example:**
```env
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Step 2: Install Dependencies (if not done)

```bash
npm install
```

## Step 3: Start Backend Server

Open a terminal and run:

```bash
cd twinly-backend
npm install  # if not already done
npm start
```

This will start the backend on `http://localhost:5000`

## Step 4: Start Frontend (in another terminal)

```bash
npm run dev
```

This will start Next.js on `http://localhost:3000`

## Step 5: Expose Backend with ngrok (for Vapi webhooks)

Open a **third terminal** and run:

```bash
ngrok http 5000
```

Copy the HTTPS URL (e.g., `https://abc123.ngrok-free.app`)

## Step 6: Configure Vapi Assistant

1. Go to https://dashboard.vapi.ai/assistants/9f406af5-2e8b-403d-a834-473849e941dd#llm-model
2. Click on **"Tools"** → **"Add Tool"**
3. Set **Server URL** to your ngrok URL: `https://YOUR_NGROK_URL.ngrok-free.app/api/webhook`
4. Paste the tool schema from `docs/VAPI_SETUP.md`
5. Update the **System Prompt** with the prompt from `docs/VAPI_SETUP.md`

## Step 7: Test It!

1. Visit `http://localhost:3000/login`
2. Sign up for a new account
3. You'll be redirected to `/twinly`
4. Click the green phone button to start a session
5. Say "Show me the derivative of x squared"
6. Watch the whiteboard - text should appear! 🎉

## 🐛 Troubleshooting

### Backend not starting?
- Make sure port 5000 is not in use
- Check if `twinly-backend/node_modules` exists (run `npm install` in that folder)

### Frontend errors?
- Make sure `.env.local` file exists and has all values
- Restart the dev server after creating `.env.local`
- Check browser console for errors

### Vapi not connecting?
- Make sure ngrok is running
- Check that the tool URL in Vapi dashboard matches your ngrok URL
- Verify your Vapi keys are correct in `.env.local`

### Socket not connecting?
- Make sure backend is running on port 5000
- Check browser console for socket connection errors
- Verify `NEXT_PUBLIC_BACKEND_URL` is `http://localhost:5000`

## ✅ Checklist

- [ ] Created `.env.local` with Supabase keys
- [ ] Installed dependencies (`npm install`)
- [ ] Backend server running (`cd twinly-backend && npm start`)
- [ ] Frontend server running (`npm run dev`)
- [ ] ngrok running (`ngrok http 5000`)
- [ ] Vapi tool configured with ngrok URL
- [ ] Vapi system prompt updated
- [ ] Tested login and whiteboard

## 🎉 You're Ready!

Once all checkboxes are done, you're ready to use Twinly!

