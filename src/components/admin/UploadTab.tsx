'use client';

import React, { useState } from 'react';
import ArtUploadForm from './ArtUploadForm';
import { ArtUploadData } from '@/types';

interface UploadTabProps {
  onUploadSuccess?: () => void;
}

const UploadTab: React.FC<UploadTabProps> = ({ onUploadSuccess }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const handleUpload = async (data: ArtUploadData) => {
    setIsLoading(true);
    setUploadStatus({ type: null, message: '' });

    try {
      // Validate required fields before sending
      if (!data.title || !data.description || !data.artType || !data.designType || !data.category || !data.file) {
        throw new Error('Please fill in all required fields and select a file');
      }

      console.log('Starting upload with data:', {
        title: data.title,
        description: data.description,
        artType: data.artType,
        designType: data.designType,
        category: data.category,
        hasFile: !!data.file,
        fileName: data.file?.name
      });

      // Create FormData for file upload
      const formData = new FormData();
      
      if (data.file) {
        formData.append('file', data.file);
      }
      
      formData.append('title', data.title);
      formData.append('description', data.description);
      formData.append('artType', data.artType);
      formData.append('designType', data.designType);
      formData.append('category', data.category);
      formData.append('isForSale', data.isForSale.toString());
      
      if (data.altText) {
        formData.append('altText', data.altText);
      }
      
      if (data.price) {
        formData.append('price', data.price.toString());
      }
      
      if (data.tags && data.tags.length > 0) {
        formData.append('tags', JSON.stringify(data.tags));
      }
      
      if (data.artType === 'physical') {
        if (data.dimensions) {
          formData.append('dimensions', JSON.stringify(data.dimensions));
        }
        if (data.materials && data.materials.length > 0) {
          formData.append('materials', JSON.stringify(data.materials));
        }
      }
      
      if (data.artType === 'virtual' && data.DigitalFormat) {
        formData.append('digitalFormat', JSON.stringify(data.DigitalFormat));
      }

      console.log('Sending request to API...');

      // Send to API
      const response = await fetch('/api/art/upload', {
        method: 'POST',
        body: formData,
      });

      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
        console.error('API Error:', errorData);
        console.error('Response status:', response.status);
        console.error('Response text:', await response.text().catch(() => 'Could not read response'));
        throw new Error(errorData.error || `Upload failed with status ${response.status}`);
      }

      const result = await response.json();
      console.log('Upload successful:', result);
      
      setUploadStatus({
        type: 'success',
        message: 'Art uploaded successfully!'
      });

      // Show success alert
      alert('🎉 Art uploaded successfully! Your item has been added to the gallery.');

      // Trigger project update event to refresh projects page
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('projectUpdate'));
      }

      // Call success callback if provided
      if (onUploadSuccess) {
        onUploadSuccess();
      }

      // Reset form after successful upload
      setTimeout(() => {
        setUploadStatus({ type: null, message: '' });
      }, 3000);

    } catch (error) {
      console.error('Upload error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Upload failed';
      setUploadStatus({
        type: 'error',
        message: errorMessage
      });

      // Show error alert
      alert(`❌ Upload failed: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Upload New Art Item</h2>
          <p className="mt-1 text-sm text-gray-600">
            Fill in the details below to upload your art piece to the gallery.
          </p>
        </div>
        
        <div className="p-6">
          {/* Status Messages */}
          {uploadStatus.type && (
            <div className={`mb-6 p-4 rounded-md ${
              uploadStatus.type === 'success' 
                ? 'bg-green-50 border border-green-200' 
                : 'bg-red-50 border border-red-200'
            }`}>
              <div className={`flex ${
                uploadStatus.type === 'success' ? 'text-green-800' : 'text-red-800'
              }`}>
                <span className="font-medium">
                  {uploadStatus.type === 'success' ? 'Success!' : 'Error!'}
                </span>
                <span className="ml-2">{uploadStatus.message}</span>
              </div>
            </div>
          )}

          {/* Upload Form */}
          <ArtUploadForm onSubmit={handleUpload} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
};

export default UploadTab;
