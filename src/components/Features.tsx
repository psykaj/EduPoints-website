import { motion } from 'framer-motion';
import { Video, MessageCircle, FileCheck, TrendingUp, Clock, Shield } from 'lucide-react';

const features = [
  {
    icon: Video,
    title: 'Live Interactive Classes',
    description: 'Join real-time sessions with top mentors, ask questions, and collaborate with peers.',
    color: 'bg-blue-light text-teal',
  },
  {
    icon: MessageCircle,
    title: '1-on-1 Mentorship',
    description: 'Get personalized guidance from industry experts to accelerate your career growth.',
    color: 'bg-orange-light text-teal-dark',
  },
  {
    icon: FileCheck,
    title: 'Industry-Recognized Certificates',
    description: 'Earn credentials that matter and showcase your skills to top employers.',
    color: 'bg-teal/10 text-teal',
  },
  {
    icon: TrendingUp,
    title: 'Career Tracking',
    description: 'Monitor your progress, skill gaps, and readiness with smart analytics dashboards.',
    color: 'bg-gold/10 text-gold-dark',
  },
  {
    icon: Clock,
    title: 'Learn At Your Pace',
    description: 'Access recorded lessons, notes, and assignments anytime, anywhere.',
    color: 'bg-blue-light text-teal',
  },
  {
    icon: Shield,
    title: 'Job Placement Support',
    description: 'Get resume reviews, mock interviews, and referrals to hiring partners.',
    color: 'bg-orange-light text-teal-dark',
  },
];

export default function Features() {
  return (
    <section className="section-padding py-16 sm:py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <span className="text-gold-dark font-semibold text-xs sm:text-sm tracking-wider uppercase mb-3 block">Why Choose Us</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-serif text-teal-darker mb-4 sm:mb-5">
            Built For Modern <span className="text-teal">Learners</span>
          </h2>
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            We combine the best of technology and human mentorship to create a learning experience that actually works.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 card-hover border border-gray-100"
            >
              <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl ${feature.color} flex items-center justify-center mb-5 sm:mb-6`}>
                <feature.icon size={24} className="sm:w-7 sm:h-7" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold font-serif text-teal-darker mb-2 sm:mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
