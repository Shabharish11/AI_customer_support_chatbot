import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Sidebar from '../components/dashboard/Sidebar'
import OverviewPage from '../components/dashboard/OverviewPage'
import TrainBotPage from '../components/dashboard/TrainBotPage'
import ChatPreviewPage from '../components/dashboard/ChatPreviewPage'
import IntegrationsPage from '../components/dashboard/IntegrationsPage'
import AnalyticsPage from '../components/dashboard/AnalyticsPage'
import ChatHistoryPage from '../components/dashboard/ChatHistoryPage'
import SettingsPage from '../components/dashboard/SettingsPage'

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview')
  const { isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/')
    }
  }, [isAuthenticated, navigate])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  if (!isAuthenticated) {
    return null
  }

  const renderActivePage = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewPage />
      case 'train-bot':
        return <TrainBotPage />
      case 'chat-preview':
        return <ChatPreviewPage />
      case 'integrations':
        return <IntegrationsPage />
      case 'analytics':
        return <AnalyticsPage />
      case 'chat-history':
        return <ChatHistoryPage />
      case 'settings':
        return <SettingsPage onLogout={handleLogout} />
      default:
        return <OverviewPage />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />
      
      <motion.main 
        className="flex-1 ml-64 transition-all duration-300"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="min-h-screen">
          {/* Header */}
          <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50 sticky top-0 z-20">
            <div className="px-6 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {activeTab === 'overview' && 'Dashboard Overview'}
                    {activeTab === 'train-bot' && 'Train Your Bot'}
                    {activeTab === 'chat-preview' && 'Chat Preview'}
                    {activeTab === 'integrations' && 'Integrations'}
                    {activeTab === 'analytics' && 'Analytics'}
                    {activeTab === 'chat-history' && 'Chat History'}
                    {activeTab === 'settings' && 'Settings'}
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {activeTab === 'overview' && 'Monitor your AI chatbot performance and key metrics'}
                    {activeTab === 'train-bot' && 'Teach your bot with your business information and FAQs'}
                    {activeTab === 'chat-preview' && 'Test and customize your ChatHere widget appearance'}
                    {activeTab === 'integrations' && 'Connect your ChatHere bot to your website and tools'}
                    {activeTab === 'analytics' && 'Analyze conversation data and user engagement'}
                    {activeTab === 'chat-history' && 'Review past conversations and interactions'}
                    {activeTab === 'settings' && 'Manage your ChatHere account and preferences'}
                  </p>
                </div>
                
                <div className="flex items-center space-x-4">
                  <button className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors text-sm font-medium shadow-sm hover:shadow-md">
                    Quick Actions
                  </button>
                  <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">JD</span>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="p-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {renderActivePage()}
            </motion.div>
          </main>
        </div>
      </motion.main>
    </div>
  )
}

export default Dashboard
