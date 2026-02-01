'use client';

import React from 'react';
import { FaLinkedinIn, FaGithub, FaDribbble } from 'react-icons/fa';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center relative">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-500">About Me</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <p className="text-gray-600 mb-6 leading-relaxed">
              I'm a passionate developer with a love for building interactive and performant web applications. My journey began during my computer science studies where I discovered my passion for solving problems through code.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              I specialize in creating responsive front-end interfaces and building scalable backend architectures. Continuously learning new technologies and adapting to the ever-evolving tech landscape is what keeps me motivated.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              When I'm not coding, you'll find me contributing to open-source projects, writing technical blog posts, or exploring new coffee shops around the city.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="bg-blue-600 text-white p-4 rounded-full hover:bg-blue-700 transition-colors duration-300">
                <FaLinkedinIn />
              </a>
              <a href="#" className="bg-gray-900 text-white p-4 rounded-full hover:bg-gray-800 transition-colors duration-300">
                <FaGithub />
              </a>
              <a href="#" className="bg-pink-500 text-white p-4 rounded-full hover:bg-pink-600 transition-colors duration-300">
                <FaDribbble />
              </a>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="relative max-w-md mx-auto">
              <div className="absolute top-0 left-0 transform rotate-6 bg-gradient-to-r from-cyan-400 to-blue-500 h-64 w-64 rounded-lg"></div>
              <div className="absolute top-0 left-0 transform -rotate-3 bg-gradient-to-r from-purple-500 to-indigo-600 h-64 w-64 rounded-lg"></div>
              <div className="relative h-64 w-64">
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;