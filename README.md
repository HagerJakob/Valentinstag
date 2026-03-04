# 💕 Valentine's Day Web Project

Ein romantisches, interaktives Web-Projekt für deine Freundin - erstellt mit React, TypeScript und Tailwind CSS.

## 🎯 Projektziel

Eine "Will you be my Valentine?" Website mit drei Hauptbereichen:
1. **Startseite** - Romantische Widgets (Timer, Fun Facts, Memory Counter)
2. **Quiz-Seite** - Interaktives Quiz mit persönlichen Fragen
3. **Ergebnis-Seite** - Zeigt das Quiz-Ergebnis und deine finale Nachricht

## 🚀 Schnellstart

### Installation & Start

```bash
# Abhängigkeiten installieren
npm install

# Development Server starten
npm run dev
```

Die Website ist dann erreichbar unter `http://localhost:5173` (oder einem anderen Port, falls 5173 belegt ist).

### Build für Production

```bash
# Production Build erstellen
npm run build

# Production Build lokal testen
npm run preview
```

## 📝 Anpassungen vornehmen

### 1. Startdatum & Widgets anpassen

**Datei:** `src/data/homeData.ts`

```typescript
// Ändere das Startdatum eurer Beziehung
export const RELATIONSHIP_START_DATE = '2024-06-15'; // Format: YYYY-MM-DD

// Passe die Fun Facts an
export const FUN_FACTS = [
  "Du bringst mich jeden Tag zum Lächeln",
  "Füge hier deine eigenen Texte ein...",
  // ...
];

// Ändere die Memory Stats
export const MEMORY_STATS: MemoryStats[] = [
  {
    label: "Gemeinsame Lächeln",
    value: 1247,
    suffix: "+"
  },
  // ...
];
```

### 2. Quiz-Fragen anpassen

**Datei:** `src/data/quizData.ts`

```typescript
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Deine persönliche Frage?",
    options: [
      "Antwort 1",
      "Antwort 2",
      "Antwort 3",
      "Antwort 4"
    ],
    correctAnswer: 0 // Index der richtigen Antwort (0-3)
  },
  // Füge weitere Fragen hinzu oder ändere bestehende
];
```

**Wichtig:** Der `correctAnswer` ist der **Index** (0, 1, 2 oder 3) der richtigen Antwort im `options` Array.

### 3. Finale Valentine-Nachricht anpassen

**Datei:** `src/pages/Result.tsx`

Suche nach diesem Bereich (ca. Zeile 75-85):

```tsx
<div className="mb-8 p-6 bg-gradient-to-br from-rose-50 to-cream-50 rounded-xl">
  <h2 className="text-2xl font-semibold text-rose-600 mb-4">
    Du bist bereit für das Finale 💕
  </h2>
  <p className="text-gray-700 leading-relaxed">
    HIER: Ersetze diesen Text mit deiner persönlichen Nachricht!
  </p>
</div>
```

Ersetze den Platzhalter-Text mit deiner eigenen romantischen Nachricht!

### 4. Farben und Design anpassen

**Datei:** `tailwind.config.js`

```javascript
colors: {
  rose: {
    50: '#fff1f2',
    // Ändere die Farbtöne nach Belieben
  },
  cream: {
    50: '#fffbf5',
    // Passe auch diese an
  },
}
```

## 📂 Projektstruktur

```
src/
├── components/          # Wiederverwendbare Komponenten
│   ├── Card.tsx        # Karten-Komponente für Widgets
│   ├── Button.tsx      # Styled Button
│   └── ProgressBar.tsx # Quiz-Fortschrittsanzeige
├── pages/              # Seiten
│   ├── Home.tsx        # Startseite mit Widgets
│   ├── Quiz.tsx        # Quiz-Seite
│   └── Result.tsx      # Ergebnis-Seite
├── data/               # Daten & Konfiguration
│   ├── homeData.ts     # Startseiten-Daten (HIER ANPASSEN!)
│   └── quizData.ts     # Quiz-Fragen (HIER ANPASSEN!)
├── App.tsx             # Router-Konfiguration
└── main.tsx            # App Entry Point
```

## 🎨 Features

### Startseite
- ⏰ **Live Timer** - Zeigt Zeit seit Beziehungsbeginn
- 💭 **Fun Facts** - Wechselnde liebevolle Texte
- 📊 **Memory Counter** - Symbolische Statistiken
- 🎯 **Call-to-Action** - Button zum Quiz
- ❤️ **Floating Hearts** - Subtile Hintergrundanimation

### Quiz-Seite
- 📊 **Progress Bar** - Visueller Fortschritt
- 🎯 **Multiple Choice** - Einfache Antwortauswahl
- ⬅️➡️ **Navigation** - Vor und zurück zwischen Fragen
- ✨ **Smooth Animations** - Sanfte Übergänge

### Ergebnis-Seite
- 🏆 **Score Display** - Prozentuale Anzeige
- 💬 **Dynamische Nachrichten** - Basierend auf Punktzahl
- 💌 **Finale Nachricht** - Dein persönlicher Valentine-Text
- 🎉 **Celebration Effects** - Animierte Herzen

## 🛠️ Tech Stack

- **React 19** - UI Framework
- **TypeScript** - Type Safety
- **Vite** - Build Tool & Dev Server
- **Tailwind CSS** - Styling
- **React Router** - Navigation

## 💡 Tipps

1. **Teste die Website** bevor du sie zeigst!
2. **Passe alle Platzhalter-Texte** in `src/data/` an
3. **Ändere die finale Nachricht** in `src/pages/Result.tsx`
4. **Optional:** Füge eigene Bilder in `public/` hinzu

## 📱 Responsive Design

Die Website ist vollständig responsive und funktioniert auf:
- 📱 Smartphones
- 📱 Tablets
- 💻 Desktop-Computern

## 🎁 Deployment

### Option 1: Vercel (Empfohlen)
1. Pushe dein Projekt zu GitHub
2. Verbinde dein Repository mit [Vercel](https://vercel.com)
3. Automatisches Deployment bei jedem Push

### Option 2: Netlify
1. `npm run build`
2. Ziehe den `dist` Ordner auf [Netlify](https://netlify.com)

### Option 3: GitHub Pages
1. Installiere `gh-pages`: `npm install -D gh-pages`
2. Füge zu `package.json` hinzu:
   ```json
   "homepage": "https://deinusername.github.io/valentinstag",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Führe aus: `npm run deploy`

## ❤️ Viel Erfolg!

Ich hoffe, das Projekt gefällt dir und deiner Freundin! Bei Fragen oder Problemen kannst du den Code jederzeit anpassen oder erweitern.

---

**Erstellt mit ❤️ für einen besonderen Menschen**
