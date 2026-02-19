import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, Users, TrendingUp, Clock, Search, Filter, Download, Eye, Calendar, Globe, Bot } from 'lucide-react'

const ChatHistoryPage = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('7d')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedConversation, setSelectedConversation] = useState(null)
  const [filterStatus, setFilterStatus] = useState('all')

  // Sample chat history data
  const [conversations, setConversations] = useState([
    {
      id: 1,
      customerName: 'John Doe',
      customerEmail: 'john@example.com',
      status: 'resolved',
      messages: [
        { type: 'customer', content: 'What are your pricing plans?', timestamp: '10:23 AM' },
        { type: 'bot', content: 'We offer three plans: Starter ($29/mo), Growth ($49/mo), and Pro ($99/mo). Which plan interests you?', timestamp: '10:23 AM' },
        { type: 'customer', content: 'I need the Growth plan', timestamp: '10:25 AM' },
        { type: 'bot', content: 'Great! The Growth plan includes unlimited conversations, advanced analytics, and priority support. Would you like to start a free trial?', timestamp: '10:25 AM' }
      ],
      language: 'en',
      satisfaction: 5,
      duration: '5 min',
      date: '2024-01-15'
    },
    {
      id: 2,
      customerName: 'Maria Garcia',
      customerEmail: 'maria@shop.com',
      status: 'pending',
      messages: [
        { type: 'customer', content: '¿Ofrecen soporte en español?', timestamp: '2:15 PM' },
        { type: 'bot', content: '¡Sí! Ofrecemos soporte completo en español. ¿En qué puedo ayudarte?', timestamp: '2:15 PM' },
        { type: 'customer', content: 'Necesito ayuda con la integración', timestamp: '2:16 PM' }
      ],
      language: 'es',
      satisfaction: null,
      duration: '3 min',
      date: '2024-01-15'
    },
    {
      id: 3,
      customerName: 'Chen Wei',
      customerEmail: 'chen@tech.asia',
      status: 'resolved',
      messages: [
        { type: 'customer', content: '你们支持中文吗？', timestamp: '9:30 AM' },
        { type: 'bot', content: '是的！我们支持多种语言包括中文。有什么可以帮助您的吗？', timestamp: '9:30 AM' },
        { type: 'customer', content: '我想了解API集成', timestamp: '9:32 AM' },
        { type: 'bot', content: '我们的API集成非常简单。您只需要添加几行代码就可以将聊天机器人集成到您的网站。需要我发送集成文档吗？', timestamp: '9:32 AM' }
      ],
      language: 'zh',
      satisfaction: 4,
      duration: '8 min',
      date: '2024-01-14'
    }
  ])

  const analytics = {
    totalConversations: 1247,
    avgResponseTime: '1.2s',
    satisfactionRate: '94%',
    languages: [
      { code: 'en', name: 'English', count: 523, percentage: 42 },
      { code: 'es', name: 'Español', count: 312, percentage: 25 },
      { code: 'zh', name: '中文', count: 187, percentage: 15 },
      { code: 'fr', name: 'Français', count: 124, percentage: 10 },
      { code: 'other', name: 'Other', count: 101, percentage: 8 }
    ],
    dailyStats: [
      { date: 'Mon', conversations: 145, satisfied: 138 },
      { date: 'Tue', conversations: 167, satisfied: 159 },
      { date: 'Wed', conversations: 189, satisfied: 176 },
      { date: 'Thu', conversations: 178, satisfied: 165 },
      { date: 'Fri', conversations: 234, satisfied: 221 },
      { date: 'Sat', conversations: 156, satisfied: 148 },
      { date: 'Sun', conversations: 178, satisfied: 167 }
    ]
  }

  const filteredConversations = conversations.filter(conv => {
    const matchesSearch = conv.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         conv.customerEmail.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterStatus === 'all' || conv.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'resolved': return 'text-green-600 bg-green-100'
      case 'pending': return 'text-yellow-600 bg-yellow-100'
      case 'escalated': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getLanguageFlag = (code) => {
    const flags = {
      en: '🇺🇸', es: '🇪🇸', zh: '🇨🇳', fr: '🇫🇷',
      de: '🇩🇪', ja: '🇯🇵', pt: '🇵🇹', ar: '🇸🇦'
    }
    return flags[code] || '🌐'
  }

  const exportChatHistory = () => {
    // Simulate export functionality
    alert('Exporting chat history to CSV...')
  }

  return (
    <div className="p-8">
      {/* Header */}
      <motion.div 
        className="mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Chat History & Analytics</h1>
            <p className="text-gray-600 dark:text-gray-400">Monitor customer interactions and chatbot performance</p>
          </div>
          
          <div className="flex items-center space-x-3 mt-4 sm:mt-0">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="24h">Last 24 hours</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
            </select>
            <button
              onClick={exportChatHistory}
              className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors flex items-center"
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
          </div>
        </div>
      </motion.div>

      {/* Analytics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-200 dark:border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-xl flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <span className="text-sm text-green-600 font-medium">+12.5%</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            {analytics.totalConversations}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Conversations</p>
        </motion.div>

        <motion.div
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-200 dark:border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <span className="text-sm text-green-600 font-medium">-8.3%</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            {analytics.avgResponseTime}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Avg Response Time</p>
        </motion.div>

        <motion.div
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-200 dark:border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <span className="text-sm text-green-600 font-medium">+2.1%</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            {analytics.satisfactionRate}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Satisfaction Rate</p>
        </motion.div>

        <motion.div
          className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-200 dark:border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/20 rounded-xl flex items-center justify-center">
              <Globe className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <span className="text-sm text-green-600 font-medium">+5.7%</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            {analytics.languages.length}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Languages Used</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Conversations List */}
        <motion.div 
          className="lg:col-span-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700">
            {/* Search and Filter */}
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search conversations..."
                    className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-900 dark:text-white"
                  />
                </div>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-900 dark:text-white"
                >
                  <option value="all">All Status</option>
                  <option value="resolved">Resolved</option>
                  <option value="pending">Pending</option>
                  <option value="escalated">Escalated</option>
                </select>
              </div>
            </div>

            {/* Conversations */}
            <div className="divide-y divide-gray-200 dark:divide-gray-700 max-h-[600px] overflow-y-auto">
              {filteredConversations.map((conversation) => (
                <motion.div
                  key={conversation.id}
                  className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer"
                  onClick={() => setSelectedConversation(conversation)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {conversation.customerName}
                        </h3>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(conversation.status)}`}>
                          {conversation.status}
                        </span>
                        <span className="text-sm text-gray-500">
                          {getLanguageFlag(conversation.language)} {conversation.language.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        {conversation.customerEmail}
                      </p>
                      <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2">
                        {conversation.messages[0]?.content}
                      </p>
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {conversation.date}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {conversation.duration}
                      </p>
                      {conversation.satisfaction && (
                        <div className="flex items-center mt-1">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className={`text-xs ${i < conversation.satisfaction ? 'text-yellow-400' : 'text-gray-300'}`}>
                              ★
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Conversation Details */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {selectedConversation ? (
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Conversation Details
                  </h3>
                  <button
                    onClick={() => setSelectedConversation(null)}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Customer</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {selectedConversation.customerName}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Email</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {selectedConversation.customerEmail}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Language</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {getLanguageFlag(selectedConversation.language)} {selectedConversation.language.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Duration</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {selectedConversation.duration}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6 max-h-[400px] overflow-y-auto">
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Messages</h4>
                <div className="space-y-4">
                  {selectedConversation.messages.map((message, index) => (
                    <div
                      key={index}
                      className={`flex ${message.type === 'customer' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[80%] ${
                        message.type === 'customer' ? 'order-first' : ''
                      }`}>
                        <div className={`rounded-2xl px-4 py-2 ${
                          message.type === 'customer'
                            ? 'bg-primary-500 text-white rounded-br-none'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-tl-none'
                        }`}>
                          <p className="text-sm">{message.content}</p>
                        </div>
                        <span className={`text-xs text-gray-500 mt-1 block ${
                          message.type === 'customer' ? 'text-right' : ''
                        }`}>
                          {message.timestamp}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-12 text-center">
              <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                Select a Conversation
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Click on any conversation to view detailed messages and analytics.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default ChatHistoryPage
