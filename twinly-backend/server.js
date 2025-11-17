/*
This is your backend "Relay Server".
It listens for Vapi and tells your frontend what to draw.
*/

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
// Allow requests from your Next.js app (which runs on port 3000)
app.use(cors({
  origin: "http://localhost:3000" 
}));
app.use(express.json()); // Middleware to parse Vapi's JSON webhooks

const server = http.createServer(app);

// Initialize Socket.io and allow your frontend to connect
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// This is the endpoint Vapi will call (Task 8)
app.post('/api/webhook', (req, res) => {
  console.log("Received a webhook from Vapi!");
  
  const message = req.body.message;

  // Check if it's the specific "tool-calls" message
  if (message && message.type === 'tool-calls') {
    const toolCall = message.toolCalls[0];

    // Check if it's our whiteboard function
    if (toolCall && toolCall.function.name === 'updateWhiteboard') {
      
      // 1. Get the drawing arguments from the AI
      // We parse the 'arguments' string into a real JSON object
      const args = JSON.parse(toolCall.function.arguments);
      console.log('AI wants to draw:', args);

      // 2. "Relay" this draw command to your frontend
      // Any connected frontend will receive this "draw_event"
      io.emit('draw_event', args);
      
      // 3. Tell Vapi "We got it!" so the AI continues talking
      // This response is CRITICAL.
      return res.json({
        results: [{
          toolCallId: toolCall.id,
          result: "Drawing command has been sent to the whiteboard."
        }]
      });
    }
  }
  
  // Send a default "OK" for any other Vapi messages
  res.status(200).send('OK');
});

// Listen for your frontend to connect
io.on('connection', (socket) => {
  console.log('A user (frontend) connected to the socket');
  socket.on('disconnect', () => {
    console.log('User (frontend) disconnected');
  });
});

const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});