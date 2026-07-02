import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sneha Rao',
    role: 'Data Analyst at Flipkart',
    image: '/images/mentor-1.jpg',
    content: 'EduPontis completely changed my career trajectory. The mentors actually care, and the projects gave me real portfolio pieces.',
  },
  {
    name: 'Arjun Mehta',
    role: 'Full-Stack Developer',
    image: '/images/mentor-2.jpg',
    content: 'I went from zero coding knowledge to a full-time developer role in 8 months. The structured curriculum and mentorship were game-changers.',
  },
  {
    name: 'Meera Joshi',
    role: 'Product Designer',
    image: '/images/mentor-3.jpg',
    content: 'The design course was practical, up-to-date, and the community feedback helped me improve faster than any YouTube playlist.',
  },
];

export default function Testimonials() {
  return (
    <section className="section-padding py-16 sm:py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-14"
        >
          <span className="text-gold-dark font-semibold text-xs sm:text-sm tracking-wider uppercase mb-3 block">Testimonials</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-serif text-teal-darker mb-4 sm:mb-5">
            Loved By <span className="text-teal">Learners</span>
          </h2>
          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            Join thousands of students who have transformed their careers with EduPontis.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-md card-hover border border-gray-100"
            >
              <Quote size={28} className="text-gold mb-4 sm:mb-5 sm:w-8 sm:h-8" />
              <p className="text-gray-700 leading-relaxed mb-5 sm:mb-6 text-sm sm:text-base">{item.content}</p>
              <div className="flex items-center gap-1 mb-4 sm:mb-5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={14} className="text-gold fill-gold" />
                ))}
              </div>
              <div className="flex items-center gap-3 sm:gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold font-serif text-teal-darker text-sm sm:text-base">{item.name}</h4>
                  <p className="text-xs sm:text-sm text-gray-500">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
