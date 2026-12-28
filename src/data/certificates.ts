
export interface CertificateItem {
  id: string
  title: string
  issuer: string
  date: string
  category: string
  credentialId?: string
  pdf: string
  thumbnail: string
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'javascript-cert',
    title: 'IT Specialist: JavaScript',
    issuer: 'Certiport / Pearson VUE',
    date: '8 July 2026',
    category: 'Programming & Development',
    credentialId: 'wEqeo-48eK',
    pdf: '/documents/certificates/certiport-javascript-2026.pdf',
    thumbnail: '/images/certificates/certiport-javascript-2026.jpg',
  },
  {
    id: 'html-css-cert',
    title: 'IT Specialist: HTML and CSS',
    issuer: 'Certiport / Pearson VUE',
    date: '1 January 2026',
    category: 'Programming & Development',
    credentialId: 'wayGX-FaSY',
    pdf: '/documents/certificates/certiport-html-css-2026.pdf',
    thumbnail: '/images/certificates/certiport-html-css-2026.jpg',
  },
  {
    id: 'html-css-bootcamp',
    title: 'HTML & CSS Bootcamp',
    issuer: 'LetsUpgrade',
    date: '8 February 2026',
    category: 'Programming & Development',
    credentialId: 'LUEHTMLFEB126103',
    pdf: '/documents/certificates/letsupgrade-html-css-bootcamp-2026.pdf',
    thumbnail: '/images/certificates/letsupgrade-html-css-bootcamp-2026.jpg',
  },
  {
    id: 'aws-community',
    title: 'AWS Student Community Day Kolhapur 2026',
    issuer: 'AWS Student Builder Group GCOEK',
    date: '13 November 2026',
    category: 'Cloud & Technology',
    credentialId: 'CERT-AWS-2026-3WXPQ4',
    pdf: '/documents/certificates/aws-scd-kolhapur-2026.pdf',
    thumbnail: '/images/certificates/aws-scd-kolhapur-2026.jpg',
  },
  {
    id: 'wordcamp-kolhapur',
    title: 'WordCamp Kolhapur 2026 – E-commerce Workshop',
    issuer: 'WordCamp Kolhapur',
    date: '31 January 2026',
    category: 'Workshops & Events',
    pdf: '/documents/certificates/wordcamp-kolhapur-2026.pdf',
    thumbnail: '/images/certificates/wordcamp-kolhapur-2026.jpg',
  },
  {
    id: 'sih-2026',
    title: 'Internal Smart India Hackathon 2026',
    issuer: 'D. Y. Patil Agriculture & Technical University',
    date: '11 September 2026',
    category: 'Workshops & Events',
    pdf: '/documents/certificates/sih-inter-college-2026.pdf',
    thumbnail: '/images/certificates/sih-inter-college-2026.jpg',
  },
  {
    id: 'techvision-2026',
    title: 'TECHVISION – SDG Prototype Presentation Competition',
    issuer: 'D.K.T.E., Ichalkaranji (IEEE AESS)',
    date: '17 October 2026',
    category: 'Workshops & Events',
    pdf: '/documents/certificates/techvision-dkte-2026.pdf',
    thumbnail: '/images/certificates/techvision-dkte-2026.jpg',
  },
  {
    id: 'startupx-2026',
    title: 'StartupX Hackathon 2026',
    issuer: 'Gamnexis',
    date: 'September 2026',
    category: 'Workshops & Events',
    pdf: '/documents/certificates/gamnexis-startupx-hackathon-2026.pdf',
    thumbnail: '/images/certificates/gamnexis-startupx-hackathon-2026.jpg',
  },
  {
    id: 'gsa-2025',
    title: 'GSA 2.O Program',
    issuer: 'Google Student Ambassador Program',
    date: '18 December 2025',
    category: 'Other Achievements',
    pdf: '/documents/certificates/gsa-2-0-program-2025.pdf',
    thumbnail: '/images/certificates/gsa-2-0-program-2025.jpg',
  },
]
