import { GoogleGenerativeAI } from '@google/generative-ai'
import ChatInterface from './components/ChatInterface'
import './App.css'

function App() {
  // API key is configured directly
  const API_KEY = 'AIzaSyCnjnMWAJorFOWANanqXnoH1uRB5iBani4'
  const genAI = new GoogleGenerativeAI(API_KEY)

  return <ChatInterface genAI={genAI} />
}

export default App
