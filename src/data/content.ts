export interface HeroDish {
  id: string;
  index: string;
  category: string;
  name: string;
  displayWord: string;
  description: string;
  price: string;
  image: string;
  /** Optional .mp4/.webm sequence; when set, GSAP ScrollTrigger scrubs video.currentTime */
  videoUrl?: string;
  accentNote: string;
}

export interface CraftStep {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  duration: string;
}

export interface SpiceItem {
  index: string;
  name: string;
  origin: string;
  note: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  tag: string;
  image: string;
}

export interface CompactMenuItem {
  name: string;
  detail: string;
  price: string;
}

export interface TandoorCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  price: string;
  image: string;
}

/**
 * Centralized culinary asset & content registry.
 * Add `videoUrl` to any HeroDish to scrub frame-by-frame video on scroll,
 * or swap `image` paths with transparent/dark-background studio assets.
 */
export const HERO_DISHES: HeroDish[] = [
  {
    id: "chicken-dum-biryani",
    index: "01",
    category: "ROYAL HYDERABADI DUM",
    name: "Chicken Dum Biryani",
    displayWord: "Biriyani",
    description:
      "Aged basmati steeped in Kashmiri saffron and caramelized shallots, sealed under wheat dough over glowing tamarind embers.",
    price: "$34",
    image: "/images/dish-biryani.jpg",
    accentNote: "4-Hour Slow Dum",
  },
  {
    id: "butter-chicken",
    index: "02",
    category: "OLD DELHI HERITAGE",
    name: "Butter Chicken",
    displayWord: "Makhani",
    description:
      "Charcoal-kissed thigh folded into velvety heirloom tomato reduction, churned white butter, and toasted fenugreek.",
    price: "$32",
    image: "/images/dish-butter-chicken.jpg",
    accentNote: "12-Hour Tomato Velvet",
  },
  {
    id: "tandoori-chicken",
    index: "03",
    category: "CLAY OVEN CHARCOAL",
    name: "Tandoori Chicken",
    displayWord: "Tandoori",
    description:
      "Free-range half bird cured overnight in hung curd and Kashmiri chilli, blistered over white-hot charcoal.",
    price: "$30",
    image: "/images/dish-tandoori.jpg",
    accentNote: "480°C Tandoor Sear",
  },
  {
    id: "lamb-seekh-kebab",
    index: "04",
    category: "HAND-MINCED CHAR",
    name: "Lamb Seekh Kebab",
    displayWord: "Seekh",
    description:
      "Hand-chopped prime lamb shoulder laced with roasted cumin, fresh mint, and bone-marrow ghee on iron skewers.",
    price: "$36",
    image: "/images/dish-seekh-kebab.jpg",
    accentNote: "Skewered to Order",
  },
  {
    id: "paneer-tikka",
    index: "05",
    category: "ARTISANAL COTTAGE CURD",
    name: "Paneer Tikka",
    displayWord: "Tikka",
    description:
      "House-pressed malai paneer bathed in saffron-mustard marinade, charred beside heirloom peppers and mint emulsion.",
    price: "$28",
    image: "/images/dish-paneer-tikka.jpg",
    accentNote: "House-Pressed Daily",
  },
  {
    id: "dal-makhani",
    index: "06",
    category: "TWENTY-FOUR HOUR SIMMER",
    name: "Dal Makhani",
    displayWord: "Dal",
    description:
      "Whole black urad lentils coaxed over dying tandoor coals for twenty-four hours with cultured ghee and ginger.",
    price: "$26",
    image: "/images/dish-dal-makhani.jpg",
    accentNote: "Overnight Ember Simmer",
  },
  {
    id: "garlic-butter-naan",
    index: "07",
    category: "HAND-STRETCHED HEARTH",
    name: "Garlic Butter Naan",
    displayWord: "Naan",
    description:
      "Twenty-four-hour fermented dough slapped onto clay walls, brushed immediately with roasted garlic confit and desi ghee.",
    price: "$11",
    image: "/images/dish-garlic-naan.jpg",
    accentNote: "Cultured Ghee Glaze",
  },
  {
    id: "mango-lassi",
    index: "08",
    category: "CHILLED SAFFRON ELIXIR",
    name: "Mango Lassi",
    displayWord: "Lassi",
    description:
      "Ratnagiri Alphonso mango folded into stone-churned sweet curd, crowned with crushed green pistachio and saffron threads.",
    price: "$14",
    image:
      "https://images.unsplash.com/photo-1786783506766-417b842d3053?auto=format&fit=crop&w=1000&q=85",
    accentNote: "Alphonso Reserve",
  },
];

export const STORY_INLINE_IMAGES = {
  spices: "/images/spices-flatlay.jpg",
  basmati: "/images/craft-parboil.jpg",
  handi: "/images/craft-dum-seal.jpg",
};

export const CRAFT_STEPS: CraftStep[] = [
  {
    index: "01",
    title: "Marinate",
    subtitle: "TWELVE HOURS IN CLAY",
    description:
      "Prime cuts rest overnight in strained hung curd, crushed Kashmiri chilli, fried onion paste, and raw green papaya.",
    image: "/images/craft-marinate.jpg",
    duration: "12 HRS",
  },
  {
    index: "02",
    title: "Parboil",
    subtitle: "SEVENTY PERCENT AL DENTE",
    description:
      "Two-year aged basmati is washed seven times and steeped in bubbling whole-spice water infused with kewra and bay.",
    image: "/images/craft-parboil.jpg",
    duration: "07 MIN",
  },
  {
    index: "03",
    title: "Layer",
    subtitle: "SILT, SAFFRON & MINT",
    description:
      "Velvety rice, birista shallots, saffron milk, and mountain ghee are stacked inside heavy-bottomed hammered copper.",
    image:
      "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=1200&q=85",
    duration: "04 LAYERS",
  },
  {
    index: "04",
    title: "Dum Seal",
    subtitle: "LOCKED UNDER DOUGH",
    description:
      "A braid of wheat parda seals the rim completely; steam circulates gently over low embers until broken tableside.",
    image: "/images/craft-dum-seal.jpg",
    duration: "90 MIN",
  },
];

export const SPICES: SpiceItem[] = [
  {
    index: "01",
    name: "Saffron",
    origin: "Pampore, Kashmir",
    note: "Hand-harvested crimson stigmas steeped in warm A2 milk for honeyed floral depth.",
  },
  {
    index: "02",
    name: "Green Cardamom",
    origin: "Idukki, Kerala",
    note: "Sun-dried emerald pods cracked fresh each dawn for bright eucalyptus sweetness.",
  },
  {
    index: "03",
    name: "Black Cardamom",
    origin: "Sikkim Foothills",
    note: "Smoke-cured over open bamboo fires for resinous warmth and camphor backbone.",
  },
  {
    index: "04",
    name: "Clove",
    origin: "Nilgiri Hills",
    note: "Oil-rich unopened flower buds toasted dry until their heady spice pierces the broth.",
  },
  {
    index: "05",
    name: "Cinnamon",
    origin: "Malabar Coast",
    note: "Paper-thin true cassia bark quills offering delicate woody sweetness without bitterness.",
  },
  {
    index: "06",
    name: "Star Anise",
    origin: "Arunachal Highlands",
    note: "Eight-pointed pods anchoring the deeper meat stocks with lingering licorice perfume.",
  },
  {
    index: "07",
    name: "Bay Leaf",
    origin: "Uttarakhand Slopes",
    note: "Aromatic Indian tej patta leaves lending warm herbal bass notes to parboiling water.",
  },
  {
    index: "08",
    name: "Mace",
    origin: "Konkan Orchards",
    note: "Lacy golden aril blades that bind cream, tomato, and saffron into silk.",
  },
  {
    index: "09",
    name: "Shahi Jeera",
    origin: "High-Altitude Himachal",
    note: "Slender dark royal cumin seeds delivering earthy, citrus-kissed complexity.",
  },
  {
    index: "10",
    name: "Black Pepper",
    origin: "Tellicherry Coast",
    note: "Late-harvested berries dried in coastal sun for sharp, fruity, lingering heat.",
  },
  {
    index: "11",
    name: "Kewra",
    origin: "Ganjam, Odisha",
    note: "Copper-distilled pandanus blossom essence added by the drop just before sealing.",
  },
];

export const FEATURED_MENU_ITEMS: MenuItem[] = [
  {
    id: "menu-biryani",
    name: "Nizam's Chicken Dum Biryani",
    description:
      "Bone-in heritage chicken, saffron-kissed aged basmati, birista shallots, burhani raita, mirchi ka salan.",
    price: "$34",
    tag: "SIGNATURE HANDI",
    image: "/images/dish-biryani.jpg",
  },
  {
    id: "menu-butter-chicken",
    name: "Old Delhi Murgh Makhani",
    description:
      "Charred tandoori chicken tikka simmered in smoked heirloom tomato, cultured butter, and wild kasoori methi.",
    price: "$32",
    tag: "HEARTH CLASSIC",
    image: "/images/dish-butter-chicken.jpg",
  },
  {
    id: "menu-seekh",
    name: "Charcoal Lamb Seekh",
    description:
      "Hand-minced lamb shoulder, roasted chana, green chilli, caramelized bone-marrow glaze, charred lime.",
    price: "$36",
    tag: "TANDOOR SKEWER",
    image: "/images/dish-seekh-kebab.jpg",
  },
  {
    id: "menu-dal",
    name: "24-Hour Charcoal Dal Makhani",
    description:
      "Slow-braised black lentils rested overnight on dying embers, finished with white butter and ginger.",
    price: "$26",
    tag: "SLOW EMBER",
    image: "/images/dish-dal-makhani.jpg",
  },
  {
    id: "menu-paneer",
    name: "Saffron Malai Paneer Tikka",
    description:
      "Artisanal house-pressed paneer, stone-ground yellow chilli, charred bell pepper, mint-coriander emulsion.",
    price: "$28",
    tag: "VEGETARIAN",
    image: "/images/dish-paneer-tikka.jpg",
  },
  {
    id: "menu-naan",
    name: "Confit Garlic & Ghee Naan",
    description:
      "24-hour fermented dough blistered in clay, brushed with browned mountain ghee and Maldon sea salt.",
    price: "$11",
    tag: "CLAY HEARTH",
    image: "/images/dish-garlic-naan.jpg",
  },
];

export const BIRYANI_VARIETIES: CompactMenuItem[] = [
  {
    name: "Awadhi Mutton Dum Biryani",
    detail: "Slow-braised goat shoulder, rose water, saffron & bone broth",
    price: "$42",
  },
  {
    name: "Subz Zafrani Tarkari Biryani",
    detail: "Charred seasonal roots, smoked jackfruit, lotus seed & mint",
    price: "$29",
  },
  {
    name: "Malabar Prawn Moilee Biryani",
    detail: "Wild tiger prawns, curry leaf, Tellicherry pepper & coconut reduction",
    price: "$44",
  },
  {
    name: "Kashmiri Yakhni Lamb Pulao",
    detail: "Fennel-ginger stock, toasted almonds, golden raisins & shahi jeera",
    price: "$39",
  },
];

export const TABLE_ACCOMPANIMENTS: CompactMenuItem[] = [
  {
    name: "Smoked Burhani Raita",
    detail: "Whipped organic curd, roasted garlic oil & toasted cumin",
    price: "$9",
  },
  {
    name: "Hyderabadi Mirchi Ka Salan",
    detail: "Charred green chillies, sesame-peanut emulsion & tamarind",
    price: "$12",
  },
  {
    name: "Flaky Malabar Parotta",
    detail: "Hand-laminated griddle flatbread, cultured ghee layers",
    price: "$10",
  },
  {
    name: "Alphonso Mango Lassi",
    detail: "Chilled Ratnagiri mango curd, green pistachio & saffron",
    price: "$14",
  },
];

export const TANDOOR_GALLERY: TandoorCard[] = [
  {
    id: "tandoori-chicken",
    title: "Tandoori Chicken",
    subtitle: "CHARCOAL CLAY HEARTH",
    description:
      "Double-marinated in smoked Kashmiri chilli and hung yogurt, blistered over white-hot babul wood.",
    price: "$30",
    image: "/images/dish-tandoori.jpg",
  },
  {
    id: "lamb-seekh",
    title: "Lamb Seekh Kebab",
    subtitle: "HAND-MINCED SKEWERS",
    description:
      "Spiced prime lamb pressed onto forged iron rods, glazed with melting saffron ghee and fresh mint.",
    price: "$36",
    image: "/images/dish-seekh-kebab.jpg",
  },
  {
    id: "paneer-tikka",
    title: "Paneer Tikka",
    subtitle: "PRESSED ARTISAN CURD",
    description:
      "Velvety house curd seared to crisp amber edges, paired with charred shallots and green herb chutney.",
    price: "$28",
    image: "/images/dish-paneer-tikka.jpg",
  },
];

export const FEATURE_MEDIA = {
  spicesFlatlay: "/images/spices-flatlay.jpg",
  biryaniOverhead: "/images/biryani-overhead.jpg",
  pouringGhee: "/images/pouring-ghee.jpg",
  gheeCardLeft: "/images/dish-biryani.jpg",
  gheeCardRight: "/images/dish-butter-chicken.jpg",
};
