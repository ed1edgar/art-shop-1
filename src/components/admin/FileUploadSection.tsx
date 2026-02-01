'use client';

import React, { useState } from 'react';
import { ArtUploadData } from '@/types';
import DragDropArea from './DragDropArea';
import TagInput from './TagInput';
import PricingSection from './PricingSection';

interface FileUploadSectionProps {
  formData: ArtUploadData;
  onFileChange: (file: File | null) => void;
  onInputChange: (field: keyof ArtUploadData, value: any) => void;
  tagInput: string;
  onTagInputChange: (value: string) => void;
  onAddTag: () => void;
  onRemoveTag: (tag: string) => void;
}

const FileUploadSection: React.FC<FileUploadSectionProps> = ({
  formData,
  onFileChange,
  onInputChange,
  tagInput,
  onTagInputChange,
  onAddTag,
  onRemoveTag
}) => {
  const [fileError, setFileError] = useState<string | null>(null);

  const handleFileError = (error: string | null) => {
    setFileError(error);
  };

  const handleIsForSaleChange = (isForSale: boolean) => {
    onInputChange('isForSale', isForSale);
  };

  const handlePriceChange = (price: number) => {
    onInputChange('price', price);
  };

  return (
    <div className="space-y-6">
      {/* File Upload */}
      <div>
        <label className="block text-sm font-medium text-black mb-2">
          Art File *
        </label>
        
        <DragDropArea
          file={formData.file}
          onFileChange={onFileChange}
          onError={handleFileError}
          onFileMetadata={(metadata) => {
            if (metadata) {
              onInputChange('DigitalFormat', metadata);
            }
          }}
        />
        
        {/* Error Message */}
        {fileError && (
          <p className="mt-2 text-sm text-red-600">{fileError}</p>
        )}
        
        {/* Help Text */}
        <p className="mt-2 text-sm text-black">
          Supported formats: Images, PDF, DOC, DOCX (Max 10MB)
        </p>
      </div>

      {/* Alt Text */}
      <div>
        <label htmlFor="altText" className="block text-sm font-medium text-black mb-2">
          Alt Text / Description
        </label>
        <input
          type="text"
          id="altText"
          value={formData.altText || ''}
          onChange={(e) => onInputChange('altText', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
          placeholder="Describe the image for accessibility"
        />
      </div>

      {/* Tags */}
      <TagInput
        tags={formData.tags || []}
        tagInput={tagInput}
        onTagInputChange={onTagInputChange}
        onAddTag={onAddTag}
        onRemoveTag={onRemoveTag}
      />

      {/* Pricing */}
      <PricingSection
        isForSale={formData.isForSale}
        price={formData.price}
        onIsForSaleChange={handleIsForSaleChange}
        onPriceChange={handlePriceChange}
      />
    </div>
  );
};

export default FileUploadSection;
