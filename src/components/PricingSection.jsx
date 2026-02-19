import { motion } from 'framer-motion'
import { Check, Star, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const PricingSection = () => {
  const plans = [
    {
      name: "Starter",
      price: "$0",
      period: "forever",
      description: "Perfect for trying out BizBot AI",
      features: [
        "1 AI chatbot",
        "Up to 100 conversations/month",
        "Basic training on FAQs",
        "Website widget",
        "Email support"
      ],
      highlighted: false,
      gradient: "from-gray-600 to-gray-700"
    },
    {
      name: "Growth",
      price: "$49",
      period: "per month",
      description: "Most popular for growing businesses",
      features: [
        "3 AI chatbots",
        "Up to 1,000 conversations/month",
        "Advanced training on documents",
        "Website + WhatsApp integration",
        "Lead capture & booking",
        "Basic analytics",
        "Priority support"
      ],
      highlighted: true,
      gradient: "from-primary-500 to-accent-500"
    },
    {
      name: "Pro",
      price: "$199",
      period: "per month",
      description: "For established businesses needing more",
      features: [
        "Unlimited AI chatbots",
        "Unlimited conversations",
        "Advanced AI training",
        "All integrations",
        "Custom branding",
        "Advanced analytics & reports",
        "API access",
        "Dedicated support"
      ],
      highlighted: false,
      gradient: "from-purple-600 to-pink-600"
    }
  ]

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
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
            <Star className="w-4 h-4 text-primary-500 mr-2" />
            <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
              Simple Pricing
            </span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Choose Your
            <span className="gradient-text"> Perfect Plan</span>
          </h2>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Start free and scale as you grow. No hidden fees, no surprises.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              className={`relative ${plan.highlighted ? 'scale-105' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Popular Badge */}
              {plan.highlighted && (
                <motion.div 
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <div className="bg-gradient-to-r from-primary-500 to-accent-500 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center">
                    <Star className="w-4 h-4 mr-1" />
                    MOST POPULAR
                  </div>
                </motion.div>
              )}

              <div className={`relative h-full p-8 rounded-2xl ${
                plan.highlighted 
                  ? 'bg-gradient-to-br from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 border-2 border-primary-500' 
                  : 'bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
              } hover:shadow-xl transition-all duration-300`}>
                {/* Header */}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {plan.name}
                  </h3>
                  <div className="mb-2">
                    <span className="text-4xl font-bold gradient-text">{plan.price}</span>
                    <span className="text-gray-600 dark:text-gray-400 ml-2">/{plan.period}</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {plan.description}
                  </p>
                </div>

                {/* Features */}
                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start">
                      <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <Link 
                  to="/dashboard" 
                  className={`w-full py-3 px-6 rounded-xl font-semibold text-center block transition-all duration-300 ${
                    plan.highlighted
                      ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white hover:shadow-lg transform hover:-translate-y-0.5'
                      : 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600'
                  }`}
                >
                  Get Started
                  <ArrowRight className="inline-block w-4 h-4 ml-2" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Guarantee */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center px-6 py-3 bg-green-50 dark:bg-green-900/20 rounded-full">
            <Check className="w-5 h-5 text-green-500 mr-2" />
            <span className="text-green-700 dark:text-green-300 font-medium">
              14-day free trial on all paid plans • No credit card required
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default PricingSection
