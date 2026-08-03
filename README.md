# Chatbot Project

A chat interface built with React and Vite. Send messages and get responses from a simple built-in chatbot, with conversation history, light/dark theming, and a typing indicator — all running entirely in the browser.

**🔗 Live demo:** [chatbot-rho-three-90.vercel.app](https://chatbot-rho-three-90.vercel.app/)

## Features

- **Chat UI** – user and bot messages with avatars, auto-scrolling to the latest message
- **Typing indicator** – animated dots shown while the bot is "thinking"
- **Chat history** – past conversations are archived in a side panel; start a new chat or revisit an old one
- **Light / dark theme toggle**
- **Refresh button** – clears the current conversation (archiving it to history first)
- **Animated gradient backdrop** that adapts colors to the active theme

## What the chatbot can do

The bot doesn't use a real AI model — it's a lightweight rule-based chatbot (via the `supersimpledev` package) that currently supports three commands:

- 🪙 **Flip a coin** – ask it to flip a coin
- 🎲 **Roll a dice** – ask it to roll a dice
- 📅 **Get today's date** – ask it what today's date is

Anything outside these three won't be understood — this is intentionally a simple demo bot, not a general-purpose assistant.

## Tech Stack

- [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- [supersimpledev](https://www.npmjs.com/package/supersimpledev) – provides the built-in chatbot logic (no external API or backend required)
- ESLint for linting
- Deployed on [Vercel](https://vercel.com/)

## Project Structure

```
chatbot-project/
├── src/
│   ├── components/
│   │   ├── ChatMessages.jsx    # Message list with auto-scroll
│   │   ├── ChatMessage.jsx     # Single message bubble (user/robot)
│   │   ├── ChatInput.jsx       # Input box + send logic
│   │   ├── TypingIndicator.jsx # Animated "typing" dots
│   │   ├── ThemeToggle.jsx     # Light/dark theme switch
│   │   ├── RefreshButton.jsx   # Clears current chat
│   │   ├── HistoryToggle.jsx   # Opens/closes the history panel
│   │   └── HistoryPanel.jsx    # Sidebar listing past conversations
│   ├── assets/                 # Robot and user avatar images
│   ├── App.jsx                 # App shell, state, and layout
│   └── main.jsx                # Entry point
├── index.html
├── vite.config.js
└── package.json
```

## Prerequisites

- [Node.js](https://nodejs.org/) 18+ and npm

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Run the dev server**

   ```bash
   npm run dev
   ```

   The app will be available at the URL Vite prints (typically `http://localhost:5173`).

## Available Scripts

| Command            | Description                            |
|--------------------|-----------------------------------------|
| `npm run dev`      | Start the Vite development server       |
| `npm run build`    | Build the app for production            |
| `npm run preview`  | Preview the production build locally    |
| `npm run lint`     | Run ESLint over the project             |

## Notes

- Bot responses come from the `supersimpledev` package's built-in chatbot logic, not a real AI model or external API — no API key or `.env` setup is needed.
- Chat history and messages are kept in memory only (React state); refreshing the browser clears everything.
