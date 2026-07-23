import { ServiceItem, GalleryItem, CustomerReview, FAQItem, AddOnOption } from '../types';

export const HERO_IMAGE = '/src/assets/images/vepoclean_hero_1784771113695.jpg';
export const TEAM_IMAGE = '/src/assets/images/vepoclean_team_1784771124245.jpg';
export const KITCHEN_IMAGE = '/src/assets/images/vepoclean_kitchen_1784771134398.jpg';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'deep-cleaning',
    title: 'Deep Cleaning',
    shortDescription: 'Comprehensive, intensive top-to-bottom scrub and sanitation for your entire residence.',
    fullDescription: 'Our signature Deep Cleaning service reaches every hidden corner of your home. Perfect for spring cleaning, preparing for guests, or giving your apartment a complete fresh start.',
    iconName: 'Sparkles',
    imageUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800',
    startingPrice: 189,
    estimatedHours: '3.5 - 5 hrs',
    popular: true,
    features: [
      'Detail scrubbing of baseboards & door frames',
      'Deep kitchen appliance exterior & interior wipe down',
      'Tile grout scrubbing & glass shower descaling',
      'Thorough high-dusting of light fixtures & ceiling fans',
      'Disinfection of high-touch handles & switches'
    ],
    checklist: [
      'Wipe inside oven and microwave exterior',
      'Scrub tile grout in bathrooms',
      'Vacuum and wash all reachable baseboards',
      'Hand-wipe cabinet exteriors and handles',
      'Dust window sills, blinds, and door trim',
      'Sanitize all countertops, sinks, and backsplashes'
    ]
  },
  {
    id: 'housekeeping',
    title: 'Regular Housekeeping',
    shortDescription: 'Consistent weekly or bi-weekly maintenance cleaning to keep your home pristine effortlessly.',
    fullDescription: 'Enjoy a continuously spotless home without lifting a finger. Our reliable housekeepers follow a meticulous checklist customized to your personal preferences.',
    iconName: 'Home',
    imageUrl: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=800',
    startingPrice: 119,
    estimatedHours: '2 - 3 hrs',
    popular: true,
    features: [
      'Dusting all open surfaces & furniture',
      'Vacuuming rugs & mopping all hardwood floors',
      'Making beds & changing linen (upon request)',
      'Bathroom sanitation & mirror polishing',
      'Kitchen sink sanitation & trash removal'
    ],
    checklist: [
      'Dust picture frames, lamps, and shelving',
      'Vacuum all carpets and rugs thoroughly',
      'Mop hard surface floors with non-toxic cleaner',
      'Clean and sanitize toilets, tubs, and showers',
      'Empty all wastebaskets and replace liners'
    ]
  },
  {
    id: 'move-in-cleaning',
    title: 'Move-In Cleaning',
    shortDescription: 'Ensure your brand new Manhattan apartment is disinfected and sparkling before unpacking.',
    fullDescription: 'Moving into a new place should be exciting, not tiring. We deep scrub inside all drawers, cabinets, closets, and appliances so you move into a 100% sanitized home.',
    iconName: 'KeyRound',
    imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=800',
    startingPrice: 229,
    estimatedHours: '4 - 6 hrs',
    features: [
      'Interior cleaning of all empty cabinets & closets',
      'In-depth refrigerator and oven sanitation',
      'Full floor vacuuming & chemical-free steam mopping',
      'Sanitation of all bath fixtures & toilet handles',
      'Disinfection of heating vents & outlet covers'
    ],
    checklist: [
      'Vacuum and wipe inside empty kitchen drawers',
      'Disinfect all closet shelves and hanging rods',
      'Scrub bathroom tub, tiles, and vanities',
      'Clean glass windows, tracks, and frames inside',
      'Polish stainless steel appliances'
    ]
  },
  {
    id: 'move-out-cleaning',
    title: 'Move-Out Cleaning',
    shortDescription: 'Security-deposit guarantee cleaning that passes strict landlord inspection standards.',
    fullDescription: 'Maximize your deposit refund with our landlord-approved move-out cleaning service. We cover every detail required by NYC property managers.',
    iconName: 'LogOut',
    imageUrl: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&q=80&w=800',
    startingPrice: 229,
    estimatedHours: '4 - 6 hrs',
    features: [
      'Deposit refund guarantee standard',
      'Deep oven, stove, and hood grease removal',
      'Refrigerator defrost & interior scrubbing',
      'Wall spot cleaning & scuff mark removal',
      'Detailed window sill & radiator cleaning'
    ],
    checklist: [
      'Degrease range hood and stove top',
      'Clean interior fridge, freezer, and oven',
      'Wipe down all interior doors and light switches',
      'Scrub tub, tile grout, and shower door glass',
      'Mop and polish all floor surfaces'
    ]
  },
  {
    id: 'post-construction',
    title: 'Post-Construction Cleaning',
    shortDescription: 'Eliminate fine drywall dust, paint splatter, and construction debris after renovation.',
    fullDescription: 'Renovating your NYC apartment creates stubborn airborne dust. Our post-construction specialists use HEPA filtration vacuums and microfiber techniques to restore air purity.',
    iconName: 'HardHat',
    imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800',
    startingPrice: 279,
    estimatedHours: '5 - 8 hrs',
    features: [
      'HEPA filter vacuuming for fine silica dust',
      'Removal of paint spots, adhesive & tape residue',
      'Multi-pass wiping of walls, trim, and vents',
      'High-reach fixture & ceiling dust extraction',
      'Full window track & glass detail cleaning'
    ],
    checklist: [
      'Vacuum all surfaces with industrial HEPA units',
      'Wipe down drywall dust from doors and trims',
      'Detail polish all new hardware and fixtures',
      'Clean interior glass, mirrors, and shower enclosures',
      'Mop hard floors multiple times until residue-free'
    ]
  },
  {
    id: 'carpet-cleaning',
    title: 'Carpet & Rug Cleaning',
    shortDescription: 'Hot water extraction steam cleaning to eliminate deep stains, allergens, and odors.',
    fullDescription: 'Revitalize carpets, runners, and area rugs. Our non-toxic steam process lifts trapped dirt, pet dander, and stubborn spots while drying fast.',
    iconName: 'Layers',
    imageUrl: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&q=80&w=800',
    startingPrice: 149,
    estimatedHours: '2 - 3 hrs',
    features: [
      'Professional hot water extraction technology',
      'Eco-friendly stain pretreatments',
      'Pet odor & allergen neutralizing wash',
      'Fast 3-4 hour drying formula',
      'Protective fiber shield application available'
    ],
    checklist: [
      'Pre-inspection & high-power dry vacuuming',
      'Targeted stain pre-treatment for tough spots',
      'Deep steam extraction cleaning',
      'Grooming carpet fibers for fast drying',
      'Final deodorization & fiber protection'
    ]
  },
  {
    id: 'apartment-cleaning',
    title: 'Apartment Cleaning',
    shortDescription: 'Tailored residential cleaning for NYC studios, 1-bedrooms, luxury high-rises, and lofts.',
    fullDescription: 'Designed specifically for urban apartment living in Manhattan. We handle tight spaces, luxury surfaces, and building access logistics effortlessly.',
    iconName: 'Building2',
    imageUrl: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=800',
    startingPrice: 129,
    estimatedHours: '2.5 - 3.5 hrs',
    popular: true,
    features: [
      'Coordinated Doorman / Key pickup service',
      'Specialized care for hardwood & stone surfaces',
      'Compact space efficiency cleaning techniques',
      'Eco-friendly low-fragrance options',
      'Pet-friendly cleaning products'
    ],
    checklist: [
      'Dust all shelving, media console, and tables',
      'Clean kitchen countertops and cabinet fronts',
      'Sanitize bathroom sink, toilet, tub, and tile',
      'Vacuum sofa cushions and rugs',
      'Empty all recycling and trash'
    ]
  },
  {
    id: 'office-cleaning',
    title: 'Office & Commercial',
    shortDescription: 'Professional commercial cleaning for boutiques, medical offices, and corporate suites.',
    fullDescription: 'Keep your Manhattan workspace healthy, organized, and impressive for clients. Flexible after-hours or early morning scheduling available 24/7.',
    iconName: 'Briefcase',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    startingPrice: 199,
    estimatedHours: '3 - 5 hrs',
    features: [
      'Desk & workstation surface disinfection',
      'Breakroom kitchen & coffee station cleaning',
      'Restroom deep sanitation & restocking',
      'Trash sorting & confidential paper disposal',
      'Glass entryway & conference room polishing'
    ],
    checklist: [
      'Disinfect high-touch office phones and keyboards',
      'Sanitize communal breakroom microwaves & sinks',
      'Mop high-traffic walkways and lobby areas',
      'Clean glass doors and conference room partition walls',
      'Empty desk wastebaskets and replace bags'
    ]
  }
];

export const ADD_ONS: AddOnOption[] = [
  { id: 'inside-oven', name: 'Inside Oven Deep Scrub', price: 35, iconName: 'Flame', description: 'Removes baked-on grease and carbon residue' },
  { id: 'inside-fridge', name: 'Inside Refrigerator Cleaning', price: 35, iconName: 'Refrigerator', description: 'Sanitize shelves, drawers, and eliminate odors' },
  { id: 'interior-windows', name: 'Interior Windows & Tracks', price: 45, iconName: 'Maximize2', description: 'Streak-free window glass and clean sills' },
  { id: 'inside-cabinets', name: 'Inside Empty Kitchen Cabinets', price: 40, iconName: 'Archive', description: 'Wipe interior shelves and remove dust' },
  { id: 'balcony-patio', name: 'Balcony / Terrace Sweep & Wipe', price: 30, iconName: 'Sun', description: 'Clean outdoor railing and sweep floor' },
  { id: 'eco-upgrade', name: '100% Organic Eco-Pro Upgrade', price: 20, iconName: 'Leaf', description: 'Hypoallergenic plant-based products only' }
];

export const WHY_CHOOSE_US = [
  {
    title: 'Experienced Professionals',
    description: 'All cleaners are 5-star background-checked, vetted, and rigorously trained in modern sanitization protocols.',
    icon: 'UserCheck'
  },
  {
    title: 'Eco-Friendly Products',
    description: 'Non-toxic, biodegradable cleaning formulas safe for your family, young children, and beloved pets.',
    icon: 'Leaf'
  },
  {
    title: 'Affordable & Transparent Pricing',
    description: 'No hidden fees or surprise billings. Upfront estimates based strictly on your home specifications.',
    icon: 'DollarSign'
  },
  {
    title: 'Flexible 24/7 Scheduling',
    description: 'Same-day, early morning, weekend, or evening slots tailored around your busy NYC schedule.',
    icon: 'Calendar'
  },
  {
    title: 'Fully Insured & Bonded',
    description: '$2M liability insurance policy protects your property and valuables with total peace of mind.',
    icon: 'ShieldCheck'
  },
  {
    title: '24/7 Customer Support',
    description: 'Dedicated client managers based in NYC available by call or chat day and night.',
    icon: 'Headphones'
  },
  {
    title: '100% Satisfaction Guarantee',
    description: 'If you are not delighted with any area, notify us within 24 hours and we re-clean it free of charge.',
    icon: 'Award'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Upper East Side Living Room',
    category: 'living',
    afterImage: HERO_IMAGE,
    location: 'Upper East Side, NYC',
    description: 'Polished hardwood floors and dust-free velvet furniture after a deep clean.'
  },
  {
    id: 'g2',
    title: 'SoHo Loft Kitchen Transformation',
    category: 'before-after',
    beforeImage: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800',
    afterImage: KITCHEN_IMAGE,
    location: 'SoHo, Manhattan',
    description: 'Marble island and stainless steel range restored to mirror perfection.'
  },
  {
    id: 'g3',
    title: 'Our Professional Cleaning Team',
    category: 'team',
    afterImage: TEAM_IMAGE,
    location: 'Chelsea, Manhattan',
    description: 'VepoClean uniform team equipped with non-toxic, eco-friendly supplies.'
  },
  {
    id: 'g4',
    title: 'Tribeca Luxury Master Bedroom',
    category: 'bedroom',
    afterImage: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=800',
    location: 'Tribeca, Manhattan',
    description: 'Crisp bed linen styling, glass mirror cleaning, and hardwood floor polishing.'
  },
  {
    id: 'g5',
    title: 'Midtown Penthouse Bathroom',
    category: 'before-after',
    beforeImage: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    afterImage: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&q=80&w=800',
    location: 'Midtown East, NYC',
    description: 'Shower glass descaling and marble tile grout deep scrub.'
  },
  {
    id: 'g6',
    title: 'West Village Apartment Living Space',
    category: 'kitchen',
    afterImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    location: 'West Village, Manhattan',
    description: 'Spotless open-concept living area with clean glass fixtures and rugs.'
  }
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'r1',
    name: 'Sarah Jenkins',
    location: 'Upper West Side, NYC',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    date: '3 days ago',
    serviceUsed: 'Deep Cleaning',
    reviewText: 'VepoClean exceeded every expectation! I booked a Deep Cleaning before hosting family in our Manhattan apartment. The team was punctual, polite, and worked miracles on our oven and bathroom tiles. Everything smelled so clean and chemical-free!',
    verified: true,
    ownerResponse: 'Thank you Sarah! It was a pleasure preparing your apartment. We look forward to serving you again!'
  },
  {
    id: 'r2',
    name: 'David Miller',
    location: 'Chelsea, Manhattan',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    date: '1 week ago',
    serviceUsed: 'Move-In Cleaning',
    reviewText: 'Moving into our new place was stressful until VepoClean arrived. They scrubbed every drawer interior, refrigerator shelf, and bathroom tile. Passed our building inspector’s standards effortlessly. 10/10 recommend!',
    verified: true
  },
  {
    id: 'r3',
    name: 'Elena Rostova',
    location: 'SoHo, NYC',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    date: '2 weeks ago',
    serviceUsed: 'Regular Housekeeping',
    reviewText: 'I have been using VepoClean bi-weekly for 6 months now. Having the same trusted cleaner come to my loft gives me complete confidence. They are careful around fine artwork and always leave the place spotless.',
    verified: true,
    ownerResponse: 'We love taking care of your SoHo loft, Elena! Thank you for being a loyal VepoClean client.'
  },
  {
    id: 'r4',
    name: 'Marcus Vance',
    location: 'Financial District, NYC',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    date: '3 weeks ago',
    serviceUsed: 'Post-Construction Cleaning',
    reviewText: 'After a 4-month kitchen remodel, fine drywall dust was everywhere. VepoClean brought industrial HEPA vacuums and cleared every speck of dust from light switches, radiators, and windows. Spectacular job.',
    verified: true
  },
  {
    id: 'r5',
    name: 'Chloe Lin',
    location: 'Gramercy Park, Manhattan',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    date: '1 month ago',
    serviceUsed: 'Apartment Cleaning',
    reviewText: 'Key pickup with my doorman was completely seamless. I came home from work to a pristine, fresh apartment. The attention to detail on chrome faucets and baseboards was impressive.',
    verified: true
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'Do I need to be home during the cleaning appointment?',
    answer: 'No, you do not need to be present! Many of our Manhattan clients leave keys with their doorman, concierge, or lockbox. We will securely log key pickup and lock up when finished.',
    category: 'general'
  },
  {
    question: 'Do you bring your own cleaning supplies and equipment?',
    answer: 'Yes! VepoClean professionals arrive fully equipped with high-end microfiber cloths, HEPA vacuums, mops, and non-toxic, eco-friendly cleaning formulas. If you prefer us to use specific products of yours, just let us know.',
    category: 'services'
  },
  {
    question: 'Are your cleaning technicians background-checked and insured?',
    answer: 'Absolutely. Every single VepoClean team member undergoes a rigorous background check, in-person interview, and comprehensive sanitization training program. We carry a $2,000,000 general liability policy.',
    category: 'trust'
  },
  {
    question: 'What is your 100% Satisfaction Guarantee policy?',
    answer: 'If you are unhappy with any area cleaned, contact us within 24 hours of your appointment. We will send a supervisor to re-clean the specific area free of charge without question.',
    category: 'trust'
  },
  {
    question: 'What is your cancellation or rescheduling policy?',
    answer: 'We understand NYC schedules change fast. You can reschedule or cancel your appointment free of charge up to 24 hours prior to your scheduled cleaning time.',
    category: 'pricing'
  },
  {
    question: 'How do you determine prices for apartments in NYC?',
    answer: 'Our rates are based transparently on the number of bedrooms, bathrooms, overall square footage, selected service type (Deep vs Regular), and any specialized add-on services you choose.',
    category: 'pricing'
  }
];

export const MANHATTAN_ZIP_CODES = [
  { zip: '10001', neighborhood: 'Chelsea / Midtown' },
  { zip: '10002', neighborhood: 'Lower East Side / Chinatown' },
  { zip: '10003', neighborhood: 'East Village / Gramercy' },
  { zip: '10009', neighborhood: 'Alphabet City / Stuyvesant Town' },
  { zip: '10011', neighborhood: 'Chelsea / Meatpacking' },
  { zip: '10012', neighborhood: 'SoHo / Greenwich Village' },
  { zip: '10013', neighborhood: 'Tribeca / SoHo' },
  { zip: '10014', neighborhood: 'West Village' },
  { zip: '10016', neighborhood: 'Murray Hill / Kips Bay' },
  { zip: '10018', neighborhood: 'Garment District' },
  { zip: '10019', neighborhood: 'Hell’s Kitchen / Midtown West' },
  { zip: '10021', neighborhood: 'Upper East Side' },
  { zip: '10022', neighborhood: 'Midtown East / Turtle Bay' },
  { zip: '10023', neighborhood: 'Upper West Side (Lincoln Center)' },
  { zip: '10024', neighborhood: 'Upper West Side (Central)' },
  { zip: '10025', neighborhood: 'Upper West Side (Manhattan Valley)' },
  { zip: '10028', neighborhood: 'Upper East Side (Yorkville)' },
  { zip: '10036', neighborhood: 'Times Square / Clinton' },
  { zip: '10065', neighborhood: 'Upper East Side (Lenox Hill)' },
  { zip: '10075', neighborhood: 'Upper East Side' },
  { zip: '10280', neighborhood: 'Battery Park City' }
];
