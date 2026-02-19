import { motion } from 'framer-motion'
import { Brain, Globe, Users, BarChart, Upload, MessageSquare, Calendar, TrendingUp } from 'lucide-react'

const FeaturesSection = () => {
  const features = [
    {
      icon: Brain,
      title: "Train on FAQs & Website Content",
      description: "Simply upload your FAQs, website content, or documents. Our AI learns your business instantly and answers questions accurately.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Globe,
      title: "WhatsApp & Website Integration",
      description: "Deploy your bot everywhere your customers are. Website widgets, WhatsApp, and more platforms with one-click integration.",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: Users,
      title: "Lead Capture & Booking Support",
      description: "Never miss a lead. Your bot captures contact information, books appointments, and qualifies customers 24/7.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: BarChart,
      title: "Analytics Dashboard",
      description: "Track conversations, identify popular questions, and optimize your customer service with detailed analytics.",
      gradient: "from-orange-500 to-red-500"
    }
  ]

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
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
            <Upload className="w-4 h-4 text-primary-500 mr-2" />
            <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
              Powerful Features
            </span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Everything You Need to
            <span className="gradient-text"> Automate Support</span>
          </h2>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            From training to deployment, we've built the complete solution for modern customer service automation.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="group relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="relative h-full p-8 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                {/* Icon */}
                <motion.div 
                  className={`w-14 h-14 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  whileHover={{ rotate: 5 }}
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Effect Background */}
                <div className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center space-x-8 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center">
              <MessageSquare className="w-4 h-4 text-green-500 mr-2" />
              <span>95% Accuracy Rate</span>
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 text-blue-500 mr-2" />
              <span>24/7 Availability</span>
            </div>
            <div className="flex items-center">
              <TrendingUp className="w-4 h-4 text-purple-500 mr-2" />
              <span>3x Lead Conversion</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default FeaturesSection
