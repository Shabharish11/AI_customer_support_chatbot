import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Globe, Code, Settings, Eye, Zap, Users, MessageSquare, Star } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import PublicChatWidget from '../components/PublicChatWidget'

const DemoPage = () => {
  const navigate = useNavigate()
  const [activeDemo, setActiveDemo] = useState('widget')
  const [widgetConfig, setWidgetConfig] = useState({
    businessName: 'Shabharish Support',
    primaryColor: '#3b82f6',
    position: 'bottom-right',
    language: 'en'
  })

  const demoConfigs = [
    {
      name: 'E-commerce Store',
      businessName: 'ShopSmart Support',
      primaryColor: '#10b981',
      position: 'bottom-right',
      language: 'en',
      description: 'Perfect for online stores with product inquiries and order support'
    },
    {
      name: 'SaaS Platform',
      businessName: 'TechCorp Assistant',
      primaryColor: '#8b5cf6',
      position: 'bottom-left',
      language: 'en',
      description: 'Ideal for software companies handling technical support questions'
    },
    {
      name: 'Healthcare Clinic',
      businessName: 'MedCare Help',
      primaryColor: '#ef4444',
      position: 'bottom-right',
      language: 'es',
      description: 'Great for medical practices with appointment scheduling and patient inquiries'
    },
    {
      name: 'Restaurant Chain',
      businessName: 'FoodieHub',
      primaryColor: '#f59e0b',
      position: 'bottom-left',
      language: 'en',
      description: 'Excellent for restaurants taking reservations and answering menu questions'
    }
  ]

  const features = [
    {
      icon: Globe,
      title: 'Multi-language Support',
      description: 'Support for 8+ languages including English, Spanish, French, German, Chinese, and more'
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Average response time under 2 seconds with 99.9% uptime guarantee'
    },
    {
      icon: Users,
      title: '24/7 Availability',
      description: 'Never miss a customer inquiry with round-the-clock automated support'
    },
    {
      icon: MessageSquare,
      title: 'Smart Conversations',
      description: 'Powered by advanced AI trained on your business data for accurate responses'
    },
    {
      icon: Settings,
      title: 'Easy Customization',
      description: 'Customize colors, position, and branding to match your website perfectly'
    },
    {
      icon: Star,
      title: 'High Satisfaction',
      description: '94% average customer satisfaction rate across all deployments'
    }
  ]

  const stats = [
    { label: 'Businesses Served', value: '10,000+' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Navigation */}
      <nav className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/dashboard')}
                className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="font-medium">Back to Dashboard</span>
              </button>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl flex items-center justify-center shadow-lg">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl text-gray-900 dark:text-white">ChatHere Demo</span>
            </div>
            <div className="flex items-center space-x-4">
              <button className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors font-medium shadow-sm hover:shadow-md">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            Experience <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">ChatHere</span> in Action
          </h1>
          <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto leading-relaxed">
            See how our AI-powered customer support chatbot transforms small businesses with 
            intelligent, multilingual, and customizable conversations.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {[
            { value: "10K+", label: "Active Users", icon: Users },
            { value: "5M+", label: "Conversations", icon: MessageSquare },
            { value: "99.9%", label: "Uptime", icon: Zap },
            { value: "50+", label: "Languages", icon: Globe }
          ].map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={index}
                className="text-center bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Demo Configuration */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Demo Configurations
              </h2>
              
              <div className="space-y-3">
                {demoConfigs.map((config, index) => (
                  <button
                    key={index}
                    onClick={() => setWidgetConfig({
                      businessName: config.businessName,
                      primaryColor: config.primaryColor,
                      position: config.position,
                      language: config.language
                    })}
                    className={`w-full text-left p-4 rounded-lg border transition-all duration-200 ${
                      widgetConfig.businessName === config.businessName
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: config.primaryColor }}
                      />
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">
                          {config.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {config.description}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <div className="flex items-start space-x-2">
                  <Eye className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-900 dark:text-blue-100">
                      Live Preview
                    </h4>
                    <p className="text-sm text-blue-800 dark:text-blue-200 mt-1">
                      The chat widget in the corner reflects your selection. Try different configurations to see how it adapts!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Interactive Demo
                </h2>
                <div className="flex items-center space-x-4">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Position: <span className="font-medium">{widgetConfig.position}</span>
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Language: <span className="font-medium">{widgetConfig.language.toUpperCase()}</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-8 min-h-[400px] relative">
                <div className="text-center">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    Sample Website
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    This is a demonstration of how the ChatHere widget appears on a real website.
                    Click the chat bubble in the corner to start a conversation.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                    <div className="bg-white dark:bg-gray-600 rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                        About Our Service
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        We provide cutting-edge solutions for businesses looking to automate their customer support.
                      </p>
                    </div>
                    <div className="bg-white dark:bg-gray-600 rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                        Contact Information
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Reach out to us anytime through our AI-powered chat assistant for instant help.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-4 right-4 text-xs text-gray-500 dark:text-gray-400">
                  Demo Website - ChatHere Widget Active
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Why Businesses Choose ChatHere
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-200 dark:border-gray-700"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl p-8 text-white">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Transform Your Customer Support?
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Join thousands of businesses using ChatHere to provide 24/7 intelligent customer support.
            </p>
            <div className="flex items-center justify-center space-x-4">
              <button
                onClick={() => navigate('/dashboard')}
                className="px-6 py-3 bg-white text-primary-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Go to Dashboard
              </button>
              <button className="px-6 py-3 bg-white/20 backdrop-blur text-white rounded-lg font-semibold hover:bg-white/30 transition-colors">
                View Pricing
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Chat Widget */}
      <PublicChatWidget
        businessName={widgetConfig.businessName}
        primaryColor={widgetConfig.primaryColor}
        position={widgetConfig.position}
        language={widgetConfig.language}
      />
    </div>
  )
}

export default DemoPage
