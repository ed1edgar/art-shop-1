'use client';

import React from 'react';
import { FaArrowUp } from 'react-icons/fa';

interface BackToTopButtonProps {
  showBackToTop: boolean;
  onClick: () => void;
}

const BackToTopButton: React.FC<BackToTopButtonProps> = ({ showBackToTop, onClick }) => {
  if (!showBackToTop) return null;

  return (
    <button 
      onClick={onClick}
      className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-indigo-600 text-white shadow-lg transition-opacity duration-300 hover:bg-indigo-700"
    >
      <FaArrowUp className="mx-auto" />
    </button>
  );
};

export default BackToTopButton;