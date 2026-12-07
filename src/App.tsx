import { useState } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { Canvas3DBackground } from './components/Canvas3DBackground';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { CategoriesAndShowcase } from './components/CategoriesAndShowcase';
import { DigitalMenuSection } from './components/DigitalMenuSection';
import { ExperienceAndCelebrations } from './components/ExperienceAndCelebrations';
import { ReviewsSection } from './components/ReviewsSection';
import { GallerySection } from './components/GallerySection';
import { LocationContactFooter } from './components/LocationContactFooter';
import { FOOD_CATEGORIES } from './data/cafeData';

export default function App() {
  const [selectedMenuCategory, setSelectedMenuCategory] = useState<string>(FOOD_CATEGORIES[0].id);

  return (
    <LanguageProvider>
      <div className="relative min-h-screen bg-[#0B0B0C] text-[#F5EFE6]">
        <ScrollProgressBar />
        <Canvas3DBackground />
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <CategoriesAndShowcase onSelectCategoryForMenu={setSelectedMenuCategory} />
          <DigitalMenuSection
            selectedCategoryId={selectedMenuCategory}
            onSelectCategoryId={setSelectedMenuCategory}
          />
          <ExperienceAndCelebrations />
          <ReviewsSection />
          <GallerySection />
          <LocationContactFooter />
        </main>
      </div>
    </LanguageProvider>
  );
}
