/**
 * Startseiten-Daten Konfiguration
 * HIER KANNST DU DIE WIDGET-INHALTE ANPASSEN!
 */

/**
 * Startdatum eurer Beziehung
 * Format: YYYY-MM-DD
 * WICHTIG: Passe dieses Datum an!
 */
export const RELATIONSHIP_START_DATE = '2024-06-15'; // Beispiel: 15. Juni 2024

/**
 * Fun Facts - Liebevolle, zufällige Texte
 * Diese werden auf der Startseite in einem Widget angezeigt
 */
export const FUN_FACTS = [
  "Du bringst mich jeden Tag zum Lächeln",
  "Mit dir ist jeder Moment besonders",
  "Du bist mein Lieblingsmensch",
  "Dein Lachen ist mein Lieblingssound",
  "Bei dir fühle ich mich zuhause",
  "Du machst alles besser",
  "Mit dir möchte ich alle Abenteuer erleben",
  "Du bist mein größtes Glück"
];

/**
 * Memory Counter - Symbolische Zahlen
 * Diese Werte sind nur Platzhalter und können angepasst werden
 */
export interface MemoryStats {
  label: string;
  value: number;
  suffix: string;
}

export const MEMORY_STATS: MemoryStats[] = [
  {
    label: "Gemeinsame Lächeln",
    value: 1247,
    suffix: "+"
  },
  {
    label: "Unvergessliche Momente",
    value: 365,
    suffix: "+"
  },
  {
    label: "Liebevolle Nachrichten",
    value: 16298,
    suffix: "+"
  },
  {
    label: "Gemeinsame Abenteuer",
    value: 42,
    suffix: ""
  }
];
