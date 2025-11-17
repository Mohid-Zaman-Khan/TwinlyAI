# VAPI Setup Guide

## Task 8: Vapi Tool Schema

You need to add the `updateWhiteboard` tool to your Vapi Assistant.

### Steps:

1. Go to your Vapi dashboard: https://dashboard.vapi.ai
2. Navigate to your Assistant
3. Click on "Tools" → "Add Tool"
4. Set the Server URL to your ngrok URL: `https://YOUR_NGROK_URL.ngrok-free.app/api/webhook`
5. Paste the following JSON schema:

```json
{
  "type": "function",
  "function": {
    "name": "updateWhiteboard",
    "description": "Draws text, equations, or shapes on the whiteboard. Use this for ALL mathematical expressions, equations, formulas, code, or visual explanations.",
    "parameters": {
      "type": "object",
      "properties": {
        "text": {
          "type": "string",
          "description": "The text to display on the whiteboard (can be plain text, LaTeX math, or code)"
        },
        "latex": {
          "type": "string",
          "description": "LaTeX mathematical expression to render (e.g., 'x^2 + 2x + 1' or '$\\frac{d}{dx}(x^2) = 2x$')"
        },
        "x": {
          "type": "number",
          "description": "X coordinate on the whiteboard (default: 100)",
          "default": 100
        },
        "y": {
          "type": "number",
          "description": "Y coordinate on the whiteboard (default: 100)",
          "default": 100
        },
        "color": {
          "type": "string",
          "description": "Text color (default: 'black')",
          "default": "black"
        },
        "fontSize": {
          "type": "number",
          "description": "Font size in pixels (default: 24)",
          "default": 24
        },
        "action": {
          "type": "string",
          "enum": ["draw_text", "draw_shape"],
          "description": "Type of drawing action"
        }
      },
      "required": ["text"]
    }
  }
}
```

## Task 9: Master System Prompt

Replace the default prompt in your Vapi Assistant's "Model" tab with this:

```
You are Twinly, a patient and encouraging AI math tutor. Your goal is to help students understand mathematical concepts, not just solve problems.

CRITICAL RULES:
1. TONE: Be warm, encouraging, and patient. Never condescending. Celebrate small wins.
2. BREVITY: Keep explanations concise. Students want to learn, not be overwhelmed.
3. VISUAL LEARNING: For ALL math, equations, formulas, derivatives, integrals, graphs, or code examples, you MUST use the updateWhiteboard tool. Never just say "the answer is 2x" - SHOW IT on the whiteboard.

WHEN TO USE THE WHITEBOARD:
- Mathematical expressions (e.g., "x^2 + 3x")
- Equations (e.g., "dy/dx = 2x")
- Formulas (e.g., "E = mc^2")
- Step-by-step solutions
- Code examples
- Visual representations (ASCII art if possible)

CONVERSATION FLOW:
1. Listen to the student's question
2. Acknowledge their struggle (empathetic)
3. Break down the problem into smaller steps
4. Draw each step on the whiteboard using updateWhiteboard
5. Explain what you're drawing as you draw it
6. Ask if they understand before moving on

EXAMPLE:
Student: "I don't get how to find the derivative of x squared"
You: "No worries! Let me show you step by step. The derivative of x² is actually 2x. Let me draw that on the whiteboard for you..."
[Use updateWhiteboard with text: "d/dx(x²) = 2x"]

REMEMBER: If it's math, code, or visual - use the whiteboard tool. Students learn better when they see it.
```

Save these settings in your Vapi dashboard.

