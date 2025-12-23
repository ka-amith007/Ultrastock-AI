import Layout from '../components/Layout'
import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Sparkles, TrendingUp, AlertCircle } from 'lucide-react'

/**
 * AI Analyst Page Component
 * Interactive AI chat for stock analysis and insights
 */
function AIAnalyst({ onLogout }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hello! I\'m your AI Stock Analyst powered by advanced machine learning. I can help you analyze stocks, understand market trends, and provide data-driven insights. What would you like to know?',
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Quick question suggestions
  const suggestions = [
    'Analyze AAPL stock performance',
    'Compare TSLA and NVDA',
    'What are the market trends today?',
    'Should I buy or hold MSFT?'
  ]

  // Handle send message
  const handleSend = async () => {
    if (!inputMessage.trim()) return

    const userMessage = {
      role: 'user',
      content: inputMessage,
      timestamp: new Date()
    }

    setMessages([...messages, userMessage])
    setInputMessage('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        role: 'assistant',
        content: generateAIResponse(inputMessage),
        timestamp: new Date()
      }
      setMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
    }, 1500)
  }

  // Generate AI response (mock)
  const generateAIResponse = (question) => {
    if (question.toLowerCase().includes('aapl') || question.toLowerCase().includes('apple')) {
      return `Based on the latest data, Apple Inc. (AAPL) is showing strong performance:

📊 **Current Analysis:**
- Current Price: $178.25 (+1.33%)
- RSI: 52.34 (Neutral)
- SMA 50: Above SMA 200 (Bullish signal)

🎯 **7-Day Forecast:**
- Predicted: $188.00
- Expected Gain: +5.47%
- Confidence: 87%

💡 **Recommendation:** Strong Buy
The technical indicators suggest a bullish trend with strong momentum. Consider accumulating on dips.`
    }

    return `I've analyzed your question about "${question}". Based on current market data and technical indicators, here are my insights:

📈 The stock is showing positive momentum with strong fundamentals. The RSI indicates it's not overbought, and the moving averages suggest a continued upward trend.

💡 **Key Points:**
- Strong volume support
- Positive technical indicators
- Favorable market sentiment

Would you like me to provide a more detailed analysis of specific stocks?`
  }

  // Handle suggestion click
  const handleSuggestion = (suggestion) => {
    setInputMessage(suggestion)
  }

  return (
    <Layout onLogout={onLogout}>
      <div className="h-[calc(100vh-8rem)] flex flex-col">
        {/* Page Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">AI Stock Analyst</h1>
              <p className="text-dark-400">Get intelligent insights powered by advanced AI</p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary-500/10 to-purple-500/10 border border-primary-500/30 rounded-lg">
              <Sparkles className="w-5 h-5 text-primary-400" />
              <span className="text-primary-400 font-medium">Groq Llama 3.3</span>
            </div>
          </div>
        </div>

        {/* Chat Container */}
        <div className="flex-1 card flex flex-col overflow-hidden">
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex gap-4 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                {/* Avatar */}
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.role === 'assistant' 
                    ? 'bg-gradient-to-br from-primary-500 to-primary-700' 
                    : 'bg-gradient-to-br from-purple-500 to-purple-700'
                }`}>
                  {message.role === 'assistant' ? (
                    <Bot className="w-5 h-5 text-white" />
                  ) : (
                    <User className="w-5 h-5 text-white" />
                  )}
                </div>

                {/* Message Bubble */}
                <div className={`flex-1 max-w-3xl ${message.role === 'user' ? 'text-right' : ''}`}>
                  <div className={`inline-block px-5 py-3 rounded-2xl ${
                    message.role === 'assistant'
                      ? 'bg-dark-700 text-white'
                      : 'bg-primary-600 text-white'
                  }`}>
                    <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
                  </div>
                  <p className="text-xs text-dark-500 mt-2">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-primary-500 to-primary-700">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="bg-dark-700 px-5 py-3 rounded-2xl">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions (shown when no messages from user) */}
          {messages.length === 1 && (
            <div className="px-6 py-4 border-t border-dark-700">
              <p className="text-dark-400 text-sm mb-3">Try asking:</p>
              <div className="grid grid-cols-2 gap-2">
                {suggestions.map((suggestion, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSuggestion(suggestion)}
                    className="text-left px-4 py-2 bg-dark-700 hover:bg-dark-600 rounded-lg text-dark-300 hover:text-white text-sm transition-all"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="p-4 border-t border-dark-700">
            <div className="flex gap-3">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything about stocks, markets, or trading strategies..."
                className="flex-1 px-4 py-3 bg-dark-700 border border-dark-600 rounded-xl text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <button
                onClick={handleSend}
                disabled={!inputMessage.trim()}
                className="px-6 py-3 bg-primary-600 hover:bg-primary-700 disabled:bg-dark-700 disabled:cursor-not-allowed text-white rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-primary-600/20"
              >
                <Send className="w-5 h-5" />
                Send
              </button>
            </div>
            <p className="text-xs text-dark-500 mt-2 text-center">
              AI responses are for informational purposes only. Not financial advice.
            </p>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="card p-4">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <h3 className="text-white font-semibold">Real-time Data</h3>
            </div>
            <p className="text-dark-400 text-sm">Powered by live market data and technical indicators</p>
          </div>
          <div className="card p-4">
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="w-5 h-5 text-primary-400" />
              <h3 className="text-white font-semibold">AI-Powered</h3>
            </div>
            <p className="text-dark-400 text-sm">Advanced LLM technology for intelligent analysis</p>
          </div>
          <div className="card p-4">
            <div className="flex items-center gap-3 mb-2">
              <AlertCircle className="w-5 h-5 text-yellow-400" />
              <h3 className="text-white font-semibold">Not Financial Advice</h3>
            </div>
            <p className="text-dark-400 text-sm">Always consult a financial advisor for decisions</p>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default AIAnalyst
