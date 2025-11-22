import './Message.css'

function Message({ message }) {
  const isUser = message.role === 'user'
  const timestamp = new Date(message.timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })

  const downloadImage = (image, index) => {
    try {
      // Convert base64 to blob
      const byteCharacters = atob(image.data)
      const byteNumbers = new Array(byteCharacters.length)
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i)
      }
      const byteArray = new Uint8Array(byteNumbers)
      const blob = new Blob([byteArray], { type: image.mimeType })

      // Create download link
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      
      // Determine file extension from mime type
      const extension = image.mimeType.split('/')[1] || 'png'
      const filename = isUser 
        ? `uploaded-image-${index + 1}.${extension}`
        : `generated-image-${index + 1}.${extension}`
      
      link.download = filename
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Error downloading image:', error)
    }
  }

  return (
    <div className={`message ${isUser ? 'user-message' : 'assistant-message'}`}>
      <div className="message-content">
        {message.content && (
          <div className="message-text">{message.content}</div>
        )}
        {message.images && message.images.length > 0 && (
          <div className="message-images">
            {message.images.map((image, index) => (
              <div key={index} className="image-wrapper">
                <img
                  src={`data:${image.mimeType};base64,${image.data}`}
                  alt={isUser ? `Uploaded image ${index + 1}` : `Generated image ${index + 1}`}
                  className="response-image"
                />
                <button
                  onClick={() => downloadImage(image, index)}
                  className="download-button"
                  title="Download image"
                  aria-label="Download image"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
        <div className="message-timestamp">{timestamp}</div>
      </div>
    </div>
  )
}

export default Message

