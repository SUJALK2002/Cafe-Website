// Central configuration for MIORA CAFE.
// Edit business details, links, and placeholder copy here.

export const CAFE_INFO = {
  name: 'MIORA CAFE',
  shortName: 'MIORA',
  tagline: 'A little escape from the everyday. Come for the flavours, stay for the vibe.',
  address: {
    line1: 'Shop 12 & 13, Rajveer Imperia',
    line2: 'Nehru Nagar, Pimpri Colony, PCMC',
    full: 'Shop 12 & 13, Rajveer Imperia, Nehru Nagar, Pimpri Colony, PCMC',
  },
  hours: {
    days: 'Monday – Sunday',
    time: '11 AM – 11 PM',
  },
  // Editable placeholder — replace with the verified Instagram profile URL when ready
  instagramUrl: 'https://www.instagram.com/',
  instagramHandle: '@mioracafe',
  // Google Maps search link based strictly on the verified address from the café poster
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rajveer+Imperia+Nehru+Nagar+Pimpri+Colony+PCMC',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Rajveer+Imperia,+Nehru+Nagar,+Pimpri+Colony,+PCMC&t=&z=15&ie=UTF8&iwloc=&output=embed',
  heroVideo: '/assets/videos/gi2.mp4',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const ASSETS = {
  interiorMain: '/assets/images/interior-main.jpg',
  interiorLights: '/assets/images/interior-lights.jpg',
  interiorBarStairs: '/assets/images/interior-bar-stairs.jpg',
  pizzaInterior: '/assets/images/pizza-interior.jpg',
  pizzaCloseup: '/assets/images/pizza-closeup.jpg',
  pancakesCloseup: '/assets/images/pancakes-closeup.jpg',
  pancakesEditorial: '/assets/images/pancakes-editorial.jpg',
  outdoorCanopy: '/assets/images/outdoor-canopy-marigold.jpg',
  outdoorSeating: '/assets/images/outdoor-seating.jpg',
  exteriorSignage: '/assets/images/exterior-signage.jpg',
  hoursPoster: '/assets/images/miora-hours-poster.jpg',
};

// Only actual supplied café dishes — no invented items or fabricated prices.
export const SIGNATURE_MENU = [
  {
    id: 'signature-pizza',
    category: 'SAVOURY BITE',
    title: 'Hand-Crafted Cafe Pizza',
    subtitle: 'Served warm on a dark wood platter',
    description:
      'Golden crust topped with melted cheese, sweet corn, jalapeños, crushed chilli flakes, and fresh basil leaves — made to be shared across slow conversations.',
    image: ASSETS.pizzaCloseup,
    secondaryImage: ASSETS.pizzaInterior,
    priceNote: 'Available on the full in-cafe menu',
    featuredTag: 'House Favourite',
  },
  {
    id: 'mixed-berry-pancakes',
    category: 'SWEET INDULGENCE',
    title: 'Mixed Berry Chocolate Pancakes',
    subtitle: 'Rich cocoa stack with fresh berries',
    description:
      'Fluffy chocolate pancake layers finished with glistening dark chocolate drizzle, fresh strawberry, plump blueberries, and a hint of garden mint.',
    image: ASSETS.pancakesCloseup,
    secondaryImage: ASSETS.pancakesEditorial,
    priceNote: 'Available on the full in-cafe menu',
    featuredTag: 'Signature Dessert',
  },
];

// Asymmetric gallery collection using unique, UI-free crops of actual café media
export const GALLERY_ITEMS = [
  {
    id: 'g-interior',
    src: ASSETS.interiorMain,
    alt: 'MIORA CAFE interior featuring warm brick walls, staircase with glass railing, and hanging greenery ring lights',
    caption: 'Warm Brick & Hanging Greenery',
    tag: 'Interior',
    aspect: 'tall',
  },
  {
    id: 'g-pizza-table',
    src: ASSETS.pizzaInterior,
    alt: 'Freshly baked pizza on wooden board with MIORA CAFE staircase and warm wall lighting behind',
    caption: 'Golden Crust, Warm Corners',
    tag: 'Food',
    aspect: 'tall',
  },
  {
    id: 'g-canopy',
    src: ASSETS.outdoorCanopy,
    alt: 'Outdoor seating canopy draped in beige and terracotta fabric with marigold garlands',
    caption: 'Canopy & Marigold Welcome',
    tag: 'Outdoors',
    aspect: 'landscape',
  },
  {
    id: 'g-pancakes-macro',
    src: ASSETS.pancakesCloseup,
    alt: 'Close-up of stacked chocolate pancakes with fresh strawberry, blueberries, and chocolate drizzle',
    caption: 'Mixed Berry Chocolate Stack',
    tag: 'Dessert',
    aspect: 'tall',
  },
  {
    id: 'g-signage',
    src: ASSETS.exteriorSignage,
    alt: 'MIORA CAFE exterior signage beneath striped awning',
    caption: 'MIORA CAFE — Pimpri Colony',
    tag: 'Exterior',
    aspect: 'wide',
  },
  {
    id: 'g-lights',
    src: ASSETS.interiorLights,
    alt: 'Circular LED ring lights wrapped in trailing greenery over sculpted wall',
    caption: 'Glow & Trailing Greens',
    tag: 'Ambience',
    aspect: 'landscape',
  },
  {
    id: 'g-outdoor-seating',
    src: ASSETS.outdoorSeating,
    alt: 'Outdoor courtyard tables with woven rattan chairs, lush plants, and Buddha statue',
    caption: 'The Courtyard Corner',
    tag: 'Outdoors',
    aspect: 'wide',
  },
  {
    id: 'g-bar-stairs',
    src: ASSETS.interiorBarStairs,
    alt: 'Espresso bar counter with yellow coffee machine and brick staircase',
    caption: 'Brew Bar & Stairway',
    tag: 'Interior',
    aspect: 'landscape',
  },
  {
    id: 'g-hours',
    src: ASSETS.hoursPoster,
    alt: 'Official MIORA CAFE opening hours announcement at Rajveer Imperia',
    caption: 'Open Daily, 11 AM – 11 PM',
    tag: 'Visit Us',
    aspect: 'portrait',
  },
];

export const INSTAGRAM_GRID = [
  { src: ASSETS.pancakesEditorial, alt: 'Mixed Berry Pancakes at MIORA CAFE' },
  { src: ASSETS.interiorMain, alt: 'Inside MIORA CAFE' },
  { src: ASSETS.pizzaCloseup, alt: 'Cafe Pizza served warm' },
  { src: ASSETS.outdoorCanopy, alt: 'Outdoor marigold canopy' },
];
