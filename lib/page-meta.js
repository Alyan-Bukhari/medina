/**
 * Approved meta titles and descriptions, keyed by canonical path.
 * Source: "Updated Meta Titles and Meta descriptions" PDF (Alyan, 2026-12-19).
 * Applied at build time by lib/site-build.js, so these win over page defaults.
 */
export const PAGE_META = {
  '/': {
    title: 'Madina Developers | Real Estate Developers in Lahore',
    description: 'Explore Madina Developers, a Lahore real estate developer offering residential apartments, commercial spaces and property projects across the city.'
  },
  '/blogs/': {
    title: 'Lahore Real Estate Blog | Property Guides & Tips',
    description: 'Read Lahore real estate guides from Madina Developers on property buying, investment considerations, project comparisons and practical tips for buyers.'
  },
  '/blogs/best-areas-to-invest-in-property-in-lahore-2027/': {
    title: 'Best Areas to Invest in Property in Lahore in 2027 | Madina Developers',
    description: 'Compare 7 areas for property investment in Lahore in 2027: Bahria Orchard, Bahria Town, DHA, Gulberg, Lake City, LDA City and Raiwind Road.'
  },
  '/blogs/madina-mall-residency-lahore/': {
    title: 'Madina Mall & Residency Lahore: Location, Prices & Payment Plan | Madina Developers',
    description: 'Madina Mall & Residency Lahore guide: location in Bahria Orchard, studio to 3-bed apartments, commercial shops, prices and the 36-month payment plan.'
  },
  '/projects/': {
    title: 'Property Projects in Lahore | Madina Developers',
    description: 'Explore property projects in Lahore by Madina Developers, including residential apartments, commercial shops and mixed-use developments.'
  },
  '/about-us/': {
    title: 'About Madina Developers | Lahore Real Estate',
    description: 'Learn about Madina Developers, a Lahore real estate company focused on residential apartments, commercial properties and mixed-use developments.'
  },
  '/contact-us/': {
    title: 'Contact Madina Developers | Lahore Property Sales',
    description: 'Contact Madina Developers in Lahore for project details, prices, payment plans, booking information and site visits. Speak with our sales team today.'
  },
  '/virtual-tour/': {
    title: 'Take a Virtual Tour | Madina Developers',
    description: 'Take 360° virtual tours of Madina Developers apartments in Lahore. Walk through studio, one-bed and two-bed homes at Madina Heights 4 from your phone.'
  },
  '/3d-models/': {
    title: 'View 3D Models | Madina Developers',
    description: 'View interactive 3D models of Madina Developers apartment layouts in Lahore. Rotate and zoom each home to compare rooms before your site visit.'
  },
  '/projects/madina-heights/': {
    title: 'Madina Heights Lahore | Apartments & Shops',
    description: 'Explore Madina Heights projects in Lahore, featuring residential apartments and commercial shops. View locations, project details and available options.'
  },
  '/projects/la-monte-vista/': {
    title: 'La Monte Vista Lahore | Apartments & Shops',
    description: 'Discover La Monte Vista by Madina Developers in Bahria Town, Lahore. Explore this completed residential and commercial project and its location.'
  },
  '/projects/madina-heights-1/': {
    title: 'Madina Heights 1 Lahore | Canal Bank Road',
    description: 'Discover Madina Heights 1 on Main Canal Bank Road, Lahore. Explore this completed apartment and commercial project and view its location.'
  },
  '/projects/madina-heights-2/': {
    title: 'Madina Heights 2 Lahore | Sector C',
    description: 'Explore Madina Heights 2 in Sector C, Lahore, a completed development featuring apartments and commercial halls. View its location and details.'
  },
  '/projects/madina-heights-3/': {
    title: 'Madina Heights 3 Lahore | Safari Villas',
    description: 'Explore Madina Heights 3 in Umer Block, Safari Villas, Lahore. Discover this completed residential and commercial project.'
  },
  '/projects/madina-heights-4/': {
    title: 'Madina Heights 4 Lahore | Apartments & Shops',
    description: 'Discover Madina Heights 4 in Safari Villas, Lahore, featuring residential apartments and commercial shops. View project details and location.'
  },
  '/projects/madina-heights-5/': {
    title: 'Madina Heights 5 Lahore | Apartments & Shops',
    description: 'Explore Madina Heights 5 in Bahria Town, Lahore, featuring residential apartments and commercial shops. View project details and location.'
  },
  '/projects/madina-silver-heights/': {
    title: 'Madina Silver Heights Lahore | Bahria Town',
    description: 'Explore Madina Silver Heights in Bahria Town, Lahore, a completed mixed-use development. View apartment details and project location.'
  },
  '/projects/madina-homes/': {
    title: 'Madina Homes Lahore | 3-Bed Villas in Mariam Town',
    description: 'Discover Madina Homes in Mariam Town, Lahore, a gated community of three-bedroom villas. Explore home features, project details, and location.'
  },
  '/projects/madina-mall-residency/': {
    title: 'Madina Mall & Residency | Bahria Orchard Lahore',
    description: 'Explore Madina Mall & Residency in Bahria Orchard, Lahore, with studio to three-bedroom homes and retail spaces. View options and 36-month payment plans.'
  }
};

export const metaFor = (path, fallback) => ({ ...fallback, ...(PAGE_META[path] || {}) });
