import PageHeader from '../components/PageHeader';
import AboutSection from '../components/AboutSection';
import CTABanner from '../components/CTABanner';

export default function About() {
  return (
    <>
      <PageHeader
        title="About EduPontis"
        subtitle="We are on a mission to make quality education accessible, engaging, and career-focused for learners everywhere."
        image="/images/mentor-teaching.jpg"
      />
      <AboutSection showStats={true} />
      <CTABanner />
    </>
  );
}
