'use client';

import React from 'react';
import { ArtUploadData, DesignTypeOption, ArtCategoryOption } from '@/types';

interface ArtBasicInfoProps {
  formData: ArtUploadData;
  onInputChange: (field: keyof ArtUploadData, value: any) => void;
  designTypeOptions: DesignTypeOption[];
  categoryOptions: ArtCategoryOption[];
}

const ArtBasicInfo: React.FC<ArtBasicInfoProps> = ({
  formData,
  onInputChange,
  designTypeOptions,
  categoryOptions
}) => {
  return (
    <div className="space-y-6">
      {/* Basic Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-black mb-2">
            Art Title *
          </label>
          <input
            type="text"
            id="title"
            value={formData.title}
            onChange={(e) => onInputChange('title', e.target.value)}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            placeholder="Enter art title"
          />
        </div>

        <div>
          <label htmlFor="designType" className="block text-sm font-medium text-black mb-2">
            Design Type *
          </label>
          <select
            id="designType"
            value={formData.designType}
            onChange={(e) => onInputChange('designType', e.target.value)}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
          >
            <option value="">Select design type</option>
            {designTypeOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-black mb-2">
          Description *
        </label>
        <textarea
          id="description"
          value={formData.description}
          onChange={(e) => onInputChange('description', e.target.value)}
          required
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
          placeholder="Describe your art piece..."
        />
      </div>

      {/* Art Type Toggle */}
      <div>
        <label className="block text-sm font-medium text-black mb-2">
          Art Type *
        </label>
        <div className="flex space-x-4">
          <button
            type="button"
            onClick={() => onInputChange('artType', 'virtual')}
            className={`px-4 py-2 rounded-md transition-colors ${
              formData.artType === 'virtual'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Virtual Art
          </button>
          <button
            type="button"
            onClick={() => onInputChange('artType', 'physical')}
            className={`px-4 py-2 rounded-md transition-colors ${
              formData.artType === 'physical'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Physical Art
          </button>
        </div>
      </div>

      {/* Category */}
      <div>
        <label htmlFor="category" className="block text-sm font-medium text-black mb-2">
          Category *
        </label>
        <select
          id="category"
          value={formData.category}
          onChange={(e) => onInputChange('category', e.target.value)}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
        >
          <option value="">Select category</option>
          {categoryOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default ArtBasicInfo;
