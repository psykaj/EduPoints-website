import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function CTABanner() {
  return (
    <section className="section-padding py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl sm:rounded-[2.5rem] overflow-hidden gradient-teal p-8 sm:p-10 md:p-16 lg:p-20 text-center text-white"
        >
          <div className="absolute inset-0 hero-pattern" />
          <div className="absolute top-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-gold/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-56 h-56 sm:w-80 sm:h-80 bg-white/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/15 backdrop-blur-sm mb-5 sm:mb-6">
              <Sparkles size={16} className="text-gold" />
              <span className="text-xs sm:text-sm font-medium">Start your free trial today</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-serif mb-4 sm:mb-6 leading-tight">
              Ready To Transform Your Future?
            </h2>
            <p className="text-base sm:text-lg text-white/85 mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed">
              Join EduPontis today and get unlimited access to courses, live classes, and a community that supports your growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link to="/pricing" className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white text-teal-dark font-semibold hover:bg-gold hover:text-teal-darker transition-all duration-300 hover:-translate-y-1 text-sm sm:text-base">
                Get Started For Free
                <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition-all duration-300 text-sm sm:text-base">
                Talk To An Expert
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
