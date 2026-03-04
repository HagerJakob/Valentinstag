import React from 'react';

/**
 * Button Komponente - Wiederverwendbarer Button mit verschiedenen Varianten
 * @param children - Button-Text oder Inhalt
 * @param onClick - Click-Handler
 * @param variant - Stil-Variante (primary, secondary)
 * @param className - Zusätzliche CSS-Klassen
 * @param disabled - Button deaktiviert
 */
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary',
  className = '',
  disabled = false,
  type = 'button'
}) => {
  const baseStyles = `
    px-8 py-4 
    rounded-full 
    font-semibold 
    text-lg
    transition-all duration-300 
    transform hover:scale-105
    disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
  `;

  const variants = {
    primary: `
      bg-gradient-to-r from-rose-400 to-rose-500 
      text-white 
      shadow-lg shadow-rose-200
      hover:shadow-xl hover:shadow-rose-300
    `,
    secondary: `
      bg-white/90 
      text-rose-600 
      border-2 border-rose-300
      hover:bg-rose-50
    `
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};
