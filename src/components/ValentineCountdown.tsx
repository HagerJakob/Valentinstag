import React, { useState, useEffect } from 'react';

/**
 * ValentineCountdown - Countdown bis zum 14. Februar
 */
export const ValentineCountdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const currentYear = now.getFullYear();
      
      // Nächster 14. Februar (wenn schon vorbei, dann nächstes Jahr)
      let valentinesDay = new Date(currentYear, 1, 14); // Februar = Monat 1 (0-indexed)
      if (now > valentinesDay) {
        valentinesDay = new Date(currentYear + 1, 1, 14);
      }

      const diff = valentinesDay.getTime() - now.getTime();

      if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        // Es IST Valentinstag!
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000); // Update jede Sekunde

    return () => clearInterval(interval);
  }, []);

  const isValentinesDay = timeLeft.days === 0 && timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0;

  return (
    <div className="text-center">
      <h2 className="text-2xl font-semibold text-rose-600 mb-4">
        💝 Valentinstag Countdown
      </h2>
      
      {isValentinesDay ? (
        <div className="text-3xl font-bold text-rose-500 animate-pulse">
          Heute ist Valentinstag! 💕
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-3">
          <div className="flex flex-col items-center">
            <div className="text-4xl font-bold text-rose-500">{timeLeft.days}</div>
            <div className="text-xs text-gray-600 mt-1">Tage</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-4xl font-bold text-rose-500">{timeLeft.hours}</div>
            <div className="text-xs text-gray-600 mt-1">Stunden</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-4xl font-bold text-rose-500">{timeLeft.minutes}</div>
            <div className="text-xs text-gray-600 mt-1">Minuten</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-4xl font-bold text-rose-500">{timeLeft.seconds}</div>
            <div className="text-xs text-gray-600 mt-1">Sekunden</div>
          </div>
        </div>
      )}
    </div>
  );
};
