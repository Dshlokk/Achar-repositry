export interface Product {
  id: string
  name: string
  slug: string
  shortDescription: string
  description: string
  ingredients: string[]
  shelfLife: string
  storageInstructions: string
  tasteProfile: string
  spiceLevel: 1 | 2 | 3 | 4 | 5
  category: string
  images: string[]
  prices: {
    weight: string
    price: number
  }[]
  isBestSeller?: boolean
  isOutOfStock?: boolean
}

export interface CartItem {
  productId: string
  weight: string
  quantity: number
  price: number
}

export interface SiteSettings {
  whatsappNumber: string
  brandName: string
  tagline: string
}

export const categories = [
  { id: 'all', name: 'All Pickles', slug: 'all' },
  { id: 'mango', name: 'Mango Achaar', slug: 'mango' },
  { id: 'lemon', name: 'Lemon Pickle', slug: 'lemon' },
  { id: 'garlic', name: 'Garlic Pickle', slug: 'garlic' },
  { id: 'spicy', name: 'Spicy Pickles', slug: 'spicy' },
  { id: 'sweet', name: 'Sweet Pickles', slug: 'sweet' },
]

export const products: Product[] = [
  {
    id: '1',
    name: 'Traditional Mango Achaar',
    slug: 'traditional-mango-achaar',
    shortDescription: 'Classic raw mango pickle with aromatic spices',
    description: 'Our signature Traditional Mango Achaar is made from hand-picked raw mangoes, sun-dried to perfection and blended with a secret family recipe of aromatic spices. Each bite brings the authentic taste of Indian summers.',
    ingredients: ['Raw Mango', 'Mustard Oil', 'Red Chili Powder', 'Fenugreek Seeds', 'Mustard Seeds', 'Turmeric', 'Asafoetida', 'Salt'],
    shelfLife: '12 months',
    storageInstructions: 'Store in a cool, dry place. Keep away from direct sunlight. Use dry spoon only.',
    tasteProfile: 'Tangy, spicy with a hint of sourness',
    spiceLevel: 4,
    category: 'mango',
    images: ['/products/mango-achaar-1.jpg', '/products/mango-achaar-2.jpg'],
    prices: [
      { weight: '250g', price: 199 },
      { weight: '500g', price: 349 },
      { weight: '1kg', price: 599 },
    ],
    isBestSeller: true,
  },
  {
    id: '2',
    name: 'Nimbu Ka Achaar',
    slug: 'nimbu-ka-achaar',
    shortDescription: 'Zesty lemon pickle with traditional spices',
    description: 'Our Nimbu Ka Achaar captures the essence of Indian kitchens. Made with fresh lemons aged in traditional spices, this pickle adds the perfect tangy kick to any meal.',
    ingredients: ['Fresh Lemons', 'Mustard Oil', 'Red Chili', 'Turmeric', 'Fenugreek', 'Mustard Seeds', 'Salt'],
    shelfLife: '10 months',
    storageInstructions: 'Store in a cool, dry place. Always use a dry spoon.',
    tasteProfile: 'Tangy, sour with mild heat',
    spiceLevel: 3,
    category: 'lemon',
    images: ['/products/lemon-pickle-1.jpg', '/products/lemon-pickle-2.jpg'],
    prices: [
      { weight: '250g', price: 179 },
      { weight: '500g', price: 299 },
      { weight: '1kg', price: 499 },
    ],
    isBestSeller: true,
  },
  {
    id: '3',
    name: 'Lahsun Ka Achaar',
    slug: 'lahsun-ka-achaar',
    shortDescription: 'Bold garlic pickle with robust flavors',
    description: 'Our Lahsun Ka Achaar is for garlic lovers. Fresh garlic cloves marinated in a bold blend of spices create a pickle that transforms any simple meal into a feast.',
    ingredients: ['Fresh Garlic', 'Mustard Oil', 'Red Chili', 'Fenugreek', 'Nigella Seeds', 'Salt'],
    shelfLife: '8 months',
    storageInstructions: 'Refrigerate after opening. Use dry spoon only.',
    tasteProfile: 'Pungent, spicy, aromatic',
    spiceLevel: 4,
    category: 'garlic',
    images: ['/products/garlic-pickle-1.jpg', '/products/garlic-pickle-2.jpg'],
    prices: [
      { weight: '250g', price: 219 },
      { weight: '500g', price: 379 },
      { weight: '1kg', price: 649 },
    ],
  },
  {
    id: '4',
    name: 'Mirchi Ka Achaar',
    slug: 'mirchi-ka-achaar',
    shortDescription: 'Fiery green chili pickle for spice enthusiasts',
    description: 'For those who love heat, our Mirchi Ka Achaar delivers an intense spicy experience. Made with fresh green chilies stuffed with aromatic spices.',
    ingredients: ['Green Chilies', 'Mustard Oil', 'Fennel Seeds', 'Mustard Seeds', 'Fenugreek', 'Turmeric', 'Salt'],
    shelfLife: '10 months',
    storageInstructions: 'Store in a cool, dry place away from sunlight.',
    tasteProfile: 'Extremely spicy, tangy',
    spiceLevel: 5,
    category: 'spicy',
    images: ['/products/mirchi-pickle-1.jpg', '/products/mirchi-pickle-2.jpg'],
    prices: [
      { weight: '250g', price: 189 },
      { weight: '500g', price: 329 },
      { weight: '1kg', price: 549 },
    ],
  },
  {
    id: '5',
    name: 'Meetha Aam Achaar',
    slug: 'meetha-aam-achaar',
    shortDescription: 'Sweet and tangy mango pickle',
    description: 'Our Meetha Aam Achaar offers a delightful balance of sweet and tangy flavors. Perfect for those who prefer milder pickles with a touch of sweetness.',
    ingredients: ['Raw Mango', 'Jaggery', 'Mustard Oil', 'Cumin', 'Fennel', 'Red Chili', 'Salt'],
    shelfLife: '10 months',
    storageInstructions: 'Store in a cool, dry place. Refrigerate after opening.',
    tasteProfile: 'Sweet, tangy with mild spice',
    spiceLevel: 2,
    category: 'sweet',
    images: ['/products/sweet-mango-1.jpg', '/products/sweet-mango-2.jpg'],
    prices: [
      { weight: '250g', price: 229 },
      { weight: '500g', price: 399 },
      { weight: '1kg', price: 699 },
    ],
  },
  {
    id: '6',
    name: 'Mixed Vegetable Achaar',
    slug: 'mixed-vegetable-achaar',
    shortDescription: 'Medley of vegetables in aromatic spices',
    description: 'A colorful blend of carrots, cauliflower, turnips, and green chilies pickled in traditional spices. Perfect accompaniment to any Indian meal.',
    ingredients: ['Carrots', 'Cauliflower', 'Turnip', 'Green Chili', 'Mustard Oil', 'Spices', 'Salt'],
    shelfLife: '8 months',
    storageInstructions: 'Keep refrigerated. Use dry spoon only.',
    tasteProfile: 'Balanced, tangy, mildly spicy',
    spiceLevel: 3,
    category: 'spicy',
    images: ['/products/mixed-veg-1.jpg', '/products/mixed-veg-2.jpg'],
    prices: [
      { weight: '250g', price: 209 },
      { weight: '500g', price: 359 },
      { weight: '1kg', price: 619 },
    ],
  },
  {
    id: '7',
    name: 'Ker Sangri Achaar',
    slug: 'ker-sangri-achaar',
    shortDescription: 'Authentic Rajasthani desert berry pickle',
    description: 'A rare delicacy from the deserts of Rajasthan. Ker and Sangri berries pickled in traditional Marwari style create an unforgettable taste experience.',
    ingredients: ['Ker Berries', 'Sangri Beans', 'Mustard Oil', 'Red Chili', 'Amchur', 'Spices', 'Salt'],
    shelfLife: '12 months',
    storageInstructions: 'Store in a cool, dry place.',
    tasteProfile: 'Unique, tangy, earthy',
    spiceLevel: 3,
    category: 'spicy',
    images: ['/products/ker-sangri-1.jpg', '/products/ker-sangri-2.jpg'],
    prices: [
      { weight: '250g', price: 299 },
      { weight: '500g', price: 549 },
      { weight: '1kg', price: 999 },
    ],
    isBestSeller: true,
  },
  {
    id: '8',
    name: 'Amla Murabba',
    slug: 'amla-murabba',
    shortDescription: 'Sweet preserved Indian gooseberry',
    description: 'Our Amla Murabba is a traditional sweet preserve made with fresh Indian gooseberries. Rich in Vitamin C and incredibly delicious.',
    ingredients: ['Amla (Indian Gooseberry)', 'Sugar', 'Cardamom', 'Saffron'],
    shelfLife: '12 months',
    storageInstructions: 'Store in a cool, dry place.',
    tasteProfile: 'Sweet, slightly tangy',
    spiceLevel: 1,
    category: 'sweet',
    images: ['/products/amla-murabba-1.jpg', '/products/amla-murabba-2.jpg'],
    prices: [
      { weight: '250g', price: 249 },
      { weight: '500g', price: 449 },
      { weight: '1kg', price: 799 },
    ],
  },
]

export const testimonials = [
  {
    id: '1',
    name: 'Priya Sharma',
    location: 'Delhi',
    text: 'The mango achaar reminds me of my grandmother\'s recipe. Authentic taste that takes me back to my childhood summers!',
    rating: 5,
  },
  {
    id: '2',
    name: 'Rajesh Kumar',
    location: 'Mumbai',
    text: 'Finally found pickles that taste homemade! The quality and freshness are unmatched. Ordering for my entire family now.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Anita Patel',
    location: 'Ahmedabad',
    text: 'The Ker Sangri Achaar is exactly like what my mother used to make in Rajasthan. Pure nostalgia in every bite!',
    rating: 5,
  },
]

export const defaultSettings: SiteSettings = {
  whatsappNumber: '919833042771',
  brandName: 'Maa Ki Rasoi',
  tagline: 'Handcrafted Traditional Achaars Delivered Fresh',
}
