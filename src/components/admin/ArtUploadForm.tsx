'use client';

import React, { useState } from 'react';
import { ArtUploadData, DesignTypeOption, ArtCategoryOption } from '@/types';
import ArtBasicInfo from './ArtBasicInfo';
import PhysicalArtDetails from './PhysicalArtDetails';
import VirtualArtDetails from './VirtualArtDetails';
import FileUploadSection from './FileUploadSection';

interface ArtUploadFormProps {
  onSubmit: (data: ArtUploadData) => Promise<void>;
  isLoading?: boolean;
}

const ArtUploadForm: React.FC<ArtUploadFormProps> = ({ onSubmit, isLoading = false }) => {
  const [formData, setFormData] = useState<ArtUploadData>({
    title: '',
    description: '',
    artType: 'virtual',
    designType: '',
    category: '',
    isForSale: false,
    file: null,
    altText: '',
    tags: [],
    dimensions: {
      width: '',
      height: '',
      depth: ''
    },
    materials: [],
    DigitalFormat: {
      resolution: '',
      fileSize: '',
      format: ''
    }
  });

  const [tagInput, setTagInput] = useState('');
  const [materialInput, setMaterialInput] = useState('');

  const designTypeOptions: DesignTypeOption[] = [
    { value: 'painting', label: 'Painting' },
    { value: 'sculpture', label: 'Sculpture' },
    { value: 'photography', label: 'Photography' },
    { value: 'digital_art', label: 'Digital Art' },
    { value: 'illustration', label: 'Illustration' },
    { value: 'mixed_media', label: 'Mixed Media' },
    { value: 'print', label: 'Print' },
    { value: 'drawing', label: 'Drawing' },
    { value: 'collage', label: 'Collage' },
    { value: 'installation', label: 'Installation' }
  ];

  const categoryOptions: ArtCategoryOption[] = [
    { value: 'abstract', label: 'Abstract' },
    { value: 'contemporary', label: 'Contemporary' },
    { value: 'modern', label: 'Modern' },
    { value: 'classical', label: 'Classical' },
    { value: 'portrait', label: 'Portrait' },
    { value: 'landscape', label: 'Landscape' },
    { value: 'still_life', label: 'Still Life' },
    { value: 'conceptual', label: 'Conceptual' },
    { value: 'minimalist', label: 'Minimalist' },
    { value: 'surreal', label: 'Surreal' }
  ];

  const handleInputChange = (field: keyof ArtUploadData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleDimensionChange = (dimension: 'width' | 'height' | 'depth', value: string) => {
    setFormData(prev => ({
      ...prev,
      dimensions: {
        ...prev.dimensions,
        [dimension]: value
      }
    }));
  };


  const handleFileChange = (file: File | null) => {
    handleInputChange('file', file);
  };

  const addTag = () => {
    if (tagInput.trim() && !formData.tags?.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...(prev.tags || []), tagInput.trim()]
      }));
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags?.filter(tag => tag !== tagToRemove) || []
    }));
  };

  const addMaterial = () => {
    if (materialInput.trim() && !formData.materials?.includes(materialInput.trim())) {
      setFormData(prev => ({
        ...prev,
        materials: [...(prev.materials || []), materialInput.trim()]
      }));
      setMaterialInput('');
    }
  };

  const removeMaterial = (materialToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      materials: prev.materials?.filter(material => material !== materialToRemove) || []
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Basic Information Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Basic Information</h2>
        <ArtBasicInfo
          formData={formData}
          onInputChange={handleInputChange}
          designTypeOptions={designTypeOptions}
          categoryOptions={categoryOptions}
        />
      </div>

      {/* Conditional Fields Based on Art Type */}
      {formData.artType === 'physical' && (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <PhysicalArtDetails
            formData={formData}
            onDimensionChange={handleDimensionChange}
            onMaterialChange={(materials) => handleInputChange('materials', materials)}
            materialInput={materialInput}
            onMaterialInputChange={setMaterialInput}
            onAddMaterial={addMaterial}
            onRemoveMaterial={removeMaterial}
          />
        </div>
      )}

      {formData.artType === 'virtual' && (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <VirtualArtDetails
            formData={formData}
          />
        </div>
      )}

      {/* File Upload and Additional Information */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">File & Additional Information</h2>
        <FileUploadSection
          formData={formData}
          onFileChange={handleFileChange}
          onInputChange={handleInputChange}
          tagInput={tagInput}
          onTagInputChange={setTagInput}
          onAddTag={addTag}
          onRemoveTag={removeTag}
        />
      </div>

      {/* Submit Button */}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isLoading}
          className="px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Uploading...' : 'Upload Art'}
        </button>
      </div>
    </form>
  );
};

export default ArtUploadForm;
