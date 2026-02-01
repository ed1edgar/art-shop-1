'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from '@/components/ProjectsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import BackToTopButton from '@/components/BackToTopButton';

const PortfolioPage: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="font-sans min-h-screen relative">
      {/* Green Grainy Background */}
      <div className="fixed inset-0 z-0 green-grainy-bg"></div>
      
      <div className="relative z-10">
        <Navbar isScrolled={isScrolled} onNavigate={scrollToSection} isPortfolioPage={true} />
        <HeroSection onNavigate={scrollToSection} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
        <Footer />
        <BackToTopButton showBackToTop={showBackToTop} onClick={scrollToTop} />
      </div>
    </div>
  );
};

export default PortfolioPage;
