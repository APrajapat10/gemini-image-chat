# ImaginAI

A React application that uses Google's Gemini AI (gemini-3-pro-image-preview) to chat and display both text and image responses.

**Created by Abhishek Prajapat**

## Features

- 💬 Chat interface with Gemini AI
- 🖼️ Upload and display images
- ✨ Generate images with AI
- ⬇️ Download generated images
- 📱 Modern, responsive UI
- ⚡ Built with Vite for fast development

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- A Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd gemini-image-chat
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```bash
VITE_GEMINI_API_KEY=your_api_key_here
```

   Replace `your_api_key_here` with your actual Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey).

## Usage

1. Start the development server:
```bash
npm run dev
```

2. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

3. Start chatting! The app will display both text and image responses from Gemini.

## Environment Variables

The app requires the following environment variable:

- `VITE_GEMINI_API_KEY`: Your Gemini API key (required)

**Important**: Never commit your `.env` file to version control. The `.env` file is already included in `.gitignore`.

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

- The app uses `gemini-3-pro-image-preview` model which supports both text and image generation
- Each message is independent (no conversation context)
- Supports up to 14 images per message (max 7MB each)
- Supported image formats: PNG, JPEG, WebP, HEIC, HEIF
- Image responses are displayed inline when available
- You can download any image by hovering over it and clicking the download button

## Security

- Your API key is stored in the `.env` file (not committed to git)
- Never share your API key or commit it to version control
- The `.env` file is already included in `.gitignore`

