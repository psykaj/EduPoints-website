import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, Users, Star, ArrowRight } from 'lucide-react';

const courses = [
  {
    title: 'Full-Stack Web Development',
    category: 'Technology',
    image: '/images/course-coding.jpg',
    duration: '24 Weeks',
    students: '8,400+',
    rating: 4.9,
    price: '₹12,999',
  },
  {
    title: 'Business Analytics & Finance',
    category: 'Business',
    image: '/images/course-business.jpg',
    duration: '16 Weeks',
    students: '5,200+',
    rating: 4.8,
    price: '₹9,999',
  },
  {
    title: 'UI/UX Design Masterclass',
    category: 'Design',
    image: '/images/course-design.jpg',
    duration: '12 Weeks',
    students: '4,100+',
    rating: 4.9,
    price: '₹8,499',
  },
];

export default function CoursesPreview() {
  return (
    <section className="section-padding py-16 sm:py-20 lg:py-28 bg-cream-light">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 sm:gap-6 mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <span className="text-gold-dark font-semibold text-xs sm:text-sm tracking-wider uppercase mb-3 block">Popular Courses</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-serif text-teal-darker">
              Start Learning <span className="text-teal">Today</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Link to="/courses" className="btn-outline text-sm sm:text-base w-full md:w-auto">
              View All Courses
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-md card-hover group"
            >
              <div className="relative h-48 sm:h-52 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                  <span className="px-2.5 py-1 rounded-full bg-white/95 text-teal-dark text-xs font-semibold">
                    {course.category}
                  </span>
                </div>
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="text-base sm:text-lg font-bold font-serif text-teal-darker mb-3 group-hover:text-teal transition-colors">
                  {course.title}
                </h3>
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Clock size={14} className="text-gold" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={14} className="text-gold" />
                    <span>{course.students}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star size={14} className="text-gold fill-gold" />
                    <span>{course.rating}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-gray-100">
                  <span className="text-lg sm:text-xl font-bold text-teal-dark font-serif">{course.price}</span>
                  <Link to="/courses" className="text-sm font-medium text-teal hover:text-teal-dark transition-colors">
                    Learn More →
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
