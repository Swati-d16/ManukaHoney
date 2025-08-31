import React from 'react';
import Navigation from '@/components/Navigation';
import ProductHero from '@/components/ProductHero';
import ProductGallery from '@/components/ProductGallery';
import ReviewsSection from '@/components/ReviewsSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <ProductHero />
      {/* <ProductGallery />
      <ReviewsSection /> */}
      {/* <Footer /> */}
    </div>
  );
};

export default Index;
