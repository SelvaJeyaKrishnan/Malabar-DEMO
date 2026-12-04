import heroTruffleCakeImg from '../assets/images/hero_truffle_cake_1796295760286.jpg';
import truffleDetailImg from '../assets/images/truffle_detail.jpg';
import celebrationCakesImg from '../assets/images/celebration_layer_cakes_1796295761998.jpg';
import blackForestImg from '../assets/images/black_forest.jpg';
import redVelvetImg from '../assets/images/red_velvet.jpg';
import browniesImg from '../assets/images/brownies.jpg';
import biscuitsAllImg from '../assets/images/butter_cookies_sables_1796295761274.jpg';
import butterCookiesImg from '../assets/images/butter_cookies.jpg';
import pistachioSablesImg from '../assets/images/pistachio_sables.jpg';
import snacksAllImg from '../assets/images/croissants_savoury_puffs_1796295762305.jpg';
import croissantsImg from '../assets/images/croissants.jpg';
import savouryPuffsImg from '../assets/images/savoury_puffs.jpg';
import breadAllImg from '../assets/images/sourdough_cream_buns_1796295762586.jpg';
import sourdoughImg from '../assets/images/sourdough.jpg';
import creamBunsImg from '../assets/images/cream_buns.jpg';
import storyCraftImg from '../assets/images/bakery_story_craft_1796295762578.jpg';
import icedLatteImg from '../assets/images/iced_latte.jpg';
import gelatoImg from '../assets/images/gelato.jpg';

export type CategoryId =
  | 'cakes'
  | 'biscuits'
  | 'snacks'
  | 'bread'
  | 'beverages'
  | 'icecreams';

export type AvailabilityStatus = 'today' | 'preorder';

export interface ProductVariant {
  label: string;
  price: number | null;
  priceLabel: string;
}

export interface ProductGalleryImage {
  src: string;
  alt: string;
  thumbAlt: string;
}

export interface BakeryProduct {
  id: string;
  slug: string;
  name: string;
  eyebrow: string;
  category: CategoryId;
  categoryLabel: string;
  availability: AvailabilityStatus;
  availabilityLabel: string;
  mobileAvailabilityLabel: string;
  basePrice: number;
  priceDisplay: string;
  shortDescription: string;
  mobileShortDescription: string;
  detailIntro: string;
  description: string;
  ingredients: string;
  storage: string;
  allergens: string;
  image: string;
  imageAlt: string;
  gallery: ProductGalleryImage[];
  variantGroupLabel: string;
  variants: ProductVariant[];
  featuredOrder: number;
  searchKeywords: string[];
}

export interface BakeryCategory {
  id: CategoryId;
  name: string;
  uppercaseName: string;
  tagline: string;
  image: string;
  imageAlt: string;
  isSignature?: boolean;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  colSpanClass: string;
  aspectClass: string;
}

export const IMAGES = {
  heroChocolateCake: heroTruffleCakeImg,
  catCakes: celebrationCakesImg,
  catBiscuits: pistachioSablesImg,
  catSnacks: croissantsImg,
  catBread: sourdoughImg,
  catBeverages: icedLatteImg,
  catIcecreams: gelatoImg,
  prodTruffleCake: heroTruffleCakeImg,
  prodTruffleSlice: truffleDetailImg,
  prodTruffleDetail: celebrationCakesImg,
  prodBlackForest: blackForestImg,
  prodRedVelvet: redVelvetImg,
  prodButterCookies: butterCookiesImg,
  prodBrownies: browniesImg,
  prodCreamBuns: creamBunsImg,
  prodSourdoughLoaf: breadAllImg,
  prodButterCroissant: snacksAllImg,
  prodIcedLatte: icedLatteImg,
  prodVanillaGelato: gelatoImg,
  storyPatisserieCraft: storyCraftImg,
  galleryPastryCounter: biscuitsAllImg,
};

export const BAKERY_CONTACT = {
  brandName: 'MALABAR BAKERY',
  address: 'Convent Cross Road, Beach Ward, Kozhikode, Kerala 673001',
  shortAddress: 'Convent Cross Road, Kozhikode',
  phone: '+91 98470 42108',
  whatsappNumber: '919847042108',
  whatsappLabel: '+91 98470 42108 (WhatsApp)',
  hours: 'Daily · 08:00 AM – 09:00 PM',
  instagramHandle: '@malabarbakery.artisan',
};

export const CATEGORIES: BakeryCategory[] = [
  {
    id: 'cakes',
    name: 'Cakes',
    uppercaseName: 'CAKES',
    tagline: 'Rich, beautifully crafted cakes.',
    image: IMAGES.catCakes,
    imageAlt: 'Dark chocolate ganache celebration cake',
    isSignature: true,
  },
  {
    id: 'biscuits',
    name: 'Biscuits & Cookies',
    uppercaseName: 'BISCUITS & COOKIES',
    tagline: 'Little moments of homemade happiness.',
    image: IMAGES.catBiscuits,
    imageAlt: 'Artisanal butter sables and pistachio biscuits',
  },
  {
    id: 'snacks',
    name: 'Snacks & Savouries',
    uppercaseName: 'SNACKS & SAVOURIES',
    tagline: 'Crispy, flavourful and freshly prepared.',
    image: IMAGES.catSnacks,
    imageAlt: 'Flaky golden puff pastry twists and savoury galettes',
  },
  {
    id: 'bread',
    name: 'Bread & Buns',
    uppercaseName: 'BREAD & BUNS',
    tagline: 'Freshly baked everyday favourites.',
    image: IMAGES.catBread,
    imageAlt: 'Crusty sourdough boules and golden brioche buns',
  },
  {
    id: 'beverages',
    name: 'Beverages',
    uppercaseName: 'BEVERAGES',
    tagline: 'A refreshing moment in every sip.',
    image: IMAGES.catBeverages,
    imageAlt: 'Artisanal iced latte and velvety hot chocolate',
  },
  {
    id: 'icecreams',
    name: 'Ice Creams',
    uppercaseName: 'ICE CREAMS',
    tagline: 'A little scoop of happiness.',
    image: IMAGES.catIcecreams,
    imageAlt: 'Artisanal Madagascar vanilla and dark chocolate gelato',
  },
];

export const PRODUCTS: BakeryProduct[] = [
  {
    id: 'chocolate-truffle-cake',
    slug: 'chocolate-truffle-cake',
    name: 'Chocolate Truffle Cake',
    eyebrow: 'SIGNATURE CAKE',
    category: 'cakes',
    categoryLabel: 'Cakes',
    availability: 'today',
    availabilityLabel: 'Available Today',
    mobileAvailabilityLabel: 'Today',
    basePrice: 850,
    priceDisplay: 'From ₹850',
    shortDescription: 'Velvety dark chocolate sponge layered with silky ganache.',
    mobileShortDescription: 'Dark sponge with silky ganache.',
    detailIntro:
      'Rich chocolate layers, silky truffle cream and a beautifully finished chocolate exterior — crafted for every special moment.',
    description:
      'Layered dark cocoa sponge brushed lightly with espresso-kissed syrup and finished with whipped dark chocolate truffle ganache and hand-shaved chocolate curls.',
    ingredients:
      'Refined wheat flour, dark couverture chocolate (64% cocoa), dairy cream, unsalted cultured butter, cane sugar, organic cocoa powder, and Madagascar vanilla extract.',
    storage:
      'Keep refrigerated in an airtight box. For the silkiest ganache texture, bring slices to cool room temperature for 15–20 minutes prior to serving.',
    allergens:
      'Prepared in a kitchen that handles wheat, dairy, eggs, and tree nuts. Please enquire directly on WhatsApp regarding specific dietary requirements.',
    image: IMAGES.prodTruffleCake,
    imageAlt: 'Chocolate Truffle Cake finished with glossy dark chocolate curls on ceramic stand',
    gallery: [
      {
        src: IMAGES.prodTruffleCake,
        alt: 'Chocolate Truffle Cake finished with glossy dark chocolate curls on ceramic stand',
        thumbAlt: 'Whole truffle cake view',
      },
      {
        src: IMAGES.prodTruffleSlice,
        alt: 'Slice of Chocolate Truffle Cake showing moist cocoa sponge and ganache layers',
        thumbAlt: 'Sliced cake interior',
      },
      {
        src: IMAGES.prodTruffleDetail,
        alt: 'Close-up detail of dark chocolate curls and truffle ganache',
        thumbAlt: 'Ganache texture detail',
      },
      {
        src: IMAGES.heroChocolateCake,
        alt: 'Chocolate Truffle Cake styled on pedestal stand in warm morning light',
        thumbAlt: 'Pedestal presentation',
      },
    ],
    variantGroupLabel: 'Select Weight',
    variants: [
      { label: '500g', price: 850, priceLabel: '₹850' },
      { label: '1kg', price: 1250, priceLabel: '₹1,250' },
      { label: '2kg', price: null, priceLabel: 'Contact for Price' },
    ],
    featuredOrder: 1,
    searchKeywords: ['chocolate', 'cake', 'truffle', 'ganache', 'birthday', 'celebration'],
  },
  {
    id: 'black-forest-cake',
    slug: 'black-forest-cake',
    name: 'Black Forest Cake',
    eyebrow: 'CLASSIC PATISSERIE',
    category: 'cakes',
    categoryLabel: 'Cakes',
    availability: 'today',
    availabilityLabel: 'Available Today',
    mobileAvailabilityLabel: 'Today',
    basePrice: 1100,
    priceDisplay: '₹1,100',
    shortDescription: 'Classic cocoa sponge, whipped cream, and dark cherries.',
    mobileShortDescription: 'Cocoa sponge, cream, cherries.',
    detailIntro:
      'Feather-light dark cocoa sponge layered with lightly sweetened vanilla Chantilly cream, compote cherries, and shaved Belgian chocolate.',
    description:
      'Three delicate layers of heirloom cocoa sponge soaked in spiced cherry reduction, interleaved with airy Chantilly cream and whole macerated dark cherries.',
    ingredients:
      'Refined wheat flour, dark cocoa powder, heavy whipping cream, dark pitted cherries, icing sugar, dark chocolate shavings, and pure vanilla bean.',
    storage:
      'Store chilled between 2°C and 5°C. Best enjoyed within 48 hours of pickup for peak cream lightness.',
    allergens: 'Contains wheat, dairy, and eggs. May contain traces of tree nuts.',
    image: IMAGES.prodBlackForest,
    imageAlt: 'Black Forest Cake',
    gallery: [
      { src: IMAGES.prodBlackForest, alt: 'Black Forest Cake topped with fresh cherries and chocolate curls', thumbAlt: 'Whole Black Forest cake' },
      { src: IMAGES.catCakes, alt: 'Rich celebration cake finish', thumbAlt: 'Celebration finish' },
      { src: IMAGES.prodTruffleSlice, alt: 'Layered chocolate sponge interior', thumbAlt: 'Layered interior' },
      { src: IMAGES.heroChocolateCake, alt: 'Cake pedestal styling', thumbAlt: 'Pedestal styling' },
    ],
    variantGroupLabel: 'Select Weight',
    variants: [
      { label: '500g', price: 1100, priceLabel: '₹1,100' },
      { label: '1kg', price: 1950, priceLabel: '₹1,950' },
      { label: '2kg', price: null, priceLabel: 'Contact for Price' },
    ],
    featuredOrder: 2,
    searchKeywords: ['black forest', 'cake', 'chocolate', 'cherry', 'cream', 'birthday'],
  },
  {
    id: 'red-velvet-cake',
    slug: 'red-velvet-cake',
    name: 'Red Velvet Cake',
    eyebrow: 'CELEBRATION CAKE',
    category: 'cakes',
    categoryLabel: 'Cakes',
    availability: 'preorder',
    availabilityLabel: 'Pre-Order',
    mobileAvailabilityLabel: 'Pre-Order',
    basePrice: 1350,
    priceDisplay: '₹1,350',
    shortDescription: 'Tender crimson crumb paired with smooth cream cheese frosting.',
    mobileShortDescription: 'Crimson crumb and cream cheese.',
    detailIntro:
      'Velvety buttermilk cocoa sponge with a delicate crimson crumb, finished with whipped tangy cream cheese frosting.',
    description:
      'Baked to order with cultured buttermilk and gentle cocoa notes, then frosted with silky mascarpone-cream cheese buttercream for balanced sweetness.',
    ingredients:
      'Cake flour, cultured buttermilk, natural cocoa, farm butter, cream cheese, mascarpone, cane sugar, and Madagascar vanilla.',
    storage:
      'Keep refrigerated until 20 minutes before slicing. Pre-order 12 hours ahead for custom inscriptions.',
    allergens: 'Contains wheat, dairy, and eggs.',
    image: IMAGES.prodRedVelvet,
    imageAlt: 'Red Velvet Cake',
    gallery: [
      { src: IMAGES.prodRedVelvet, alt: 'Red Velvet Cake with cream cheese frosting', thumbAlt: 'Red Velvet exterior' },
      { src: IMAGES.catCakes, alt: 'Celebration cake styling', thumbAlt: 'Celebration finish' },
      { src: IMAGES.prodTruffleDetail, alt: 'Hand-piped frosting detail', thumbAlt: 'Frosting detail' },
      { src: IMAGES.galleryPastryCounter, alt: 'Malabar Bakery display showcase', thumbAlt: 'Counter display' },
    ],
    variantGroupLabel: 'Select Weight',
    variants: [
      { label: '500g', price: 1350, priceLabel: '₹1,350' },
      { label: '1kg', price: 2450, priceLabel: '₹2,450' },
      { label: '2kg', price: null, priceLabel: 'Contact for Price' },
    ],
    featuredOrder: 3,
    searchKeywords: ['red velvet', 'cake', 'cream cheese', 'birthday', 'anniversary', 'preorder'],
  },
  {
    id: 'butter-cookies',
    slug: 'butter-cookies',
    name: 'Butter Cookies',
    eyebrow: 'TIN & GIFTING',
    category: 'biscuits',
    categoryLabel: 'Biscuits & Cookies',
    availability: 'today',
    availabilityLabel: 'Available Today',
    mobileAvailabilityLabel: 'Today',
    basePrice: 380,
    priceDisplay: '₹380',
    shortDescription: 'Crisp, melt-in-the-mouth fluted butter biscuits baked golden.',
    mobileShortDescription: 'Crisp fluted butter biscuits.',
    detailIntro:
      'Hand-piped fluted butter rosettes baked slowly until golden at the edges with a tender, shortbread-like snap.',
    description:
      'Crafted with cultured European-style butter, vanilla bean paste, and a hint of sea salt—perfect alongside afternoon tea or packed in keepsake gifting tins.',
    ingredients:
      'Pastry wheat flour, cultured unsalted butter, caster sugar, vanilla bean paste, cornflour, and flaky sea salt.',
    storage:
      'Store in an airtight jar at cool room temperature for up to 14 days.',
    allergens: 'Contains wheat and dairy. Prepared in a nut-handling kitchen.',
    image: IMAGES.prodButterCookies,
    imageAlt: 'Butter Cookies',
    gallery: [
      { src: IMAGES.prodButterCookies, alt: 'Crisp golden fluted butter cookies', thumbAlt: 'Butter cookies platter' },
      { src: IMAGES.catBiscuits, alt: 'Assorted artisanal biscuits', thumbAlt: 'Assorted biscuits' },
      { src: IMAGES.galleryPastryCounter, alt: 'Bakery display jars', thumbAlt: 'Display counter' },
      { src: IMAGES.storyPatisserieCraft, alt: 'Artisan baking craft', thumbAlt: 'Kitchen craft' },
    ],
    variantGroupLabel: 'Select Pack Size',
    variants: [
      { label: '250g Box', price: 380, priceLabel: '₹380' },
      { label: '500g Tin', price: 720, priceLabel: '₹720' },
      { label: 'Gift Hamper', price: null, priceLabel: 'Contact for Price' },
    ],
    featuredOrder: 4,
    searchKeywords: ['butter cookies', 'cookies', 'biscuits', 'chocolate cookies', 'tea time', 'gifting'],
  },
  {
    id: 'chocolate-brownies',
    slug: 'chocolate-brownies',
    name: 'Chocolate Brownies',
    eyebrow: 'BAKERY FAVOURITE',
    category: 'cakes',
    categoryLabel: 'Cakes',
    availability: 'today',
    availabilityLabel: 'Available Today',
    mobileAvailabilityLabel: 'Today',
    basePrice: 450,
    priceDisplay: '₹450',
    shortDescription: 'Rich, fudgy dark chocolate squares with a delicate crackled top.',
    mobileShortDescription: 'Fudgy dark chocolate squares.',
    detailIntro:
      'Dense, intensely cocoa-rich brownies baked with single-origin dark chocolate and browned butter for a papery, crackled crust.',
    description:
      'Cut into generous squares with a glossy, crackled top and fudgy centre. Warm slightly before serving or pair with a scoop of vanilla gelato.',
    ingredients:
      '70% dark chocolate, browned unsalted butter, unrefined sugar, free-range eggs, wheat flour, Dutch-processed cocoa, and sea salt.',
    storage:
      'Keep sealed at room temperature for 3 days or refrigerate up to 7 days. Warm for 10 seconds before serving.',
    allergens: 'Contains wheat, dairy, and eggs. May contain walnuts or hazelnuts.',
    image: IMAGES.prodBrownies,
    imageAlt: 'Chocolate Brownies',
    gallery: [
      { src: IMAGES.prodBrownies, alt: 'Stacked fudgy dark chocolate brownies', thumbAlt: 'Brownie stack' },
      { src: IMAGES.prodTruffleDetail, alt: 'Dark chocolate richness detail', thumbAlt: 'Chocolate detail' },
      { src: IMAGES.prodTruffleSlice, alt: 'Fudgy interior crumb', thumbAlt: 'Fudgy crumb' },
      { src: IMAGES.catCakes, alt: 'Chocolate patisserie collection', thumbAlt: 'Collection view' },
    ],
    variantGroupLabel: 'Select Box Size',
    variants: [
      { label: 'Box of 4', price: 450, priceLabel: '₹450' },
      { label: 'Box of 8', price: 860, priceLabel: '₹860' },
      { label: 'Event Tray', price: null, priceLabel: 'Contact for Price' },
    ],
    featuredOrder: 5,
    searchKeywords: ['brownies', 'chocolate', 'fudge', 'dark chocolate', 'dessert'],
  },
  {
    id: 'fresh-cream-buns',
    slug: 'fresh-cream-buns',
    name: 'Fresh Cream Buns',
    eyebrow: 'DAILY SPECIALTY',
    category: 'bread',
    categoryLabel: 'Bread & Buns',
    availability: 'today',
    availabilityLabel: 'Available Today',
    mobileAvailabilityLabel: 'Today',
    basePrice: 180,
    priceDisplay: '₹180',
    shortDescription: 'Soft, pillowy brioche buns filled with lightly whipped vanilla cream.',
    mobileShortDescription: 'Pillowy brioche with vanilla cream.',
    detailIntro:
      'Cloud-soft golden brioche buns split and piped generously with chilled Madagascar vanilla Chantilly cream.',
    description:
      'Baked fresh each morning in small trays, cooled, and filled to order with lightly sweetened whipped dairy cream and a gentle dusting of snow sugar.',
    ingredients:
      'Strong bread flour, fresh milk, cultured butter, free-range eggs, heavy cream, vanilla bean, and yeast.',
    storage: 'Keep refrigerated and enjoy on the day of purchase for the lightest crumb and chilled cream.',
    allergens: 'Contains wheat, dairy, and eggs.',
    image: IMAGES.prodCreamBuns,
    imageAlt: 'Fresh Cream Buns',
    gallery: [
      { src: IMAGES.prodCreamBuns, alt: 'Fresh Cream Buns filled with vanilla Chantilly', thumbAlt: 'Fresh cream buns' },
      { src: IMAGES.catBread, alt: 'Golden baked brioche and loaves', thumbAlt: 'Bakery loaves' },
      { src: IMAGES.galleryPastryCounter, alt: 'Morning display counter', thumbAlt: 'Display counter' },
      { src: IMAGES.storyPatisserieCraft, alt: 'Handcrafted finishing', thumbAlt: 'Craft finishing' },
    ],
    variantGroupLabel: 'Select Pack',
    variants: [
      { label: 'Pack of 2', price: 180, priceLabel: '₹180' },
      { label: 'Box of 6', price: 510, priceLabel: '₹510' },
      { label: 'Custom Tray', price: null, priceLabel: 'Contact for Price' },
    ],
    featuredOrder: 6,
    searchKeywords: ['cream buns', 'fresh cream', 'brioche', 'buns', 'bread', 'vanilla'],
  },
  {
    id: 'country-sourdough-loaf',
    slug: 'country-sourdough-loaf',
    name: 'Country Sourdough Loaf',
    eyebrow: 'HEARTH BREAD',
    category: 'bread',
    categoryLabel: 'Bread & Buns',
    availability: 'today',
    availabilityLabel: 'Available Today',
    mobileAvailabilityLabel: 'Today',
    basePrice: 320,
    priceDisplay: '₹320',
    shortDescription: 'Slow-fermented hearth boule with a caramelised crust and open crumb.',
    mobileShortDescription: 'Slow-fermented hearth boule.',
    detailIntro:
      '36-hour cold-fermented country sourdough baked on stone decks for a deeply blistered crust and moist, custardy crumb.',
    description:
      'Made with stone-milled wheat, natural levain starter, and filtered water—offering gentle tang, nutty aroma, and lasting freshness.',
    ingredients: 'Stone-ground wheat flour, organic whole wheat, wild levain starter, filtered water, and sea salt.',
    storage: 'Keep wrapped in linen or a paper bread bag for 2–3 days; slice and freeze for longer keeping.',
    allergens: 'Contains wheat (gluten). Naturally dairy-free and vegan.',
    image: IMAGES.prodSourdoughLoaf,
    imageAlt: 'Country Sourdough Loaf',
    gallery: [
      { src: IMAGES.prodSourdoughLoaf, alt: 'Artisan country sourdough loaf with scored crust', thumbAlt: 'Sourdough boule' },
      { src: IMAGES.catBread, alt: 'Hearth breads assortment', thumbAlt: 'Hearth breads' },
      { src: IMAGES.storyPatisserieCraft, alt: 'Artisan bakery preparation', thumbAlt: 'Bakery prep' },
      { src: IMAGES.galleryPastryCounter, alt: 'Morning bread counter', thumbAlt: 'Bread counter' },
    ],
    variantGroupLabel: 'Select Loaf',
    variants: [
      { label: 'Whole Boule (750g)', price: 320, priceLabel: '₹320' },
      { label: 'Sliced Loaf', price: 340, priceLabel: '₹340' },
      { label: '2-Loaf Bundle', price: 600, priceLabel: '₹600' },
    ],
    featuredOrder: 7,
    searchKeywords: ['sourdough', 'bread', 'loaf', 'boule', 'artisan bread', 'buns'],
  },
  {
    id: 'flaky-butter-croissants',
    slug: 'flaky-butter-croissants',
    name: 'Flaky Butter Croissants',
    eyebrow: 'MORNING VIENNOISERIE',
    category: 'snacks',
    categoryLabel: 'Snacks & Savouries',
    availability: 'today',
    availabilityLabel: 'Available Today',
    mobileAvailabilityLabel: 'Today',
    basePrice: 240,
    priceDisplay: '₹240',
    shortDescription: 'Hand-laminated golden pastry layers baked crisp every morning.',
    mobileShortDescription: 'Hand-laminated golden pastry.',
    detailIntro:
      'Twenty-seven delicate butter layers proofed overnight and baked to a shattering, honeycombed golden finish.',
    description:
      'Crafted using cultured pastry butter for a rich aroma, crisp flaky shell, and tender, airy honeycomb interior.',
    ingredients: 'French-style pastry flour, cultured lamination butter, fresh milk, sugar, yeast, and sea salt.',
    storage: 'Best enjoyed fresh on the day of baking. Crisp in a 170°C oven for 3 minutes before serving.',
    allergens: 'Contains wheat and dairy.',
    image: IMAGES.prodButterCroissant,
    imageAlt: 'Flaky Butter Croissants',
    gallery: [
      { src: IMAGES.prodButterCroissant, alt: 'Flaky golden butter croissants', thumbAlt: 'Croissant closeup' },
      { src: IMAGES.catSnacks, alt: 'Golden flaky pastries', thumbAlt: 'Pastry assortment' },
      { src: IMAGES.galleryPastryCounter, alt: 'Morning pastry display', thumbAlt: 'Pastry display' },
      { src: IMAGES.catBeverages, alt: 'Coffee and pastry pairing', thumbAlt: 'Coffee pairing' },
    ],
    variantGroupLabel: 'Select Pack',
    variants: [
      { label: 'Pack of 2', price: 240, priceLabel: '₹240' },
      { label: 'Box of 4', price: 460, priceLabel: '₹460' },
      { label: 'Box of 8', price: 880, priceLabel: '₹880' },
    ],
    featuredOrder: 8,
    searchKeywords: ['croissant', 'butter', 'pastry', 'snacks', 'savouries', 'breakfast'],
  },
  {
    id: 'iced-espresso-latte',
    slug: 'iced-espresso-latte',
    name: 'Iced Espresso Latte',
    eyebrow: 'CRAFT BEVERAGE',
    category: 'beverages',
    categoryLabel: 'Beverages',
    availability: 'today',
    availabilityLabel: 'Available Today',
    mobileAvailabilityLabel: 'Today',
    basePrice: 220,
    priceDisplay: '₹220',
    shortDescription: 'Double-shot roasted espresso poured over chilled milk and ice.',
    mobileShortDescription: 'Double espresso and chilled milk.',
    detailIntro:
      'Single-estate Malabar & Chikmagalur espresso pulled fresh and poured over velvety cold milk and crystal ice.',
    description:
      'Balanced notes of toasted hazelnut, dark caramel, and cacao nibs—designed to pair effortlessly with our butter cookies and croissants.',
    ingredients: '100% Arabica double espresso, chilled farm milk (or oat milk on request), and filtered ice.',
    storage: 'Prepared fresh to order for immediate enjoyment or chilled takeaway.',
    allergens: 'Contains dairy (dairy-free oat milk option available on enquiry).',
    image: IMAGES.prodIcedLatte,
    imageAlt: 'Iced Espresso Latte',
    gallery: [
      { src: IMAGES.prodIcedLatte, alt: 'Iced Espresso Latte in tall glass', thumbAlt: 'Iced latte' },
      { src: IMAGES.catBeverages, alt: 'Beverages collection', thumbAlt: 'Beverages showcase' },
      { src: IMAGES.prodButterCroissant, alt: 'Pastry pairing', thumbAlt: 'Pastry pairing' },
      { src: IMAGES.galleryPastryCounter, alt: 'Cafe counter ambiance', thumbAlt: 'Cafe counter' },
    ],
    variantGroupLabel: 'Select Size',
    variants: [
      { label: 'Regular (300ml)', price: 220, priceLabel: '₹220' },
      { label: 'Large (420ml)', price: 270, priceLabel: '₹270' },
      { label: 'Oat Milk Large', price: 310, priceLabel: '₹310' },
    ],
    featuredOrder: 9,
    searchKeywords: ['coffee', 'espresso', 'latte', 'iced', 'beverages', 'drinks'],
  },
  {
    id: 'vanilla-cocoa-gelato',
    slug: 'vanilla-cocoa-gelato',
    name: 'Vanilla & Cocoa Gelato',
    eyebrow: 'CHILLED ARTISANAL',
    category: 'icecreams',
    categoryLabel: 'Ice Creams',
    availability: 'today',
    availabilityLabel: 'Available Today',
    mobileAvailabilityLabel: 'Today',
    basePrice: 260,
    priceDisplay: '₹260',
    shortDescription: 'Small-batch vanilla bean and dark chocolate gelato with crisp tuile.',
    mobileShortDescription: 'Vanilla bean and dark cocoa gelato.',
    detailIntro:
      'Slow-churned artisanal gelato marrying aromatic Madagascar vanilla bean with intense 70% dark chocolate swirls.',
    description:
      'Prepared in small batches for an ultra-dense, velvety spoonful without artificial stabilisers—served with a crisp butter tuile wafer.',
    ingredients: 'Whole farm milk, fresh cream, Madagascar vanilla pods, dark couverture chocolate, and raw cane sugar.',
    storage: 'Keep frozen at -18°C; temper for 5 minutes before scooping for ideal creaminess.',
    allergens: 'Contains dairy; wafer tuile contains wheat and butter.',
    image: IMAGES.prodVanillaGelato,
    imageAlt: 'Vanilla & Cocoa Gelato',
    gallery: [
      { src: IMAGES.prodVanillaGelato, alt: 'Vanilla and dark cocoa gelato', thumbAlt: 'Gelato scoops' },
      { src: IMAGES.catIcecreams, alt: 'Artisanal ice cream display', thumbAlt: 'Ice cream showcase' },
      { src: IMAGES.prodBrownies, alt: 'Warm brownie pairing', thumbAlt: 'Brownie pairing' },
      { src: IMAGES.prodTruffleDetail, alt: 'Dark cocoa garnish', thumbAlt: 'Cocoa garnish' },
    ],
    variantGroupLabel: 'Select Tub Size',
    variants: [
      { label: 'Double Scoop', price: 260, priceLabel: '₹260' },
      { label: '500ml Tub', price: 620, priceLabel: '₹620' },
      { label: '1L Party Tub', price: 1150, priceLabel: '₹1,150' },
    ],
    featuredOrder: 10,
    searchKeywords: ['gelato', 'ice cream', 'vanilla', 'cocoa', 'chocolate', 'chilled'],
  },
  {
    id: 'pistachio-butter-sables',
    slug: 'pistachio-butter-sables',
    name: 'Pistachio Butter Sables',
    eyebrow: 'ARTISAN CONFECTION',
    category: 'biscuits',
    categoryLabel: 'Biscuits & Cookies',
    availability: 'preorder',
    availabilityLabel: 'Pre-Order',
    mobileAvailabilityLabel: 'Pre-Order',
    basePrice: 420,
    priceDisplay: '₹420',
    shortDescription: 'Delicate shortbread rounds finished with roasted crushed pistachios.',
    mobileShortDescription: 'Shortbread with roasted pistachios.',
    detailIntro:
      'French-inspired sablé breton rounds enriched with toasted green pistachios and finished with a delicate sugar crust.',
    description:
      'Each batch is rolled by hand, chilled overnight, and baked in small trays so every bite crumbles effortlessly with roasted pistachio warmth.',
    ingredients: 'Pastry flour, cultured butter, roasted Iranian pistachios, icing sugar, egg yolk, and sea salt.',
    storage: 'Store airtight away from humidity for up to 12 days.',
    allergens: 'Contains wheat, dairy, eggs, and tree nuts (pistachios).',
    image: IMAGES.catBiscuits,
    imageAlt: 'Pistachio Butter Sables',
    gallery: [
      { src: IMAGES.catBiscuits, alt: 'Pistachio Butter Sables on stoneware', thumbAlt: 'Pistachio sables' },
      { src: IMAGES.prodButterCookies, alt: 'Fluted butter cookies', thumbAlt: 'Butter cookies' },
      { src: IMAGES.galleryPastryCounter, alt: 'Bakery gift tins', thumbAlt: 'Gift display' },
      { src: IMAGES.storyPatisserieCraft, alt: 'Pastry craft kitchen', thumbAlt: 'Pastry craft' },
    ],
    variantGroupLabel: 'Select Pack',
    variants: [
      { label: '200g Box', price: 420, priceLabel: '₹420' },
      { label: '400g Gift Tin', price: 790, priceLabel: '₹790' },
      { label: 'Festive Assortment', price: null, priceLabel: 'Contact for Price' },
    ],
    featuredOrder: 11,
    searchKeywords: ['pistachio', 'sables', 'cookies', 'biscuits', 'shortbread', 'preorder'],
  },
  {
    id: 'spiced-herb-savoury-puffs',
    slug: 'spiced-herb-savoury-puffs',
    name: 'Spiced Herb Savoury Puffs',
    eyebrow: 'SAVOURY BAKE',
    category: 'snacks',
    categoryLabel: 'Snacks & Savouries',
    availability: 'today',
    availabilityLabel: 'Available Today',
    mobileAvailabilityLabel: 'Today',
    basePrice: 160,
    priceDisplay: '₹160',
    shortDescription: 'Crisp, golden puff pastry twists seasoned with Malabar herbs.',
    mobileShortDescription: 'Golden puff twists with Malabar herbs.',
    detailIntro:
      'Shatteringly crisp laminated puff pastry twists brushed with butter and dusted with Tellicherry pepper, curry leaf, and roasted herbs.',
    description:
      'Inspired by Malabar tea-time favourites—light, flaky, and fragrant with toasted spices and aged cheddar.',
    ingredients: 'Wheat flour, pastry butter, Tellicherry black pepper, dried curry leaf, thyme, aged cheddar, and sea salt.',
    storage: 'Keep in an airtight container for 4 days; re-crisp briefly in a warm oven if desired.',
    allergens: 'Contains wheat and dairy.',
    image: IMAGES.catSnacks,
    imageAlt: 'Spiced Herb Savoury Puffs',
    gallery: [
      { src: IMAGES.catSnacks, alt: 'Golden spiced herb puff pastry twists', thumbAlt: 'Savoury puffs' },
      { src: IMAGES.prodButterCroissant, alt: 'Flaky laminated layers', thumbAlt: 'Laminated layers' },
      { src: IMAGES.galleryPastryCounter, alt: 'Evening snack counter', thumbAlt: 'Snack counter' },
      { src: IMAGES.catBread, alt: 'Fresh baked savouries', thumbAlt: 'Baked savouries' },
    ],
    variantGroupLabel: 'Select Pack',
    variants: [
      { label: 'Pack of 4', price: 160, priceLabel: '₹160' },
      { label: 'Box of 8', price: 300, priceLabel: '₹300' },
      { label: 'Party Platter', price: null, priceLabel: 'Contact for Price' },
    ],
    featuredOrder: 12,
    searchKeywords: ['savoury', 'puffs', 'snacks', 'spiced', 'malabar', 'herb', 'twists'],
  },
];

export const FEATURED_PRODUCTS = PRODUCTS.slice(0, 6);

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gallery-1',
    src: IMAGES.galleryPastryCounter,
    alt: 'Warm patisserie display counter bathed in sunlight',
    caption: 'Morning showcase of freshly glazed tarts, viennoiserie, and layer cakes.',
    colSpanClass: 'md:col-span-7',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-2',
    src: IMAGES.heroChocolateCake,
    alt: 'Artisan chocolate layer cake on ceramic stand',
    caption: 'Signature dark chocolate truffle cake resting on stoneware.',
    colSpanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3] md:aspect-auto',
  },
  {
    id: 'gallery-3',
    src: IMAGES.catBread,
    alt: 'Freshly baked sourdough boules',
    caption: 'Stone-baked sourdough boules cooling straight from the hearth.',
    colSpanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-4',
    src: IMAGES.catBiscuits,
    alt: 'Artisanal butter sables on stoneware',
    caption: 'Small-batch butter sablés and roasted pistachio biscuits.',
    colSpanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gallery-5',
    src: IMAGES.catBeverages,
    alt: 'Iced latte and hot chocolate',
    caption: 'Chilled espresso lattes and rich house hot chocolate.',
    colSpanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
];

export const POPULAR_SEARCHES: { label: string; term: string }[] = [
  { label: 'Chocolate Cake', term: 'Chocolate' },
  { label: 'Black Forest', term: 'Black Forest' },
  { label: 'Brownies', term: 'Brownies' },
  { label: 'Cookies', term: 'Cookies' },
  { label: 'Birthday Cakes', term: 'Birthday' },
  { label: 'Fresh Cream Cakes', term: 'Fresh Cream' },
];
