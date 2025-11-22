import { GoogleGenerativeAI } from '@google/generative-ai'
import ChatInterface from './components/ChatInterface'
import './App.css'

function App() {
  // API key from environment variable
  const API_KEY = import.meta.env.VITE_GEMINI_API_KEY
  
  if (!API_KEY) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        padding: '20px',
        textAlign: 'center'
      }}>
        <div style={{
          background: 'white',
          padding: '40px',
          borderRadius: '16px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
          maxWidth: '500px'
        }}>
          <h1 style={{ color: '#333', marginBottom: '16px' }}>API Key Required</h1>
          <p style={{ color: '#666', marginBottom: '20px' }}>
            Please set your Gemini API key in the <code style={{
              background: '#f5f5f5',
              padding: '2px 6px',
              borderRadius: '4px',
              fontSize: '0.9em'
            }}>VITE_GEMINI_API_KEY</code> environment variable.
          </p>
          <p style={{ color: '#999', fontSize: '0.9rem' }}>
            Create a <code style={{
              background: '#f5f5f5',
              padding: '2px 6px',
              borderRadius: '4px',
              fontSize: '0.9em'
            }}>.env</code> file in the root directory with:
          </p>
          <pre style={{
            background: '#f5f5f5',
            padding: '12px',
            borderRadius: '8px',
            marginTop: '12px',
            textAlign: 'left',
            fontSize: '0.85rem',
            overflow: 'auto'
          }}>
            VITE_GEMINI_API_KEY=your_api_key_here
          </pre>
        </div>
      </div>
    )
  }
  
  const genAI = new GoogleGenerativeAI(API_KEY)

  return <ChatInterface genAI={genAI} />
}

export default App
