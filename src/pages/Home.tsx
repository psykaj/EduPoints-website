import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Features from '../components/Features';
import CoursesPreview from '../components/CoursesPreview';
import AboutSection from '../components/AboutSection';
import ProfileSection from '../components/ProfileSection';
import PricingSection from '../components/PricingSection';
import Testimonials from '../components/Testimonials';
import CTABanner from '../components/CTABanner';

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Features />
      <CoursesPreview />
      <AboutSection showStats={false} />
      <ProfileSection showTitle={true} />
      <PricingSection showTitle={true} />
      <Testimonials />
      <CTABanner />
    </>
  );
}
