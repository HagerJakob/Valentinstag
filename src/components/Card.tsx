import React from 'react';

/**
 * Card Komponente - Wiederverwendbare Karte für Widgets
 * @param children - Inhalt der Karte
 * @param className - Zusätzliche CSS-Klassen
 * @param style - Inline Styles
 */
interface CardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Card: React.FC<CardProps> = ({ children, className = '', style }) => {
  return (
    <div 
      className={`
        bg-white/80 backdrop-blur-sm 
        rounded-2xl shadow-lg 
        p-6 
        transition-all duration-300 
        hover:shadow-2xl hover:shadow-rose-200/30 hover:scale-105 hover:-translate-y-1
        ${className}
      `}
      style={style}
    >
      {children}
    </div>
  );
};
