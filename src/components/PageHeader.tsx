import { motion } from 'framer-motion';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  image?: string;
}

export default function PageHeader({ title, subtitle, image }: PageHeaderProps) {
  return (
    <section className="relative min-h-[300px] sm:min-h-[340px] md:min-h-[380px] flex items-center justify-center overflow-hidden">
      {image && (
        <div className="absolute inset-0 z-0">
          <img src={image} alt={title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-teal-darker/90 via-teal-dark/80 to-teal/70" />
        </div>
      )}
      {!image && (
        <div className="absolute inset-0 z-0 gradient-teal">
          <div className="absolute inset-0 hero-pattern" />
        </div>
      )}
      <div className="relative z-10 section-padding max-w-4xl mx-auto text-center text-white py-16 sm:py-20 md:py-24">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-white/15 backdrop-blur-sm text-xs sm:text-sm font-medium mb-4 sm:mb-5"
        >
          EduPontis
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-serif mb-4 sm:mb-5 leading-tight"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-white/85 max-w-2xl mx-auto leading-relaxed px-2 sm:px-0"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
}
