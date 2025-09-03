import React from 'react';
import HeroSection from '../components/HeroSection';
import StepsSection from '../components/StepsSection';
import WhyDonationSection from '../components/WhyDonationSection';
import PreviewCardsSection from '../components/PreviewCardSection';
import EmergencyBanner from '../components/EmergencyBanner';
import FloatingHearts from '../components/FloatingHeart';
import FAQs from './FAQsPage';
import FAQPreviewSection from '../components/FAQPreviewSection';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <StepsSection />
      <WhyDonationSection />
      <PreviewCardsSection />
      <EmergencyBanner />
      <FAQPreviewSection/>
    </div>
  );
};

export default HomePage;