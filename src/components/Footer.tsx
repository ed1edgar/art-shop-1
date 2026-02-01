'use client';

import React from 'react';
import { FaLinkedinIn, FaGithub, FaTwitter, FaDribbble } from 'react-icons/fa';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <h2 className="text-xl font-bold mb-4">DevPort</h2>
            <p className="text-gray-400 max-w-md">
              Creating beautiful, functional web applications with modern technologies and thoughtful design.
            </p>
          </div>
          
          <div className="flex space-x-8">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <FaLinkedinIn className="text-xl" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <FaGithub className="text-xl" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <FaTwitter className="text-xl" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <FaDribbble className="text-xl" />
            </a>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-sm">
          <p>© 2024 DevPort. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;