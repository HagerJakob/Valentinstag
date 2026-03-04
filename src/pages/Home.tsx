import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { PhotoGallery } from '../components/PhotoGallery';
import { ValentineCountdown } from '../components/ValentineCountdown';
import { MilestoneCountdown } from '../components/MilestoneCountdown';
import { RELATIONSHIP_START_DATE, FUN_FACTS } from '../data/homeData';

/**
 * Home Page - Romantische Startseite mit Widgets
 * Hier beginnt die Reise für deine Freundin
 */
export const Home: React.FC = () => {
  const navigate = useNavigate();
  const [timeElapsed, setTimeElapsed] = useState({ days: 0, hours: 0, minutes: 0 });
  const [currentFact, setCurrentFact] = useState(FUN_FACTS[0]);

  // Timer-Berechnung: Zeit seit Beziehungsbeginn
  useEffect(() => {
    const calculateTime = () => {
      const start = new Date(RELATIONSHIP_START_DATE).getTime();
      const now = new Date().getTime();
      const diff = now - start;

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

      setTimeElapsed({ days, hours, minutes });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 60000); // Update jede Minute

    return () => clearInterval(interval);
  }, []);

  // Fun Fact Rotation - wechselt alle 5 Sekunden
  useEffect(() => {
    const interval = setInterval(() => {
      const randomFact = FUN_FACTS[Math.floor(Math.random() * FUN_FACTS.length)];
      setCurrentFact(randomFact);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Navigation zum Quiz
  const handleStartQuiz = () => {
    navigate('/quiz');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold text-rose-600 mb-4">
            Für dich ❤️
          </h1>
          <p className="text-xl text-rose-400">
            Etwas Besonderes wartet auf dich...
          </p>
        </div>

        {/* Widgets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          
          {/* Timer Widget */}
          <Card className="animate-slide-up">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-rose-600 mb-4">
                ⏰ Unsere Zeit
              </h2>
              <div className="flex justify-around items-center">
                <div>
                  <div className="text-4xl font-bold text-rose-500">{timeElapsed.days}</div>
                  <div className="text-sm text-gray-600">Tage</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-rose-500">{timeElapsed.hours}</div>
                  <div className="text-sm text-gray-600">Stunden</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-rose-500">{timeElapsed.minutes}</div>
                  <div className="text-sm text-gray-600">Minuten</div>
                </div>
              </div>
            </div>
          </Card>

          {/* Fun Facts Widget */}
          <Card className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="text-center min-h-[160px] flex flex-col justify-center">
              <h2 className="text-2xl font-semibold text-rose-600 mb-4">
                💭 Wusstest du?
              </h2>
              <p className="text-lg text-gray-700 italic transition-all duration-500">
                "{currentFact}"
              </p>
            </div>
          </Card>

          {/* Valentinstag Countdown Widget */}
          <Card className="animate-slide-up" style={{ animationDelay: '0.15s' }}>
            <ValentineCountdown />
          </Card>

          {/* Jubiläums Countdown Widget */}
          <Card className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <MilestoneCountdown />
          </Card>
        </div>

        {/* Photo Gallery Widget - Erinnerungen */}
        <div className="mb-12 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <h2 className="text-2xl font-semibold text-rose-600 mb-4 text-center">
            🖼️ Unsere Erinnerungen
          </h2>
          <PhotoGallery />
        </div>

        {/* Call to Action */}
        <div className="text-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <Card className="bg-gradient-to-br from-rose-50 to-cream-50">
            <h2 className="text-2xl font-semibold text-rose-600 mb-4">
              Bist du bereit für eine kleine Überraschung?
            </h2>
            <p className="text-gray-600 mb-6">
              Ich habe ein kleines Quiz für dich vorbereitet 🎯
            </p>
            <Button onClick={handleStartQuiz} variant="primary">
              Ich habe ein kleines Quiz für dich ❤️
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};
