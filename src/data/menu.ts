import { MenuItem } from '../types';
import { IMAGES } from './images';

export const MENU_ITEMS: MenuItem[] = [
  // Thalis
  {
    id: 'thali-1',
    name: 'Veg Thali',
    category: 'Thalis',
    description: 'Traditional assorted veg platter featuring steamed rice, dal, seasonal bhaja, sabzi, chutney, and papad.',
    image: IMAGES.thali,
    badge: 'Popular'
  },
  {
    id: 'thali-2',
    name: 'Chicken Thali',
    category: 'Thalis',
    description: 'Delectable thali with aromatic rice, dal, succulent country-style chicken curry, sabzi, salad, and sweet.',
    image: IMAGES.muttonCurry,
    badge: 'Bestseller',
    isSpecial: true
  },
  {
    id: 'thali-3',
    name: 'Fish Thali',
    category: 'Thalis',
    description: 'Fresh local fish curry served with fragrant boiled rice, dal, fried greens, and tangy tomato-mango chutney.',
    image: IMAGES.bengaliFish,
    badge: 'Chef Choice'
  },
  {
    id: 'thali-4',
    name: 'Basanti Polao & Dhakai Mutton',
    category: 'Thalis',
    description: 'Royal feast pairing sweet yellow fragrant Basanti Polao with slow-cooked spicy Dhakai Mutton curry.',
    image: IMAGES.heroMain,
    badge: 'Royal Feast',
    isSpecial: true
  },

  // Seafood
  {
    id: 'sea-1',
    name: 'Shorshe Ilish',
    category: 'Seafood',
    description: 'Hilsa fish cooked in a pungent, soul-satisfying mustard, green chili, and turmeric gravy.',
    image: IMAGES.shorsheIlish,
    badge: 'Signature',
    isSpecial: true
  },
  {
    id: 'sea-2',
    name: 'Bhetki Paturi',
    category: 'Seafood',
    description: 'Bhetki fish fillet marinated in mustard-coconut paste, wrapped in banana leaf, and slow-steam roasted.',
    image: IMAGES.bhetkiPaturi,
    badge: 'Must Try'
  },
  {
    id: 'sea-3',
    name: 'Prawn Curry',
    category: 'Seafood',
    description: 'Juicy prawns simmered in a rich, aromatic onion-tomato-ginger gravy infused with whole spices.',
    image: IMAGES.prawnCurry
  },
  {
    id: 'sea-4',
    name: 'Vetki Fry',
    category: 'Seafood',
    description: 'Crispy breadcrumb-coated Bhetki fish cutlet served with kasundi and fresh salad.',
    image: IMAGES.vetkiFry
  },
  {
    id: 'sea-5',
    name: 'Chitol Peti',
    category: 'Seafood',
    description: 'Chital fish belly cooked in a robust, spiced gravy with potatoes and fragrant spices.',
    image: IMAGES.bengaliFish
  },
  {
    id: 'sea-6',
    name: 'Daab Chingri',
    category: 'Seafood',
    description: 'Tender prawns cooked inside a fresh green coconut with mustard-coconut cream and green chilies.',
    image: IMAGES.daabChingri,
    badge: 'Royal Delight',
    isSpecial: true
  },

  // Chicken
  {
    id: 'chk-1',
    name: 'Dhakai Murg',
    category: 'Chicken',
    description: 'Rich, aromatic chicken preparation inspired by traditional culinary heritage of Dhaka.',
    image: IMAGES.muttonCurry,
    badge: 'Special'
  },
  {
    id: 'chk-2',
    name: 'Chicken Dukbangalow',
    category: 'Chicken',
    description: 'Classic colonial bungalow-style chicken curry with potatoes, boiled eggs, and robust spices.',
    image: IMAGES.muttonCurry
  },
  {
    id: 'chk-3',
    name: 'Chicken Kosha',
    category: 'Chicken',
    description: 'Slow-roasted chicken in a thick, caramelized onion and ginger-garlic gravy.',
    image: IMAGES.muttonCurry,
    badge: 'Popular'
  },

  // Starters
  {
    id: 'str-1',
    name: 'Fish Finger',
    category: 'Starters',
    description: 'Golden-fried spiced fish strips with crisp crumb coating, served with mustard dip.',
    image: IMAGES.vetkiFry
  },
  {
    id: 'str-2',
    name: 'Prawn Cutlet',
    category: 'Starters',
    description: 'Minced prawn patty encased in crunchy breadcrumbs and fried to perfection.',
    image: IMAGES.prawnCurry
  },

  // Desserts
  {
    id: 'des-1',
    name: 'Shahi Tukda',
    category: 'Desserts',
    description: 'Rich royal bread pudding drenched in saffron rabri and garnished with nuts.',
    image: IMAGES.sveets,
    badge: 'Sweet End'
  },

  // Beverages
  {
    id: 'bev-1',
    name: 'Gandharaj Mojito',
    category: 'Beverages',
    description: 'Refreshing cooler infused with aromatic Bengali Gandharaj lemon and mint.',
    image: IMAGES.mojito,
    badge: 'Refreshing'
  },
  {
    id: 'bev-2',
    name: 'Lemonade',
    category: 'Beverages',
    description: 'Classic chilled lime beverage with a touch of rock salt and roasted cumin.',
    image: IMAGES.mojito
  },

  // Other
  {
    id: 'oth-1',
    name: 'Veg Chowmin',
    category: 'Other',
    description: 'Wok-tossed noodles with fresh crunchy vegetables and light savory seasoning.',
    image: IMAGES.thali
  }
];
