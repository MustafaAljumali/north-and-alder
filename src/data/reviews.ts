import { Review } from '../types';

export const reviewsData: Review[] = [
  {
    id: 'rev-1',
    author: 'Marcus & Elena Vance',
    location: 'Austin, TX',
    rating: 5,
    date: 'June 2026',
    serviceCategory: 'Outdoor Living',
    title: 'An absolute masterpiece of craftsmanship and design',
    comment: 'From our initial consultation to the final sweep of our stone patio, NORTH & ALDER set a standard of professionalism we have never experienced with contractors before. The outdoor kitchen and pavilion exceeded every expectation. On-time, transparent, and flawless execution.',
    verifiedHomeowner: true,
    projectSlug: 'hill-country-modern-retreat'
  },
  {
    id: 'rev-2',
    author: 'David & Catherine Hayes',
    location: 'Toronto, ON',
    rating: 5,
    date: 'May 2026',
    serviceCategory: 'Kitchen Remodeling',
    title: 'Respected our 1890s home while bringing modern luxury',
    comment: 'Renovating a heritage home in Rosedale comes with endless potential pitfalls. NORTH & ALDER handled all permitting, structural steel installations, and custom cabinet milling with calm authority. Our new kitchen is breathtaking.',
    verifiedHomeowner: true,
    projectSlug: 'rosedale-whole-home-renovation'
  },
  {
    id: 'rev-3',
    author: 'Graham & Siobhan Miller',
    location: 'Vancouver, BC',
    rating: 5,
    date: 'April 2026',
    serviceCategory: 'Decks & Patios',
    title: 'Cliffside deck engineering at its finest',
    comment: 'Building on a steep West Vancouver slope required serious engineering expertise. The timber frame deck and frameless glass railings look like they belong in an architectural magazine. Clean site every single evening.',
    verifiedHomeowner: true,
    projectSlug: 'west-coast-contemporary'
  },
  {
    id: 'rev-4',
    author: 'Robert & Hannah Sterling',
    location: 'Calgary, AB',
    rating: 5,
    date: 'March 2026',
    serviceCategory: 'Bathroom Renovation',
    title: 'Transformed a dated bath into a true spa sanctuary',
    comment: 'The radiant heated floors, zero-entry curbless shower, and custom walnut vanity make our master bath feel like a 5-star hotel in Banff. The project manager communicated daily via photo updates.',
    verifiedHomeowner: true,
    projectSlug: 'elbow-valley-estate'
  },
  {
    id: 'rev-5',
    author: 'Craig & Laura Bennett',
    location: 'Georgetown, TX',
    rating: 5,
    date: 'February 2026',
    serviceCategory: 'Exterior Renovation',
    title: 'Complete exterior facelift delivered on budget',
    comment: 'The James Hardie board-and-batten siding and cedar timber portico transformed our home’s street presence completely. The quote was accurate to the penny, and the crew was polite and skilled.',
    verifiedHomeowner: true,
    projectSlug: 'georgetown-farmhouse-facade'
  },
  {
    id: 'rev-6',
    author: 'Jason & Pamela Ross',
    location: 'Cedar Park, TX',
    rating: 5,
    date: 'January 2026',
    serviceCategory: 'Basement Remodeling',
    title: 'Acoustic cinema & wine cellar completed ahead of schedule',
    comment: 'Subterranean spaces are tricky with humidity and acoustic echo. NORTH & ALDER engineered perfect insulation, lighting, and custom cabinetry. Our home value increased substantially.',
    verifiedHomeowner: true,
    projectSlug: 'cedar-park-subterranean-lounge'
  }
];

export const reviewStats = {
  averageRating: 4.9,
  totalReviews: 540,
  fiveStarPercentage: 98,
  onTimeCompletionRate: 99.2,
  fixedPriceGuarantee: '100% Guaranteed',
};
