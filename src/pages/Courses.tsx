import { motion } from 'framer-motion';
import PageHeader from '../components/PageHeader';
import { Clock, Users, Star, BookOpen, BarChart, Code, Palette, Megaphone, Database } from 'lucide-react';

const categories = ['All', 'Technology', 'Business', 'Design', 'Marketing', 'Data'];

const courses = [
  {
    title: 'Full-Stack Web Development',
    category: 'Technology',
    image: '/images/course-coding.jpg',
    duration: '24 Weeks',
    students: '8,400+',
    rating: 4.9,
    price: '₹12,999',
    icon: Code,
  },
  {
    title: 'Business Analytics & Finance',
    category: 'Business',
    image: '/images/course-business.jpg',
    duration: '16 Weeks',
    students: '5,200+',
    rating: 4.8,
    price: '₹9,999',
    icon: BarChart,
  },
  {
    title: 'UI/UX Design Masterclass',
    category: 'Design',
    image: '/images/course-design.jpg',
    duration: '12 Weeks',
    students: '4,100+',
    rating: 4.9,
    price: '₹8,499',
    icon: Palette,
  },
  {
    title: 'Digital Marketing Pro',
    category: 'Marketing',
    image: '/images/hero-education.jpg',
    duration: '10 Weeks',
    students: '6,300+',
    rating: 4.7,
    price: '₹7,999',
    icon: Megaphone,
  },
  {
    title: 'Data Science Bootcamp',
    category: 'Data',
    image: '/images/students-learning.jpg',
    duration: '20 Weeks',
    students: '7,100+',
    rating: 4.9,
    price: '₹14,999',
    icon: Database,
  },
  {
    title: 'Python For Beginners',
    category: 'Technology',
    image: '/images/mentor-teaching.jpg',
    duration: '8 Weeks',
    students: '12,000+',
    rating: 4.8,
    price: '₹4,999',
    icon: Code,
  },
];

export default function Courses() {
  return (
    <>
      <PageHeader
        title="Explore Courses"
        subtitle="Choose from a wide range of programs designed by industry experts to help you build real-world skills."
        image="/images/students-learning.jpg"
      />

      <section className="section-padding py-16 sm:py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 sm:mb-14">
            {categories.map((category, index) => (
              <button
                key={category}
                className={`px-4 py-2 sm:px-5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 min-h-[40px] ${
                  index === 0
                    ? 'bg-teal text-white'
                    : 'bg-white text-gray-600 hover:bg-teal/10 hover:text-teal border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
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
                  <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gold flex items-center justify-center text-teal-darker">
                    <course.icon size={16} className="sm:w-[18px] sm:h-[18px]" />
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
                    <button className="btn-primary text-xs sm:text-sm px-3 sm:px-4 py-2">
                      <BookOpen size={16} />
                      Enroll Now
                    </button>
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
