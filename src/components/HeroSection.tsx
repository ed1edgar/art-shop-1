'use client';

import React, { useState, useEffect } from 'react';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

interface SkillPopup {
  id: number;
  x: number;
  y: number;
  skill: string;
  visible: boolean;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMouseInCard, setIsMouseInCard] = useState(false);
  const [skillPopups, setSkillPopups] = useState<SkillPopup[]>([]);
  
  const backgroundImages = [
    "/pexels-francesco-ungaro-673648.jpg",
    "/dan-cristian-padure-h3kuhYUCE9A-unsplash.jpg",
    "/pexels-alwaysontheroad-1766231.jpg",
    "/pexels-fiona-murray-537687299-17789974.jpg",
    "/pexels-pixabay-414974.jpg",
    "/woliul-hasan-qlQ-6X__GCc-unsplash.jpg",
    "/adobe.avif"
  ];

  const skills = [
    "React", "Vue.js", "JavaScript", "TypeScript", "HTML/CSS", "TailwindCSS",
    "Node.js", "Express", "Python", "MongoDB", "Redis", "Docker",
    "Git", "AWS", "Netlify", "Adobe XD", "Figma", "UI/UX Design"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === backgroundImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setMousePosition({ x, y });

    // Create new skill popup randomly
    if (Math.random() < 0.15) { // Increased chance for more frequent popups
      const randomSkill = skills[Math.floor(Math.random() * skills.length)];
      const newPopup: SkillPopup = {
        id: Date.now(),
        x: x,
        y: y,
        skill: randomSkill,
        visible: true
      };
      
      setSkillPopups(prev => [...prev, newPopup]);
      
      // Remove popup after 3 seconds
      setTimeout(() => {
        setSkillPopups(prev => prev.filter(popup => popup.id !== newPopup.id));
      }, 3000);
    }
  };

  const handleMouseEnter = () => {
    setIsMouseInCard(true);
  };

  const handleMouseLeave = () => {
    setIsMouseInCard(false);
    // Clear all popups when mouse leaves
    setSkillPopups([]);
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-16 pb-20 px-4 sm:px-8 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={backgroundImages[currentImageIndex]} 
          alt="Background" 
          className="w-full h-full object-cover transition-opacity duration-1000 ease-in-out"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>
      
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white">
            Hello, I'm <span className="text-yellow-400">Juma</span> <br />
            <span className="py-1 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-500">
              Adobe XD Designer
            </span>
          </h1>
          <p className="text-xl text-gray-200 mb-8 max-w-lg">
            I build exceptional web experiences with modern technologies. Passionate about clean code and innovative solutions.
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => onNavigate('projects')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md transform transition hover:-translate-y-1 duration-300"
            >
              View My Work
            </button>
            <button 
              onClick={() => onNavigate('contact')}
              className="border-2 border-indigo-600 text-indigo-600 font-semibold py-3 px-6 rounded-lg hover:bg-blue-50 transition-colors duration-300"
            >
              Contact Me
            </button>
          </div>
        </div>
        <div className="relative hidden md:block">
          <div 
            className="relative"
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {/* Blue background images with interactive effect */}
            <div className="absolute top-0 transform rotate-3 bg-gradient-to-br from-indigo-600 to-purple-400 h-64 w-64 rounded-xl opacity-20 cursor-pointer"></div>
            <div className="absolute top-0 transform -rotate-3 bg-gradient-to-tl from-indigo-600 to-purple-400 h-64 w-64 rounded-xl opacity-20 cursor-pointer"></div>
            
            {/* Main image card */}
            <div className="bg-gray-800 h-64 w-64 rounded-xl overflow-hidden mx-auto relative shadow-xl cursor-pointer">
              <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-full"></div>
            </div>
            
            {/* Interactive Skill Popups */}
            {skillPopups.map((popup: SkillPopup) => (
              <div
                key={popup.id}
                className="absolute bg-yellow-400 text-gray-800 px-2 py-1 rounded-md text-sm font-medium shadow-lg pointer-events-none z-20 animate-fadeInOut"
                style={{
                  left: popup.x,
                  top: popup.y,
                }}
              >
                {popup.skill}
              </div>
            ))}
            
            {/* Mouse indicator */}
            {isMouseInCard && (
              <div 
                className="absolute w-4 h-4 bg-yellow-400 rounded-full pointer-events-none z-10"
                style={{
                  left: mousePosition.x,
                  top: mousePosition.y,
                }}
              ></div>
            )}
          </div>
          <div className="absolute -bottom-4 -right-4 z-10 bg-white p-4 rounded-lg shadow-lg">
            <p className="font-bold">+3 years experience</p>
            <p className="text-gray-600">Working with startups</p>
          </div>
        </div>
      </div>
      
      {/* CSS for fade animation */}
      <style jsx>{`
        @keyframes fadeInOut {
          0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
          20% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
          80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
          100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
        }
        .animate-fadeInOut {
          animation: fadeInOut 3s ease-in-out forwards;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
