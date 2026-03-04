import React, { useState, useEffect } from 'react';
import { RELATIONSHIP_START_DATE } from '../data/homeData';

/**
 * MilestoneCountdown - Countdown bis zu Beziehungs-Jubiläen
 */
export const MilestoneCountdown: React.FC = () => {
  const [nextMilestone, setNextMilestone] = useState<{ name: string; date: Date; daysLeft: number } | null>(null);

  useEffect(() => {
    const calculateNextMilestone = () => {
      const start = new Date(RELATIONSHIP_START_DATE);
      const now = new Date();

      // Definiere mögliche Meilensteine in Tagen
      const milestones = [
        { days: 100, name: '100 Tage' },
        { days: 365, name: '1 Jahr' },
        { days: 500, name: '500 Tage' },
        { days: 730, name: '2 Jahre' },
        { days: 1000, name: '1000 Tage' },
        { days: 1095, name: '3 Jahre' },
        { days: 1460, name: '4 Jahre' },
        { days: 1825, name: '5 Jahre' },
        { days: 2000, name: '2000 Tage' },
        { days: 3650, name: '10 Jahre' },
      ];

      // Finde den nächsten Meilenstein
      for (const milestone of milestones) {
        const milestoneDate = new Date(start);
        milestoneDate.setDate(milestoneDate.getDate() + milestone.days);

        if (milestoneDate > now) {
          const daysLeft = Math.ceil((milestoneDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
          setNextMilestone({
            name: milestone.name,
            date: milestoneDate,
            daysLeft
          });
          break;
        }
      }
    };

    calculateNextMilestone();
    const interval = setInterval(calculateNextMilestone, 60000); // Update jede Minute

    return () => clearInterval(interval);
  }, []);

  if (!nextMilestone) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-rose-600 mb-4">
          🎉 Nächstes Jubiläum
        </h2>
        <p className="text-gray-600">Lade...</p>
      </div>
    );
  }

  return (
    <div className="text-center">
      <h2 className="text-2xl font-semibold text-rose-600 mb-4">
        🎉 Nächstes Jubiläum
      </h2>
      <div className="mb-3">
        <div className="text-5xl font-bold text-rose-500">{nextMilestone.daysLeft}</div>
        <div className="text-sm text-gray-600 mt-1">Tage bis</div>
      </div>
      <div className="text-xl font-semibold text-rose-600">
        {nextMilestone.name}
      </div>
      <div className="text-sm text-gray-500 mt-2">
        {nextMilestone.date.toLocaleDateString('de-DE', { 
          day: 'numeric', 
          month: 'long', 
          year: 'numeric' 
        })}
      </div>
    </div>
  );
};
