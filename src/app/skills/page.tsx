'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BackToTopButton from '@/components/BackToTopButton';
import SkillCard from '@/components/SkillCard';
import { FaCode, FaServer, FaTools } from 'react-icons/fa';

const SkillsPage: React.FC = () => {
  const [isScrolled, setIsScrolled] = React.useState<boolean>(false);
  const [showBackToTop, setShowBackToTop] = React.useState<boolean>(false);
  const [currentBgIndex, setCurrentBgIndex] = React.useState<number>(0);
  
  const backgroundImages = [
    '/pexels-francesco-ungaro-673648.jpg',
    '/pexels-alwaysontheroad-1766231.jpg',
    '/pexels-fiona-murray-537687299-17789974.jpg',
    '/pexels-pixabay-414974.jpg',
    '/woliul-hasan-qlQ-6X__GCc-unsplash.jpg',
    '/dan-cristian-padure-h3kuhYUCE9A-unsplash.jpg'
  ];

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);

    // Background rotation interval
    const backgroundInterval = setInterval(() => {
      setCurrentBgIndex((prevIndex) => 
        prevIndex === backgroundImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000); // Change background every 5 seconds

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(backgroundInterval);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="font-sans min-h-screen relative">
      {/* Green Grainy Background */}
      <div className="fixed inset-0 z-0 green-grainy-bg"></div>
      
      <div className="relative z-10">
        <Navbar isScrolled={isScrolled} onNavigate={() => {}} isPortfolioPage={false} />
        
        <main className="pt-20">
          <section className="py-20">
            <div className="max-w-6xl mx-auto px-4 sm:px-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-16 text-center relative">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-500">My Skills</span>
              </h1>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                <SkillCard
                  icon={<FaCode className="text-2xl" />}
                  title="Front-end Development"
                  description="Building responsive interfaces with modern frameworks."
                  skills={['React', 'Vue.js', 'JavaScript', 'HTML/CSS', 'TailwindCSS']}
                  bgColor="bg-blue-50"
                  iconColor="text-indigo-600"
                />
                
                <SkillCard
                  icon={<FaServer className="text-2xl" />}
                  title="Back-end Development"
                  description="Creating robust APIs and server-side applications."
                  skills={['Node.js', 'Express', 'Python', 'MongoDB', 'Redis']}
                  bgColor="bg-green-50"
                  iconColor="text-green-500"
                />
                
                <SkillCard
                  icon={<FaTools className="text-2xl" />}
                  title="Tools & DevOps"
                  description="Deploying and maintaining applications on cloud platforms."
                  skills={['Docker', 'Git', 'AWS', 'Netlify', 'GitHub Actions']}
                  bgColor="bg-purple-50"
                  iconColor="text-purple-500"
                />
              </div>
            </div>
          </section>
        </main>
        
        <Footer />
        <BackToTopButton showBackToTop={showBackToTop} onClick={scrollToTop} />
      </div>
    </div>
  );
};

export default SkillsPage;
