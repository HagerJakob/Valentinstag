import React, { useState } from 'react';

/**
 * LoveLetter - Persönlicher Brief der in einem Modal angezeigt wird
 * PASSE DEN TEXT HIER AN!
 */
export const LoveLetter: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const letterContent = `
Mia Pupsi,

während du dieses Quiz gespielt hast, habe ich mir viele Gedanken gemacht...
über uns, über unsere gemeinsame Zeit und all die wunderschönen Momente, die wir 
miteinander erlebt haben.

Jeder Tag mit dir ist ein Geschenk. Du bringst Licht in mein Leben, lässt mich 
lachen wenn es schwer ist, und zeigst mir jeden Tag aufs Neue, was wahre Liebe bedeutet.

Ich bin so dankbar, dass ich dich an meiner Seite habe. Du bist nicht nur meine 
Freundin – du bist mein bester Freund, meine Motivation, meine große Liebe.

Danke, dass du DU bist. Danke für jeden gemeinsamen Moment. 
Und danke, dass du mich so glücklich machst.

Ich liebe dich von ganzem Herzen! ❤️

Und jetzt komm ich zur Sache:

Willst du mein Valentine sein?

(Ich hoffe sehr, dass du ja sagst!)

Für immer dein Jakob
  `.trim();

  return (
    <>
      {/* Versteckter Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="mt-6 px-6 py-3 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
      >
        💌 Ich habe noch etwas für dich...
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in"
          onClick={() => setIsOpen(false)}
        >
          {/* Modal Content */}
          <div 
            className="bg-white rounded-3xl p-8 max-w-2xl w-full shadow-2xl max-h-[80vh] overflow-y-auto animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">💌</div>
              <h2 className="text-3xl font-bold text-rose-600">Ein Brief an dich</h2>
            </div>

            {/* Letter Content */}
            <div className="prose prose-rose max-w-none">
              <div className="whitespace-pre-line text-gray-700 leading-relaxed text-lg">
                {letterContent}
              </div>
            </div>

            {/* Close Button */}
            <div className="mt-8 text-center">
              <button
                onClick={() => setIsOpen(false)}
                className="px-8 py-3 bg-rose-500 text-white rounded-xl font-semibold hover:bg-rose-600 transition-colors"
              >
                Schließen
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
