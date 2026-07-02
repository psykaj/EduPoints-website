import { motion } from 'framer-motion';

const stats = [
  { value: '50K+', label: 'Active Learners' },
  { value: '500+', label: 'Expert Mentors' },
  { value: '200+', label: 'Live Courses' },
  { value: '1M+', label: 'Hours Learned' },
];

export default function Stats() {
  return (
    <section className="section-padding py-10 sm:py-12 md:py-14 bg-teal relative overflow-hidden">
      <div className="absolute inset-0 hero-pattern" />
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-serif text-white mb-1 sm:mb-2">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm md:text-base text-white/80">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
