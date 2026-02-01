'use client';

import React from 'react';
import { FaEye, FaGithub } from 'react-icons/fa';
import { ProjectProps } from '../types';

const ProjectCard: React.FC<ProjectProps> = ({ 
  title, 
  category, 
  description, 
  demoLink, 
  sourceLink, 
  tech, 
  categoryColor,
  image,
  artType
}) => {
  const [isHovered, setIsHovered] = React.useState<boolean>(false);
  const [cursorPosition, setCursorPosition] = React.useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [imageDimensions, setImageDimensions] = React.useState<{ width: number; height: number } | null>(null);
  const [imageLoaded, setImageLoaded] = React.useState<boolean>(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    setCursorPosition({ x: e.clientX, y: e.clientY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    const width = img.naturalWidth;
    const height = img.naturalHeight;
    setImageDimensions({ width, height });
    setImageLoaded(true);
  };

  const isPortrait = imageDimensions && imageDimensions.height > imageDimensions.width;
  const isLandscape = imageDimensions && imageDimensions.width > imageDimensions.height;

  const getImageContainerClass = () => {
    if (!imageLoaded) return 'w-full h-48';
    
    if (isPortrait) {
      return 'w-full h-64'; // Taller container for portrait images
    } else if (isLandscape) {
      return 'w-full h-40'; // Shorter container for landscape images
    } else {
      return 'w-full h-48'; // Default for square images
    }
  };

  return (
    <>
      <div 
        className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className={`${getImageContainerClass()} relative`}>
          <img 
            src={image} 
            alt={`${title} project screenshot`}
            className="w-full h-full object-cover"
            onLoad={handleImageLoad}
          />
          {/* Art Type Button overlay on image */}
          <div className="absolute top-2 right-2 z-10">
            <button 
              className={`px-3 py-1 rounded-full text-xs font-semibold shadow-lg ${
                artType === 'virtual' 
                  ? 'bg-blue-500 text-white hover:bg-blue-600' 
                  : 'bg-green-500 text-white hover:bg-green-600'
              } transition-colors duration-200`}
              title={`This is ${artType} art`}
            >
              {artType === 'virtual' ? '🌐 Virtual' : '🎨 Physical'}
            </button>
          </div>
        </div>
      </div>

      {/* Floating description box that follows cursor */}
      {isHovered && (
        <div 
          className="fixed z-50 bg-gray-900 text-white p-4 rounded-lg shadow-2xl max-w-xs pointer-events-none"
          style={{
            left: cursorPosition.x,
            top: cursorPosition.y,
            transform: 'translate(0, 0)',
          }}
        >
          <h4 className="font-bold text-lg mb-2">{title}</h4>
          <span className={`${categoryColor.replace('text-', 'text-')} text-xs px-2 py-1 rounded-full inline-block mb-3`}>
            {category}
          </span>
          <p className="text-gray-300 text-sm leading-relaxed">{description}</p>
          <div className="mt-3 pt-3 border-t border-gray-700">
            <div className="flex justify-between items-center">
              <div className="flex space-x-3">
                <a href={demoLink} className="text-blue-400 hover:text-blue-300 text-xs">
                  <FaEye className="inline mr-1" /> Demo
                </a>
              </div>
              <span className="text-xs bg-gray-700 px-2 py-1 rounded-full">{tech === 'N/A' ? 'Art Piece' : tech}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectCard;
