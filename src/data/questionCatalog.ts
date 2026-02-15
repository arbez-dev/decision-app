export type CatalogQuestion = {
  id: string;
  text: string;
};

export type CatalogSection = {
  id: string;
  title: string;
  questions: CatalogQuestion[];
};

export const questionCatalog: CatalogSection[] = [
  {
    id: 'kauf-check',
    title: 'Kauf-Check',
    questions: [
      { id: 'kc-1', text: 'Brauche ich es in den nächsten 14 Tagen?' },
      { id: 'kc-2', text: 'Kann ich es leihen oder gebraucht kaufen?' },
      { id: 'kc-3', text: 'Passt der Preis in mein Monatsbudget?' },
      { id: 'kc-4', text: 'Würde ich es auch ohne Rabatt kaufen?' },
      { id: 'kc-5', text: 'Ist es wichtiger als meine anderen Ziele?' },
      { id: 'kc-6', text: 'Habe ich eine Nacht darüber geschlafen?' },
    ],
  },
  {
    id: 'nutzen-alltag',
    title: 'Nutzen & Alltag',
    questions: [
      { id: 'na-1', text: 'Nutze ich es mindestens zweimal pro Woche?' },
      { id: 'na-2', text: 'Spart es mir jede Woche Zeit?' },
      { id: 'na-3', text: 'Macht es meinen Alltag deutlich leichter?' },
      { id: 'na-4', text: 'Ersetzt es etwas, das ich schon nutze?' },
      { id: 'na-5', text: 'Passt es zu meiner Wohnung oder Routine?' },
      { id: 'na-6', text: 'Ist die Bedienung für mich einfach?' },
    ],
  },
  {
    id: 'gesundheit-performance',
    title: 'Gesundheit & Performance',
    questions: [
      { id: 'gp-1', text: 'Hilft es mir bei Schlaf oder Erholung?' },
      { id: 'gp-2', text: 'Unterstützt es Fokus oder Energie am Tag?' },
      { id: 'gp-3', text: 'Verbessert es Haltung oder Bewegung?' },
      { id: 'gp-4', text: 'Senkt es Stress oder mentale Last?' },
      { id: 'gp-5', text: 'Ist es für meinen Körper gut verträglich?' },
      { id: 'gp-6', text: 'Merke ich den Nutzen innerhalb von 30 Tagen?' },
    ],
  },
  {
    id: 'risiko-qualitaet',
    title: 'Risiko & Qualität',
    questions: [
      { id: 'rq-1', text: 'Ist die Qualität durch Tests oder Reviews belegt?' },
      { id: 'rq-2', text: 'Gibt es eine faire Garantie?' },
      { id: 'rq-3', text: 'Ist die Rückgabe einfach und klar geregelt?' },
      { id: 'rq-4', text: 'Gibt es bessere Alternativen zum gleichen Preis?' },
      { id: 'rq-5', text: 'Sind Folgekosten realistisch eingeplant?' },
      { id: 'rq-6', text: 'Ist das Ausfall- oder Defektrisiko niedrig?' },
    ],
  },
];
