# Gemini Image Chat

A React application that uses Google's Gemini AI (gemini-2.0-flash-exp) to chat and display both text and image responses.

## Features

- 💬 Chat interface with Gemini AI
- 🖼️ Display image responses from Gemini
- 📱 Modern, responsive UI
- ⚡ Built with Vite for fast development

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- A Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

## Installation

1. Install dependencies:
```bash
npm install
```

## Usage

1. Start the development server:
```bash
npm run dev
```

2. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

3. Enter your Gemini API key when prompted

4. Start chatting! The app will display both text and image responses from Gemini.

## Project Structure

```
src/
  ├── components/
  │   ├── ChatInterface.jsx    # Main chat container
  │   ├── MessageList.jsx      # Message list component
  │   ├── Message.jsx          # Individual message component
  │   └── MessageInput.jsx     # Input component
  ├── App.jsx                  # Main app component
  ├── main.jsx                 # Entry point
  └── index.css                # Global styles
```

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Notes

- Your API key is stored only in the browser's memory and is not persisted
- The app uses `gemini-2.0-flash-exp` model which supports both text and image generation
- Image responses are displayed inline when available

