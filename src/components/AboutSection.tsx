import { motion } from 'framer-motion';
import { Target, Lightbulb, Heart, Globe, Award, Users } from 'lucide-react';

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation First',
    description: 'We constantly evolve our teaching methods using cutting-edge technology and pedagogical research.',
  },
  {
    icon: Heart,
    title: 'Student-Centric',
    description: 'Every course, every lesson, and every interaction is designed around the success of our learners.',
  },
  {
    icon: Globe,
    title: 'Accessible Learning',
    description: 'Quality education should know no boundaries. We make world-class learning available to everyone.',
  },
  {
    icon: Award,
    title: 'Excellence Always',
    description: 'We partner with top educators and industry leaders to deliver content that truly matters.',
  },
];

const stats = [
  { value: '50K+', label: 'Active Learners' },
  { value: '500+', label: 'Expert Mentors' },
  { value: '1,200+', label: 'Video Lessons' },
  { value: '95%', label: 'Success Rate' },
];

export default function AboutSection({ showStats = true }: { showStats?: boolean }) {
  return (
    <section id="about" className="section-padding py-16 sm:py-20 lg:py-28 bg-cream-light">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold-dark font-semibold text-xs sm:text-sm tracking-wider uppercase mb-3 block">
              About EduPontis
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-serif text-teal-darker mb-5 sm:mb-6 leading-tight">
              Bridging Ambition <br className="hidden sm:block" />
              <span className="text-teal">With Achievement</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-5 sm:mb-6 text-sm sm:text-base">
              Founded with a simple belief — that everyone deserves access to world-class education — EduPontis has grown into a vibrant learning community. We combine live instruction, self-paced courses, and hands-on projects to help students master real-world skills.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base">
              Whether you are preparing for competitive exams, switching careers, or upskilling for the future, our platform connects you with mentors who have walked the path before you. From coding and design to business and data science, we offer programs shaped by industry demand.
            </p>
            <div className="flex flex-wrap gap-3 sm:gap-4">
              <div className="flex items-center gap-2 text-teal-dark font-medium text-sm sm:text-base">
                <Target size={18} className="text-gold shrink-0" />
                <span>Mission-Driven</span>
              </div>
              <div className="flex items-center gap-2 text-teal-dark font-medium text-sm sm:text-base">
                <Users size={18} className="text-gold shrink-0" />
                <span>Community First</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/images/students-learning.jpg"
                alt="Students learning together"
                className="w-full h-[280px] sm:h-[360px] lg:h-[420px] object-cover"
              />
            </div>
            <div className="absolute -bottom-4 sm:-bottom-6 -left-4 sm:-left-6 bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-xl hidden md:block">
              <div className="text-2xl sm:text-3xl font-bold text-teal-dark font-serif">10+</div>
              <div className="text-xs sm:text-sm text-gray-500">Years of Excellence</div>
            </div>
            <div className="absolute -top-4 sm:-top-6 -right-4 sm:-right-6 bg-gold rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-xl hidden md:block">
              <Award className="w-6 h-6 sm:w-8 sm:h-8 text-teal-darker" />
            </div>
          </motion.div>
        </div>

        {showStats && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-lg mb-16 lg:mb-20"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-teal font-serif mb-1">{stat.value}</div>
                <div className="text-xs sm:text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        )}

        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-10 sm:mb-14"
          >
            <span className="text-gold-dark font-semibold text-xs sm:text-sm tracking-wider uppercase mb-3 block">What We Stand For</span>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold font-serif text-teal-darker">
              Our Core Values
            </h3>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 card-hover border border-gray-100"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-teal/10 flex items-center justify-center text-teal mb-3 sm:mb-4">
                  <value.icon size={22} className="sm:w-6 sm:h-6" />
                </div>
                <h4 className="text-base sm:text-lg font-bold font-serif text-teal-darker mb-2">{value.title}</h4>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
