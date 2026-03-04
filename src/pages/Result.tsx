import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { LoveLetter } from '../components/LoveLetter';

/**
 * Result Page - Zeigt das Quiz-Ergebnis an
 * HIER KANNST DU SPÄTER DEN FINALEN VALENTINE-TEXT HINZUFÜGEN!
 */
export const Result: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { score, total } = location.state || { score: 0, total: 0 };

  const percentage = Math.round((score / total) * 100);

  // Unterschiedliche Nachrichten basierend auf der Punktzahl
  const getMessage = () => {
    if (percentage === 100) {
      return {
        emoji: "🏆",
        title: "Perfekt!",
        message: "Du kennst mich besser als ich mich selbst!"
      };
    } else if (percentage >= 80) {
      return {
        emoji: "✨",
        title: "Fantastisch!",
        message: "Du weißt wirklich viel über uns!"
      };
    } else if (percentage >= 60) {
      return {
        emoji: "💖",
        title: "Sehr gut!",
        message: "Du hast aufmerksam zugehört!"
      };
    } else {
      return {
        emoji: "💕",
        title: "Nicht schlecht!",
        message: "Aber wir haben noch viel gemeinsam zu erleben!"
      };
    }
  };

  const result = getMessage();

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Result Card */}
        <Card className="text-center animate-fade-in">
          {/* Score Circle */}
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-rose-400 to-rose-500 text-white shadow-2xl">
              <div>
                <div className="text-4xl font-bold">{percentage}%</div>
                <div className="text-sm">Richtig</div>
              </div>
            </div>
          </div>

          {/* Message */}
          <div className="mb-8">
            <div className="text-6xl mb-4">{result.emoji}</div>
            <h1 className="text-4xl font-bold text-rose-600 mb-4">
              {result.title}
            </h1>
            <p className="text-xl text-gray-700 mb-2">
              {result.message}
            </p>
            <p className="text-lg text-rose-500">
              Du hast {score} von {total} Fragen richtig beantwortet!
            </p>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent my-8" />

          {/* Final Message - HIER KANNST DU SPÄTER DEINEN VALENTINE-TEXT EINFÜGEN */}
          <div className="mb-8 p-6 bg-gradient-to-br from-rose-50 to-cream-50 rounded-xl">
            <h2 className="text-2xl font-semibold text-rose-600 mb-4">
              Du bist bereit für das Finale 💕
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Du hast das Quiz gemeistert! Das zeigt mir, wie besonders unsere 
              Verbindung ist. Jeder Moment mit dir ist ein Geschenk, und ich bin 
              dankbar für jeden einzelnen davon.
            </p>
            <div className="mt-6 p-4 bg-white rounded-lg border-2 border-rose-200">
              <p className="text-rose-600 font-medium">
                Liebe Mia,
              </p>
              <p className="text-sm text-gray-500 mt-2">
                das ist eine Art von mir dir meine Liebe zu zeigen. Ich hoffe das Quiz hat dir gefallen und du konntest alles richtig erraten. Ich liebe dich über alles und möchte dich noch bitten: Wärst du bitte so nett und würdest noch bissl nach unten scrollen?
              </p>
            </div>
          </div>

          {/* Love Letter Button */}
          <div className="text-center mt-6">
            <LoveLetter />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 justify-center mt-6">
            <Button
              onClick={() => navigate('/')}
              variant="secondary"
            >
              Zur Startseite
            </Button>
            <Button
              onClick={() => navigate('/quiz')}
              variant="primary"
            >
              Quiz wiederholen
            </Button>
          </div>
        </Card>

        {/* Floating hearts celebration */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute text-rose-400 opacity-40 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.3}s`,
                fontSize: `${Math.random() * 30 + 20}px`,
              }}
            >
              {i % 3 === 0 ? '❤️' : i % 3 === 1 ? '💕' : '✨'}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
