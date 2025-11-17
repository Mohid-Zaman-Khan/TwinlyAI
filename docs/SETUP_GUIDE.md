# Twinly MVP - Complete Setup Guide

## What's Done ✅

1. ✅ Vapi Account Setup - DONE
2. ✅ Vapi Assistant (MVP) - DONE
3. ✅ Backend Server (`twinly-backend/server.js`) - EXISTS
4. ✅ Whiteboard Component (`components/TwinlyBoard.tsx`) - CREATED
5. ✅ Socket Connection - IMPLEMENTED
6. ✅ AIAssistant Component (`components/AIAssistant.tsx`) - CREATED
7. ✅ /twinly Page (`app/twinly/page.tsx`) - CREATED
8. ✅ Login Page (`app/login/page.tsx`) - CREATED
9. ✅ Vapi Tool Schema - DOCUMENTED in `docs/VAPI_SETUP.md`
10. ✅ Master System Prompt - DOCUMENTED in `docs/VAPI_SETUP.md`

## What You Need To Do Next

### 1. Set Up Environment Variables

See `docs/ENV_SETUP.md` for details. Create a `.env.local` file with:
- Supabase URL and keys
- Vapi Public Key and Assistant ID
- Backend URL (localhost for dev)

### 2. Expose Backend Server (Task 4)

```bash
cd twinly-backend
npm install  # if not already done
npm start    # Starts server on port 5000
```

In another terminal:
```bash
ngrok http 5000
```

Copy the `https://....ngrok-free.app` URL. This is your backend URL.

### 3. Configure Vapi Assistant

1. Go to https://dashboard.vapi.ai
2. Open your Assistant
3. **Add Tool** (Task 8):
   - Go to "Tools" → "Add Tool"
   - Set Server URL to your ngrok URL: `https://YOUR_NGROK_URL.ngrok-free.app/api/webhook`
   - Paste the JSON schema from `docs/VAPI_SETUP.md`
4. **Update System Prompt** (Task 9):
   - Go to "Model" tab
   - Replace the prompt with the one from `docs/VAPI_SETUP.md`

### 4. Test the Flow (Task 10)

1. Start your backend: `cd twinly-backend && npm start`
2. Start ngrok: `ngrok http 5000`
3. Start frontend: `npm run dev`
4. Visit `http://localhost:3000/login`
5. Sign up or sign in
6. You'll be redirected to `/twinly`
7. Click the green phone button to start a session
8. Say "Show me the derivative of x squared"
9. Watch:
   - Your backend console should log: "Received a webhook from Vapi!"
   - Browser console should log: "Received draw_event"
   - Text should appear on the whiteboard

### 5. Add Payments (Task 12)

You'll need to:
1. Create a Stripe account
2. Install Stripe SDK: `npm install @stripe/stripe-js stripe`
3. Create a checkout page
4. Add subscription logic to Supabase
5. Protect `/twinly` route to check for subscription

### 6. Deploy (Task 13)

**Frontend (Vercel):**
1. Push code to GitHub
2. Connect to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

**Backend (Render.com):**
1. Create a new Web Service
2. Connect your GitHub repo
3. Set root directory to `twinly-backend`
4. Build command: (leave empty or `npm install`)
5. Start command: `npm start`
6. Get your Render URL: `https://your-backend.onrender.com`
7. Update Vapi Tool URL to use Render URL instead of ngrok

### 7. Launch (Task 14)

1. Create 3 screen recordings
2. Post on TikTok, Reddit, Twitter
3. Link to your app
4. Wait for first user! 🎉

## Troubleshooting

### Whiteboard not showing?
- Check browser console for errors
- Make sure tldraw is installed: `npm install tldraw`
- Check that TwinlyBoard component is loading

### Socket not connecting?
- Make sure backend is running on port 5000
- Check that ngrok is running
- Update `NEXT_PUBLIC_BACKEND_URL` in `.env.local`

### Vapi not responding?
- Check Vapi Public Key is correct
- Check Assistant ID is correct
- Check browser console for Vapi errors
- Make sure ngrok URL is set in Vapi Tool settings

### Auth not working?
- Check Supabase URL and keys in `.env.local`
- Make sure Supabase Auth is enabled
- Check browser console for Supabase errors

## Files Created

- `components/TwinlyBoard.tsx` - Whiteboard with socket connection
- `components/AIAssistant.tsx` - Vapi start/stop controls
- `app/twinly/page.tsx` - Main whiteboard page
- `app/login/page.tsx` - Login/signup page
- `docs/VAPI_SETUP.md` - Vapi tool schema and prompt
- `docs/ENV_SETUP.md` - Environment variables guide
- `docs/SETUP_GUIDE.md` - This file

## Next Steps

1. Complete the setup steps above
2. Test the full flow
3. Add payments (Stripe integration)
4. Deploy to production
5. Launch and market!

Good luck! 🚀

