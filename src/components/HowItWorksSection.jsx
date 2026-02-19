import { motion } from 'framer-motion'
import { Upload, Brain, Rocket, ArrowRight } from 'lucide-react'

const HowItWorksSection = () => {
  const steps = [
    {
      icon: Upload,
      title: "Upload Business Info",
      description: "Add your FAQs, website content, product details, or documents. Our AI makes it simple to train your bot with your existing knowledge base.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Brain,
      title: "AI Learns Instantly",
      description: "Our advanced AI processes your information in minutes, understanding your business context and learning how to respond to customer questions accurately.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Rocket,
      title: "Deploy & Start Converting",
      description: "Add the chat widget to your website, connect WhatsApp, or use the API. Start capturing leads and helping customers 24/7 immediately.",
      gradient: "from-green-500 to-emerald-500"
    }
  ]

  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.div 
            className="inline-flex items-center px-4 py-2 bg-primary-50 dark:bg-primary-900/20 rounded-full mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Rocket className="w-4 h-4 text-primary-500 mr-2" />
            <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
              Simple Setup
            </span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            How It Works in
            <span className="gradient-text"> 3 Simple Steps</span>
          </h2>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Get your AI chatbot up and running in minutes. No technical skills required.
          </p>
        </motion.div>

        {/* Steps Container */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-200 via-accent-200 to-primary-200 dark:from-primary-800 dark:via-accent-800 dark:to-primary-800 transform -translate-y-1/2"></div>

          <div className="grid lg:grid-cols-3 gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                {/* Step Number Badge */}
                <motion.div 
                  className="hidden lg:flex absolute -top-8 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-white dark:bg-gray-900 border-4 border-primary-500 rounded-full items-center justify-center z-10"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: index * 0.2 + 0.3, duration: 0.5, type: "spring" }}
                  viewport={{ once: true }}
                >
                  <span className="text-xl font-bold gradient-text">{index + 1}</span>
                </motion.div>

                {/* Mobile Step Number */}
                <div className="lg:hidden flex items-center justify-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center">
                    <span className="text-lg font-bold text-white">{index + 1}</span>
                  </div>
                </div>

                {/* Step Card */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow duration-300 h-full">
                  {/* Icon */}
                  <motion.div 
                    className={`w-16 h-16 bg-gradient-to-r ${step.gradient} rounded-2xl flex items-center justify-center mb-6 mx-auto lg:mx-0`}
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <step.icon className="w-8 h-8 text-white" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 text-center lg:text-left">
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-center lg:text-left">
                    {step.description}
                  </p>

                  {/* Arrow for desktop */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-20">
                      <ArrowRight className="w-8 h-8 text-primary-500" />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Stats */}
        <motion.div 
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="text-center">
            <div className="text-3xl font-bold gradient-text mb-2">5 min</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Setup Time</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold gradient-text mb-2">95%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Accuracy</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold gradient-text mb-2">24/7</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Availability</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold gradient-text mb-2">3x</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Lead Conversion</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default HowItWorksSection
