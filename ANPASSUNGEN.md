# 📋 Anpassungs-Guide - So machst du das Projekt zu deinem eigenen!

## 🎯 Schnell-Übersicht: Was muss ich ändern?

### ✅ PFLICHT - Diese Dateien MUSST du anpassen:

1. **`src/data/homeData.ts`** - Startdatum & Widgets
2. **`src/data/quizData.ts`** - Quiz-Fragen & Antworten
3. **`src/pages/Result.tsx`** - Finale Valentine-Nachricht

### 🎨 OPTIONAL - Diese Dateien kannst du anpassen:

4. Farben und Design in `tailwind.config.js`
5. Texte und Styling in den Komponenten

---

## 1️⃣ Startdatum & Widgets anpassen

**Datei:** `src/data/homeData.ts`

### Beziehungs-Startdatum ändern

```typescript
// Zeile 10: Ändere das Datum!
export const RELATIONSHIP_START_DATE = '2024-06-15'; // Format: YYYY-MM-DD
```

**Beispiel:**
- Wenn ihr euch am 14. Februar 2024 kennengelernt habt: `'2024-02-14'`
- Wenn eure Beziehung am 1. Januar 2025 begann: `'2025-01-01'`

### Fun Facts personalisieren

```typescript
// Zeile 15-23: Ersetze die Texte!
export const FUN_FACTS = [
  "Du bringst mich jeden Tag zum Lächeln",      // ← Ändere mich!
  "Mit dir ist jeder Moment besonders",          // ← Ändere mich!
  "Du bist mein Lieblingsmensch",                // ← Ändere mich!
  // ... füge mehr hinzu oder lösche welche
];
```

**Tipps:**
- Verwende kurze, emotionale Aussagen
- 5-8 verschiedene Texte sind ideal
- Sie wechseln alle 5 Sekunden auf der Startseite

### Memory Stats anpassen

```typescript
// Zeile 32-51: Ändere die Zahlen und Labels!
export const MEMORY_STATS: MemoryStats[] = [
  {
    label: "Gemeinsame Lächeln",   // ← Name ändern
    value: 1247,                   // ← Zahl ändern
    suffix: "+"                    // "+" oder leer ""
  },
  // ... weitere Stats
];
```

**Ideen für Labels:**
- "Gemeinsame Tage"
- "Küsse ausgetauscht"
- "Süße Momente"
- "Insider-Witze"

---

## 2️⃣ Quiz-Fragen anpassen

**Datei:** `src/data/quizData.ts`

### Fragen ändern / hinzufügen

```typescript
// Ab Zeile 21: Deine persönlichen Fragen!
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,                              // Fortlaufende Nummer
    question: "Was war unser erstes gemeinsames Abendessen?",
    options: [
      "Pizza beim Italiener",           // Option 0
      "Sushi im Asia-Restaurant",       // Option 1
      "Burger bei McDonald's",          // Option 2
      "Selbstgekocht bei mir zu Hause"  // Option 3
    ],
    correctAnswer: 0  // ← 0 = erste Option ist richtig!
  },
  // Füge weitere Fragen hinzu...
];
```

### ⚠️ WICHTIG: correctAnswer erklärt

Der `correctAnswer` ist der **Index** der richtigen Antwort:
- `correctAnswer: 0` → Erste Option (Pizza beim Italiener)
- `correctAnswer: 1` → Zweite Option (Sushi im Asia-Restaurant)
- `correctAnswer: 2` → Dritte Option (Burger bei McDonald's)
- `correctAnswer: 3` → Vierte Option (Selbstgekocht)

### Neue Frage hinzufügen

```typescript
{
  id: 13,  // Nächste ID-Nummer
  question: "Welche Eigenschaft schätze ich besonders an dir?",
  options: [
    "Dein Humor",
    "Deine Ehrlichkeit", 
    "Dein großes Herz",
    "Alles zusammen"
  ],
  correctAnswer: 3  // "Alles zusammen" ist richtig
},
```

### Frage löschen

Lösche einfach den kompletten Block einer Frage (von `{` bis `},`).

**Vergiss nicht:** Aktualisiere die `id`-Nummern, damit sie fortlaufend sind!

---

## 3️⃣ Finale Valentine-Nachricht anpassen

**Datei:** `src/pages/Result.tsx`

### Wo finde ich den Text?

Suche nach Zeile **75-90** oder nach diesem Code-Block:

```tsx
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
      💌 Platzhalter für deine finale Valentine-Nachricht
    </p>
    <p className="text-sm text-gray-500 mt-2">
      (Passe diesen Text später in src/pages/Result.tsx an)
    </p>
  </div>
</div>
```

### Ersetze den Text

**Vorher:**
```tsx
<p className="text-gray-700 leading-relaxed">
  Du hast das Quiz gemeistert! Das zeigt mir, wie besonders unsere 
  Verbindung ist...
</p>
```

**Nachher (dein eigener Text):**
```tsx
<p className="text-gray-700 leading-relaxed">
  Mein Schatz, mit jedem Tag, den ich mit dir verbringe, weiß ich mehr, 
  wie glücklich ich mich schätzen kann. Du bist nicht nur meine Freundin, 
  du bist meine beste Freundin, meine Vertraute und mein größtes Glück. 
  Will you be my Valentine? ❤️
</p>
```

### Den Platzhalter-Box entfernen

Lösche diesen Block komplett:
```tsx
<div className="mt-6 p-4 bg-white rounded-lg border-2 border-rose-200">
  <p className="text-rose-600 font-medium">
    💌 Platzhalter für deine finale Valentine-Nachricht
  </p>
  <p className="text-sm text-gray-500 mt-2">
    (Passe diesen Text später in src/pages/Result.tsx an)
  </p>
</div>
```

---

## 4️⃣ OPTIONAL: Farben anpassen

**Datei:** `tailwind.config.js`

```javascript
colors: {
  rose: {
    50: '#fff1f2',   // Helles Rosa
    100: '#ffe4e6',  // ...
    200: '#fecdd3',
    300: '#fda4af',
    400: '#fb7185',  // Mittleres Rosa (für Buttons)
    500: '#f43f5e',  // Kräftiges Rosa (für Buttons)
    600: '#e11d48',  // Dunkles Rosa (für Texte)
  },
  cream: {
    50: '#fffbf5',   // Sehr helles Creme
    100: '#fef7ed',  // Helles Creme
    200: '#fde8d0',  // Mittleres Creme
  },
},
```

**Tipp:** Nutze [Coolors.co](https://coolors.co) oder [Tailwind Color Shades Generator](https://www.tints.dev/) für eigene Farbpaletten.

---

## 🚀 Testen & Deployen

### Lokal testen

```bash
npm run dev
```

Öffne http://localhost:5173 und teste alles durch!

### Checkliste vor dem Zeigen:
- [ ] Startdatum ist korrekt
- [ ] Alle Quiz-Fragen sind persönlich
- [ ] Alle `correctAnswer` Indizes sind richtig gesetzt
- [ ] Finale Nachricht ist geschrieben
- [ ] Platzhalter-Box wurde entfernt
- [ ] Alle Seiten funktionieren (Home → Quiz → Result)
- [ ] Auf Smartphone getestet (responsive)

### Production Build

```bash
npm run build
npm run preview
```

---

## ❓ Häufige Fehler

### Problem: Quiz zeigt alle Antworten als falsch

**Lösung:** Überprüfe die `correctAnswer` Werte!
- Sie müssen 0, 1, 2 oder 3 sein (nicht 1, 2, 3, 4!)
- Der Index beginnt bei 0!

### Problem: Timer zeigt negative Zahlen

**Lösung:** Das Startdatum liegt in der Zukunft!
- Format muss `YYYY-MM-DD` sein
- Beispiel: `'2024-06-15'` nicht `'15-06-2024'`

### Problem: Seite lädt nicht / weiße Seite

**Lösung:** Öffne die Browser-Konsole (F12)
- Schau nach Fehler-Meldungen
- Oft sind es Syntax-Fehler in den geänderten Dateien

---

## 💡 Weitere Ideen

- Füge ein Hintergrundbild in `src/index.css` hinzu
- Ändere die Schriftart (z.B. Google Fonts)
- Füge mehr Widgets auf der Startseite hinzu
- Erstelle eine 4. Seite mit Bildern/Galerie
- Füge Sound-Effekte hinzu

---

## 🆘 Hilfe benötigt?

1. Lies die Fehler-Meldung in der Konsole
2. Überprüfe die Syntax (fehlende Kommas, Klammern)
3. Vergleiche mit den Beispielen oben
4. Mache `npm run dev` neu, wenn etwas nicht lädt

---

**Viel Erfolg! 💕**
