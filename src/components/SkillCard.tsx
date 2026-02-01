'use client';

import React from 'react';
import { SkillCardProps } from '../types';

const SkillCard: React.FC<SkillCardProps> = ({ 
  icon, 
  title, 
  description, 
  skills, 
  bgColor, 
  iconColor 
}) => (
  <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
    <div className={`w-16 h-16 rounded-full ${bgColor} flex items-center justify-center mb-6`}>
      <div className={iconColor}>
        {icon}
      </div>
    </div>
    <h3 className="text-xl font-bold mb-4">{title}</h3>
    <p className="text-gray-600 mb-4">{description}</p>
    <ul className="flex flex-wrap gap-2">
      {skills.map((skill, index) => (
        <li key={index} className={`${bgColor} ${iconColor} px-3 py-1 rounded-full text-sm`}>
          {skill}
        </li>
      ))}
    </ul>
  </div>
);

export default SkillCard;