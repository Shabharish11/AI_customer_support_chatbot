import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, X, Send, Minimize2, Maximize2, Bot, User, Globe } from 'lucide-react'

const PublicChatWidget = ({ 
  businessName = "ChatHere Support",
  primaryColor = "#3b82f6",
  position = "bottom-right",
  language = "en"
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: getGreeting(language),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState(language)
  const messagesEndRef = useRef(null)

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'pt', name: 'Português', flag: '🇵🇹' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' }
  ]

  function getGreeting(lang) {
    const greetings = {
      en: "Hello! 👋 How can I help you today?",
      es: "¡Hola! 👋 ¿Cómo puedo ayudarte hoy?",
      fr: "Bonjour ! 👋 Comment puis-je vous aider aujourd'hui ?",
      de: "Hallo! 👋 Wie kann ich Ihnen heute helfen?",
      zh: "你好！👋 今天我能为您做些什么？",
      ja: "こんにちは！👋 今日はどのようなご用件でしょうか？",
      pt: "Olá! 👋 Como posso ajudá-lo hoje?",
      ar: "مرحبا! 👋 كيف يمكنني مساعدتك اليوم؟"
    }
    return greetings[lang] || greetings.en
  }

  function getTypingIndicator(lang) {
    const indicators = {
      en: "Typing...",
      es: "Escribiendo...",
      fr: "En cours d'écriture...",
      de: "Schreibt...",
      zh: "正在输入...",
      ja: "入力中...",
      pt: "Digitando...",
      ar: "يكتب..."
    }
    return indicators[lang] || indicators.en
  }

  function getPlaceholder(lang) {
    const placeholders = {
      en: "Type your message...",
      es: "Escribe tu mensaje...",
      fr: "Tapez votre message...",
      de: "Nachricht eingeben...",
      zh: "输入您的消息...",
      ja: "メッセージを入力...",
      pt: "Digite sua mensagem...",
      ar: "اكتب رسالتك..."
    }
    return placeholders[lang] || placeholders.en
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      const newMessage = {
        id: messages.length + 1,
        type: 'user',
        content: inputMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
      
      setMessages([...messages, newMessage])
      setInputMessage('')
      setIsTyping(true)

      // Simulate bot response with RAG-based answer
      setTimeout(() => {
        const botResponse = {
          id: messages.length + 2,
          type: 'bot',
          content: generateAIResponse(inputMessage, selectedLanguage),
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
        setMessages(prev => [...prev, botResponse])
        setIsTyping(false)
      }, 1500)
    }
  }

  const generateAIResponse = (userMessage, lang) => {
    // Simulate RAG-based responses
    const responses = {
      en: "Thank you for your question! Based on our business information, I can help you with pricing, services, and support. What specific information do you need?",
      es: "¡Gracias por tu pregunta! Según la información de nuestro negocio, puedo ayudarte con precios, servicios y soporte. ¿Qué información específica necesitas?",
      fr: "Merci pour votre question ! D'après les informations de notre entreprise, je peux vous aider concernant les tarifs, les services et le support. De quelles informations spécifiques avez-vous besoin ?",
      de: "Vielen Dank für Ihre Frage! Basierend auf unseren Geschäftsinformationen kann ich Ihnen bei Preisen, Dienstleistungen und Support helfen. Welche spezifischen Informationen benötigen Sie?",
      zh: "感谢您的问题！根据我们的业务信息，我可以帮助您了解价格、服务和支持。您需要什么具体信息？",
      ja: "ご質問ありがとうございます！当社のビジネス情報に基づき、価格、サービス、サポートについてお手伝いできます。どのような具体的な情報が必要ですか？",
      pt: "Obrigado pela sua pergunta! Com base nas informações do nosso negócio, posso ajudá-lo com preços, serviços e suporte. Que informações específicas você precisa?",
      ar: "شكرا لسؤالك! بناءً على معلومات عملنا، يمكنني مساعدتك في الأسعار والخدمات والدعم. ما هي المعلومات المحددة التي تحتاجها؟"
    }
    return responses[lang] || responses.en
  }

  const handleLanguageChange = (langCode) => {
    setSelectedLanguage(langCode)
    const newGreeting = {
      id: messages.length + 1,
      type: 'bot',
      content: getGreeting(langCode),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
    setMessages([...messages, newGreeting])
  }

  const getPositionClasses = () => {
    const positions = {
      'bottom-right': 'bottom-6 right-6',
      'bottom-left': 'bottom-6 left-6',
      'top-right': 'top-6 right-6',
      'top-left': 'top-6 left-6'
    }
    return positions[position] || positions['bottom-right']
  }

  const getChatPositionClasses = () => {
    const positions = {
      'bottom-right': 'bottom-6 right-6',
      'bottom-left': 'bottom-6 left-6',
      'top-right': 'top-6 right-6',
      'top-left': 'top-6 left-6'
    }
    return positions[position] || positions['bottom-right']
  }

  return (
    <div className={`fixed ${getPositionClasses()} z-50`}>
      {/* Chat Bubble */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="w-16 h-16 bg-gradient-to-r shadow-2xl rounded-full flex items-center justify-center text-white hover:shadow-3xl transition-all duration-300 relative"
            style={{ background: `linear-gradient(135deg, ${primaryColor}, ${primaryColor}dd)` }}
          >
            <MessageSquare className="w-8 h-8" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className={`bg-white rounded-3xl shadow-2xl border border-gray-200/50 backdrop-blur-xl overflow-hidden ${
              isMinimized ? 'w-96 h-16' : 'w-96 h-[600px] sm:w-[420px] sm:h-[650px]'
            }`}
          >
            {/* Header */}
            <div 
              className="p-4 flex items-center justify-between text-white"
              style={{ background: `linear-gradient(135deg, ${primaryColor}, ${primaryColor}dd)` }}
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{businessName}</h3>
                  <p className="text-xs text-green-500">Online</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {/* Language Selector */}
                <div className="relative group">
                  <button className="p-1 hover:bg-white/10 rounded transition-colors">
                    <Globe className="w-4 h-4" />
                  </button>
                  <div className="absolute right-0 top-full mt-1 bg-white rounded-lg shadow-lg border border-gray-200 py-1 min-w-[120px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => handleLanguageChange(lang.code)}
                        className={`w-full px-3 py-2 text-left text-sm hover:bg-gray-100 flex items-center space-x-2 ${
                          selectedLanguage === lang.code ? 'bg-gray-100' : ''
                        }`}
                      >
                        <span>{lang.flag}</span>
                        <span className="text-gray-700">{lang.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
                
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="p-1 hover:bg-white/10 rounded transition-colors"
                >
                  {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                </button>
                
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-white/10 rounded transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chat Messages */}
            {!isMinimized && (
              <>
                <div className="h-[400px] sm:h-[500px] overflow-y-auto p-4 bg-gray-50">
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      className={`flex items-start space-x-3 mb-4 ${
                        message.type === 'user' ? 'justify-end' : ''
                      }`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {message.type === 'bot' && (
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                          <Bot className="w-4 h-4 text-gray-600" />
                        </div>
                      )}
                      
                      <div className={`max-w-[70%] ${
                        message.type === 'user' ? 'order-first' : ''
                      }`}>
                        <div className={`rounded-2xl px-4 py-2 ${
                          message.type === 'user'
                            ? 'text-white rounded-br-none'
                            : 'bg-white text-gray-800 rounded-tl-none shadow-sm'
                        }`}
                        style={message.type === 'user' ? { background: primaryColor } : {}}
                        >
                          <p className="text-sm">{message.content}</p>
                        </div>
                        <span className={`text-xs text-gray-500 mt-1 block ${
                          message.type === 'user' ? 'text-right' : ''
                        }`}>
                          {message.timestamp}
                        </span>
                      </div>

                      {message.type === 'user' && (
                        <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: primaryColor }}
                        >
                          <User className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </motion.div>
                  ))}

                  {/* Typing Indicator */}
                  {isTyping && (
                    <motion.div
                      className="flex items-start space-x-3"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                        <Bot className="w-4 h-4 text-gray-600" />
                      </div>
                      <div className="bg-white rounded-2xl rounded-tl-none px-4 py-2 shadow-sm">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-4 border-t border-gray-200 bg-white">
                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder={getPlaceholder(selectedLanguage)}
                      className="flex-1 px-3 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-500"
                      style={{ focusRingColor: primaryColor }}
                    />
                    <button
                      onClick={handleSendMessage}
                      className="p-2 rounded-full text-white hover:opacity-90 transition-opacity"
                      style={{ backgroundColor: primaryColor }}
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default PublicChatWidget
