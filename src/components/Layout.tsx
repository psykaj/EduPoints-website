import { useState, useEffect } from 'react';
import { Link, useLocation, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, GraduationCap, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Courses', path: '/courses' },
  { name: 'Mentors', path: '/mentors' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'Contact', path: '/contact' },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="section-padding max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full gradient-teal flex items-center justify-center text-white group-hover:scale-110 transition-transform">
              <GraduationCap size={20} strokeWidth={2.5} className="sm:w-[22px] sm:h-[22px]" />
            </div>
            <span className="text-xl sm:text-2xl font-bold font-serif text-teal-dark tracking-tight">
              Edu<span className="text-gold">Pontis</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors relative ${
                    isActive ? 'text-teal-dark' : 'text-gray-700 hover:text-teal'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gold rounded-full"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Link to="/pricing" className="text-sm font-medium text-gray-700 hover:text-teal transition-colors">
              Sign In
            </Link>
            <Link to="/pricing" className="btn-primary text-sm px-5 py-2.5">
              Start Free Trial
            </Link>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-lg hover:bg-gray-100 text-gray-800 active:bg-gray-200"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <nav className="section-padding py-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`text-base font-medium py-2 border-b border-gray-50 ${
                      location.pathname === link.path ? 'text-teal-dark' : 'text-gray-700'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="flex flex-col gap-3 pt-4">
                  <Link to="/pricing" className="btn-outline w-full justify-center">
                    Sign In
                  </Link>
                  <Link to="/pricing" className="btn-primary w-full justify-center">
                    Start Free Trial
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1 pt-20">{children}</main>

      <footer className="bg-white text-gray-800 border-t-4 border-teal shadow-[0_-10px_40px_rgba(0,0,0,0.06)]">
        <div className="section-padding max-w-7xl mx-auto py-16 sm:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12">
            <div>
              <Link to="/" className="flex items-center gap-2 mb-6">
                <div className="w-11 h-11 rounded-full gradient-teal flex items-center justify-center text-white shadow-md">
                  <GraduationCap size={24} strokeWidth={2.5} />
                </div>
                <span className="text-2xl font-bold font-serif text-teal-dark">
                  Edu<span className="text-gold">Pontis</span>
                </span>
              </Link>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Bridge Learning to Intelligence. Empowering learners worldwide with expert-led courses, live mentorship, and career-ready skills.
              </p>
              <div className="flex items-center gap-3">
                {[Facebook, Twitter, Instagram, Linkedin, Youtube].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 rounded-full bg-cream border border-gray-200 flex items-center justify-center text-teal-dark hover:bg-teal hover:text-white hover:border-teal transition-colors shadow-sm"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-serif text-lg font-bold text-teal-darker mb-6">Quick Links</h4>
              <ul className="space-y-3.5 text-sm text-gray-600">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="hover:text-teal transition-colors font-medium">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg font-bold text-teal-darker mb-6">Programs</h4>
              <ul className="space-y-3.5 text-sm text-gray-600">
                <li><Link to="/courses" className="hover:text-teal transition-colors font-medium">Web Development</Link></li>
                <li><Link to="/courses" className="hover:text-teal transition-colors font-medium">Data Science</Link></li>
                <li><Link to="/courses" className="hover:text-teal transition-colors font-medium">Digital Marketing</Link></li>
                <li><Link to="/courses" className="hover:text-teal transition-colors font-medium">UI/UX Design</Link></li>
                <li><Link to="/courses" className="hover:text-teal transition-colors font-medium">Business Analytics</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg font-bold text-teal-darker mb-6">Contact Us</h4>
              <ul className="space-y-4 text-sm text-gray-600">
                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-teal/10 flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-teal" />
                  </div>
                  <span className="pt-1.5">123 Learning Lane, Education City, IN 560001</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-teal/10 flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-teal" />
                  </div>
                  <span className="font-medium">+91 98765 43210</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-teal/10 flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-teal" />
                  </div>
                  <span className="font-medium">hello@edupontis.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-200 mt-14 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
            <p>© {new Date().getFullYear()} EduPontis. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link to="/" className="hover:text-teal transition-colors font-medium">Privacy Policy</Link>
              <Link to="/" className="hover:text-teal transition-colors font-medium">Terms of Service</Link>
              <Link to="/" className="hover:text-teal transition-colors font-medium">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
