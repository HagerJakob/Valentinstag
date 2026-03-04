import React, { useState, useEffect } from 'react';

/**
 * PhotoGallery - Slideshow-Component für Erinnerungsfotos
 * Zeigt 3 parallele Slideshows nebeneinander
 */
export const PhotoGallery: React.FC = () => {
  const [photos, setPhotos] = useState<string[]>([]);
  const [currentIndices, setCurrentIndices] = useState([0, 0, 0]);
  const [fadeStates, setFadeStates] = useState([true, true, true]); // Fade-Animation State
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fotos dynamisch laden mit Vite Glob
  useEffect(() => {
    const loadPhotos = async () => {
      try {
        // Lade alle Bilddateien aus der gallery (case-insensitive für Dateierweiterungen)
        const galleryModules = import.meta.glob<{ default: string }>(
          '/src/gallery/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
          { eager: true }
        );

        const photoList = Object.values(galleryModules)
          .map((module) => module.default)
          .filter(Boolean);

        console.log(`Geladene Fotos: ${photoList.length}`, photoList); // Debug-Info

        if (photoList.length === 0) {
          setError('Keine Fotos gefunden. Kopiere deine Bilder in src/gallery/');
        } else {
          setPhotos(photoList);
          // Starte die 3 Slideshows an unterschiedlichen Positionen
          setCurrentIndices([0, Math.floor(photoList.length / 3), Math.floor((photoList.length * 2) / 3)]);
          setError(null);
        }
      } catch (error) {
        console.error('Fehler beim Laden der Galerie:', error);
        setError('Fehler beim Laden der Galerie.');
      } finally {
        setIsLoading(false);
      }
    };

    loadPhotos();
  }, []);

  // Auto-Slideshow: Wechsel alle 3 Sekunden (gestaffelt mit Fade)
  useEffect(() => {
    if (photos.length === 0) return;

    const intervals = [
      setInterval(() => {
        setFadeStates(prev => [false, prev[1], prev[2]]); // Fade out
        setTimeout(() => {
          setCurrentIndices(prev => [(prev[0] + 1) % photos.length, prev[1], prev[2]]);
          setFadeStates(prev => [true, prev[1], prev[2]]); // Fade in
        }, 300);
      }, 3000),
      
      setInterval(() => {
        setFadeStates(prev => [prev[0], false, prev[2]]);
        setTimeout(() => {
          setCurrentIndices(prev => [prev[0], (prev[1] + 1) % photos.length, prev[2]]);
          setFadeStates(prev => [prev[0], true, prev[2]]);
        }, 300);
      }, 3000),
      
      setInterval(() => {
        setFadeStates(prev => [prev[0], prev[1], false]);
        setTimeout(() => {
          setCurrentIndices(prev => [prev[0], prev[1], (prev[2] + 1) % photos.length]);
          setFadeStates(prev => [prev[0], prev[1], true]);
        }, 300);
      }, 3000)
    ];

    return () => intervals.forEach(clearInterval);
  }, [photos.length]);

  if (isLoading) {
    return (
      <div className="w-full bg-white/70 backdrop-blur-md rounded-3xl p-8 shadow-lg shadow-black/5">
        <p className="text-center text-gray-600">Galerie wird geladen...</p>
      </div>
    );
  }

  if (error || photos.length === 0) {
    return (
      <div className="w-full bg-white/70 backdrop-blur-md rounded-3xl p-8 shadow-lg shadow-black/5">
        <p className="text-center text-gray-600">
          {error || 'Noch keine Fotos in der Galerie.'}
        </p>
        <p className="text-center text-gray-500 text-sm mt-2">
          💡 Kopiere deine Fotos einfach in den Ordner <code className="bg-gray-200 px-2 py-1 rounded">src/gallery/</code> – egal wie sie heißen!
        </p>
      </div>
    );
  }

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Slideshow 1 */}
      <div className="relative bg-white/70 backdrop-blur-md rounded-2xl overflow-hidden shadow-lg shadow-black/5">
        <div className="relative w-full aspect-[3/4] overflow-hidden">
          <img
            src={photos[currentIndices[0]]}
            alt={`Erinnerung ${currentIndices[0] + 1}`}
            className={`w-full h-full object-cover transition-opacity duration-300 ${fadeStates[0] ? 'opacity-100' : 'opacity-0'}`}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/0 to-black/10" />
        </div>
      </div>

      {/* Slideshow 2 */}
      <div className="relative bg-white/70 backdrop-blur-md rounded-2xl overflow-hidden shadow-lg shadow-black/5">
        <div className="relative w-full aspect-[3/4] overflow-hidden">
          <img
            src={photos[currentIndices[1]]}
            alt={`Erinnerung ${currentIndices[1] + 1}`}
            className={`w-full h-full object-cover transition-opacity duration-300 ${fadeStates[1] ? 'opacity-100' : 'opacity-0'}`}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/0 to-black/10" />
        </div>
      </div>

      {/* Slideshow 3 */}
      <div className="relative bg-white/70 backdrop-blur-md rounded-2xl overflow-hidden shadow-lg shadow-black/5">
        <div className="relative w-full aspect-[3/4] overflow-hidden">
          <img
            src={photos[currentIndices[2]]}
            alt={`Erinnerung ${currentIndices[2] + 1}`}
            className={`w-full h-full object-cover transition-opacity duration-300 ${fadeStates[2] ? 'opacity-100' : 'opacity-0'}`}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/0 to-black/10" />
        </div>
      </div>
    </div>
  );
};
