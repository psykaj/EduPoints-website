import { motion } from 'framer-motion';
import { Linkedin, Twitter, BookOpen } from 'lucide-react';

const mentors = [
  {
    name: 'Dr. Priya Sharma',
    role: 'Head of Data Science',
    image: '/images/mentor-1.jpg',
    students: '12,500+',
    courses: 18,
    bio: 'Former AI researcher at Google with 12+ years of experience in machine learning and data engineering.',
  },
  {
    name: 'Rahul Verma',
    role: 'Senior Web Instructor',
    image: '/images/mentor-2.jpg',
    students: '18,000+',
    courses: 24,
    bio: 'Full-stack architect who has built products for Fortune 500 companies and startups alike.',
  },
  {
    name: 'Ananya Iyer',
    role: 'Design Mentor',
    image: '/images/mentor-3.jpg',
    students: '9,200+',
    courses: 15,
    bio: 'Award-winning product designer passionate about creating intuitive and beautiful user experiences.',
  },
  {
    name: 'Daniel Okonkwo',
    role: 'Business Strategy Coach',
    image: '/images/mentor-4.jpg',
    students: '7,800+',
    courses: 12,
    bio: 'MBA from INSEAD with 15 years of consulting experience across emerging markets.',
  },
];

export default function ProfileSection({ showTitle = true }: { showTitle?: boolean }) {
  return (
    <section id="mentors" className="section-padding py-16 sm:py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto">
        {showTitle && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-10 sm:mb-14"
          >
            <span className="text-gold-dark font-semibold text-xs sm:text-sm tracking-wider uppercase mb-3 block">Meet Our Experts</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-serif text-teal-darker mb-4 sm:mb-5">
              Learn From The <span className="text-teal">Best</span>
            </h2>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              Our mentors are industry leaders, educators, and practitioners who bring real-world expertise into every lesson.
            </p>
          </motion.div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {mentors.map((mentor, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-md card-hover"
            >
              <div className="relative h-60 sm:h-64 overflow-hidden">
                <img
                  src={mentor.image}
                  alt={mentor.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-darker/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <a href="#" className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-gold hover:text-teal-darker transition-colors">
                    <Linkedin size={16} />
                  </a>
                  <a href="#" className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-gold hover:text-teal-darker transition-colors">
                    <Twitter size={16} />
                  </a>
                </div>
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="text-base sm:text-lg font-bold font-serif text-teal-darker mb-1">{mentor.name}</h3>
                <p className="text-teal text-xs sm:text-sm font-medium mb-2 sm:mb-3">{mentor.role}</p>
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4">{mentor.bio}</p>
                <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-gray-100 text-xs sm:text-sm">
                  <div className="flex items-center gap-1.5 text-gray-600">
                    <BookOpen size={14} className="text-gold" />
                    <span>{mentor.courses} Courses</span>
                  </div>
                  <div className="text-gray-600">{mentor.students} Students</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
