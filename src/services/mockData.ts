import { Product, Category, Recipe, BlogPost } from '@/types';

export const mockCategories: Category[] = [
  {
    id: 'cat-1',
    name: 'Whole Spices',
    slug: 'whole-spices',
    description: 'Raw, pristine authentic spice pods, seeds, and bark sourced directly from Kerala farmers.',
    image: { src: '/generated/hero_spices.png', alt: 'Whole Spices' },
    count: 14
  },
  {
    id: 'cat-2',
    name: 'Ground Spices',
    slug: 'ground-spices',
    description: 'Ultra-fine stone-ground powders retaining high essential oil concentration and absolute purity.',
    image: { src: '/generated/product_glass_jar.png', alt: 'Ground Spices' },
    count: 18
  },
  {
    id: 'cat-3',
    name: 'Kerala Special Collection',
    slug: 'kerala-special',
    description: 'Exclusive, pristine spices grown in the optimal microclimates of Wayanad and Idukki.',
    image: { src: '/generated/kerala_plantation.png', alt: 'Kerala Special Collection' },
    count: 8
  },
  {
    id: 'cat-4',
    name: 'Ayurvedic & Blends',
    slug: 'ayurvedic-blends',
    description: 'Healing spice formulations designed to balance energies and enhance cellular vitality.',
    image: { src: '/generated/recipe_curry.png', alt: 'Ayurvedic & Blends' },
    count: 12
  }
];

export const mockProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'Wayanad Cardamom (Grade-A)',
    slug: 'wayanad-cardamom-grade-a',
    price: 32,
    regularPrice: 38,
    description: 'Sourced from the pristine high-altitude plantations of Wayanad, Kerala. Our Grade-A cardamom pods are hand-picked, sorted by size (8mm+), and dried immediately using indirect hot air chambers to preserve their vibrant green color and high cardamom essential oil content.',
    shortDescription: 'Exquisite, hand-picked 8mm+ giant green cardamom pods with intense floral-sweet aroma.',
    sku: 'KB-CRD-WY01',
    stockStatus: 'instock',
    stockQuantity: 120,
    images: [
      { src: '/generated/product_kraft_pouch.png', alt: 'KOLBROS Wayanad Cardamom Kraft Pouch' },
      { src: '/generated/hero_spices.png', alt: 'Cardamom pods raw texture' }
    ],
    categories: [
      { id: 'cat-1', name: 'Whole Spices', slug: 'whole-spices' },
      { id: 'cat-3', name: 'Kerala Special Collection', slug: 'kerala-special' }
    ],
    attributes: [
      { name: 'Packaging', options: ['Glass Jar (100g)', 'Kraft Pouch (250g)', 'Luxury Tin (500g)'] }
    ],
    origin: 'Wayanad, Kerala (Altitude: 900m)',
    aroma: 'Sweet, floral, eucalyptus with subtle citrus notes',
    tasteProfile: 'Warm, camphoraceous, highly aromatic sweet-spicy',
    harvestSeason: 'October to February',
    nutritionalInfo: [
      { label: 'Essential Oil Content', value: '7.8% (Industry Standard: 4%)' },
      { label: 'Moisture', value: 'Less than 8.5%' },
      { label: 'Purity', value: '100% Organic, No Artificial Green Color Added' }
    ]
  },
  {
    id: 'prod-2',
    name: 'Alleppey Finger Turmeric',
    slug: 'alleppey-finger-turmeric',
    price: 18,
    regularPrice: 22,
    description: 'Grown in the alluvial soils of Alleppey, this world-renowned turmeric variety boasts a exceptionally high curcumin level (above 6%). Standard turmeric averages 2-3%, but our traditional Kerala cultivar is prized by top global chefs and holistic practitioners alike for its deep orange hue and heavy, therapeutic aroma.',
    shortDescription: 'World-renowned high-curcumin (6%+) stone-ground organic turmeric powder.',
    sku: 'KB-TUR-AL02',
    stockStatus: 'instock',
    stockQuantity: 250,
    images: [
      { src: '/generated/product_glass_jar.png', alt: 'KOLBROS Alleppey Turmeric Glass Jar' },
      { src: '/generated/hero_spices.png', alt: 'Turmeric powder explosion close up' }
    ],
    categories: [
      { id: 'cat-2', name: 'Ground Spices', slug: 'ground-spices' },
      { id: 'cat-3', name: 'Kerala Special Collection', slug: 'kerala-special' }
    ],
    attributes: [
      { name: 'Packaging', options: ['Glass Jar (150g)', 'Kraft Pouch (300g)'] }
    ],
    origin: 'Alleppey regions, Coastal Kerala',
    aroma: 'Deep, earthy, woody, with a hint of warm ginger-citrus',
    tasteProfile: 'Warm, mildly bitter, musky, and beautifully pungent',
    harvestSeason: 'January to April',
    nutritionalInfo: [
      { label: 'Curcumin Content', value: '6.2% - 6.8% (Highly Active)' },
      { label: 'Grade', value: 'Export Quality Premium Bold Fingers' },
      { label: 'Additive Free', value: '100% Organic, No Lead Chromate or Starches' }
    ]
  },
  {
    id: 'prod-3',
    name: 'Malabar Black Pepper (Tellicherry Extra Bold)',
    slug: 'malabar-black-pepper',
    price: 24,
    regularPrice: 28,
    description: 'Tellicherry Extra Bold Special (TGSEB) is the absolute highest grade of black pepper in the world. Sourced from the historical Malabar Coast, these giant berries are left on the vine longer to mature, resulting in a complex, fruitier flavour with a sharp, long-lasting heat that elevates any culinary creation.',
    shortDescription: 'Top-tier TGSEB hand-sorted black peppercorns from the historic Malabar Coast.',
    sku: 'KB-PEP-ML03',
    stockStatus: 'instock',
    stockQuantity: 180,
    images: [
      { src: '/generated/hero_spices.png', alt: 'Tellicherry Black Pepper visual' },
      { src: '/generated/product_kraft_pouch.png', alt: 'Pepper pouch presentation' }
    ],
    categories: [
      { id: 'cat-1', name: 'Whole Spices', slug: 'whole-spices' },
      { id: 'cat-3', name: 'Kerala Special Collection', slug: 'kerala-special' }
    ],
    attributes: [
      { name: 'Packaging', options: ['Glass Jar (120g)', 'Kraft Pouch (250g)'] }
    ],
    origin: 'Malabar Coast, Kerala',
    aroma: 'Woody, citrus-like sharp freshness, deeply complex notes',
    tasteProfile: 'Clean, bold, slow-burning heat with pleasant fruity undertones',
    harvestSeason: 'December to March',
    nutritionalInfo: [
      { label: 'Piperine Content', value: '5.5% (High heat retention)' },
      { label: 'Grade', value: 'TGSEB (Tellicherry Garbled Special Extra Bold)' },
      { label: 'Processing', value: 'Sun-dried, mechanical air separation, hand-graded' }
    ]
  },
  {
    id: 'prod-4',
    name: 'Royal Idukki Cloves',
    slug: 'royal-idukki-cloves',
    price: 26,
    regularPrice: 30,
    description: 'Harvested from the dense hilly high-ranges of Idukki. Our cloves are picked when fully mature but before they bloom, preserving the absolute maximum eugenol essential oil. They feature a beautiful dark brown stem and a crown full of rich oils.',
    shortDescription: 'Highly potent, eugenol-rich whole cloves harvested in the high-ranges of Idukki.',
    sku: 'KB-CLV-ID04',
    stockStatus: 'instock',
    stockQuantity: 80,
    images: [
      { src: '/generated/hero_spices.png', alt: 'Idukki cloves macro' },
      { src: '/generated/product_glass_jar.png', alt: 'Cloves packaging presentation' }
    ],
    categories: [
      { id: 'cat-1', name: 'Whole Spices', slug: 'whole-spices' }
    ],
    attributes: [
      { name: 'Packaging', options: ['Glass Jar (80g)', 'Kraft Pouch (200g)'] }
    ],
    origin: 'Idukki hills, Kerala (Altitude: 1200m)',
    aroma: 'Pungent, highly aromatic, sweet and intensely warm',
    tasteProfile: 'Numbing, sweet, bitter-spicy, highly concentrated flavor',
    harvestSeason: 'January to March',
    nutritionalInfo: [
      { label: 'Eugenol Content', value: '18% - 20% (Aromatic powerhouse)' },
      { label: 'Moisture', value: 'Less than 10%' },
      { label: 'Purity', value: '100% natural, free from exhausted cloves' }
    ]
  }
];

export const mockRecipes: Recipe[] = [
  {
    id: 'rec-1',
    name: 'KOLBROS Signature Malabar Prawn Curry',
    slug: 'signature-malabar-prawn-curry',
    description: 'An ultra-premium heritage recipe combining our high-curcumin Alleppey Turmeric and Tellicherry Black Pepper with fresh coconut milk and local shallots to recreate a genuine Kerala coastal culinary experience.',
    prepTime: '20 mins',
    cookTime: '25 mins',
    difficulty: 'Medium',
    servings: 4,
    image: '/generated/recipe_curry.png',
    ingredients: [
      '500g fresh King Prawns, cleaned',
      '1 tbsp KOLBROS Alleppey Finger Turmeric Powder',
      '1.5 tbsp KOLBROS Malabar Black Pepper, freshly cracked',
      '300ml thick organic Coconut Milk',
      '10-12 Shallots, finely sliced',
      '2 springs fresh Curry Leaves',
      '2 tbsp organic cold-pressed Coconut Oil',
      '3-4 green chilies, slit lengthwise',
      'A pinch of mustard seeds and fenugreek seeds'
    ],
    instructions: [
      'Marinate the prawns with half of the KOLBROS Turmeric, cracked Malabar Black Pepper, and salt. Keep aside for 15 minutes.',
      'Heat coconut oil in a traditional clay pot (Chatti). Splutter mustard and fenugreek seeds.',
      'Add sliced shallots, green chilies, and curry leaves. Sauté until shallots turn soft and translucent.',
      'Add the remaining turmeric powder. Sauté for 30 seconds on low heat to release the essential oils without burning.',
      'Pour in 1 cup of warm water and add the marinated prawns. Cover and simmer for 6-8 minutes until prawns are tender.',
      'Reduce heat to low. Pour in the thick coconut milk, stirring constantly. Simmer gently (do not boil) for 2 minutes.',
      'Finish with a drizzle of fresh cold-pressed coconut oil, fresh curry leaves, and a final dust of Malabar black pepper. Serve warm with steamed red rice.'
    ],
    featuredSpices: ['Alleppey Finger Turmeric', 'Malabar Black Pepper']
  }
];

export const mockBlogs: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'The Golden Secret: Why Curcumin Content Matters in Turmeric',
    slug: 'golden-secret-curcumin-content',
    excerpt: 'Explore why standard supermarket turmeric cannot compete with the high essential oil and curcumin properties of Alleppey Finger Turmeric.',
    content: 'For centuries, turmeric has been hailed as the golden goddess of spices in Indian Ayurveda and worldwide cuisine. But what makes one turmeric powder infinitely superior to another? The answer lies in a tiny active compound called Curcumin. Curcumin is responsible for the spice’s warm, golden hue, woody taste profile, and its profound anti-inflammatory and health-supporting benefits. Standard supermarket turmeric is frequently over-processed and diluted, often resulting in curcumin percentages below 2%. Our KOLBROS Alleppey Finger Turmeric contains a guaranteed 6%+ active curcumin content, grown in nutrient-dense coastal soils and ground at low temperatures. In this article, we delve deep into how you can identify high-quality turmeric and use it effectively to boost both your recipes and your wellness routine...',
    image: '/generated/product_glass_jar.png',
    date: 'May 20, 2026',
    author: 'Dr. Ananya Nair (Ayurvedic Expert)',
    readTime: '5 min read'
  },
  {
    id: 'blog-2',
    title: 'Sourcing the Best Green Cardamom: A Journey through Idukki and Wayanad',
    slug: 'sourcing-best-green-cardamom',
    excerpt: 'Follow the KOLBROS team as we journey into the mist-shrouded spice gardens of Kerala to harvest export-quality green pods.',
    content: 'High in the Western Ghats of Kerala, where the tropical clouds kiss mountain peaks, lies the perfect microclimate for green cardamom. Known historically as the Queen of Spices, cardamom thrives best at altitudes between 800m and 1200m under shade-grown forest canopies. The rich humic soils and regular rainfall of Wayanad and Idukki allow the cardamom pods to grow giant (8mm+ bold) with dense seed-pockets full of sweet-citrusy oils. At KOLBROS, we work hand-in-hand with multi-generational organic farmers. We ensure direct trade, premium payouts, and instant hot-air drying to preserve the majestic green shade of the pods without ever resorting to artificial chemical dyes...',
    image: '/generated/kerala_plantation.png',
    date: 'April 14, 2026',
    author: 'K. Raghavan (Master Sourcer)',
    readTime: '7 min read'
  }
];
