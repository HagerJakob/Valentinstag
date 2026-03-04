import React from 'react';

/**
 * AnswerButton - Eleganter Answer Button mit Hover & Active States
 */
interface AnswerButtonProps {
  text: string;
  isSelected: boolean;
  onClick: () => void;
  index: number;
}

export const AnswerButton: React.FC<AnswerButtonProps> = ({
  text,
  isSelected,
  onClick,
  index,
}) => {
  // Label für Optionen (A, B, C, ...). Fallback, falls > 26 Optionen.
  const letter = index < 26 ? String.fromCharCode(65 + index) : String(index + 1);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isSelected}
      className={`
        group w-full px-6 py-5 rounded-2xl
        transition-all duration-300
        flex items-center gap-4
        bg-white/65 backdrop-blur-md
        shadow-sm shadow-black/5
        hover:shadow-md hover:shadow-black/10
        hover:-translate-y-px active:translate-y-0
        ${
          isSelected
            ? 'ring-2 ring-rose-300/60'
            : 'ring-1 ring-black/5 hover:ring-black/10'
        }
      `}
    >
      {/* Letter Badge */}
      <div
        className={`
          flex-shrink-0 w-10 h-10 rounded-full
          flex items-center justify-center font-bold text-sm
          transition-all duration-300
          ${
            isSelected
              ? 'bg-rose-500 text-white'
              : 'bg-white/70 text-rose-600 group-hover:bg-white'
          }
        `}
      >
        {letter}
      </div>

      {/* Text */}
      <span className="text-lg font-medium text-left flex-1 text-gray-900">
        {text}
      </span>

      {/* Check Icon */}
      {isSelected && (
        <div className="flex-shrink-0">
          <svg className="w-5 h-5 text-rose-500" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      )}
    </button>
  );
};
