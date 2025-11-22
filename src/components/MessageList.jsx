import Message from './Message'
import './MessageList.css'

function MessageList({ messages, isLoading }) {
  if (messages.length === 0 && !isLoading) {
    return (
      <div className="empty-state">
        <div className="welcome-content">
          <h2>Welcome to ImaginAI! 👋</h2>
          <p className="subtitle">Chat with AI and generate images</p>
          <p className="creator-credit">
            Created by{' '}
            <a 
              href="https://github.com/aprajapat10" 
              target="_blank" 
              rel="noopener noreferrer"
              className="creator-link"
            >
              Abhishek Prajapat
            </a>
          </p>
          
          <div className="help-section">
            <div className="help-item">
              <div className="help-icon">💬</div>
              <div className="help-text">
                <strong>Text Messages</strong>
                <p>Type any question or prompt. Each message is independent.</p>
              </div>
            </div>
            
            <div className="help-item">
              <div className="help-icon">🖼️</div>
              <div className="help-text">
                <strong>Upload Images</strong>
                <p>Click the image icon to upload photos. Supports PNG, JPEG, WebP, HEIC, HEIF (up to 14 images, 7MB each).</p>
              </div>
            </div>
            
            <div className="help-item">
              <div className="help-icon">✨</div>
              <div className="help-text">
                <strong>Generate Images</strong>
                <p>Ask Gemini to create images. It can generate visual content based on your descriptions.</p>
              </div>
            </div>
            
            <div className="help-item">
              <div className="help-icon">⬇️</div>
              <div className="help-text">
                <strong>Download Images</strong>
                <p>Hover over any image and click the download button to save it to your device.</p>
              </div>
            </div>
          </div>
          
          <div className="limitations">
            <p className="limitations-title">⚠️ Limitations</p>
            <ul>
              <li>Each message is independent (no conversation context)</li>
              <li>Maximum 14 images per message</li>
              <li>7MB size limit per image</li>
            </ul>
          </div>
          
          <p className="get-started">Start by typing a message or uploading an image!</p>
        </div>
      </div>
    )
  }

  return (
    <div className="message-list">
      {messages.map((message, index) => (
        <Message key={index} message={message} />
      ))}
      {isLoading && (
        <div className="loading-message">
          <div className="loading-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      )}
    </div>
  )
}

export default MessageList

