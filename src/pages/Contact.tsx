import { useState } from 'react';
import { motion } from 'framer-motion';
import PageHeader from '../components/PageHeader';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <>
      <PageHeader
        title="Get In Touch"
        subtitle="Have questions about courses, pricing, or partnerships? We would love to hear from you."
      />

      <section className="section-padding py-16 sm:py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-gold-dark font-semibold text-xs sm:text-sm tracking-wider uppercase mb-3 block">Contact Us</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-teal-darker mb-5 sm:mb-6">
                Let Us Start A Conversation
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8 sm:mb-10 text-sm sm:text-base">
                Whether you are a student, parent, educator, or enterprise partner, our team is ready to help you navigate your learning journey.
              </p>

              <div className="space-y-5 sm:space-y-6">
                {[
                  { icon: Phone, title: 'Phone', info: '+91 98765 43210', sub: 'Mon-Sat, 9am to 7pm IST' },
                  { icon: Mail, title: 'Email', info: 'hello@edupontis.com', sub: 'We reply within 24 hours' },
                  { icon: MapPin, title: 'Office', info: '123 Learning Lane, Education City', sub: 'Bengaluru, India 560001' },
                  { icon: Clock, title: 'Support Hours', info: '24/7 Online Support', sub: 'Live chat available on all plans' },
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-teal/10 flex items-center justify-center text-teal shrink-0">
                      <item.icon size={20} className="sm:w-[22px] sm:h-[22px]" />
                    </div>
                    <div>
                      <h4 className="font-bold font-serif text-teal-darker text-sm sm:text-base">{item.title}</h4>
                      <p className="text-gray-800 text-sm sm:text-base">{item.info}</p>
                      <p className="text-xs sm:text-sm text-gray-500">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl border border-gray-100"
            >
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-teal/10 flex items-center justify-center text-teal mb-5">
                    <CheckCircle size={28} className="sm:w-8 sm:h-8" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold font-serif text-teal-darker mb-3">Message Sent!</h3>
                  <p className="text-gray-600 text-sm sm:text-base">Our team will get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">First Name</label>
                      <input
                        required
                        type="text"
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-gray-200 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all bg-cream-light text-sm sm:text-base"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Last Name</label>
                      <input
                        required
                        type="text"
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-gray-200 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all bg-cream-light text-sm sm:text-base"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Email Address</label>
                    <input
                      required
                      type="email"
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-gray-200 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all bg-cream-light text-sm sm:text-base"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Subject</label>
                    <select className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-gray-200 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all bg-cream-light text-sm sm:text-base">
                      <option>General Inquiry</option>
                      <option>Course Information</option>
                      <option>Pricing & Plans</option>
                      <option>Enterprise Partnership</option>
                      <option>Technical Support</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Message</label>
                    <textarea
                      required
                      rows={4}
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-gray-200 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none transition-all bg-cream-light resize-none text-sm sm:text-base"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full py-3.5 sm:py-4 text-sm sm:text-base">
                    <Send size={18} />
                    Send Message
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
