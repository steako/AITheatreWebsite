import type { Lang } from './ensemble';

export interface FaqItem {
  question: string;
  answer: string;
}

const faqDe: FaqItem[] = [
  {
    question: 'Was ist AI Theatre und wie funktioniert der AI Stage Agent live?',
    answer:
      'AI Theatre verbindet professionelles Live-Improvisationstheater mit einem eigens entwickelten Multi-Speaker AI Stage Agent. Anders als klassische 1:1-Chatbots auf einem Laptop ist unser System bühnen- und gruppentauglich: Es verfolgt Gespräche mit mehreren gleichzeitig sprechenden Menschen im Raum, versteht Kontext und Rollen und reagiert in Echtzeit mit eigener Stimme — ungeskriptet und ohne vorproduziertes Playback.',
  },
  {
    question: 'Brauchen wir für ein Corporate-Format oder Leadership Lab eine Theaterbühne?',
    answer:
      'Nein. AI Theatre funktioniert auf großen Konferenz- und Theaterbühnen genauso gut wie komplett ohne Bühne im Seminar- oder Meetingraum. Für kompakte Formate wie AI Leadership Labs, Executive-Workshops oder Team-Sessions reicht ein normaler Raum mit Bildschirm oder Beamer und Ton — Bühnenaufbau oder Lichttechnik sind nicht erforderlich.',
  },
  {
    question: 'Für welche Unternehmens-Events und Themen eignet sich AI Theatre?',
    answer:
      'Unsere Corporate-Formate eignen sich besonders für Führungskräftetagungen, KI-Transformations-Kick-offs, Innovations- und Kultur-Events sowie Weiterbildungen zu AI Literacy. Typische Schwerpunkte sind Führung im hybriden Mensch-KI-Team, Entscheidungsfindung, Automation Bias, Rollenverteilung, kritische KI-Reflexion und der Abbau von Berührungsängsten.',
  },
  {
    question: 'Lässt sich die KI an unsere Branche, Sprache oder konkrete Fragestellungen anpassen?',
    answer:
      'Ja. Der AI Stage Agent ist modular konfigurierbar: Persona, Rolle (z. B. hybride Führungskraft, kritischer Sparringspartner oder Verhandlungspartner), Tonalität, Fachkontext, Leitplanken und Wissensbasis werden vorab gemeinsam auf Ihre Branche und Zielsetzung abgestimmt. Durchführbar auf Deutsch und Englisch.',
  },
  {
    question: 'Welche Erfahrungen und Referenzen hat AI Theatre mit Unternehmen und Wissenschaft?',
    answer:
      'Seit 2023 testet AI Theatre in Dutzenden Live-Experimenten das Zusammenspiel von Mensch und KI. Dazu zählen das Executive BrAIn Seminar an der ESSEC Business School („KI als hybride Führungskraft“, gefeatured in der Financial Times), Leadership-Events im Finanzsektor (ca. 100 Führungskräfte), Corporate Shows wie bei ENTEGA sowie Kooperationen mit hessian.AI, Kultur einer Digitalstadt e.V., dem Theater Moller Haus, der KOON25-Konferenz und der Impronale — ergänzt durch Gast-Expert:innen aus Forschung und Ethik.',
  },
  {
    question: 'Wie hoch ist der technische Aufwand vor Ort?',
    answer:
      'Für Leadership Labs und Workshops im Seminarraum wird keine Bühnentechnik benötigt — ein regulärer Tagungsraum genügt. Bei größeren Bühnen-Shows und Keynotes ist das Setup kompakt: Funk-Headsets für die Spielenden, ein Handmikrofon für Publikumsbeiträge sowie HDMI- und 3,5-mm-Klinkenanschluss für den AI Stage Agent (bei Live-Musik zusätzlich Gitarren-DI-Box und Monitor).',
  },
];

const faqEn: FaqItem[] = [
  {
    question: 'What is AI Theatre and how does the AI Stage Agent work live?',
    answer:
      'AI Theatre combines professional live improvisational theatre with a custom-built Multi-Speaker AI Stage Agent. Unlike standard 1:1 chatbots on a laptop, our system is built for stages and groups: it tracks conversations with multiple people speaking simultaneously in the room, understands context and roles, and responds in real time with its own voice — unscripted and with zero pre-recorded playback.',
  },
  {
    question: 'Do we need a theatre stage for a corporate event or Leadership Lab?',
    answer:
      'No. AI Theatre works just as well on large conference and theatre stages as it does completely without a stage in a seminar or boardroom. For compact formats like AI Leadership Labs, executive workshops, or team sessions, a standard room with a screen or projector and audio is all you need — no stage build or lighting rig required.',
  },
  {
    question: 'Which corporate events and topics is AI Theatre best suited for?',
    answer:
      'Our corporate formats are designed for leadership offsites, AI transformation kick-offs, innovation and culture events, and AI literacy programs. Typical topics include leading hybrid human-AI teams, decision-making, automation bias, role clarity, critical AI reflection, and reducing hesitation around new technology.',
  },
  {
    question: 'Can the AI be customized to our industry, language, or specific challenges?',
    answer:
      'Yes. The AI Stage Agent is modularly configurable: its persona, role (e.g., hybrid leader, critical sparring partner, or negotiation counterpart), tone, domain context, guardrails, and knowledge base are tailored in advance to your industry and goals. Available in both German and English.',
  },
  {
    question: 'What experience and references does AI Theatre have in business and science?',
    answer:
      'Since 2023, AI Theatre has run dozens of live human-AI experiments. Highlights include the Executive BrAIn Seminar at ESSEC Business School (“AI as a Hybrid Leader”, featured in the Financial Times), financial-sector leadership events (approx. 100 executives), corporate shows such as ENTEGA, and ongoing collaborations with hessian.AI, Kultur einer Digitalstadt e.V., Theater Moller Haus, KOON25, and Impronale — complemented by guest experts from research and ethics.',
  },
  {
    question: 'How much technical setup is required on site?',
    answer:
      'Leadership Labs and workshops in a seminar room require no stage tech at all — a regular meeting room is enough. For larger stage shows and keynotes, the setup is compact: wireless headsets for performers, one handheld mic for audience input, and an HDMI plus 3.5 mm audio connection for the AI Stage Agent (plus a guitar DI box and monitor if live music is included).',
  },
];

export function getFaqItems(lang: Lang = 'de'): FaqItem[] {
  return lang === 'en' ? faqEn : faqDe;
}

export const faqItems: FaqItem[] = faqDe;
