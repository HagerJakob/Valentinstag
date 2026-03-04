import React from 'react';

/**
 * ProgressIndicator - Elegante Fortschrittsanzeige mit Herz-Icons
 */
interface ProgressIndicatorProps {
  current: number;
  total: number;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({ current, total }) => {
  return (
    <div className="w-full">
      {/* Mini-Widget: Counter */}
      <div className="flex items-center justify-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/65 backdrop-blur-sm shadow-sm shadow-black/5 ring-1 ring-black/5">
          <span className="text-sm text-gray-800 font-medium">Frage {current} von {total}</span>
        </div>
      </div>

      {/* Mini-Widgets: Herzen */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        {Array.from({ length: total }).map((_, index) => {
          const isDone = index < current - 1;
          const isActive = index === current - 1;

          return (
            <div
              key={index}
              className={
                `w-6 h-6 rounded-lg flex items-center justify-center shadow-sm shadow-black/5 transition-all duration-300 ring-1 ring-black/5 ` +
                (isActive
                  ? 'bg-rose-500 text-white'
                  : isDone
                    ? 'bg-white/80 text-rose-500'
                    : 'bg-white/55 text-rose-200')
              }
              aria-label={isActive ? 'Aktuelle Frage' : isDone ? 'Erledigt' : 'Offen'}
            >
              <span className={isActive ? 'text-xs' : 'text-[10px]'}>❤</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
