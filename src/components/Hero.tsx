import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Star, Users, BookOpen, Award } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[auto] lg:min-h-[90vh] flex items-center overflow-hidden pt-8 pb-16 sm:py-20 lg:py-0">
      <div className="absolute inset-0 bg-cream-light">
        <div className="absolute top-0 right-0 w-full lg:w-1/2 h-full bg-gradient-to-l from-teal/5 to-transparent" />
        <div className="absolute bottom-0 left-0 w-2/3 h-2/3 bg-gradient-to-tr from-gold/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute inset-0 hero-pattern" />
      </div>

      <div className="relative z-10 section-padding max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white shadow-sm border border-teal/10 mb-5 sm:mb-6 max-w-full">
              <Star size={14} className="text-gold fill-gold shrink-0" />
              <span className="text-xs sm:text-sm font-medium text-teal-dark truncate">Trusted by 50,000+ learners worldwide</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold font-serif text-teal-darker leading-[1.1] mb-5 sm:mb-6">
              Bridge Learning <br className="hidden sm:block" />
              <span className="text-teal">To Intelligence</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed mb-6 sm:mb-8 max-w-xl">
              Master in-demand skills with live mentors, structured courses, and hands-on projects. Your journey from learner to professional starts here.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 sm:mb-10">
              <Link to="/courses" className="btn-primary text-sm sm:text-base px-6 sm:px-8 py-3.5 sm:py-4 w-full sm:w-auto">
                Explore Courses
                <ArrowRight size={18} />
              </Link>
              <button className="btn-outline text-sm sm:text-base px-6 sm:px-8 py-3.5 sm:py-4 w-full sm:w-auto group">
                <Play size={18} className="group-hover:text-white transition-colors" />
                Watch Demo
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Users size={18} className="text-teal shrink-0" />
                <span>500+ Mentors</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen size={18} className="text-teal shrink-0" />
                <span>1,200+ Lessons</span>
              </div>
              <div className="flex items-center gap-2">
                <Award size={18} className="text-gold shrink-0" />
                <span>Certified Courses</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative order-1 lg:order-2"
          >
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl animate-float">
              <img
                src="/images/hero-education.jpg"
                alt="Online learning"
                className="w-full h-[300px] sm:h-[400px] md:h-[480px] lg:h-[560px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-darker/30 to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-4 sm:-bottom-6 -left-4 sm:-left-6 bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-xl hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-orange-light flex items-center justify-center text-teal">
                  <BookOpen size={20} className="sm:w-6 sm:h-6" />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-teal-dark font-serif">1,200+</div>
                  <div className="text-xs text-gray-500">Video Lessons</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
              className="absolute -top-4 sm:-top-6 -right-4 sm:-right-6 bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-xl hidden md:block"
            >
              <div className="flex items-center gap-1 mb-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={14} className="text-gold fill-gold" />
                ))}
              </div>
              <div className="text-sm font-medium text-teal-dark">4.9/5 Rating</div>
              <div className="text-xs text-gray-500">From 10,000+ reviews</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
