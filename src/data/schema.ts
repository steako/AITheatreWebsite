import type { Lang } from './ensemble';
import { getFaqItems } from './faq';
import { getUpcomingEvents } from './events';

const SITE_URL = 'https://ai-theatre.com';
const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const FOUNDER_ID = `${SITE_URL}/#stefan-kollmeier`;
const SERVICE_KEYNOTE_ID = `${SITE_URL}/#service-keynote`;
const SERVICE_LAB_ID = `${SITE_URL}/#service-leadership-lab`;
const SERVICE_PUBLIC_ID = `${SITE_URL}/#service-public-shows`;

export function buildHomeSchema(lang: Lang = 'de'): Record<string, unknown> {
  const isEn = lang === 'en';
  const pageUrl = isEn ? `${SITE_URL}/en/` : `${SITE_URL}/`;
  const faqItems = getFaqItems(lang);
  const nextEvent = getUpcomingEvents(lang)[0];

  const graph: Record<string, unknown>[] = [
    {
      '@type': ['Organization', 'PerformingGroup'],
      '@id': ORG_ID,
      name: 'AI Theatre',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/images/ai-theatre-logo.jpg`,
      image: `${SITE_URL}/images/ai-theatre-logo.jpg`,
      foundingDate: '2023',
      founder: { '@id': FOUNDER_ID },
      email: 'kontakt@ai-theatre.com',
      telephone: '+49 1590 4144785',
      sameAs: [
        'https://www.linkedin.com/company/ai-theatre',
        'https://www.linkedin.com/in/stefan-kollmeier/',
        'https://www.youtube.com/@stefankollmeier3722',
        'https://stefankollmeier.de/',
      ],
      availableLanguage: ['de', 'en'],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Trierer Str. 7c',
        postalCode: '64293',
        addressLocality: 'Darmstadt',
        addressCountry: 'DE',
      },
      areaServed: [
        { '@type': 'Country', name: 'Deutschland' },
        { '@type': 'Country', name: 'Österreich' },
        { '@type': 'Country', name: 'Schweiz' },
        { '@type': 'Place', name: 'DACH' },
        { '@type': 'Place', name: 'Europe' },
      ],
      description: isEn
        ? 'Based in Darmstadt/Frankfurt, Germany, AI Theatre combines professional live improvisational theatre with a custom Multi-Speaker AI Stage Agent since 2023. Interactive AI keynotes, AI Leadership Labs (with or without a stage), and theatrical Turing tests for companies, business schools, festivals, and cultural venues across DACH and Europe.'
        : 'AI Theatre aus Darmstadt/Frankfurt verbindet seit 2023 professionelles Live-Improvisationstheater mit einem eigens entwickelten Multi-Speaker AI Stage Agent. Interaktive KI-Keynotes, Leadership Labs (auch ohne Bühne) und theatrale Turing-Tests für Unternehmen, Hochschulen, Festivals und Kulturhäuser im DACH-Raum und Europa.',
      knowsAbout: isEn
        ? [
            'Interactive AI Theatre',
            'Applied Improvisation',
            'Human-AI Collaboration',
            'Hybrid Leadership & AI-Enabled Team Dynamics',
            'Live Experiments & Stage Moderation',
            'AI Literacy',
            'Automation Bias',
            'Multi-Speaker AI Stage Agent',
            'AI Keynote',
            'AI Leadership Lab',
          ]
        : [
            'Interaktives KI-Theater',
            'Angewandte Improvisation',
            'Mensch-KI-Kollaboration',
            'Hybrid Leadership & KI-gestützte Teamführung',
            'Live-Experimente & Moderation',
            'AI Literacy',
            'Automation Bias',
            'Multi-Speaker AI Stage Agent',
            'KI Keynote',
            'AI Leadership Lab',
          ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: isEn ? 'Formats, Shows & Workshops' : 'Formate, Shows & Workshops',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@id': SERVICE_KEYNOTE_ID } },
          { '@type': 'Offer', itemOffered: { '@id': SERVICE_LAB_ID } },
          { '@type': 'Offer', itemOffered: { '@id': SERVICE_PUBLIC_ID } },
        ],
      },
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: 'AI Theatre',
      inLanguage: ['de', 'en'],
      publisher: { '@id': ORG_ID },
    },
    {
      '@type': 'Person',
      '@id': FOUNDER_ID,
      name: 'Stefan Kollmeier',
      url: 'https://stefankollmeier.de/',
      jobTitle: isEn
        ? 'Founder, Lead, Performer & AI Stage Agent Developer'
        : 'Inhaber, Leitung, Schauspiel & Entwickler des AI Stage Agent',
      worksFor: { '@id': ORG_ID },
      email: 'kontakt@ai-theatre.com',
      sameAs: [
        'https://www.linkedin.com/in/stefan-kollmeier/',
        'https://stefankollmeier.de/',
        'https://www.youtube.com/@stefankollmeier3722',
      ],
      description: isEn
        ? 'Systemic organizational developer, industrial engineer, and leadership trainer — in his primary role, he helps organizations adopt AI effectively, including in product development. Combines over ten years of applied improvisation with business and technology, and founded AI Theatre in 2023.'
        : 'Systemischer Organisationsentwickler, Wirtschaftsingenieur und Führungskräftetrainer — in seinem Hauptjob hilft er Unternehmen dabei, KI u. a. in der Produktentwicklung wirksam einzusetzen. Verbindet seit über zehn Jahren angewandte Improvisation, Wirtschaft und Technologie und gründete 2023 AI Theatre.',
    },
    {
      '@type': 'Service',
      '@id': SERVICE_KEYNOTE_ID,
      name: isEn ? 'Corporate AI Keynote & Live Show' : 'Corporate KI Keynote & Live-Show',
      provider: { '@id': ORG_ID },
      serviceType: isEn
        ? 'Interactive AI Keynote & Stage Show'
        : 'Interaktive KI Keynote & Bühnenshow',
      areaServed: ['DE', 'AT', 'CH', 'EU'],
      availableLanguage: ['de', 'en'],
      description: isEn
        ? 'Interactive 45-minute AI keynote and live show for leadership summits, conferences, and transformation events. The Multi-Speaker AI Stage Agent acts live as a dialogue partner on leadership, decision-making, automation bias, and human-AI collaboration.'
        : 'Interaktive 45-minütige KI-Keynote und Live-Show für Führungskräftetagungen, Konferenzen und Transformations-Events. Der Multi-Speaker AI Stage Agent agiert live als Dialog- und Spielpartner zu Themen wie Führung, Entscheidungsfindung, Automation Bias und Human-AI Collaboration.',
    },
    {
      '@type': 'Service',
      '@id': SERVICE_LAB_ID,
      name: isEn
        ? 'AI Leadership Lab & Workshop (no stage required)'
        : 'AI Leadership Lab & Workshop (ohne Bühne)',
      provider: { '@id': ORG_ID },
      serviceType: isEn
        ? 'Corporate AI Workshop & Executive Lab'
        : 'KI Workshop Unternehmen & Executive Lab',
      areaServed: ['DE', 'AT', 'CH', 'EU'],
      availableLanguage: ['de', 'en'],
      description: isEn
        ? 'Hands-on AI Leadership Lab and executive workshop without a stage directly in your seminar room. Leaders and teams test real use cases, dilemmas, and hybrid collaboration in live dialogue with the customized AI Stage Agent, including moderated reflection and AI literacy exercises.'
        : 'Praxisnahes AI Leadership Lab und Executive-Workshop ohne Bühne direkt im Seminarraum. Führungskräfte und Teams erproben eigene Use Cases, Dilemmata und hybride Zusammenarbeit im Echtzeit-Dialog mit dem individuell konfigurierten AI Stage Agent inklusive moderierter Reflexion und AI-Literacy-Übungen.',
    },
    {
      '@type': 'Service',
      '@id': SERVICE_PUBLIC_ID,
      name: isEn
        ? 'Public Shows, Festivals & Science Turing Tests'
        : 'Öffentliche Shows, Festivals & Wissenschafts-Turing-Tests',
      provider: { '@id': ORG_ID },
      serviceType: isEn
        ? 'Interactive AI Show & Theatrical Turing Tests'
        : 'Interaktive KI Show & Theatrale Turing-Tests',
      areaServed: ['DE', 'AT', 'CH', 'EU'],
      availableLanguage: ['de', 'en'],
      description: isEn
        ? 'Full-length theatrical Turing tests and festival performances for theatres, cultural venues, universities, and science institutions — including audience Q&A with guest experts from research and ethics.'
        : 'Abendfüllende theatrale Turing-Tests und Festival-Gastspiele für Theaterbühnen, Kulturhäuser, Hochschulen und Wissenschaftseinrichtungen — inklusive Publikumsdiskussion mit Gast-Expert:innen aus Forschung und Ethik.',
    },
    ...(nextEvent
      ? [
          {
            '@type': 'Event',
            '@id': `${SITE_URL}/#event-${nextEvent.id}`,
            name: nextEvent.title,
            inLanguage: 'de',
            startDate: nextEvent.isoStartDate ?? '2027-03-18T20:00:00+01:00',
            eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
            eventStatus: 'https://schema.org/EventScheduled',
            location: {
              '@type': 'Place',
              name: nextEvent.venue,
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Sandstraße 10',
                postalCode: '64283',
                addressLocality: nextEvent.city,
                addressCountry: 'DE',
              },
            },
            performer: { '@id': ORG_ID },
            organizer: { '@id': ORG_ID },
            description: isEn
              ? 'Public Turing Test Edition by AI Theatre as part of “Poetry of Data #3: Dance of Data” in cooperation with Kultur einer Digitalstadt e.V. at Theater Moller Haus in Darmstadt (in German).'
              : 'Öffentliche Turing Test Edition von AI Theatre im Rahmen von „Poesie der Daten #3: Tanz der Daten“ in Kooperation mit Kultur einer Digitalstadt e.V. am Theater Moller Haus in Darmstadt.',
            url: `${pageUrl}#termine`,
          },
        ]
      : []),
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      inLanguage: isEn ? 'en' : 'de',
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
