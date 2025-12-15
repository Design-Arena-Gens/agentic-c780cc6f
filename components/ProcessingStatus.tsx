'use client';

interface ProcessingStatusProps {
  current: number;
  total: number;
}

export default function ProcessingStatus({ current, total }: ProcessingStatusProps) {
  const percentage = total > 0 ? Math.round((current / total) * 100) : 0;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-gray-800">
          Processing Images...
        </h3>
        <span className="text-lg font-bold text-blue-600">
          {current} / {total}
        </span>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
        <div
          className="bg-gradient-to-r from-blue-500 to-cyan-500 h-4 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        >
          <div className="h-full w-full bg-white opacity-25 animate-pulse"></div>
        </div>
      </div>

      <p className="text-sm text-gray-600 mt-3 text-center">
        {percentage}% Complete - AI is transforming your boat photos into professional water scenes
      </p>
    </div>
  );
}
