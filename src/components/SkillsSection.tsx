'use client';

import React from 'react';
import { FaCode, FaServer, FaTools } from 'react-icons/fa';
import SkillCard from './SkillCard';

const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center relative">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-500">My Skills</span>
        </h2>
        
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
  );
};

export default SkillsSection;