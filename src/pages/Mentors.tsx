import PageHeader from '../components/PageHeader';
import ProfileSection from '../components/ProfileSection';
import CTABanner from '../components/CTABanner';

export default function Mentors() {
  return (
    <>
      <PageHeader
        title="Our Mentors"
        subtitle="Learn from passionate educators and industry veterans who are dedicated to helping you succeed."
        image="/images/hero-education.jpg"
      />
      <ProfileSection showTitle={false} />
      <CTABanner />
    </>
  );
}
