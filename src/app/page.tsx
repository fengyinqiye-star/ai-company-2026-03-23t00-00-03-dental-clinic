import HeroSection from '@/components/sections/HeroSection';
import ServicesOverview from '@/components/sections/ServicesOverview';
import FeaturesSection from '@/components/sections/FeaturesSection';
import CTABanner from '@/components/sections/CTABanner';
import ScheduleSection from '@/components/sections/ScheduleSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesOverview />
      <FeaturesSection />
      <CTABanner />
      <ScheduleSection />
    </>
  );
}
