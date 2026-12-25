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
  instagramUrl: 'https://www.instagram.com/mioracafe.pune/',
  instagramHandle: '@mioracafe.pune',
  // Google Maps search link based strictly on the verified address from the café poster
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rajveer+Imperia+Nehru+Nagar+Pimpri+Colony+PCMC',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Rajveer+Imperia,+Nehru+Nagar,+Pimpri+Colony,+PCMC&t=&z=15&ie=UTF8&iwloc=&output=embed',
  heroVideo: '/assets/videos/gi2.mp4',
  liveMenuUrl: 'https://cafe-website-ygkl.onrender.com/#menu',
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

export const MENU_GROUPS = [
  {
    id: 'beverages',
    label: 'Beverages',
    theme: 'light',
    categories: [
      {
        title: 'Classic Beverages',
        items: [
          { name: 'Espresso (Hot)', price: 119 },
          { name: 'Cortado (Hot)', price: 149 },
          { name: 'Americano (Hot)', price: 149 },
          { name: 'Cappuccino (Hot)', price: 179 },
          { name: 'Cafe Latte (Hot)', price: 179 },
          { name: 'Cafe Mocha (Hot)', price: 199 },
          { name: 'Iced Americano', price: 199 },
          { name: 'Iced Latte', price: 229 },
          { name: 'Iced Mocha', price: 249 },
          { name: 'Iced Vietnamese', price: 229 },
          { name: 'Classic Cold Brew', price: 219 },
        ],
      },
      {
        title: 'Signature Beverages',
        items: [
          { name: 'Biscoff Latte (Hot)', price: 299 },
          { name: 'Chocolate Caramel Latte (Hot)', price: 299 },
          { name: 'Tiramisu Latte (Hot)', price: 299 },
          { name: 'Brown Spice Latte (Hot)', price: 299 },
          { name: 'Vietnamese Shakerato (Cold)', price: 299 },
          { name: 'Butter Beer (Cold)', price: 249 },
          { name: 'Espresso Tonic (Cold)', price: 249 },
          { name: 'Strawberry Lime Cold Brew (Cold)', price: 299 },
          { name: 'Cold Cocoa Bliss (Cold)', price: 349 },
        ],
      },
      {
        title: 'Refresher',
        items: [
          { name: 'Pineapple Chilli', price: 199 },
          { name: 'Mint Mojito', price: 199 },
          { name: 'Jamun Kala Khatta', price: 199 },
          { name: 'Orange Lime Soda', price: 199 },
          { name: 'Lemon Iced Tea', price: 199 },
          { name: 'Peach Iced Tea', price: 199 },
          { name: 'Passion Fruit Iced Tea', price: 199 },
        ],
      },
      {
        title: 'Affogato (Hot & Cold)',
        items: [
          { name: 'Vanilla Affogato', price: 199 },
          { name: 'Pista Affogato', price: 229 },
          { name: 'Hazelnut Affogato', price: 249 },
        ],
      },
      {
        title: 'Hot Chocolate',
        items: [
          { name: 'Classic Hot Chocolate', price: 249 },
          { name: 'Cardamom Hot Chocolate', price: 269 },
          { name: 'Cream Hot Chocolate', price: 249 },
          { name: 'Oreo Hot Chocolate', price: 269 },
        ],
      },
    ],
  },
  {
    id: 'cold-specialty',
    label: 'Cold Speciality',
    theme: 'dark',
    categories: [
      {
        title: 'Cloud Beverages (Cold)',
        items: [
          { name: 'Mont Blanc', price: 349 },
          { name: 'Tiramisu Cloud', price: 349 },
          { name: 'Jamun Cloud', price: 349 },
          { name: 'Matcha Cloud', price: 349 },
          { name: 'Ube Cloud', price: 349 },
        ],
      },
      {
        title: 'Frappe (Cold)',
        items: [
          { name: 'Classic Cold Coffee', price: 199 },
          { name: 'Caramel Frappe', price: 229 },
          { name: 'Cookies Crumb Frappe', price: 229 },
          { name: 'Chocolate Frappe', price: 249 },
          { name: 'Biscoff Frappe', price: 249 },
          { name: 'Hazelnut Frappe', price: 229 },
        ],
      },
      {
        title: 'Ube & Matcha (Cold)',
        items: [
          { name: 'Iced Matcha Latte', price: 349 },
          { name: 'Strawberry Matcha', price: 349 },
          { name: 'Mix Berry Matcha', price: 349 },
          { name: 'Ube Iced', price: 299 },
          { name: 'Berry Iced Ube', price: 349 },
          { name: 'Vanilla Bean Matcha', price: 349 },
        ],
      },
      {
        title: 'Milkshake (Cold)',
        items: [
          { name: 'Chocolate Brownie Shake', price: 219 },
          { name: 'Strawberry Shake', price: 219 },
          { name: 'Oreo Shake', price: 219 },
          { name: 'Mixberry Shake', price: 219 },
        ],
      },
    ],
  },
  {
    id: 'small-plates',
    label: 'Starters & Healthy',
    theme: 'light',
    categories: [
      {
        title: 'Starters',
        items: [
          { name: 'Mexican Loaded Fries', price: 210 },
          { name: 'Plain Fries', price: 199 },
          { name: 'Peri Peri Fries', price: 239 },
          { name: 'Onion Rings', price: 210 },
          { name: 'Cajun Potato Wedges', price: 210 },
          { name: 'Crispy Veg Fingers', price: 319 },
          { name: 'Avocado Toast', price: 319 },
          { name: 'Loaded Nachos', price: 279 },
          { name: 'Nachos with Dip', price: 229 },
          { name: 'Chilli Cheese Toast', price: 199 },
          { name: 'Jalapeno Cheese Balls', price: 279 },
          { name: 'Garlic Bread', price: 249 },
        ],
      },
      {
        title: 'Egg Special',
        eggCategory: true,
        items: [
          { name: 'Cheesy Egg Croissant', price: 230, egg: true },
          { name: 'Spinach Baked Eggs', price: 275, egg: true },
          { name: 'Mushroom & Cheese Egg Toast', price: 225, egg: true },
          { name: 'Spinach Cheese Omelette', price: 195, egg: true },
          { name: 'Creamy French Scrambled Egg', price: 220, egg: true },
          { name: 'Avocado Egg Toast', price: 310, egg: true },
          { name: 'Caramelised Onion Egg Toast', price: 210, egg: true },
        ],
      },
      {
        title: 'Fresh & Healthy Salads',
        items: [
          { name: 'Caesar Salad', note: 'with an egg option', price: 255 },
          { name: 'Corn & Edamame Salad', price: 255 },
          { name: 'Quinoa Avocado Salad', price: 340 },
          { name: 'Watermelon Feta Salad', price: 255 },
          { name: 'Rainbow Veggie Salad', price: 220 },
        ],
      },
    ],
  },
  {
    id: 'handhelds-bowls',
    label: 'Bowls & Handhelds',
    theme: 'dark',
    categories: [
      {
        title: 'Quesadillas',
        items: [
          { name: 'Mexican Cheese', price: 225 },
          { name: 'Smoky Paneer', price: 255 },
          { name: 'Spinach & Corn', price: 215 },
        ],
      },
      {
        title: 'Rice Bowls / Healthy',
        items: [
          { name: 'Rajma Rice Bowl', price: 185 },
          { name: 'Chole Rice Bowl', price: 195 },
          { name: 'Paneer Rice Bowl', price: 255 },
          { name: 'Crispy Tofu Rice Bowl', price: 240 },
          { name: 'Chipotle Veggie Rice Bowl', price: 225 },
          { name: 'Falafel & Hummus Bowl', price: 265 },
        ],
      },
      {
        title: 'Sandwiches',
        items: [
          { name: 'Garden Fresh Panini', price: 195 },
          { name: 'Creamy Soya Chaap Sandwich', price: 225 },
          { name: 'Pesto Paneer Sandwich', price: 259 },
          { name: 'Chipotle Cottage Cheese Sandwich', price: 255 },
          { name: 'Spinach Corn Delight', price: 210 },
          { name: 'Mediterranean Veg Sandwich', note: 'with an egg option', price: 220 },
          { name: 'Croissant Veg Sandwich', price: 279 },
        ],
      },
      {
        title: 'Burgers',
        items: [
          { name: 'Mexican Fiesta Burger', price: 225 },
          { name: 'Crispy Paneer Burger', price: 255 },
          { name: 'Classic Aloo Burger', price: 199 },
          { name: 'Classic Egg & Cheese Burger', price: 199, egg: true },
        ],
      },
      {
        title: 'Wraps & Rolls',
        items: [
          { name: 'Crispy Falafel Wrap', price: 199 },
          { name: 'Crunchy Corn & Cheese Wrap', price: 180 },
          { name: 'Hummus Falafel Wrap', price: 225 },
          { name: 'Soya Chaap Roll', price: 225 },
          { name: 'Masala Egg Roll', price: 169, egg: true },
        ],
      },
    ],
  },
  {
    id: 'mains',
    label: 'Pizza, Pasta & More',
    theme: 'light',
    categories: [
      {
        title: 'Pizza',
        items: [
          { name: 'Classic Margherita Pizza', price: 225 },
          { name: 'Farmhouse Pizza', price: 299 },
          { name: 'Pesto Garden Pizza', price: 285 },
          { name: 'Spinach & Feta Pizza', price: 299 },
          { name: 'Corn & Jalapeno Pizza', price: 240 },
          { name: 'Tandoori Paneer Pizza', price: 299 },
        ],
      },
      {
        title: 'Maggi',
        items: [
          { name: 'Plain Maggi', price: 109 },
          { name: 'Masala Maggi', price: 129 },
          { name: 'Cheese Maggi', price: 149 },
          { name: 'Chilli Garlic Maggi', price: 139 },
          { name: 'Egg Bhurji Maggi', price: 149, egg: true },
        ],
      },
      {
        title: 'Pasta',
        items: [
          { name: 'Aglio e Olio', price: 345 },
          { name: 'Mac & Cheese', price: 399 },
          { name: 'Classic Pesto Pasta', price: 390 },
          { name: 'Alfredo Pasta', price: 345 },
          { name: 'Tomato Basil Pasta', price: 325 },
          { name: 'Creamy Mushroom Pasta', price: 279 },
          { name: 'Pink Sauce Pasta', price: 249 },
        ],
      },
      {
        title: 'Tacos / Bao',
        items: [
          { name: 'Creamy Chaap Tacos', price: 249 },
          { name: 'Mexican Beans Tacos', price: 199 },
          { name: 'Creamy Chaap Bao', price: 255 },
          { name: 'Mushroom Bao', price: 249 },
        ],
      },
    ],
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
