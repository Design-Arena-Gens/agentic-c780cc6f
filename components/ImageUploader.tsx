'use client';

import { useCallback, useRef } from 'react';

interface ImageUploaderProps {
  onImagesUpload: (files: File[]) => void;
  disabled?: boolean;
}

export default function ImageUploader({ onImagesUpload, disabled }: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const fileArray = Array.from(files);
      onImagesUpload(fileArray);
    }
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [onImagesUpload]);

  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();

    if (disabled) return;

    const files = event.dataTransfer.files;
    if (files && files.length > 0) {
      const fileArray = Array.from(files).filter(file => file.type.startsWith('image/'));
      if (fileArray.length > 0) {
        onImagesUpload(fileArray);
      }
    }
  }, [onImagesUpload, disabled]);

  const handleDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  }, []);

  const handleClick = useCallback(() => {
    if (!disabled && fileInputRef.current) {
      fileInputRef.current.click();
    }
  }, [disabled]);

  return (
    <div
      onClick={handleClick}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      className={`
        border-4 border-dashed rounded-xl p-12 text-center cursor-pointer
        transition-all duration-300
        ${disabled
          ? 'border-gray-300 bg-gray-100 cursor-not-allowed'
          : 'border-blue-400 bg-white hover:border-blue-600 hover:bg-blue-50'
        }
      `}
    >
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        disabled={disabled}
      />

      <div className="text-6xl mb-4">📸</div>
      <h3 className="text-2xl font-semibold text-gray-800 mb-2">
        {disabled ? 'Processing Images...' : 'Upload Boat Photos'}
      </h3>
      <p className="text-gray-600 mb-4">
        {disabled
          ? 'Please wait while we transform your images'
          : 'Click to browse or drag and drop multiple images here'
        }
      </p>
      <p className="text-sm text-gray-500">
        Supports: JPG, PNG, WEBP • Bulk upload enabled
      </p>
    </div>
  );
}
