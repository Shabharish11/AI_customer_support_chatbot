import { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, FileText, Globe, Brain, Check, AlertCircle, Loader2 } from 'lucide-react'

const TrainBotPage = () => {
  const [faqs, setFaqs] = useState("")
  const [websiteUrl, setWebsiteUrl] = useState("")
  const [isTraining, setIsTraining] = useState(false)
  const [trainingComplete, setTrainingComplete] = useState(false)

  const handleTrainBot = async () => {
    setIsTraining(true)
    // Simulate training process
    setTimeout(() => {
      setIsTraining(false)
      setTrainingComplete(true)
      setTimeout(() => setTrainingComplete(false), 3000)
    }, 3000)
  }

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      console.log('File uploaded:', file.name)
    }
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
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Train Your Bot</h1>
        <p className="text-gray-600 dark:text-gray-400">Teach your AI chatbot about your business and services</p>
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">ChatHere Support</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">I'm here to help you with your account and billing questions.</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Training Methods */}
        <motion.div 
          className="space-y-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* FAQs Section */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mr-3">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Add FAQs</h2>
            </div>
            
            <textarea
              value={faqs}
              onChange={(e) => setFaqs(e.target.value)}
              placeholder="Paste your frequently asked questions and answers here...&#10;&#10;Example:&#10;Q: What are your business hours?&#10;A: We're open Monday-Friday 9AM-6PM EST&#10;&#10;Q: Do you offer refunds?&#10;A: Yes, we offer 30-day money-back guarantee"
              className="w-full h-48 px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            />
          </div>

          {/* File Upload Section */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mr-3">
                <Upload className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Upload Documents</h2>
            </div>
            
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 text-center hover:border-primary-500 transition-colors cursor-pointer">
              <input
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-900 dark:text-white font-medium mb-2">
                  Click to upload or drag and drop
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  PDF, DOC, DOCX, TXT (MAX. 10MB)
                </p>
              </label>
            </div>
          </div>

          {/* Website URL Section */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mr-3">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Website Content</h2>
            </div>
            
            <input
              type="url"
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
              placeholder="https://your-website.com"
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            />
            
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              We'll crawl your website to learn about your business
            </p>
          </div>
        </motion.div>

        {/* Right Column - Training Status & Tips */}
        <motion.div 
          className="space-y-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {/* Training Status */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center mr-3">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Training Status</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">FAQs Added</span>
                <span className={`text-sm font-medium ${faqs ? 'text-green-600' : 'text-gray-400'}`}>
                  {faqs ? 'Ready' : 'Not added'}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Documents Uploaded</span>
                <span className="text-sm font-medium text-gray-400">Not uploaded</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Website Connected</span>
                <span className={`text-sm font-medium ${websiteUrl ? 'text-green-600' : 'text-gray-400'}`}>
                  {websiteUrl ? 'Ready' : 'Not connected'}
                </span>
              </div>
            </div>

            {/* Train Button */}
            <button
              onClick={handleTrainBot}
              disabled={isTraining || (!faqs && !websiteUrl)}
              className={`w-full mt-6 py-3 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center ${
                isTraining || (!faqs && !websiteUrl)
                  ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-primary-500 to-accent-500 text-white hover:shadow-lg transform hover:-translate-y-0.5'
              }`}
            >
              {isTraining ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Training Bot...
                </>
              ) : (
                <>
                  <Brain className="w-5 h-5 mr-2" />
                  Train Bot
                </>
              )}
            </button>

            {/* Success Message */}
            {trainingComplete && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl flex items-center"
              >
                <Check className="w-5 h-5 text-green-600 mr-2" />
                <span className="text-green-700 dark:text-green-300 text-sm">
                  Bot trained successfully! It's ready to answer questions.
                </span>
              </motion.div>
            )}
          </div>

          {/* Training Tips */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Training Tips</h2>
            
            <div className="space-y-3">
              <div className="flex items-start">
                <AlertCircle className="w-5 h-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Provide at least 10-15 FAQ pairs for best results
                </p>
              </div>
              
              <div className="flex items-start">
                <AlertCircle className="w-5 h-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Include product information, pricing, and policies
                </p>
              </div>
              
              <div className="flex items-start">
                <AlertCircle className="w-5 h-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Update your bot regularly with new information
                </p>
              </div>
              
              <div className="flex items-start">
                <AlertCircle className="w-5 h-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Test your bot after training to ensure accuracy
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default TrainBotPage
