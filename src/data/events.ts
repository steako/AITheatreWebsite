import type { Lang } from './ensemble';

export type InquiryTopic = 'tickets' | 'corporate' | 'stage-agent' | 'festival';

export interface EventItem {
  id: string;
  date: string;
  time?: string;
  isoStartDate?: string;
  city: string;
  venue: string;
  title: string;
  format: string;
  cooperation?: string;
  status?: 'Verfügbar' | 'Auf Anfrage' | 'Ausverkauft' | 'Vergangen';
  ctaLabel?: string;
  ctaHref?: string;
  inquiryTopic?: InquiryTopic;
  externalUrl?: string;
  externalLabel?: string;
}

const upcomingDe: EventItem[] = [
  {
    id: 'darmstadt-2027-03',
    date: '18.03.2027',
    time: '20:00',
    isoStartDate: '2027-03-18T20:00:00+01:00',
    city: 'Darmstadt',
    venue: 'Theater Moller Haus',
    title: 'Kann es Liebe sein? – Eine KI Love Affair',
    format: 'Turing Test Edition',
    cooperation: 'Poesie der Daten #3: Tanz der Daten · Kultur einer Digitalstadt e.V. · Einlass 19:45 Uhr',
    status: 'Verfügbar',
    ctaLabel: 'Tickets / Infos anfragen',
    ctaHref: '#kontakt',
    inquiryTopic: 'tickets',
    externalUrl: 'https://theatermollerhaus.de',
    externalLabel: 'Theater Moller Haus',
  },
];

const upcomingEn: EventItem[] = [
  {
    id: 'darmstadt-2027-03',
    date: '18 Mar 2027',
    time: '20:00',
    isoStartDate: '2027-03-18T20:00:00+01:00',
    city: 'Darmstadt',
    venue: 'Theater Moller Haus',
    title: 'Kann es Liebe sein? – An AI Love Affair',
    format: 'Turing Test Edition',
    cooperation: 'Poetry of Data #3: Dance of Data · Kultur einer Digitalstadt e.V. (German) · Doors 19:45',
    status: 'Verfügbar',
    ctaLabel: 'Request tickets / info',
    ctaHref: '#kontakt',
    inquiryTopic: 'tickets',
    externalUrl: 'https://theatermollerhaus.de',
    externalLabel: 'Theater Moller Haus',
  },
];

const pastDe: EventItem[] = [
  {
    id: 'darmstadt-2026-10',
    date: '28.10.2026',
    city: 'Darmstadt',
    venue: 'Theater Moller Haus',
    title: 'Die letzte Prüfung – Wann ist der Mensch ein Mensch',
    format: 'Turing Test Reverse',
    cooperation: 'Poesie der Daten #3 · Kultur einer Digitalstadt e.V. & hessian.AI',
    status: 'Vergangen',
  },
  {
    id: 'offenbach-2026-09',
    date: '24.09.2026',
    city: 'Offenbach',
    venue: 'Corporate Leadership Event',
    title: 'AI & Führung – Interaktive Show & Leadership Breakouts',
    format: 'Corporate Lab',
    cooperation: 'ca. 100 Führungskräfte (Finanzsektor)',
    status: 'Vergangen',
  },
  {
    id: 'essec-2026-08',
    date: 'Aug. 2026',
    city: 'ESSEC Business School',
    venue: 'Executive BrAIn Seminar (Noha El Attar)',
    title: 'KI als hybride Führungskraft',
    format: 'Executive Seminar',
    cooperation: 'Interaktive Performance & Live-Experiment · gefeatured in der Financial Times (Dez. 2026)',
    status: 'Vergangen',
  },
  {
    id: 'mainz-improfestival-comedy',
    date: '11.04.2026',
    city: 'Mainz',
    venue: 'Affirmative Festival (Mainzer Improfestival)',
    title: 'Kann KI Comedy?',
    format: 'Festival-Gastspiel',
    cooperation: 'Live-Experiment auf dem Mainzer Improfestival',
    status: 'Vergangen',
  },
  {
    id: 'darmstadt-2026-03',
    date: '19.03.2026',
    city: 'Darmstadt',
    venue: 'Theater Moller Haus',
    title: 'Macht KI unsterblich?',
    format: 'Turing Test Edition',
    cooperation:
      'So ein Theater um die Daten · Gast-Experten: Paul Rainey (Max-Planck-Institut Plön) & Angela Rasche · KeD & hessian.AI',
    status: 'Vergangen',
  },
  {
    id: 'darmstadt-2025-11',
    date: '06.11.2025',
    city: 'Darmstadt',
    venue: 'Theater Moller Haus',
    title: 'Ist KI böse?',
    format: 'Turing Test Edition',
    cooperation: 'Auftakt „So ein Theater um die Daten“ · Kultur einer Digitalstadt e.V.',
    status: 'Vergangen',
  },
  {
    id: 'halle-2025-09',
    date: '29.09.2025',
    city: 'Halle (Saale)',
    venue: 'Impronale Festival',
    title: 'Kann KI lieben?',
    format: 'Festival-Gastspiel',
    cooperation: 'mit Claudia Behlendorf, Laura Berkemeyer & Musik von Vincent Göhre',
    status: 'Vergangen',
  },
  {
    id: 'darmstadt-2025-06',
    date: '05.–06.06.2025',
    city: 'Darmstadt',
    venue: 'KOON25 Konferenz',
    title: 'Kann KI Facilitation?',
    format: 'Konferenz-Edition',
    cooperation: 'Ein theatraler Turing-Test · quäntchen + glück · Konferenz für Kooperation & Facilitation',
    status: 'Vergangen',
  },
  {
    id: 'darmstadt-entega-kollaboration',
    date: '30.10.2024',
    city: 'Darmstadt',
    venue: 'ENTEGA',
    title: 'Kann KI kollaborieren?',
    format: 'Corporate Show',
    cooperation: 'Live-Show & Mensch-KI-Experiment bei ENTEGA',
    status: 'Vergangen',
  },
  {
    id: 'darmstadt-2024-05',
    date: '07.05.2024',
    city: 'Darmstadt',
    venue: 'Theater Moller Haus',
    title: 'Ist KI kreativ?',
    format: 'Turing Test Edition',
    cooperation: 'Die Poesie der Daten · Kultur einer Digitalstadt e.V.',
    status: 'Vergangen',
  },
  {
    id: 'darmstadt-2024-04',
    date: '18.04.2024',
    city: 'Darmstadt',
    venue: 'Theater Moller Haus',
    title: 'Ist KI kooperativ?',
    format: 'Turing Test Edition',
    cooperation: 'Die Poesie der Daten · Kultur einer Digitalstadt e.V. & hessian.AI',
    status: 'Vergangen',
  },
  {
    id: 'start-2023',
    date: '2023',
    city: 'Darmstadt / Frankfurt',
    venue: 'AI Theatre Premiere',
    title: 'Erster theatraler Turing-Test',
    format: 'Live-Experiment',
    cooperation: 'Start von AI Theatre und Entwicklung des Multi-Speaker AI Stage Agent',
    status: 'Vergangen',
  },
];

const pastEn: EventItem[] = [
  {
    id: 'darmstadt-2026-10',
    date: '28 Oct 2026',
    city: 'Darmstadt',
    venue: 'Theater Moller Haus',
    title: 'Die letzte Prüfung – When is a Human a Human',
    format: 'Turing Test Reverse',
    cooperation: 'Poetry of Data #3 · Kultur einer Digitalstadt e.V. & hessian.AI',
    status: 'Vergangen',
  },
  {
    id: 'offenbach-2026-09',
    date: '24 Sep 2026',
    city: 'Offenbach',
    venue: 'Corporate Leadership Event',
    title: 'AI & Leadership – Interactive Show & Breakouts',
    format: 'Corporate Lab',
    cooperation: 'approx. 100 leaders (financial sector)',
    status: 'Vergangen',
  },
  {
    id: 'essec-2026-08',
    date: 'Aug 2026',
    city: 'ESSEC Business School',
    venue: 'Executive BrAIn Seminar (Noha El Attar)',
    title: 'AI as a Hybrid Leader',
    format: 'Executive Seminar',
    cooperation: 'Interactive performance & live experiment · featured in the Financial Times (Dec 2026)',
    status: 'Vergangen',
  },
  {
    id: 'mainz-improfestival-comedy',
    date: '11 Apr 2026',
    city: 'Mainz',
    venue: 'Affirmative Festival (Mainz Improv Festival)',
    title: 'Can AI Do Comedy? (Kann KI Comedy?)',
    format: 'Festival Performance',
    cooperation: 'Live experiment at the Mainz Improv Festival',
    status: 'Vergangen',
  },
  {
    id: 'darmstadt-2026-03',
    date: '19 Mar 2026',
    city: 'Darmstadt',
    venue: 'Theater Moller Haus',
    title: 'Macht KI unsterblich? (Does AI Make Us Immortal?)',
    format: 'Turing Test Edition',
    cooperation:
      'Guest experts: Paul Rainey (Max Planck Institute Plön) & Angela Rasche · KeD & hessian.AI',
    status: 'Vergangen',
  },
  {
    id: 'darmstadt-2025-11',
    date: '06 Nov 2025',
    city: 'Darmstadt',
    venue: 'Theater Moller Haus',
    title: 'Ist KI böse? (Is AI Evil?)',
    format: 'Turing Test Edition',
    cooperation: 'Series opening · Kultur einer Digitalstadt e.V.',
    status: 'Vergangen',
  },
  {
    id: 'halle-2025-09',
    date: '29 Sep 2025',
    city: 'Halle (Saale)',
    venue: 'Impronale Festival',
    title: 'Kann KI lieben? (Can AI Love?)',
    format: 'Festival Performance',
    cooperation: 'with Claudia Behlendorf, Laura Berkemeyer & music by Vincent Göhre',
    status: 'Vergangen',
  },
  {
    id: 'darmstadt-2025-06',
    date: '05–06 Jun 2025',
    city: 'Darmstadt',
    venue: 'KOON25 Conference',
    title: 'Can AI Facilitate? (Kann KI Facilitation?)',
    format: 'Conference Edition',
    cooperation: 'Theatrical Turing test · quäntchen + glück · Conference on Cooperation & Facilitation',
    status: 'Vergangen',
  },
  {
    id: 'darmstadt-entega-kollaboration',
    date: '30 Oct 2024',
    city: 'Darmstadt',
    venue: 'ENTEGA',
    title: 'Can AI Collaborate? (Kann KI kollaborieren?)',
    format: 'Corporate Show',
    cooperation: 'Live show & human-AI experiment at ENTEGA',
    status: 'Vergangen',
  },
  {
    id: 'darmstadt-2024-05',
    date: '07 May 2024',
    city: 'Darmstadt',
    venue: 'Theater Moller Haus',
    title: 'Ist KI kreativ? (Is AI Creative?)',
    format: 'Turing Test Edition',
    cooperation: 'The Poetry of Data · Kultur einer Digitalstadt e.V.',
    status: 'Vergangen',
  },
  {
    id: 'darmstadt-2024-04',
    date: '18 Apr 2024',
    city: 'Darmstadt',
    venue: 'Theater Moller Haus',
    title: 'Ist KI kooperativ? (Is AI Cooperative?)',
    format: 'Turing Test Edition',
    cooperation: 'The Poetry of Data · Kultur einer Digitalstadt e.V. & hessian.AI',
    status: 'Vergangen',
  },
  {
    id: 'start-2023',
    date: '2023',
    city: 'Darmstadt / Frankfurt',
    venue: 'AI Theatre Premiere',
    title: 'First Theatrical Turing Test',
    format: 'Live Experiment',
    cooperation: 'Launch of AI Theatre and development of the Multi-Speaker AI Stage Agent',
    status: 'Vergangen',
  },
];

const topicsDe: string[] = [
  'Wie führt eine KI im hybriden Team?',
  'Wann ist der Mensch ein Mensch?',
  'Ist KI kooperativ?',
  'Kann KI kollaborieren?',
  'Ist KI kreativ?',
  'Kann KI Facilitation?',
  'Kann KI lieben?',
  'Ist KI böse?',
  'Macht KI unsterblich?',
  'Kann KI Comedy?',
  'Kann KI führen?',
];

const topicsEn: string[] = [
  'How does AI lead in a hybrid team?',
  'When is a human a human?',
  'Is AI cooperative?',
  'Can AI collaborate?',
  'Is AI creative?',
  'Can AI facilitate?',
  'Can AI love?',
  'Is AI evil?',
  'Does AI make us immortal?',
  'Can AI do comedy?',
  'Can AI lead?',
];

export function getUpcomingEvents(lang: Lang = 'de'): EventItem[] {
  return lang === 'en' ? upcomingEn : upcomingDe;
}

export function getPastEvents(lang: Lang = 'de'): EventItem[] {
  return lang === 'en' ? pastEn : pastDe;
}

export function getFormatTopics(lang: Lang = 'de'): string[] {
  return lang === 'en' ? topicsEn : topicsDe;
}

export const upcomingEvents: EventItem[] = upcomingDe;
export const pastEvents: EventItem[] = pastDe;
export const formatTopics: string[] = topicsDe;
