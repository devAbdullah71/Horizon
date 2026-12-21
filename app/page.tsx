import Capabilities from '@/components/home/Capabilities';
import Faq from '@/components/home/Faq';
import FinalCta from '@/components/home/FinalCta';
import Founder from '@/components/home/Founder';
import Hero from '@/components/home/Hero';
import HowItWorks from '@/components/home/HowItWorks';
import Problem from '@/components/home/Problem';
import Process from '@/components/home/Process';
import Reviews from '@/components/home/Reviews';
import ServicesShowcase from '@/components/home/ServicesShowcase';
import Ways from '@/components/home/Ways';
import WhatWeDo from '@/components/home/WhatWeDo';
import WorkHome from '@/components/home/WorkHome';

export default function Home() {
  return (
    <>
      <Hero />
      <WhatWeDo />
      <Problem />
      <HowItWorks />
      <ServicesShowcase />
      <Ways />
      <Process />
      <Capabilities />
      <WorkHome />
      <Founder />
      <Reviews />
      <Faq />
      <FinalCta />
    </>
  );
}
