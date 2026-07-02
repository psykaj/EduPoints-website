import { motion } from 'framer-motion';
import { Check, X, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const plans = [
  {
    name: 'Starter',
    price: 0,
    period: 'Free forever',
    description: 'Perfect for curious learners who want to explore.',
    features: [
      { text: 'Access to 50+ free courses', included: true },
      { text: 'Community forum access', included: true },
      { text: 'Mobile app learning', included: true },
      { text: 'Live classes', included: false },
      { text: '1-on-1 mentorship', included: false },
      { text: 'Completion certificates', included: false },
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Pro Learner',
    price: 1499,
    period: 'per month',
    description: 'Best for serious learners building career skills.',
    features: [
      { text: 'Unlimited course access', included: true },
      { text: 'Weekly live classes', included: true },
      { text: 'Downloadable resources', included: true },
      { text: 'Completion certificates', included: true },
      { text: '1-on-1 mentorship', included: false },
      { text: 'Job placement support', included: false },
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Elite',
    price: 3499,
    period: 'per month',
    description: 'For professionals seeking personalized guidance.',
    features: [
      { text: 'Everything in Pro', included: true },
      { text: 'Unlimited live classes', included: true },
      { text: 'Personal mentor sessions', included: true },
      { text: 'Resume & interview prep', included: true },
      { text: 'Job placement support', included: true },
      { text: 'Lifetime content access', included: true },
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

export default function PricingSection({ showTitle = true }: { showTitle?: boolean }) {
  return (
    <section id="pricing" className="section-padding py-16 sm:py-20 lg:py-28 bg-cream-light">
      <div className="max-w-7xl mx-auto">
        {showTitle && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-10 sm:mb-14"
          >
            <span className="text-gold-dark font-semibold text-xs sm:text-sm tracking-wider uppercase mb-3 block">Simple Pricing</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-serif text-teal-darker mb-4 sm:mb-5">
              Invest In Your <span className="text-teal">Future</span>
            </h2>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              Choose a plan that fits your learning goals. No hidden fees, cancel anytime.
            </p>
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-start">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className={`relative rounded-2xl sm:rounded-3xl p-6 sm:p-8 transition-all duration-300 ${
                plan.popular
                  ? 'bg-teal text-white shadow-2xl md:scale-105 z-10'
                  : 'bg-white text-gray-800 shadow-lg hover:shadow-xl'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-gold text-teal-darker text-xs sm:text-sm font-bold whitespace-nowrap">
                    <Sparkles size={14} />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6 sm:mb-8">
                <h3 className={`text-lg sm:text-xl font-bold font-serif mb-2 ${plan.popular ? 'text-white' : 'text-teal-darker'}`}>
                  {plan.name}
                </h3>
                <p className={`text-xs sm:text-sm mb-4 sm:mb-5 ${plan.popular ? 'text-white/80' : 'text-gray-500'}`}>
                  {plan.description}
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className={`text-sm ${plan.popular ? 'text-white/80' : 'text-gray-500'}`}>₹</span>
                  <span className={`text-4xl sm:text-5xl font-bold font-serif ${plan.popular ? 'text-white' : 'text-teal-dark'}`}>
                    {plan.price === 0 ? '0' : plan.price.toLocaleString()}
                  </span>
                </div>
                <span className={`text-xs sm:text-sm ${plan.popular ? 'text-white/80' : 'text-gray-500'}`}>{plan.period}</span>
              </div>

              <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    {feature.included ? (
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${plan.popular ? 'bg-white/20 text-white' : 'bg-teal/10 text-teal'}`}>
                        <Check size={12} strokeWidth={3} />
                      </div>
                    ) : (
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${plan.popular ? 'bg-white/10 text-white/50' : 'bg-gray-100 text-gray-400'}`}>
                        <X size={12} strokeWidth={3} />
                      </div>
                    )}
                    <span className={`text-xs sm:text-sm ${feature.included ? (plan.popular ? 'text-white' : 'text-gray-700') : (plan.popular ? 'text-white/50' : 'text-gray-400')}`}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                to="/contact"
                className={`block w-full text-center py-2.5 sm:py-3 rounded-full font-medium transition-all duration-300 min-h-[44px] flex items-center justify-center ${
                  plan.popular
                    ? 'bg-white text-teal-dark hover:bg-gold hover:text-teal-darker'
                    : 'bg-teal text-white hover:bg-teal-dark'
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs sm:text-sm text-gray-500 mt-8 sm:mt-10"
        >
          All plans include a 14-day money-back guarantee. Need a custom plan for your institution?{' '}
          <Link to="/contact" className="text-teal font-medium hover:underline">
            Contact our team
          </Link>
          .
        </motion.p>
      </div>
    </section>
  );
}
