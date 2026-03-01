import { HeroSection } from '@/modules/root/ui/sections/hero-section';
import { TechStackSection } from '@/modules/root/ui/sections/tech-stack-section';
import { TextSection } from '@/modules/root/ui/sections/text-section';
import { TimelineSection } from '@/modules/root/ui/sections/timeline-section';

export default function Home() {
  return (
    <>
      <HeroSection />
      <TextSection />
      <TechStackSection />
      <TimelineSection />
    </>
  );
}
