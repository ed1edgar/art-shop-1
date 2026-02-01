'use client';

import React, { useState, useRef } from 'react';

interface DragDropAreaProps {
  file: File | null;
  onFileChange: (file: File | null) => void;
  onError: (error: string | null) => void;
  onFileMetadata?: (metadata: { resolution: string; fileSize: string; format: string } | null) => void;
}

const DragDropArea: React.FC<DragDropAreaProps> = ({ file, onFileChange, onError, onFileMetadata }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = (file: File): boolean => {
    // Check file size (10MB limit)
    const maxSize = 10 * 1024 * 1024; // 10MB in bytes
    if (file.size > maxSize) {
      onError('File size must be less than 10MB');
      return false;
    }

    // Check file type
    const allowedTypes = [
      'image/jpeg',
      'image/jpg', 
      'image/png',
      'image/gif',
      'image/webp',
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];

    if (!allowedTypes.includes(file.type)) {
      onError('Unsupported file type. Please upload images, PDF, or Word documents.');
      return false;
    }

    onError(null);
    return true;
  };

  const extractFileMetadata = async (file: File): Promise<{ resolution: string; fileSize: string; format: string }> => {
    const format = file.type.split('/')[1].toUpperCase() || file.name.split('.').pop()?.toUpperCase() || 'UNKNOWN';
    const fileSize = `${(file.size / 1024 / 1024).toFixed(2)}MB`;
    
    if (file.type.startsWith('image/')) {
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          const resolution = `${img.width}x${img.height}`;
          resolve({ resolution, fileSize, format });
        };
        img.onerror = () => {
          resolve({ resolution: 'Unknown', fileSize, format });
        };
        img.src = URL.createObjectURL(file);
      });
    }
    
    return { resolution: 'Unknown', fileSize, format };
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const droppedFile = files[0];
      if (validateFile(droppedFile)) {
        onFileChange(droppedFile);
        
        // Extract and pass file metadata
        if (onFileMetadata) {
          extractFileMetadata(droppedFile).then(onFileMetadata);
        }
      }
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    if (selectedFile) {
      if (validateFile(selectedFile)) {
        onFileChange(selectedFile);
        
        // Extract and pass file metadata
        if (onFileMetadata) {
          extractFileMetadata(selectedFile).then(onFileMetadata);
        }
      }
    } else {
      onFileChange(null);
      if (onFileMetadata) {
        onFileMetadata(null);
      }
    }
  };

  const handleRemoveFile = () => {
    onFileChange(null);
    if (onFileMetadata) {
      onFileMetadata(null);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const openFileDialog = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <div
      className={`relative border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
        isDragOver
          ? 'border-blue-500 bg-blue-50'
          : file
          ? 'border-green-500 bg-green-50'
          : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={openFileDialog}
    >
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileInputChange}
        required
        accept="image/*,.pdf,.doc,.docx"
        className="hidden"
      />
      
      <div className="space-y-2">
        {file ? (
          <>
            <div className="mx-auto h-12 w-12 text-green-500">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-12 w-12">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div className="text-sm text-black">
              <p className="font-medium text-green-600">{file.name}</p>
              <p className="text-xs text-black">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleRemoveFile();
              }}
              className="text-sm text-red-600 hover:text-red-500 font-medium"
            >
              Remove file
            </button>
          </>
        ) : (
          <>
            <div className="mx-auto h-12 w-12 text-gray-400">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-12 w-12">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <div className="text-sm text-black">
              <p className="font-medium text-black">
                {isDragOver ? 'Drop your file here' : 'Drag and drop your file here'}
              </p>
              <p className="text-xs text-black">or click to browse</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DragDropArea;
