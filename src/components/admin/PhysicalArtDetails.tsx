'use client';

import React from 'react';
import { ArtUploadData } from '@/types';

interface PhysicalArtDetailsProps {
  formData: ArtUploadData;
  onDimensionChange: (dimension: 'width' | 'height' | 'depth', value: string) => void;
  onMaterialChange: (materials: string[]) => void;
  materialInput: string;
  onMaterialInputChange: (value: string) => void;
  onAddMaterial: () => void;
  onRemoveMaterial: (material: string) => void;
}

const PhysicalArtDetails: React.FC<PhysicalArtDetailsProps> = ({
  formData,
  onDimensionChange,
  onMaterialChange,
  materialInput,
  onMaterialInputChange,
  onAddMaterial,
  onRemoveMaterial
}) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-black">Physical Art Details</h3>
      
      {/* Dimensions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="width" className="block text-sm font-medium text-black mb-2">
            Width
          </label>
          <input
            type="text"
            id="width"
            value={formData.dimensions?.width || ''}
            onChange={(e) => onDimensionChange('width', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            placeholder="e.g., 24 inches"
          />
        </div>
        
        <div>
          <label htmlFor="height" className="block text-sm font-medium text-black mb-2">
            Height
          </label>
          <input
            type="text"
            id="height"
            value={formData.dimensions?.height || ''}
            onChange={(e) => onDimensionChange('height', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            placeholder="e.g., 36 inches"
          />
        </div>
        
        <div>
          <label htmlFor="depth" className="block text-sm font-medium text-black mb-2">
            Depth
          </label>
          <input
            type="text"
            id="depth"
            value={formData.dimensions?.depth || ''}
            onChange={(e) => onDimensionChange('depth', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            placeholder="e.g., 2 inches"
          />
        </div>
      </div>

      {/* Materials */}
      <div>
        <label className="block text-sm font-medium text-black mb-2">
          Materials
        </label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={materialInput}
            onChange={(e) => onMaterialInputChange(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            placeholder="Add material (e.g., oil paint, canvas)"
            onKeyPress={(e) => e.key === 'Enter' && onAddMaterial()}
          />
          <button
            type="button"
            onClick={onAddMaterial}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {formData.materials?.map((material, index) => (
            <span
              key={index}
              className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-800"
            >
              {material}
              <button
                type="button"
                onClick={() => onRemoveMaterial(material)}
                className="ml-2 text-gray-500 hover:text-gray-700"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PhysicalArtDetails;
