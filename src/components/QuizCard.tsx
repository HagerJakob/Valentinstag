import React from 'react';

/**
 * QuizCard - Elegante Quiz-Container Card
 */
interface QuizCardProps {
  children: React.ReactNode;
}

export const QuizCard: React.FC<QuizCardProps> = ({ children }) => {
  return (
    <div className="w-full max-w-2xl mx-auto relative">
      {/* Main Card */}
      <div
        className="
          bg-white/70 backdrop-blur-md
          rounded-3xl
          p-8 md:p-10
          shadow-lg shadow-black/5
          ring-1 ring-black/5
          animate-fade-in
        "
      >
        {children}
      </div>
    </div>
  );
};
