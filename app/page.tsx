'use client';

import { useState, useCallback } from 'react';
import ImageUploader from '@/components/ImageUploader';
import ImageGallery from '@/components/ImageGallery';
import ProcessingStatus from '@/components/ProcessingStatus';

export default function Home() {
  const [images, setImages] = useState<Array<{ original: string; transformed: string; status: string; id: string }>>([]);
  const [processing, setProcessing] = useState(false);
  const [currentProgress, setCurrentProgress] = useState({ current: 0, total: 0 });

  const handleImagesUpload = useCallback(async (files: File[]) => {
    setProcessing(true);
    setCurrentProgress({ current: 0, total: files.length });

    const newImages = files.map((file, index) => ({
      id: `${Date.now()}-${index}`,
      original: URL.createObjectURL(file),
      transformed: '',
      status: 'pending',
    }));

    setImages(prev => [...prev, ...newImages]);

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const imageId = newImages[i].id;

      setImages(prev => prev.map(img =>
        img.id === imageId ? { ...img, status: 'processing' } : img
      ));

      try {
        const formData = new FormData();
        formData.append('image', file);

        const response = await fetch('/api/transform', {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) {
          throw new Error('Transformation failed');
        }

        const data = await response.json();

        setImages(prev => prev.map(img =>
          img.id === imageId
            ? { ...img, transformed: data.imageUrl, status: 'completed' }
            : img
        ));
      } catch (error) {
        console.error('Error transforming image:', error);
        setImages(prev => prev.map(img =>
          img.id === imageId ? { ...img, status: 'error' } : img
        ));
      }

      setCurrentProgress({ current: i + 1, total: files.length });
    }

    setProcessing(false);
  }, []);

  const handleClearAll = useCallback(() => {
    setImages([]);
    setCurrentProgress({ current: 0, total: 0 });
  }, []);

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-bold text-blue-900 mb-4">
          🚤 Boat Photo Transformer
        </h1>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto">
          Transform your boat trailer photos into stunning professional shots of boats in water.
          AI-powered removal of trailers and backgrounds, with zoom lens effects and spacious interiors.
        </p>
      </header>

      <div className="mb-8">
        <ImageUploader onImagesUpload={handleImagesUpload} disabled={processing} />
      </div>

      {processing && (
        <ProcessingStatus current={currentProgress.current} total={currentProgress.total} />
      )}

      {images.length > 0 && (
        <div className="mt-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Your Transformed Images ({images.length})
            </h2>
            <button
              onClick={handleClearAll}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              disabled={processing}
            >
              Clear All
            </button>
          </div>
          <ImageGallery images={images} />
        </div>
      )}

      {!processing && images.length === 0 && (
        <div className="text-center mt-16 p-12 bg-white rounded-xl shadow-lg">
          <div className="text-6xl mb-4">⬆️</div>
          <h3 className="text-2xl font-semibold text-gray-700 mb-2">
            Upload Your Boat Photos
          </h3>
          <p className="text-gray-600">
            Select one or multiple images to get started with professional transformation
          </p>
        </div>
      )}
    </div>
  );
}
