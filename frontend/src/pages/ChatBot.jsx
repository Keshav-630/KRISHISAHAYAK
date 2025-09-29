import React, { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Mic, MicOff } from 'lucide-react'

const ChatBot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your Krishi Assistant. How can I help you with farming today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isListening, setIsListening] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!inputMessage.trim()) return

    const userMessage = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        text: getBotResponse(inputMessage),
        sender: 'bot',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botResponse])
    }, 1000)
  }

  const getBotResponse = (message) => {
    const lowerMessage = message.toLowerCase()
    
    if (lowerMessage.includes('pest') || lowerMessage.includes('insect')) {
      return "For pest control, I recommend using neem oil spray or introducing beneficial insects like ladybugs. You can also try companion planting with marigolds to deter pests naturally."
    } else if (lowerMessage.includes('fertilizer') || lowerMessage.includes('nutrient')) {
      return "The best fertilizer depends on your soil type and crop. Organic options include compost, manure, and bone meal. For specific recommendations, I'd need to know your soil test results."
    } else if (lowerMessage.includes('water') || lowerMessage.includes('irrigation')) {
      return "Most crops need about 1 inch of water per week. Water deeply but infrequently to encourage deep root growth. Early morning is the best time to water to reduce evaporation."
    } else if (lowerMessage.includes('soil') || lowerMessage.includes('ph')) {
      return "I recommend getting a soil test first. Most vegetables prefer pH between 6.0-7.0. You can book a soil test through KRISHISAHAYAK for detailed analysis."
    } else {
      return "That's a great question about farming! For more specific advice, you might want to connect with one of our agricultural experts through the Expert Connect feature."
    }
  }

  const toggleVoiceInput = () => {
    if (!isListening) {
      // Start voice recognition
      setIsListening(true)
      // Simulate voice input
      setTimeout(() => {
        setInputMessage("How do I control pests in my tomato plants?")
        setIsListening(false)
      }, 2000)
    } else {
      setIsListening(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Krishi Assistant</h1>
        <p className="text-gray-600 mb-6">
          Ask me anything about farming, crop management, pest control, and more.
        </p>

        <div className="bg-gray-50 rounded-lg h-96 overflow-y-auto p-4 mb-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex mb-4 ${
                message.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`flex max-w-xs lg:max-w-md ${
                  message.sender === 'user'
                    ? 'bg-green-600 text-white'
                    : 'bg-white text-gray-900 border border-gray-200'
                } rounded-lg p-3 shadow-sm`}
              >
                <div className="flex-shrink-0 mr-3">
                  {message.sender === 'bot' ? (
                    <Bot className="h-5 w-5 text-green-600" />
                  ) : (
                    <User className="h-5 w-5 text-green-200" />
                  )}
                </div>
                <div>
                  <p className="text-sm">{message.text}</p>
                  <p className={`text-xs mt-1 ${
                    message.sender === 'user' ? 'text-green-200' : 'text-gray-500'
                  }`}>
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="flex space-x-2">
          <button
            onClick={toggleVoiceInput}
            className={`p-3 rounded-lg ${
              isListening ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600'
            } hover:bg-gray-200 transition-colors`}
          >
            {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </button>
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about farming..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
          <button
            onClick={handleSend}
            disabled={!inputMessage.trim()}
            className="bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-2">
          <button
            onClick={() => setInputMessage("How to control pests?")}
            className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg transition-colors"
          >
            Pest Control
          </button>
          <button
            onClick={() => setInputMessage("Best fertilizer for tomatoes?")}
            className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg transition-colors"
          >
            Fertilizer Tips
          </button>
          <button
            onClick={() => setInputMessage("When to harvest wheat?")}
            className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg transition-colors"
          >
            Harvest Timing
          </button>
          <button
            onClick={() => setInputMessage("Soil preparation guide")}
            className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg transition-colors"
          >
            Soil Prep
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChatBot
