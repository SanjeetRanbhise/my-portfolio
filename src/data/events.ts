
export interface PortfolioEvent {
  id: string
  index: string
  title: string
  category: string
  dateLabel?: string
  location: string
  organizer?: string
  summary: string
  linkedinUrl?: string
  photos: {
    src: string
    alt: string
  }[]
}

export const EVENTS: PortfolioEvent[] = [
  {
    id: 'wordcamp-kolhapur',
    index: '01',
    title: 'WordCamp Kolhapur 2026',
    category: 'WordPress Developer Community',
    dateLabel: '31 January 2026',
    location: 'Kolhapur, Maharashtra, India',
    summary:
      'Participated in WordCamp Kolhapur, engaging with the WordPress community through technical seminars and a hands-on workshop focused on WordPress and E-commerce.',
    linkedinUrl: 'https://lnkd.in/p/dmP339Mv',
    photos: [
      {
        src: '/images/events/wordcamp-kolhapur/wordcamp-kolhapur-01.jpg',
        alt: 'WordCamp Kolhapur 2026 event photograph',
      },
      {
        src: '/images/events/wordcamp-kolhapur/wordcamp-kolhapur-02.jpg',
        alt: 'WordCamp Kolhapur 2026 event photograph',
      },
      {
        src: '/images/events/wordcamp-kolhapur/wordcamp-kolhapur-03.jpeg',
        alt: 'WordCamp Kolhapur 2026 community group photograph',
      },
    ],
  },
  {
    id: 'wordcamp-asia',
    index: '02',
    title: 'WordCamp Asia 2026',
    category: 'International WordPress Conference',
    dateLabel: '2026',
    location: 'Jio World Convention Centre, Mumbai',
    summary:
      'Attended WordCamp Asia, participating in Contributor Day and conference activities while engaging with the wider WordPress and open-source community.',
    linkedinUrl: 'https://lnkd.in/p/dij3xjzW',
    photos: [
      {
        src: '/images/events/wordcamp-asia/wordcamp-asia-01.jpg',
        alt: 'WordCamp Asia 2026 event photograph',
      },
      {
        src: '/images/events/wordcamp-asia/wordcamp-asia-02.jpg',
        alt: 'WordCamp Asia 2026 event photograph',
      },
      {
        src: '/images/events/wordcamp-asia/wordcamp-asia-03.jpg',
        alt: 'WordCamp Asia 2026 event photograph',
      },
      {
        src: '/images/events/wordcamp-asia/wordcamp-asia-04.jpg',
        alt: 'WordCamp Asia 2026 event photograph',
      },
      {
        src: '/images/events/wordcamp-asia/wordcamp-asia-swag.jpg',
        alt: 'WordCamp Asia 2026 attendee badge and event swag',
      },
    ],
  },
  {
    id: 'aws-scd-pune',
    index: '03',
    title: 'AWS Student Community Day – Pune',
    category: 'Cloud Computing / Developer Community',
    location: 'Pune, Maharashtra, India',
    organizer: 'AWS Student Builder Group, PICT, Pune',
    summary:
      'Attended AWS Student Community Day in Pune, exploring cloud computing concepts and engaging with the AWS student developer ecosystem.',
    linkedinUrl: 'https://lnkd.in/p/dz_KYDY3',
    photos: [
      {
        src: '/images/events/aws-scd-pune/aws-scd-pune-badge.jpg',
        alt: 'AWS Student Community Day Pune attendee badge',
      },
      {
        src: '/images/events/aws-scd-pune/aws-scd-pune-stage.jpg',
        alt: 'AWS Student Community Day Pune stage',
      },
    ],
  },
  {
    id: 'aws-scd-kolhapur',
    index: '04',
    title: 'AWS Student Community Day – Kolhapur',
    category: 'Cloud Computing / Developer Community',
    dateLabel: '1 November 2026',
    location: 'Kolhapur, Maharashtra, India',
    organizer:
      'AWS Student Builder Group, Government College of Engineering, Kolhapur',
    summary:
      'Participated in AWS Student Community Day in Kolhapur, connecting with the student developer community around AWS and cloud computing.',
    linkedinUrl: 'https://lnkd.in/p/dnvy8TS9',
    photos: [
      {
        src: '/images/events/aws-scd-kolhapur/aws-scd-kolhapur-group.jpg',
        alt: 'AWS Student Community Day Kolhapur group photograph',
      },
      {
        src: '/images/events/aws-scd-kolhapur/aws-scd-kolhapur-selfie.jpg',
        alt: 'AWS Student Community Day Kolhapur event photograph',
      },
      {
        src: '/images/events/aws-scd-kolhapur/aws-scd-kolhapur-swag.jpg',
        alt: 'AWS Student Community Day Kolhapur event swag',
      },
    ],
  },
  {
    id: 'sih-inter-college',
    index: '05',
    title: 'Internal Smart India Hackathon 2026',
    category: 'Innovation / Inter-college Hackathon',
    dateLabel: '11 September 2026',
    location:
      'D. Y. Patil Agriculture & Technical University, Talsande, Kolhapur',
    summary:
      'Participated in the Internal Smart India Hackathon 2026, an inter-college innovation event hosted at DYP-ATU.',
    photos: [
      {
        src: '/images/events/sih-inter-college/sih-inter-college-pitch.jpg',
        alt: 'Internal Smart India Hackathon presentation',
      },
      {
        src: '/images/events/sih-inter-college/sih-inter-college-team.jpg',
        alt: 'Internal Smart India Hackathon event photograph',
      },
    ],
  },
  {
    id: 'techvision-2026',
    index: '06',
    title: 'TECHVISION 2026 – SDG Prototype Presentation',
    category: 'Innovation / Prototype Competition',
    dateLabel: '17 October 2026',
    location: 'D.K.T.E., Ichalkaranji, Maharashtra',
    summary:
      'Participated in the SDG Prototype Presentation Competition at TECHVISION 2026, presenting CiviSense, a civic technology solution involving data-driven sanitation risk prediction.',
    linkedinUrl: 'https://lnkd.in/p/d2CS5TZp',
    photos: [],
  },
]
