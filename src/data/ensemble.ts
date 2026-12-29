export type Lang = 'de' | 'en';

export interface NetworkMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
  image?: string;
  imageAlt: string;
  photoCredit?: string;
}

const membersDe: NetworkMember[] = [
  {
    name: 'Stefan Kollmeier',
    role: 'Leitung, Schauspiel & AI Stage Agent',
    bio: 'Systemischer Organisationsentwickler, Wirtschaftsingenieur und Führungskräftetrainer — in seinem Hauptjob hilft er Unternehmen dabei, KI u. a. in der Produktentwicklung wirksam einzusetzen. Verbindet seit über zehn Jahren angewandte Improvisation, Wirtschaft und Technologie und entwickelt seit 2023 den Multi-Speaker AI Stage Agent von AI Theatre.',
    initials: 'SK',
    image: '/images/network/stefan.webp',
    imageAlt: 'Porträt von Stefan Kollmeier',
  },
  {
    name: 'Claudia Behlendorf',
    role: 'Schauspiel, Comedy & Theaterpädagogik',
    bio: 'Ausgebildete Volljuristin und zertifizierte Spielleiterin (BuT, Theaterwerkstatt Heidelberg). Künstlerische Leiterin des Mainzer Improvisationstheaters „Die Affirmative“, Mitgründerin der Improschule (Mainz/Frankfurt), Comedyautorin sowie Dozentin an der Gutenberg Business School.',
    initials: 'CB',
    image: '/images/network/claudia.webp',
    imageAlt: 'Porträt von Claudia Behlendorf',
  },
  {
    name: 'Dr. Laura Berkemeyer',
    role: 'Schauspiel, Psychologie & Training',
    bio: 'Promovierte Arbeits- und Gesundheitspsychologin mit über 20 Jahren Bühnenerfahrung im Improvisationstheater (u. a. Peng! Impro). Verbindet angewandte Improvisation und Psychologie in Trainings zu Fehlerkultur, Zusammenarbeit und Kommunikation sowie als Speakerin bei Science Slams.',
    initials: 'LB',
    image: '/images/network/laura.webp',
    imageAlt: 'Porträt von Dr. Laura Berkemeyer',
  },
  {
    name: 'Maria Ullmann',
    role: 'Schauspiel, Theaterpädagogik & Dozentin',
    bio: 'Sozial- und Theaterpädagogin, Dozentin sowie Improvisations-Workshop-Leiterin. Verbindet Schauspiel, angewandte Improvisation und pädagogische Moderation in interaktiven Bühnenformaten, Workshops und Reflexionsräumen.',
    initials: 'MU',
    image: '/images/network/maria.webp',
    imageAlt: 'Porträt von Maria Ullmann',
  },
  {
    name: 'Prof. Dr. Ralf Wetzel',
    role: 'Organisationssoziologie, Schauspiel & Moderation',
    bio: 'Promovierter Organisationssoziologe, Professor für Organization and Applied Arts an der Vlerick Business School (Belgien), Mitgründer des Institute of Performative Inquiry sowie ausgebildeter Physical-Theatre- und Improvisationsspieler. Lead der AI Theatre Show für ESSEC (im Rahmen des Executive BrAIn Seminars).',
    initials: 'RW',
    image: '/images/network/ralf.webp',
    imageAlt: 'Porträt von Prof. Dr. Ralf Wetzel',
  },
  {
    name: 'Marek Herz',
    role: 'Live-Musik & Komposition',
    bio: 'Ausgebildeter Jazzgitarrist (Hochschule für Musik Mainz), Komponist für Film und Fernsehen sowie Dozent. Gestaltet die improvisierte Live-Musik bei AI Theatre im unmittelbaren Dialog zwischen menschlichem Spiel und Live-KI.',
    initials: 'MH',
    image: '/images/network/marek.webp',
    imageAlt: 'Porträt von Marek Herz',
  },
  {
    name: 'David Zöllner',
    role: 'Schauspiel, Business-Improvisation & Beratung',
    bio: 'Improvisationsspieler, Trainer für angewandte Business-Improvisation und Berater für Teams und Veränderungsprozesse. Mitgründer von „Impro Brussels“ mit internationaler Bühnen- und Trainingserfahrung.',
    initials: 'DZ',
    image: '/images/network/david.webp',
    imageAlt: 'Porträt von David Zöllner',
  },
  {
    name: 'Dr. Roland Lentz',
    role: 'Kuration, Moderation & Kultur einer Digitalstadt e.V.',
    bio: 'Promovierter Biologe und Ökotoxikologe, Innovations- und Kulturmanager sowie freiberuflicher Coach und Moderator (u. a. langjähriger Geschäftsbereichsleiter Innovation & Nachhaltigkeit der IHK Darmstadt). Bei Kultur einer Digitalstadt e.V. leitet und kuratiert er die Reihe „Poesie der Daten“ und begleitet die gemeinsamen KI-Bühnenformate mit AI Theatre.',
    initials: 'RL',
    image: '/images/network/roland.webp',
    imageAlt: 'Porträt von Dr. Roland Lentz (Foto: Klaus Mai)',
    photoCredit: 'Klaus Mai',
  },
];

const membersEn: NetworkMember[] = [
  {
    name: 'Stefan Kollmeier',
    role: 'Lead, Performance & AI Stage Agent',
    bio: 'Systemic organizational developer, industrial engineer, and leadership trainer — in his primary role, he helps organizations adopt AI effectively, including in product development. Combines over ten years of applied improvisation, business practice, and technology, and has been building and directing AI Theatre’s Multi-Speaker AI Stage Agent since 2023.',
    initials: 'SK',
    image: '/images/network/stefan.webp',
    imageAlt: 'Portrait of Stefan Kollmeier',
  },
  {
    name: 'Claudia Behlendorf',
    role: 'Acting, Comedy & Theatre Pedagogy',
    bio: 'Fully qualified lawyer and certified theatre pedagogue (BuT, Theaterwerkstatt Heidelberg). Artistic director of the Mainz improv theatre “Die Affirmative”, co-founder of Improschule (Mainz/Frankfurt), comedy writer, and lecturer at Gutenberg Business School.',
    initials: 'CB',
    image: '/images/network/claudia.webp',
    imageAlt: 'Portrait of Claudia Behlendorf',
  },
  {
    name: 'Dr. Laura Berkemeyer',
    role: 'Acting, Psychology & Training',
    bio: 'Doctorate in work and health psychology with over 20 years of improvisational theatre stage experience (including Peng! Impro). Combines applied improvisation and psychology in trainings on error culture, collaboration, and communication, as well as on Science Slam stages.',
    initials: 'LB',
    image: '/images/network/laura.webp',
    imageAlt: 'Portrait of Dr. Laura Berkemeyer',
  },
  {
    name: 'Maria Ullmann',
    role: 'Acting, Theatre Pedagogy & Lecturer',
    bio: 'Social and theatre educator, lecturer, and improv workshop facilitator. Combines acting, applied improvisation, and facilitation across interactive stage formats, workshops, and reflection spaces.',
    initials: 'MU',
    image: '/images/network/maria.webp',
    imageAlt: 'Portrait of Maria Ullmann',
  },
  {
    name: 'Prof. Dr. Ralf Wetzel',
    role: 'Organizational Sociology, Acting & Facilitation',
    bio: 'Organizational sociologist (PhD), Professor of Organization and Applied Arts at Vlerick Business School (Belgium), co-founder of the Institute of Performative Inquiry, and trained physical theatre and improv actor. Led the AI Theatre show for ESSEC (as part of the Executive BrAIn Seminar).',
    initials: 'RW',
    image: '/images/network/ralf.webp',
    imageAlt: 'Portrait of Prof. Dr. Ralf Wetzel',
  },
  {
    name: 'Marek Herz',
    role: 'Live Music & Composition',
    bio: 'Trained jazz guitarist (Mainz University of Music), composer for film and television, and lecturer. Shapes the improvised live music at AI Theatre in real-time dialogue between human performers and live AI.',
    initials: 'MH',
    image: '/images/network/marek.webp',
    imageAlt: 'Portrait of Marek Herz',
  },
  {
    name: 'David Zöllner',
    role: 'Acting, Business Improvisation & Consulting',
    bio: 'Improv actor, applied business improvisation trainer, and consultant for teams and organizational change. Co-founder of “Impro Brussels” with international stage and facilitation experience.',
    initials: 'DZ',
    image: '/images/network/david.webp',
    imageAlt: 'Portrait of David Zöllner',
  },
  {
    name: 'Dr. Roland Lentz',
    role: 'Curation, Moderation & Kultur einer Digitalstadt e.V.',
    bio: 'Biologist and ecotoxicologist (PhD), innovation and cultural manager, coach, and moderator (including many years heading Innovation & Sustainability at IHK Darmstadt). At Kultur einer Digitalstadt e.V., he leads and curates the “Poetry of Data” series and co-curates the joint AI stage formats with AI Theatre.',
    initials: 'RL',
    image: '/images/network/roland.webp',
    imageAlt: 'Portrait of Dr. Roland Lentz (Photo: Klaus Mai)',
    photoCredit: 'Klaus Mai',
  },
];

export function getNetworkMembers(lang: Lang = 'de'): NetworkMember[] {
  return lang === 'en' ? membersEn : membersDe;
}

export const networkMembers: NetworkMember[] = membersDe;
