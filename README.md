# Vapi Voice Assistant Demo

A simple demo app to showcase your Vapi voice assistant.

## Setup

1. Get your credentials from the Vapi dashboard:
   - Public API Key
   - Assistant ID

2. Update the `.env.local` file:
   ```
   VITE_VAPI_PUBLIC_KEY=your_public_api_key_here
   VITE_VAPI_ASSISTANT_ID=your_assistant_id_here
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Run the app:
   ```bash
   npm run dev
   ```

## Usage

Simply press the "Start Call" button to begin a conversation with your voice assistant. The orb will visualize the conversation state:
- Listening (when you speak)
- Thinking (processing)
- Speaking (when the assistant responds)

Press "End Call" to terminate the conversation.

All prompts and voice settings are configured in your Vapi dashboard.
