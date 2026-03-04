/**
 * Quiz-Daten Konfiguration
 * HIER KANNST DU DIE FRAGEN UND ANTWORTEN ANPASSEN!
 */

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // Index der korrekten Antwort (0-3)
}

/**
 * Quiz-Fragen Array
 * - Passe die Fragen und Antworten nach Belieben an
 * - correctAnswer ist der Index (0, 1, 2 oder 3) der richtigen Antwort
 */
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Was war unser erstes gemeinsames Essen?",
    options: [
      "Pizza beim Italiener",
      "Sushi im Asia-Restaurant",
      "Burger bei McDonald's",
      "Selbstgekocht bei mir zu Hause"
    ],
    correctAnswer: 0 // Passe den Index an!
  },
  {
    id: 2,
    question: "Welchen Film haben wir als erstes zusammen geschaut?",
    options: [
      "Eine romantische Komödie",
      "Ein Thriller",
      "Ein Disney-Film",
      "Ein Action-Film"
    ],
    correctAnswer: 3
  },
  {
    id: 3,
    question: "Was ist mein liebster Spitzname für dich?",
    options: [
      "Pupsi",
      "Maus",
      "Mein Herz",
      "Süße"
    ],
    correctAnswer: 0
  },
  {
    id: 4,
    question: "An welchem Wochentag haben wir uns zum ersten Mal getroffen?",
    options: [
      "Freitag",
      "Samstag",
      "Sonntag",
      "Donnerstag"
    ],
    correctAnswer: 0
  },
  {
    id: 5,
    question: "Was war das erste Geschenk, das ich dir gegeben habe?",
    options: [
      "Schokolade",
      "Ein Brief",
      "Blumen",
      "Eis"
    ],
    correctAnswer: 2
  },
  {
    id: 6,
    question: "Was hat mir an dir als erstes gefallen?",
    options: [
      "Deine Augen",
      "Deine Haare",
      "Dein Lächeln",
      "Dein Style"
    ],
    correctAnswer: 2
  },
  {
    id: 7,
    question: "Was machen wir am liebsten zusammen?",
    options: [
      "Spazieren gehen",
      "Filme schauen",
      "Kochen",
      "Kuscheln"
    ],
    correctAnswer: 3
  },
  {
    id: 8,
    question: "Welches Lied erinnert mich immer an dich?",
    options: [
      "Perfect von Ed Sheeran",
      "Nur wegen dir Nimo",
      "Space Song von Beach House",
      "DtMF von Bad Bunny"
    ],
    correctAnswer: 2
  },
  {
    id: 9,
    question: "Was ist unser Insider",
    options: [
      "Nix esse in diese Bus",
      "Wer checkt der checkt",
      "Araber in Mirabell",
      "Okay Garmin"
    ],
    correctAnswer: 1
  },
  {
    id: 10,
    question: "Wo würde ich am liebsten mit dir hinreisen?",
    options: [
      "Paris",
      "Prag",
      "Ein gemütliches Strandhotel",
      "Überall, solange du dabei bist"
    ],
    correctAnswer: 3
  },
  {
    id: 11,
    question: "Was schätze ich am meisten an dir?",
    options: [
      "Deinen Charackter",
      "Deine Aussehen",
      "Dein Popo",
      "Alles zusammen"
    ],
    correctAnswer: 3
  },
  {
    id: 12,
    question: "Wann habe ich gemerkt, dass du etwas Besonderes bist?",
    options: [
      "Beim ersten Treffen",
      "Mirabell Spaziergang",
      "Beim zweiten Date",
      "am 19.05.2024"
    ],
    correctAnswer: 1
  }
];
