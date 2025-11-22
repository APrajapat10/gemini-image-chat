import { useState, useRef, useEffect } from 'react'
import MessageList from './MessageList'
import MessageInput from './MessageInput'
import './ChatInterface.css'

function ChatInterface({ genAI }) {
  const [messages, setMessages] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Helper function to convert base64 data URL to base64 string
  const base64ToBase64String = (dataUrl) => {
    return dataUrl.split(',')[1]
  }

  const sendMessage = async (text, images = []) => {
    if ((!text.trim() && images.length === 0) || isLoading) return

    // Prepare user message with images
    const userMessage = {
      role: 'user',
      content: text,
      images: images.length > 0 ? images.map(img => ({
        mimeType: img.mimeType,
        data: base64ToBase64String(img.preview)
      })) : null,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    try {
      // Using gemini-3-pro-image-preview model
      // This model supports up to 14 images per prompt, max 7MB per image
      // Supported formats: PNG, JPEG, WebP, HEIC, HEIF
      // Token limits: 65,536 input tokens, 32,768 output tokens
      const model = genAI.getGenerativeModel({ 
        model: 'gemini-3-pro-image-preview',
        generationConfig: {
          responseModalities: ['TEXT', 'IMAGE'],
        }
      })
      
      // Prepare content parts
      const parts = []
      
      // Add text if provided
      if (text.trim()) {
        parts.push({ text: text })
      }
      
      // Add images if provided (up to 14 images supported by gemini-3-pro-image-preview)
      if (images.length > 0) {
        const imagesToSend = images.slice(0, 14) // Limit to 14 images
        imagesToSend.forEach(img => {
          parts.push({
            inlineData: {
              mimeType: img.mimeType,
              data: base64ToBase64String(img.preview)
            }
          })
        })
      }
      
      const result = await model.generateContent(parts)
      const response = result.response

      // Extract text and images from response
      const textContent = response.text()
      
      // Check for images in the response
      const responseParts = response.candidates?.[0]?.content?.parts || []
      const responseImages = responseParts
        .filter((part) => part.inlineData)
        .map((part) => ({
          mimeType: part.inlineData.mimeType,
          data: part.inlineData.data,
        }))

      const assistantMessage = {
        role: 'assistant',
        content: textContent || '',
        images: responseImages.length > 0 ? responseImages : null,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error('Error sending message:', error)
      const errorMessage = {
        role: 'assistant',
        content: `Error: ${error.message}`,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h1>ImaginAI</h1>
        <p className="model-info">
          Powered by Gemini • Created by{' '}
          <a 
            href="https://github.com/aprajapat10" 
            target="_blank" 
            rel="noopener noreferrer"
            className="github-link"
          >
            Abhishek Prajapat
          </a>
        </p>
      </div>
      <div className="chat-messages">
        <MessageList messages={messages} isLoading={isLoading} />
        <div ref={messagesEndRef} />
      </div>
      <MessageInput onSendMessage={sendMessage} disabled={isLoading} />
    </div>
  )
}

export default ChatInterface

