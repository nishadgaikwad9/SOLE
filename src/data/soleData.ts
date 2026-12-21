export type PageRoute = 'home' | 'shop' | 'product' | 'menu' | 'about' | 'contact';

export type ProductCategory =
  | 'all'
  | 'beans'
  | 'ground'
  | 'drinks'
  | 'accessories'
  | 'essentials'
  | 'gifts';

export interface ProductSizeOption {
  label: string;
  price: number;
}

export interface ProductItem {
  id: string;
  name: string;
  shortName: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  subtitleTag: string;
  price: number;
  summary: string;
  description: string;
  image: string;
  gallery: string[];
  roastOrSpecLabel: string;
  roastOrSpecValue: string;
  originOrMaterialLabel: string;
  originOrMaterialValue: string;
  notesOrDetailLabel: string;
  notesOrDetailValue: string;
  sizes: ProductSizeOption[];
  grindOptions?: string[];
  brewingInstructionsTitle: string;
  brewingInstructions: string;
  relatedIds: string[];
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  image: string;
  price: number;
  qty: number;
  size: string;
  grind?: string;
}

export interface MenuItem {
  name: string;
  description: string;
  price: number;
}

export interface MenuSection {
  id: string;
  eyebrow: string;
  title: string;
  items: MenuItem[];
}

export interface StoryPillar {
  eyebrow: string;
  title: string;
  description: string;
}

export interface CollectionCard {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  targetCategory: ProductCategory;
}

export const IMAGES = {
  heroCafePour:
    'https://lh3.googleusercontent.com/aida/ALJJyrDf00DEQSaVDvy7WzVKf1N6gNLMCMWdSFSOQIjG5M33WN1GUqkR-A6tvloqAFiE4Om-BJPQsIdTCOFo9AqPZFpG3CYZOG5Lcxxi0NZZRIXcrANDAq9c3svwOFZSpjg3tmg9bzzKBxvfyl0fuefpFe_AU38W8B4WQnwtXyapuYiHMq89A73pra_TjeNf0SwiTmGN9gmiOA9DaFK2LSaOsACWYle8CW9mr0R9oe9nvJSaTPikhEaoVyRP',
  storyCafeInterior:
    'https://lh3.googleusercontent.com/aida/ALJJyrAGoV5Uq7rqm9BG9h3Px9gJvqYMH4tfzU-zuwJXD0p5vYceuSXMCYiQwtoX7bDgtTQFVFN4jLLbH-uuGiUsLlH06cnjjVNfY27BDJ_PaY3HHt5Txn7bsttP5lmRmqDb2ty_LGYjj67Kr18_F9Ct69XnrKKnbVplYDe_IicS3bvx666Cq5WfmcNzTq_JSI_EkILstnXOiDHsfmzBAIc8BNcLW7fdnaDY4X0l4kgg2JSCRkEb2t9rgzsz91Dctvl6',
  menuBakeryCroissant:
    'https://lh3.googleusercontent.com/aida/ALJJyrAq_DOoO6neU1SoWFpE_30ow4LKbfmKnuYI-_2oS5eaVxxnpSs2o4C9SnYpnYuX8bmsvX8qromqqsC9UXzkZe8naZuSGbVZ5rrhs9G6yGL4v54L-PgMTH9xWOQZyYsGSfPM-7C8ZCPr3SuSF_zjzqrxy25bGUt-f9DIyxaXV4H39PtFscV0r-EKuv8_0TA5iIZANUOX6u7R3deZ-CuSE0c8-_VBv3uf0UJbBQK0LGMlKXzBPDtW4IgzXfmMo1bQpw',
  prodSignatureBeans:
    'https://lh3.googleusercontent.com/aida/ALJJyrCaP07YSu0nehO4J6Z0xb6LbUUhZpcPuctZytrS6YA3PO9qVef-B0uL_LNTEDg_cgSar_BxT4CPd7kY9OpTETroWqNzc-Y0kCssWa3FyrnZSBY--HveBDn00PBe_Us-kgR-5zBWREtgbu6Kvx8BkCr4yfQDJnVkr-a_G9zl9IN8nCZ7IEG1A1jDCwZFM4PZ0Gy3Xgb6eKx3oYgQvbGb3iDj0qkojapm4eP0oHlbTWNiZtr-2AA_6KEBq8_agQSu',
  colRoastedBeans:
    'https://lh3.googleusercontent.com/aida/ALJJyrCPQ5H2UyNVGvCZx9THYZAq_bVXtkCzRmsoQB7Xf9Hz4l6Y96omSA5iktcvdUEOHr9yCimGUg2A5--AVNGXSjXqjPF3vZLx13Cix_X-T10OKbc-9-xVpc3BdnKbybW9YQEkpOTZv3TeqJz_8_Fx4PtG36lyVwlGOSXWqKUXIPQvGPLgsuHAWvnxQi1WDvIkMYfnzjGx8ux_uY8myX1yMvA4eS6ccf8yeZEzKn22n3j7BKeR2S7fC1Kr2tAt',
  prodHouseGround:
    'https://lh3.googleusercontent.com/aida/ALJJyrA8_b0WsUVKjMp5ABOAbLJ0hlf75feuaqKVD3bQmSVLW6Qaca9TeJSwL-1w-ULSF-lvCKS62w04EozIJ0s_uxXdpqdisKxBtUrhINLtC9ATUHMQxGEUQ5VVVXRkTzQyoDjhAAFUXAXS_skfzQp_HNG2S6jYfAVrj1fWSEVLahPZezgKiZXvasuf4QkBAjVkkeazLFmQModQIffI-rcZ_Mc6E4esjH9o8spz8xMjDAj1eRgEmnN8dc9dhfPG',
  colSignatureBlends:
    'https://lh3.googleusercontent.com/aida/ALJJyrC-U5lTGrEn0dEMEMbYKLg4JFI3BH91WPgT9w3m1U3qR8pZ5pFtW4eofOnQIgS-do7d-6-mSL76ljQ2iwmh4me2ors7TsZCgBFpqoyoa2jKGpAMfPv0o_DlMakThwcCf7m5adMj35IY8ULYpSTyIoJKpCRJHqyah85Rnpi8Oz-DkLuqjCQM_KZQ5PqpDwIT2zxnr4Mf-SHt0fxKr20pdqvGNKtaKFfALtgnxT0K-YK0mrKTC9EZB1BGWu_exB17',
  prodColdBrew:
    'https://lh3.googleusercontent.com/aida/ALJJyrAUuRJSgHAoj_5IDGfFnCgjMxyO_o3uImZyWVSWPjp_iIfPeAwHBrbqAfyrJDosOhS0rnVtPsUEFfpLDdIK_4BnDj0H4Ua237eLf_yD1_3T3WdAHls1I9LuVHMn0jCtygEKbGHwR6IkYxlRJ4C0zO67Dk6697MhJI21sE6Pcj_yVUCR3nLqPP_z4AvUnBiJCm-ieqGnrowmhAXiyEuhwZyx0LD9lCXuIdRPOgmtWUYfzoyhzLsKWXYaeA',
  prodPourOverKit:
    'https://lh3.googleusercontent.com/aida/ALJJyrCAck4BJU7Tog7EgmSBoBYhNohV8c9psVEYM5qmMsK8my65FmTTf7Bj-laP243Atd5yU62rjKqRSB4bB1DbeNzhSeXDFbEuTQ9UL2Lhx7E7PEUEn69koqON3e3sIaITKruAhzsTRNB-2YOoWvR6ZdDgerNVUJLb0XCoCh9XN-tf_0UPC8aHypX0d3PQPsBX2QOJ7gwd4w3s1hUFtvT1bFaggAtpmsrlPe7nv3hEhsEDj_UDQcArrjb3BSFeSQ',
  prodCeramicMug:
    'https://lh3.googleusercontent.com/aida/ALJJyrBKKGqZEJzLKNStgt97d_s5PZN_hVksWnJ7YPAf9bti9dTp5QlPVeTRb3I9bttNeH9gFdY1iqwug1yrcO6ulZ4aJxK7c9WHGn7-tnGevedNqRe4FZUa8Fldy0AL8RjdDulvujjHagDlWDQ_3LXCdtuRrzcE3tz5UqBBUNwiyD4ndj2pL9d25z39DRor-fPm0N-LWnr8USdoq3Fx8RBAn68YeNaSGTNqngkrAUBZe7iPcIVZMzFGBeDImfwe',
  prodGiftBox:
    'https://lh3.googleusercontent.com/aida/ALJJyrBw4gjVpH8xe8pAhCUF8RZg78n_BD-6PMjdRBYTIZY41amOdl8Z4EyTBPrsC0i73e05ZlL7Q4ELNig5Ccq3kyiYydNRhevxll61q0GlkSolL5UaFU1F791ZzkBYrag695iZcDUqF02MoQJzqJytd54QB_RqxhmVx2hTfxpQY5-2Jtlr67HLonbwLIeynGDtZeDSX0Hjhqrrlh-koSkEwHrKlT3EldJeBqkt9evybiLFUiMsQhKpWW0',
} as const;

export const SHOP_CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'beans', label: 'Coffee Beans' },
  { id: 'ground', label: 'Ground Coffee' },
  { id: 'drinks', label: 'Coffee Drinks' },
  { id: 'accessories', label: 'Accessories' },
  { id: 'essentials', label: 'Café Essentials' },
  { id: 'gifts', label: 'Gift Sets' },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'signature-beans',
    name: 'Signature Coffee Beans',
    shortName: 'SŌLÉ Signature Beans',
    category: 'beans',
    categoryLabel: 'Coffee Beans',
    subtitleTag: 'Coffee Beans · Medium',
    price: 24.0,
    summary: '100% Arabica · Caramel & toasted hazelnut',
    description:
      'Our flagship medium roast crafted for velvety espresso and balanced morning pour-over. Expect warm notes of salted caramel, toasted hazelnut, and a lingering dark cacao finish.',
    image: IMAGES.prodSignatureBeans,
    gallery: [IMAGES.prodSignatureBeans, IMAGES.colRoastedBeans, IMAGES.heroCafePour],
    roastOrSpecLabel: 'Roast Level',
    roastOrSpecValue: 'Medium',
    originOrMaterialLabel: 'Origin',
    originOrMaterialValue: 'Colombia & Brazil',
    notesOrDetailLabel: 'Tasting Notes',
    notesOrDetailValue: 'Caramel, Hazelnut',
    sizes: [
      { label: '250g', price: 24.0 },
      { label: '500g', price: 44.0 },
      { label: '1kg', price: 78.0 },
    ],
    grindOptions: ['Whole Bean', 'Espresso', 'Pour-Over', 'French Press'],
    brewingInstructionsTitle: 'Brewing Instructions',
    brewingInstructions:
      'For pour-over: use 18g freshly ground coffee to 300ml water at 93°C (200°F). Bloom for 45 seconds, then pour slowly in concentric circles for a 2:45 total brew time.',
    relatedIds: ['ceramic-mug', 'pour-over-kit', 'classic-cold-brew'],
  },
  {
    id: 'yirgacheffe',
    name: 'Single-Origin Yirgacheffe',
    shortName: 'Single-Origin Yirgacheffe',
    category: 'beans',
    categoryLabel: 'Coffee Beans',
    subtitleTag: 'Coffee Beans · Light',
    price: 26.0,
    summary: 'Jasmine, bergamot & white peach',
    description:
      'Washed high-altitude Ethiopian Arabica roasted lightly to preserve its luminous floral aromatics. Delicate and tea-like in the cup with silky citrus sweetness.',
    image: IMAGES.colRoastedBeans,
    gallery: [IMAGES.colRoastedBeans, IMAGES.prodSignatureBeans, IMAGES.heroCafePour],
    roastOrSpecLabel: 'Roast Level',
    roastOrSpecValue: 'Light',
    originOrMaterialLabel: 'Origin',
    originOrMaterialValue: 'Gedeb, Ethiopia',
    notesOrDetailLabel: 'Tasting Notes',
    notesOrDetailValue: 'Jasmine, Bergamot',
    sizes: [
      { label: '250g', price: 26.0 },
      { label: '500g', price: 48.0 },
      { label: '1kg', price: 86.0 },
    ],
    grindOptions: ['Whole Bean', 'Pour-Over', 'Chemex', 'AeroPress'],
    brewingInstructionsTitle: 'Brewing Instructions',
    brewingInstructions:
      'Use 16g coffee to 270ml filtered water at 94°C (201°F). Pour in three gentle pulses for a crisp, aromatic 2:30 extraction.',
    relatedIds: ['pour-over-kit', 'ceramic-mug', 'signature-beans'],
  },
  {
    id: 'house-ground',
    name: 'House Blend Ground',
    shortName: 'House Blend Ground',
    category: 'ground',
    categoryLabel: 'Ground Coffee',
    subtitleTag: 'Ground Coffee · Filter',
    price: 22.0,
    summary: 'Pour-over & French press · 250g',
    description:
      'Freshly milled in small batches right after resting, calibrated for clean sweetness in daily filter brewers, drippers, and slow French press mornings.',
    image: IMAGES.prodHouseGround,
    gallery: [IMAGES.prodHouseGround, IMAGES.colRoastedBeans, IMAGES.prodPourOverKit],
    roastOrSpecLabel: 'Roast Level',
    roastOrSpecValue: 'Medium',
    originOrMaterialLabel: 'Origin',
    originOrMaterialValue: 'Huila & Antigua',
    notesOrDetailLabel: 'Tasting Notes',
    notesOrDetailValue: 'Brown Sugar, Pear',
    sizes: [
      { label: '250g', price: 22.0 },
      { label: '500g', price: 40.0 },
    ],
    grindOptions: ['Pour-Over', 'Auto Drip', 'French Press'],
    brewingInstructionsTitle: 'Brewing Instructions',
    brewingInstructions:
      'Combine 1:16 coffee to water ratio (e.g., 20g coffee to 320ml water at 93°C). Stir gently once during bloom and enjoy black or with warm oat milk.',
    relatedIds: ['ceramic-mug', 'pour-over-kit', 'ritual-gift-box'],
  },
  {
    id: 'espresso-ground',
    name: 'Velvet Espresso Ground',
    shortName: 'Velvet Espresso Ground',
    category: 'ground',
    categoryLabel: 'Ground Coffee',
    subtitleTag: 'Ground Coffee · Dark',
    price: 23.0,
    summary: 'Dark chocolate & crema · 250g',
    description:
      'A syrupy, full-bodied espresso blend sealed in our matte keepsake tin. Designed to cut effortlessly through steamed milk while delivering a rich amber crema.',
    image: IMAGES.colSignatureBlends,
    gallery: [IMAGES.colSignatureBlends, IMAGES.heroCafePour, IMAGES.prodSignatureBeans],
    roastOrSpecLabel: 'Roast Level',
    roastOrSpecValue: 'Medium-Dark',
    originOrMaterialLabel: 'Origin',
    originOrMaterialValue: 'Sul de Minas & Sumatra',
    notesOrDetailLabel: 'Tasting Notes',
    notesOrDetailValue: 'Dark Cacao, Almond',
    sizes: [
      { label: '250g Tin', price: 23.0 },
      { label: '500g Refill', price: 42.0 },
    ],
    grindOptions: ['Espresso Fine', 'Moka Pot'],
    brewingInstructionsTitle: 'Brewing Instructions',
    brewingInstructions:
      'Dose 18g into a double portafilter basket and extract 36g in 27–30 seconds at 92°C for a velvety, balanced shot.',
    relatedIds: ['ceramic-mug', 'classic-cold-brew', 'signature-beans'],
  },
  {
    id: 'classic-cold-brew',
    name: 'Classic Cold Brew',
    shortName: 'Classic Cold Brew',
    category: 'drinks',
    categoryLabel: 'Coffee Drinks',
    subtitleTag: 'Coffee Drinks · Cold Brew',
    price: 18.0,
    summary: '18-hour steep · 500ml amber glass',
    description:
      'Slow-steeped for 18 hours in cold filtered water using our chocolate-forward house roast. Smooth, low-acidity, and bottled fresh in UV-protective amber glass.',
    image: IMAGES.prodColdBrew,
    gallery: [IMAGES.prodColdBrew, IMAGES.heroCafePour, IMAGES.colRoastedBeans],
    roastOrSpecLabel: 'Steep Time',
    roastOrSpecValue: '18 Hours Cold',
    originOrMaterialLabel: 'Vessel',
    originOrMaterialValue: 'Amber Glass Bottle',
    notesOrDetailLabel: 'Tasting Notes',
    notesOrDetailValue: 'Cacao Nib, Molasses',
    sizes: [
      { label: '500ml', price: 18.0 },
      { label: '2 × 500ml', price: 32.0 },
    ],
    brewingInstructionsTitle: 'Serving Suggestions',
    brewingInstructions:
      'Pour 120ml concentrate over a tall glass of crystal ice with equal parts chilled water or silky oat milk. Keep refrigerated and enjoy within 14 days of opening.',
    relatedIds: ['ceramic-mug', 'signature-beans', 'ritual-gift-box'],
  },
  {
    id: 'pour-over-kit',
    name: 'Atelier Pour-Over Kit',
    shortName: 'Atelier Pour-Over Kit',
    category: 'accessories',
    categoryLabel: 'Accessories',
    subtitleTag: 'Accessories · Brewing Kit',
    price: 64.0,
    summary: 'Borosilicate dripper & ceramic base',
    description:
      'Everything needed for a serene hand-pour ritual at home. Pairs a hand-blown borosilicate glass carafe with a ribbed stoneware cone engineered for even extraction.',
    image: IMAGES.prodPourOverKit,
    gallery: [IMAGES.prodPourOverKit, IMAGES.heroCafePour, IMAGES.prodSignatureBeans],
    roastOrSpecLabel: 'Material',
    roastOrSpecValue: 'Borosilicate & Clay',
    originOrMaterialLabel: 'Capacity',
    originOrMaterialValue: '500ml Carafe',
    notesOrDetailLabel: 'Includes',
    notesOrDetailValue: 'Dripper, 40 Filters',
    sizes: [
      { label: 'Carafe + Dripper', price: 64.0 },
      { label: 'Kit + 250g Beans', price: 82.0 },
    ],
    brewingInstructionsTitle: 'Care Instructions',
    brewingInstructions:
      'Rinse paper filter with hot water before dosing. Both the glass server and ceramic cone are dishwasher safe; hand washing is recommended to preserve the matte glaze.',
    relatedIds: ['yirgacheffe', 'signature-beans', 'ceramic-mug'],
  },
  {
    id: 'ceramic-mug',
    name: 'Premium Ceramic Mug',
    shortName: 'Premium Ceramic Mug',
    category: 'essentials',
    categoryLabel: 'Café Essentials',
    subtitleTag: 'Café Essentials · Mug',
    price: 28.0,
    summary: 'Hand-glazed stoneware · 320ml',
    description:
      'Wheel-thrown stoneware finished in a warm speckled cream glaze with a subtly tapered rim that concentrates coffee aromatics while keeping your morning cup warm longer.',
    image: IMAGES.prodCeramicMug,
    gallery: [IMAGES.prodCeramicMug, IMAGES.storyCafeInterior, IMAGES.prodGiftBox],
    roastOrSpecLabel: 'Material',
    roastOrSpecValue: 'Stoneware Clay',
    originOrMaterialLabel: 'Capacity',
    originOrMaterialValue: '320ml (11 oz)',
    notesOrDetailLabel: 'Finish',
    notesOrDetailValue: 'Speckled Warm Glaze',
    sizes: [
      { label: 'Single Mug', price: 28.0 },
      { label: 'Set of 2', price: 50.0 },
    ],
    brewingInstructionsTitle: 'Care Instructions',
    brewingInstructions:
      'Microwave and dishwasher safe. Each mug is finished by hand, so subtle variations in glaze speckling and contour make every piece unique.',
    relatedIds: ['signature-beans', 'pour-over-kit', 'ritual-gift-box'],
  },
  {
    id: 'ritual-gift-box',
    name: 'Morning Ritual Gift Box',
    shortName: 'Morning Ritual Gift Box',
    category: 'gifts',
    categoryLabel: 'Gift Sets',
    subtitleTag: 'Gift Sets · Combo',
    price: 52.0,
    summary: 'Signature beans + ceramic mug combo',
    description:
      'Curated for slow weekend mornings and thoughtful gifting. Includes a 250g bag of our SŌLÉ Signature Coffee Beans alongside our hand-glazed stoneware mug in a linen-textured box.',
    image: IMAGES.prodGiftBox,
    gallery: [IMAGES.prodGiftBox, IMAGES.prodSignatureBeans, IMAGES.prodCeramicMug],
    roastOrSpecLabel: 'Box Contents',
    roastOrSpecValue: '250g Beans + Mug',
    originOrMaterialLabel: 'Packaging',
    originOrMaterialValue: 'Cotton Ribbon Box',
    notesOrDetailLabel: 'Gift Note',
    notesOrDetailValue: 'Handwritten Card',
    sizes: [
      { label: 'Classic Box', price: 52.0 },
      { label: 'Deluxe + Cold Brew', price: 68.0 },
    ],
    grindOptions: ['Whole Bean', 'Pour-Over', 'Espresso', 'French Press'],
    brewingInstructionsTitle: 'Inside the Box',
    brewingInstructions:
      '250g SŌLÉ Signature Beans roasted fresh to order, one 320ml hand-glazed stoneware mug, a brewing guide card, and complimentary gift wrapping.',
    relatedIds: ['signature-beans', 'ceramic-mug', 'pour-over-kit'],
  },
];

export const COLLECTIONS: CollectionCard[] = [
  {
    id: 'roasted-beans',
    eyebrow: '01 · Small-Batch Roasts',
    title: 'Single-Origin & House Beans',
    description: 'High-altitude Arabica micro-lots roasted weekly for clarity, sweetness, and aroma.',
    image: IMAGES.colRoastedBeans,
    targetCategory: 'beans',
  },
  {
    id: 'signature-blends',
    eyebrow: '02 · Ready to Brew',
    title: 'Ground Blends & Cold Brew',
    description: 'Dialed-in espresso tins, filter grinds, and 18-hour slow-steeped cold brew concentrates.',
    image: IMAGES.colSignatureBlends,
    targetCategory: 'ground',
  },
  {
    id: 'cafe-essentials',
    eyebrow: '03 · Objects of Ritual',
    title: 'Brewing Gear & Gift Sets',
    description: 'Borosilicate drippers, speckled stoneware mugs, and linen-wrapped morning gift boxes.',
    image: IMAGES.prodPourOverKit,
    targetCategory: 'accessories',
  },
];

export const MENU_SECTIONS: MenuSection[] = [
  {
    id: 'signature',
    eyebrow: 'House Creations',
    title: 'Signature SŌLÉ Drinks',
    items: [
      {
        name: 'Vanilla Oat Cortado',
        description: 'Double espresso, Madagascar vanilla bean, silky oat',
        price: 6.5,
      },
      {
        name: 'Spiced Espresso Tonic',
        description: 'Single-origin espresso, botanical tonic, cardamom, blood orange',
        price: 7.0,
      },
      {
        name: 'Honey Cinnamon Flat White',
        description: 'Raw wildflower honey, Ceylon cinnamon, microfoam',
        price: 6.75,
      },
    ],
  },
  {
    id: 'hot-coffee',
    eyebrow: 'Warm Classics',
    title: 'Hot Coffee & Espresso',
    items: [
      {
        name: 'Double Espresso',
        description: 'SŌLÉ Signature Blend · 40ml',
        price: 4.0,
      },
      {
        name: 'Cappuccino',
        description: 'Velvet foam & rich espresso · 180ml',
        price: 5.5,
      },
      {
        name: 'Classic Latte / Mocha',
        description: 'Steamed whole or oat milk · Optional 70% dark cacao',
        price: 6.0,
      },
    ],
  },
  {
    id: 'cold-coffee',
    eyebrow: 'Chilled & Slow-Steeped',
    title: 'Cold Coffee',
    items: [
      {
        name: 'Classic Cold Brew',
        description: '18-hour slow-steeped concentrate over crystal ice',
        price: 5.5,
      },
      {
        name: 'Iced SŌLÉ Latte',
        description: 'Double espresso poured over cold milk and ice',
        price: 6.25,
      },
    ],
  },
  {
    id: 'bakery',
    eyebrow: 'Baked Each Morning',
    title: 'Food & Bakery',
    items: [
      {
        name: 'Cultured Butter Croissant',
        description: 'Flaky, laminated French pastry served warm',
        price: 4.75,
      },
      {
        name: 'Brown Butter Almond Financier',
        description: 'Crisp edges, tender almond crumb',
        price: 4.25,
      },
    ],
  },
];

export const STORY_PILLARS: StoryPillar[] = [
  {
    eyebrow: '01 · Philosophy',
    title: 'Slow Mornings',
    description:
      'We design every cup, ceramic mug, and café corner to invite stillness—turning a daily habit into a tactile ritual.',
  },
  {
    eyebrow: '02 · Sourcing',
    title: 'Ethical Micro-Lots',
    description:
      'We partner directly with high-altitude Arabica farms in Colombia, Ethiopia, and Brazil, roasting in small batches each week.',
  },
  {
    eyebrow: '03 · Craft',
    title: 'What Makes Us Different',
    description:
      'From 18-hour cold-steeped concentrates to hand-glazed stoneware, every detail balances clarity of flavor with quiet beauty.',
  },
];
