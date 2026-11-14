export const contact = {
  phoneDisplay: '+91 90426 14414',
  phoneHref: 'tel:+919042614414',
  whatsapp: '919042614414',
  email: 'studiomonuclicks@gmail.com',
  location: 'Dindigul, Tamil Nadu',
}

export type Category = 'Wedding' | 'Engagement' | 'Reception' | 'Outdoor' | 'Rituals'

export type Photo = {
  src: string
  alt: string
  title: string
  category: Category
  orientation: 'portrait' | 'landscape'
}

export const photos: Photo[] = [
  {
    src: '/images/hero-bride.png',
    alt: 'Tamil bride in maroon Kanchipuram silk with gold temple jewellery',
    title: 'The Kanchipuram Bride',
    category: 'Wedding',
    orientation: 'portrait',
  },
  {
    src: '/images/couple-mandap.png',
    alt: 'Wedding couple seated at a marigold decorated mandap',
    title: 'Under the Mandap',
    category: 'Wedding',
    orientation: 'landscape',
  },
  {
    src: '/images/groom.png',
    alt: 'Groom in white silk veshti with jasmine garland beside a temple pillar',
    title: 'Veshti & Jasmine',
    category: 'Wedding',
    orientation: 'portrait',
  },
  {
    src: '/images/garland-exchange.png',
    alt: 'Bride and groom exchanging rose and jasmine garlands',
    title: 'Maalai Maatral',
    category: 'Rituals',
    orientation: 'landscape',
  },
  {
    src: '/images/hands-mehendi.png',
    alt: 'Bride hands with henna, gold bangles and jasmine petals',
    title: 'Henna & Gold',
    category: 'Rituals',
    orientation: 'portrait',
  },
  {
    src: '/images/engagement.png',
    alt: 'Groom placing a gold ring on the bride’s finger',
    title: 'The Promise',
    category: 'Engagement',
    orientation: 'landscape',
  },
  {
    src: '/images/reception.png',
    alt: 'Couple at a glamorous reception with fairy lights',
    title: 'Evening Glow',
    category: 'Reception',
    orientation: 'portrait',
  },
  {
    src: '/images/outdoor-temple.png',
    alt: 'Couple walking through ancient temple corridors at golden hour',
    title: 'Stone & Sunlight',
    category: 'Outdoor',
    orientation: 'landscape',
  },
  {
    src: '/images/bride-jasmine.png',
    alt: 'Back view of bride’s braid decorated with jasmine and gold ornaments',
    title: 'Malligai Braid',
    category: 'Wedding',
    orientation: 'portrait',
  },
  {
    src: '/images/family.png',
    alt: 'Parents blessing the bride with akshathai rice',
    title: 'Blessings',
    category: 'Rituals',
    orientation: 'landscape',
  },
  {
    src: '/images/haldi.png',
    alt: 'Bride laughing during the haldi ceremony',
    title: 'Turmeric Laughter',
    category: 'Rituals',
    orientation: 'portrait',
  },
]

export type Tier = 'Silver' | 'Gold' | 'Platinum'
export type EventType = 'Engagement / Reception' | 'Wedding' | 'Wedding + Reception'

export type Package = {
  tier: Tier
  price: string
  crew: string[]
  gifts: string[]
}

export const eventTypes: EventType[] = ['Engagement / Reception', 'Wedding', 'Wedding + Reception']
export const tiers: Tier[] = ['Silver', 'Gold', 'Platinum']

const giftsBasic = ['Wall Frame (18x12)', 'Premium Album']
const giftsGold = [
  'Wall Frame (24x16)',
  'Premium Album',
  'Printed Calendar',
  'Full Event Files - 128GB USB Drive',
]
const giftsPlatinum = [
  ...giftsGold,
  'Printed Coffee Mug',
  'Printed Fridge Magnet',
  '10% voucher for future events',
]

export const packages: Record<EventType, Package[]> = {
  'Engagement / Reception': [
    {
      tier: 'Silver',
      price: '25,000',
      crew: ['Traditional Photographer × 1', 'Traditional Videographer × 1'],
      gifts: giftsBasic,
    },
    {
      tier: 'Gold',
      price: '35,000',
      crew: ['Traditional Photographer × 1', 'Candid Photographer × 1', 'Traditional Videographer × 1'],
      gifts: giftsGold,
    },
    {
      tier: 'Platinum',
      price: '60,000',
      crew: [
        'Traditional Photographer × 1',
        'Candid Photographer × 1',
        'Traditional Videographer × 1',
        'Candid Videographer × 1',
      ],
      gifts: giftsPlatinum,
    },
  ],
  Wedding: [
    {
      tier: 'Silver',
      price: '40,000',
      crew: ['Traditional Photographer × 1', 'Traditional Videographer × 1'],
      gifts: giftsBasic,
    },
    {
      tier: 'Gold',
      price: '55,000',
      crew: [
        'Traditional Photographer × 1',
        'Candid Photographer × 1',
        'Traditional Videographer × 1',
        'Outdoor Photoshoot',
      ],
      gifts: giftsGold,
    },
    {
      tier: 'Platinum',
      price: '1,20,000',
      crew: [
        'Traditional Photographer × 2',
        'Candid Photographer × 2',
        'Traditional Videographer × 2',
        'Candid Videographer × 2',
        'Outdoor Photoshoot',
      ],
      gifts: giftsPlatinum,
    },
  ],
  'Wedding + Reception': [
    {
      tier: 'Silver',
      price: '55,000',
      crew: ['Traditional Photographer × 1', 'Candid Photographer × 1', 'Traditional Videographer × 1'],
      gifts: ['Wall Frame (24x16)', 'Premium Album'],
    },
    {
      tier: 'Gold',
      price: '75,000',
      crew: ['Traditional Photographer × 1', 'Traditional Videographer × 1', 'Candid Videographer × 1'],
      gifts: giftsGold,
    },
    {
      tier: 'Platinum',
      price: '1,60,000',
      crew: [
        'Traditional Photographer × 2',
        'Candid Photographer × 2',
        'Traditional Videographer × 2',
        'Candid Videographer × 2',
        'Outdoor Photoshoot',
      ],
      gifts: giftsPlatinum,
    },
  ],
}
