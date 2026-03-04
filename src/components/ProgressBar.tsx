import React from 'react';

/**
 * ProgressBar Komponente - Fortschrittsanzeige für das Quiz
 * @param current - Aktuelle Frage (1-basiert)
 * @param total - Gesamtanzahl der Fragen
 */
interface ProgressBarProps {
  current: number;
  total: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
  const percentage = (current / total) * 100;

  return (
    <div className="w-full mb-8">
      {/* Fortschritts-Text */}
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-rose-600">
          Frage {current} von {total}
        </span>
        <span className="text-sm font-medium text-rose-600">
          {Math.round(percentage)}%
        </span>
      </div>
      
      {/* Fortschritts-Balken */}
      <div className="w-full h-3 bg-rose-100 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-rose-400 to-rose-500 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
