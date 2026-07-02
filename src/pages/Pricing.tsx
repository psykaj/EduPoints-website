import PageHeader from '../components/PageHeader';
import PricingSection from '../components/PricingSection';
import { motion } from 'framer-motion';
import { CheckCircle, HelpCircle } from 'lucide-react';

const faqs = [
  {
    q: 'Can I switch plans later?',
    a: 'Yes, you can upgrade or downgrade your plan at any time from your account dashboard.',
  },
  {
    q: 'Are certificates included in all plans?',
    a: 'Certificates are included with Pro and Elite plans. Starter users can access free courses but without certificates.',
  },
  {
    q: 'Is there a refund policy?',
    a: 'We offer a 14-day money-back guarantee on all paid plans, no questions asked.',
  },
  {
    q: 'Do you offer team or institutional plans?',
    a: 'Absolutely. Contact our sales team for custom pricing and enterprise features.',
  },
];

export default function Pricing() {
  return (
    <>
      <PageHeader
        title="Pricing Plans"
        subtitle="Transparent pricing designed to give you maximum value at every stage of your learning journey."
      />
      <PricingSection showTitle={false} />

      <section className="section-padding py-16 sm:py-20 lg:py-28 bg-cream">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 sm:mb-14"
          >
            <span className="text-gold-dark font-semibold text-xs sm:text-sm tracking-wider uppercase mb-3 block">FAQ</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-teal-darker">
              Common Questions
            </h2>
          </motion.div>

          <div className="space-y-3 sm:space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100"
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <CheckCircle size={20} className="text-teal shrink-0 mt-0.5 sm:w-[22px] sm:h-[22px]" />
                  <div>
                    <h3 className="font-bold font-serif text-teal-darker mb-2 flex items-center gap-2 text-sm sm:text-base">
                      <HelpCircle size={14} className="text-gold sm:w-4 sm:h-4" />
                      {faq.q}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{faq.a}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
