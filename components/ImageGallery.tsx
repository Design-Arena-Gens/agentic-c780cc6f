'use client';

import Image from 'next/image';
import { useState } from 'react';

interface ImageItem {
  id: string;
  original: string;
  transformed: string;
  status: string;
}

interface ImageGalleryProps {
  images: ImageItem[];
}

export default function ImageGallery({ images }: ImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleDownload = async (imageUrl: string, index: number) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `boat-transformed-${index + 1}.png`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((image, index) => (
          <div
            key={image.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform hover:scale-105"
          >
            <div className="relative aspect-video bg-gray-100">
              {image.status === 'pending' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-2">⏳</div>
                    <p className="text-gray-600">Waiting...</p>
                  </div>
                </div>
              )}

              {image.status === 'processing' && (
                <div className="absolute inset-0 flex items-center justify-center bg-blue-50">
                  <div className="text-center">
                    <div className="animate-spin text-6xl mb-2">🔄</div>
                    <p className="text-blue-700 font-semibold">Transforming...</p>
                    <p className="text-sm text-gray-600">AI is working its magic</p>
                  </div>
                </div>
              )}

              {image.status === 'error' && (
                <div className="absolute inset-0 flex items-center justify-center bg-red-50">
                  <div className="text-center">
                    <div className="text-4xl mb-2">❌</div>
                    <p className="text-red-600 font-semibold">Failed</p>
                    <p className="text-sm text-gray-600">Please try again</p>
                  </div>
                </div>
              )}

              {image.status === 'completed' && image.transformed && (
                <>
                  <img
                    src={image.transformed}
                    alt={`Transformed boat ${index + 1}`}
                    className="w-full h-full object-cover cursor-pointer"
                    onClick={() => setSelectedImage(image.transformed)}
                  />
                  <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    ✓ Ready
                  </div>
                </>
              )}

              {image.original && image.status === 'completed' && (
                <div className="absolute bottom-2 left-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs">
                  Original
                </div>
              )}
            </div>

            <div className="p-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 font-medium">
                  Image {index + 1}
                </span>

                {image.status === 'completed' && image.transformed && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedImage(image.transformed)}
                      className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm transition-colors"
                    >
                      View
                    </button>
                    <button
                      onClick={() => handleDownload(image.transformed, index)}
                      className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 text-sm transition-colors"
                    >
                      Download
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-7xl max-h-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white text-4xl hover:text-gray-300"
            >
              ✕
            </button>
            <img
              src={selectedImage}
              alt="Full size view"
              className="max-w-full max-h-[90vh] object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
