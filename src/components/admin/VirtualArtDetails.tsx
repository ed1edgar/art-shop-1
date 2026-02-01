'use client';

import React from 'react';
import { ArtUploadData } from '@/types';

interface VirtualArtDetailsProps {
  formData: ArtUploadData;
}

const VirtualArtDetails: React.FC<VirtualArtDetailsProps> = ({
  formData
}) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-black">Virtual Art Details</h3>
      
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
        <p className="text-sm text-blue-800">
          <strong>Auto-detected:</strong> File information is automatically captured from the uploaded file.
        </p>
      </div>
      
      {/* Digital Format Details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-black mb-2">
            Resolution
          </label>
          <div className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md text-black">
            {formData.DigitalFormat?.resolution || 'Not available'}
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-black mb-2">
            File Size
          </label>
          <div className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md text-black">
            {formData.DigitalFormat?.fileSize || 'Not available'}
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-black mb-2">
            Format
          </label>
          <div className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md text-black">
            {formData.DigitalFormat?.format || 'Not available'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VirtualArtDetails;
