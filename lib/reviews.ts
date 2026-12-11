export type Review = { quote: string; name: string; service: string; date: string; initials: string; url: string; rating: number };

const TP = 'https://www.trustpilot.com/review/webdesignspectrum.com?stars=5';

/** Verified Trustpilot reviews shown in the Reviews section. */
export const REVIEWS: Review[] = [
  { quote: 'He delivered exactly what I wanted and more.', name: 'Kevin S.', service: 'Logo, website & business cards', date: 'Mar 2025', initials: 'KS', url: TP, rating: 5 },
  { quote: 'A lot better than the first time. Site looks great.', name: 'Dawn A.', service: 'Website design', date: 'Sep 2026', initials: 'DA', url: TP, rating: 5 },
  { quote: 'Jack has been top notch on listening to my desires for my company.', name: 'Kurt P.', service: 'Logo & branding', date: 'Mar 2025', initials: 'KP', url: TP, rating: 5 },
];
