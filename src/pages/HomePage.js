import React from 'react';
import Hero from '../components/Hero';
import FeaturedSection from '../components/FeaturedSection';
import ComboSection from '../components/ComboSection';
import InstagramSection from '../components/InstagramSection';
import ContactSection from '../components/ContactSection';

const HomePage = () => {
  return (
    <>
      <Hero />
      <FeaturedSection />
      <ComboSection />
      <InstagramSection />
      <ContactSection />
    </>
  );
};

export default HomePage;
