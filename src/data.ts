// ─── Types ────────────────────────────────────────────────────────────────────
export type Page = "home" | "shop" | "product" | "cart" | "wishlist" | "orders";
export type AuthMode = "login" | "signup";

export interface Variant  { name: string; hex: string; image: string }
export interface Product  {
  id: number; name: string; price: number; oldPrice?: number;
  rating: number; reviews: number; category: string; style: string;
  badge?: string; sizes: string[]; variants: Variant[]; desc: string;
}
export interface CartItem {
  key: string; id: number; name: string; img: string;
  price: number; size: string; color: string; qty: number;
}
export interface Account { name: string; email: string }
export interface Order   {
  orderId: string; date: string; items: CartItem[];
  subtotal: number; discount: number; delivery: number; total: number; status: string;
}
export interface Filters  {
  category: string; style: string; color: string;
  size: string; maxPrice: number; sort: string;
}

// ─── Pexels CDN helper ────────────────────────────────────────────────────────
// w=480 → ~25 KB each image, loads in < 200 ms globally
const px = (id: number, w = 480) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

// ─── VERIFIED Pexels IDs — ALL unique, zero cross-category overlap ────────────

/* T-SHIRTS */
const T = [
  px(4255642),   // man red tee beard bushy grey bg
  px(8159072),   // man red tee tattoos white bg studio
  px(20755880),  // man printed tee BW portrait pensive
  px(20755886),  // man tires stool Jaipur BW studio
  px(1270076),   // man stool crossed-legs BW artistic
  px(19461512),  // man butterfly shirt sunglasses floor
  px(13995911),  // woman black tee moody dark bg
  px(14015387),  // man mesh shirt alternative black bg
];

/* SHIRTS */
const SH = [
  px(28967487),  // man white shirt sleeve adjust elegant
  px(3214788),   // man white shirt buttoning collar beard
  px(4295983),   // man beige dress shirt black pants
  px(14564841),  // man short hair refined indoor
  px(757316),    // man tuxedo formal BW artistic stool
  px(14564843),  // man beard white shirt staircase
  px(7562139),   // man mustard shirt beard close-up portrait
  px(3209639),   // man blue blazer white bg surprised pose
];

/* JEANS */
const J = [
  px(18533669),  // jeans camera cotton flowers beige backdrop
  px(18533668),  // jeans flat lay sunglasses accessories
  px(38561616),  // denim texture close-up stitching detail
  px(38652616),  // woman denim shirt leggings chair studio
  px(27204305),  // tan loafers on blue denim jeans
  px(39122413),  // woman denim outdoor flowers relaxing
  px(27204312),  // brown leather boots jeans red bg
  px(27204301),  // black heels stiletto denim jeans red bg
];

/* SHORTS */
const SHO = [
  px(31152187),  // muscular athlete flexing colorful studio
  px(9073247),   // man dumbbell gym tattoos lifting
  px(37517992),  // bodybuilder flexing studio portrait
  px(29686637),  // man under tree park casual shorts
  px(17373292),  // man yellow swim trunks pool tattoos
  px(9313077),   // boxer man black shorts gym intense
  px(10501522),  // strong man arms crossed gym tattoos
  px(9488953),   // checkered shorts marble pool surface
];

/* HOODIES */
const H = [
  px(20248583),  // man crouching stool hoodie white bg
  px(20248582),  // man sunglasses hoodie white bg modern
  px(20248584),  // woman hoodie sneakers stool white bg
  px(19461584),  // young adults hoodies studio urban duo
  px(35240860),  // man blue hoodie urban street outdoor
  px(28468584),  // man black hoodie orange pants squat
  px(35240866),  // man black hoodie bench mountain outdoor
  px(4295985),   // bearded man grey hoodie white bg
];

/* JACKETS */
const JK = [
  px(13768643),  // man black leather jacket sunglasses moody
  px(13438143),  // man black leather jacket dark bg dramatic
  px(1317712),   // man yellow jacket concrete wall vibrant
  px(38652618),  // woman red blazer heels white studio
  px(38652622),  // woman black coat sunglasses modern style
  px(38652621),  // woman black dress confident neutral bg
  px(38652624),  // woman black outfit sunglasses chair
  px(2364593),   // man jacket moody dramatic low-key portrait
];

/* SHOES */
const SN = [
  px(19869753),  // blue Adidas sneakers ladder white bg
  px(27113470),  // woman red sneakers blue bg lying
  px(19869759),  // blue sneakers box grey backdrop ladder
  px(27113471),  // silver sneakers denim jeans close-up
  px(27988922),  // woman purple sneakers roses purple bg
  px(14703446),  // Levi's sneaker white sole orange bg
  px(27100548),  // colorful sneakers basketball blue bg
  px(27988923),  // woman silver sneakers elegant grey studio
];

// ─── Hero & category banner images ───────────────────────────────────────────
export const HERO_IMG = `https://images.pexels.com/photos/9821886/pexels-photo-9821886.jpeg?auto=compress&cs=tinysrgb&w=1600`;

export const CAT_HEROES: Record<string, string> = {
  All:        HERO_IMG,
  "T-shirts": px(8159072,  1200),
  Shirts:     px(28967487, 1200),
  Jeans:      px(18533669, 1200),
  Shorts:     px(31152187, 1200),
  Hoodies:    px(19461584, 1200),
  Jackets:    px(13768643, 1200),
  Shoes:      px(19869753, 1200),
};

export const catBg: Record<string, string> = {
  "T-shirts": "#fff0ed",
  Shirts:     "#edf4ff",
  Jeans:      "#e9eef6",
  Shorts:     "#edfff4",
  Hoodies:    "#f3edff",
  Jackets:    "#f0f0f0",
  Shoes:      "#fff8ed",
};

// ─── Catalog ──────────────────────────────────────────────────────────────────
export const PRODUCTS: Product[] = [

  // ── T-SHIRTS ──────────────────────────────────────────────────────────────
  {
    id: 1, name: "Classic Red Crew-Neck Tee",
    price: 120, rating: 4.5, reviews: 451,
    category: "T-shirts", style: "Casual",
    sizes: ["XS","S","M","L","XL"],
    variants: [
      { name: "Red",      hex: "#c13a3a", image: T[0] },
      { name: "Crimson",  hex: "#a02020", image: T[1] },
    ],
    desc: "Dense cotton jersey with a relaxed silhouette — the perfect everyday essential.",
  },
  {
    id: 2, name: "Urban Graphic Print Tee",
    price: 130, oldPrice: 160, rating: 4.5, reviews: 198,
    category: "T-shirts", style: "Casual", badge: "Sale",
    sizes: ["XS","S","M","L","XL"],
    variants: [
      { name: "BW Print",   hex: "#2a2a2a", image: T[2] },
      { name: "Studio Dark",hex: "#444444", image: T[3] },
    ],
    desc: "Statement graphic on heavyweight cotton. Bold, wearable, and built to last.",
  },
  {
    id: 3, name: "Relaxed Oversized Tee",
    price: 95, rating: 4, reviews: 267,
    category: "T-shirts", style: "Casual", badge: "New",
    sizes: ["XS","S","M","L","XL"],
    variants: [
      { name: "Charcoal", hex: "#3a3a3a", image: T[4] },
      { name: "Ivory",    hex: "#f0ece0", image: T[5] },
    ],
    desc: "Oversized drop-shoulder tee in dense cotton — pairs with anything.",
  },
  {
    id: 4, name: "Women's Essential Black Tee",
    price: 110, rating: 4.5, reviews: 312,
    category: "T-shirts", style: "Casual",
    sizes: ["XS","S","M","L","XL"],
    variants: [
      { name: "Black",    hex: "#1a1a1a", image: T[6] },
      { name: "Dark Alt", hex: "#2a2a30", image: T[7] },
    ],
    desc: "Premium soft-touch tee with a flattering silhouette for everyday wear.",
  },

  // ── SHIRTS ────────────────────────────────────────────────────────────────
  {
    id: 5, name: "Oxford Button-Down Shirt",
    price: 180, rating: 4.5, reviews: 231,
    category: "Shirts", style: "Formal",
    sizes: ["XS","S","M","L","XL"],
    variants: [
      { name: "White",     hex: "#f2f0eb", image: SH[0] },
      { name: "Off-White", hex: "#e8e4da", image: SH[1] },
    ],
    desc: "Soft brushed oxford — polished for the office, easy for every day.",
  },
  {
    id: 6, name: "Beige Dress Shirt",
    price: 212, oldPrice: 232, rating: 5, reviews: 329,
    category: "Shirts", style: "Formal", badge: "Top pick",
    sizes: ["XS","S","M","L","XL"],
    variants: [
      { name: "Beige",    hex: "#c9b89a", image: SH[2] },
      { name: "Refined",  hex: "#d0c8b8", image: SH[3] },
    ],
    desc: "Crisp formal shirt for every important occasion. Classic elevated style.",
  },
  {
    id: 7, name: "Tuxedo Formal Shirt",
    price: 195, rating: 4.5, reviews: 121,
    category: "Shirts", style: "Party",
    sizes: ["XS","S","M","L","XL"],
    variants: [
      { name: "BW Formal",        hex: "#2a2a2a", image: SH[4] },
      { name: "Staircase White",  hex: "#f0ede8", image: SH[5] },
    ],
    desc: "Sharp tuxedo shirt for formal events. Timeless, tailored, confident.",
  },
  {
    id: 8, name: "Mustard Casual Shirt",
    price: 165, rating: 4, reviews: 184,
    category: "Shirts", style: "Casual",
    sizes: ["XS","S","M","L","XL"],
    variants: [
      { name: "Mustard",    hex: "#c9a330", image: SH[6] },
      { name: "Blue Blazer",hex: "#2d5fa8", image: SH[7] },
    ],
    desc: "Lightweight linen-blend shirt — relaxed, breezy, effortlessly cool.",
  },

  // ── JEANS ─────────────────────────────────────────────────────────────────
  {
    id: 9, name: "Cotton-Wash Skinny Jeans",
    price: 240, oldPrice: 260, rating: 3.5, reviews: 102,
    category: "Jeans", style: "Casual",
    sizes: ["28","30","32","34","36"],
    variants: [
      { name: "Beige Wash", hex: "#c8b890", image: J[0] },
      { name: "Indigo",     hex: "#5b7b9b", image: J[1] },
    ],
    desc: "Slim through the leg with enough stretch for easy movement. Faded wash.",
  },
  {
    id: 10, name: "Denim Straight-Leg Jeans",
    price: 235, rating: 4, reviews: 145,
    category: "Jeans", style: "Casual", badge: "Best seller",
    sizes: ["28","30","32","34","36"],
    variants: [
      { name: "Raw Denim", hex: "#2a3f5f", image: J[2] },
      { name: "Washed",    hex: "#4a6e8a", image: J[3] },
    ],
    desc: "Straight-leg raw denim with balanced rise. Ages beautifully with every wear.",
  },
  {
    id: 11, name: "Loafer-Style Wide Jeans",
    price: 210, rating: 4.5, reviews: 267,
    category: "Jeans", style: "Casual", badge: "New",
    sizes: ["26","28","30","32","34"],
    variants: [
      { name: "Tan Loafer",hex: "#b0906a", image: J[4] },
      { name: "Outdoor",   hex: "#607888", image: J[5] },
    ],
    desc: "Wide relaxed leg with flattering high-rise. Stacks perfectly at the ankle.",
  },
  {
    id: 12, name: "Party Night Jeans",
    price: 195, rating: 4.5, reviews: 88,
    category: "Jeans", style: "Party",
    sizes: ["28","30","32","34","36"],
    variants: [
      { name: "Brown Boot",hex: "#9b6040", image: J[6] },
      { name: "Black Heel",hex: "#1c1a2a", image: J[7] },
    ],
    desc: "Bold structured jeans for evening — sleek, modern, and eye-catching.",
  },

  // ── SHORTS ────────────────────────────────────────────────────────────────
  {
    id: 13, name: "Athlete Flex Training Shorts",
    price: 90, oldPrice: 110, rating: 4, reviews: 83,
    category: "Shorts", style: "Gym",
    sizes: ["XS","S","M","L","XL"],
    variants: [
      { name: "Athlete",hex: "#4a3a6a", image: SHO[0] },
      { name: "Power",  hex: "#2a3a2a", image: SHO[1] },
    ],
    desc: "Four-way stretch training shorts with clean athletic cut and zip pocket.",
  },
  {
    id: 14, name: "Gym Studio Shorts",
    price: 80, rating: 3.5, reviews: 74,
    category: "Shorts", style: "Gym",
    sizes: ["XS","S","M","L","XL"],
    variants: [
      { name: "Studio",hex: "#3a3a2a", image: SHO[2] },
      { name: "Park",  hex: "#5a7a5a", image: SHO[3] },
    ],
    desc: "Durable gym shorts for intense sessions — flexible and breathable.",
  },
  {
    id: 15, name: "Pool Swim Trunks",
    price: 70, rating: 4, reviews: 96,
    category: "Shorts", style: "Casual",
    sizes: ["XS","S","M","L","XL"],
    variants: [
      { name: "Yellow",hex: "#d4a020", image: SHO[4] },
      { name: "Black", hex: "#1c1c1e", image: SHO[5] },
    ],
    desc: "Lightweight swim trunks with stretch waistband and quick-dry fabric.",
  },
  {
    id: 16, name: "Boxer Combat Shorts",
    price: 85, rating: 4.5, reviews: 116,
    category: "Shorts", style: "Gym",
    sizes: ["XS","S","M","L","XL"],
    variants: [
      { name: "Boxer",   hex: "#2a2a2a", image: SHO[6] },
      { name: "Checkered",hex:"#7a8090", image: SHO[7] },
    ],
    desc: "Combat-inspired training shorts for maximum gym performance.",
  },

  // ── HOODIES ───────────────────────────────────────────────────────────────
  {
    id: 17, name: "Heavyweight Studio Hoodie",
    price: 225, rating: 5, reviews: 519,
    category: "Hoodies", style: "Casual",
    sizes: ["XS","S","M","L","XL","2XL"],
    variants: [
      { name: "Crouching Dark",hex: "#474747", image: H[0] },
      { name: "Sunnies Black", hex: "#1c1c1e", image: H[1] },
    ],
    desc: "Premium heavyweight fleece hoodie — structured, cozy, built for every day.",
  },
  {
    id: 18, name: "Women's Street Hoodie",
    price: 205, rating: 4.5, reviews: 204,
    category: "Hoodies", style: "Casual",
    sizes: ["XS","S","M","L","XL"],
    variants: [
      { name: "Black Stool", hex: "#1c1c1e", image: H[2] },
      { name: "Urban Duo",   hex: "#2a2a40", image: H[3] },
    ],
    desc: "Relaxed women's hoodie for streetwear and casual daily outfits.",
  },
  {
    id: 19, name: "Blue Urban Hoodie",
    price: 195, rating: 4.5, reviews: 178,
    category: "Hoodies", style: "Casual", badge: "New",
    sizes: ["XS","S","M","L","XL"],
    variants: [
      { name: "Blue Street",hex: "#2d5680", image: H[4] },
      { name: "Squat Black", hex: "#c87030", image: H[5] },
    ],
    desc: "Dropped shoulder hoodie — the definitive urban layering piece.",
  },
  {
    id: 20, name: "Mountain Outdoor Hoodie",
    price: 215, rating: 5, reviews: 312,
    category: "Hoodies", style: "Gym",
    sizes: ["XS","S","M","L","XL"],
    variants: [
      { name: "Mountain Grey",hex: "#4a5060", image: H[6] },
      { name: "Bearded Grey", hex: "#808080", image: H[7] },
    ],
    desc: "Performance hoodie for active days — odour-resistant and breathable.",
  },

  // ── JACKETS ───────────────────────────────────────────────────────────────
  {
    id: 21, name: "Black Leather Moto Jacket",
    price: 340, rating: 4.5, reviews: 203,
    category: "Jackets", style: "Party",
    sizes: ["XS","S","M","L","XL"],
    variants: [
      { name: "Moto Black",  hex: "#1a1a1a", image: JK[0] },
      { name: "Dark Moody",  hex: "#121212", image: JK[1] },
    ],
    desc: "Premium moto leather jacket — timeless edge, clean lines, zero compromise.",
  },
  {
    id: 22, name: "Yellow Statement Jacket",
    price: 280, rating: 4, reviews: 109,
    category: "Jackets", style: "Casual", badge: "New",
    sizes: ["XS","S","M","L","XL"],
    variants: [
      { name: "Yellow",    hex: "#d8b030", image: JK[2] },
      { name: "Red Blazer",hex: "#c03434", image: JK[3] },
    ],
    desc: "Eye-catching statement jacket — wear it and let the colour do the talking.",
  },
  {
    id: 23, name: "Women's Elegant Black Coat",
    price: 310, rating: 4.5, reviews: 157,
    category: "Jackets", style: "Formal",
    sizes: ["XS","S","M","L","XL"],
    variants: [
      { name: "Black Coat",  hex: "#181818", image: JK[4] },
      { name: "Confident",   hex: "#1c1c1e", image: JK[5] },
    ],
    desc: "Elegant black coat with tailored fit — the ultimate formal outerwear.",
  },
  {
    id: 24, name: "Women's Sunglasses Jacket",
    price: 265, rating: 4, reviews: 88,
    category: "Jackets", style: "Party",
    sizes: ["XS","S","M","L","XL"],
    variants: [
      { name: "Black Sunnies",hex: "#1a1a1e", image: JK[6] },
      { name: "Moody Dark",   hex: "#2a2a2a", image: JK[7] },
    ],
    desc: "Party-ready jacket with a sleek silhouette and bold presence.",
  },

  // ── SHOES ─────────────────────────────────────────────────────────────────
  {
    id: 25, name: "Blue Adidas Court Sneaker",
    price: 180, rating: 4, reviews: 98,
    category: "Shoes", style: "Casual",
    sizes: ["40","41","42","43","44","45"],
    variants: [
      { name: "Blue Ladder",hex: "#3a6ba8", image: SN[0] },
      { name: "Red Sport",  hex: "#c13a3a", image: SN[1] },
    ],
    desc: "Classic court sneaker in bold colourway with premium cushioned sole.",
  },
  {
    id: 26, name: "Box Edition Blue Sneaker",
    price: 210, rating: 4.5, reviews: 176,
    category: "Shoes", style: "Casual",
    sizes: ["40","41","42","43","44","45"],
    variants: [
      { name: "Blue Grey",   hex: "#4a7ab8", image: SN[2] },
      { name: "Silver Denim",hex: "#a8a8b0", image: SN[3] },
    ],
    desc: "Limited-edition box-set sneaker for true sneaker enthusiasts.",
  },
  {
    id: 27, name: "Purple Fiesta Sneaker",
    price: 150, rating: 4, reviews: 143,
    category: "Shoes", style: "Party",
    sizes: ["40","41","42","43","44","45"],
    variants: [
      { name: "Purple",     hex: "#7c5cbf", image: SN[4] },
      { name: "Orange Logo",hex: "#d97035", image: SN[5] },
    ],
    desc: "Bold party sneaker — footwear that demands attention wherever you go.",
  },
  {
    id: 28, name: "Colourful Sport Runner",
    price: 165, rating: 4.5, reviews: 128,
    category: "Shoes", style: "Gym",
    sizes: ["40","41","42","43","44","45"],
    variants: [
      { name: "Colorful Blue",hex: "#4a8ab8", image: SN[6] },
      { name: "Silver Heel",  hex: "#9a9aaa", image: SN[7] },
    ],
    desc: "High-performance sport sneaker with rainbow accents and responsive cushioning.",
  },
];

// ─── Static config ────────────────────────────────────────────────────────────
export const CATEGORIES = ["All","T-shirts","Shirts","Jeans","Shorts","Hoodies","Jackets","Shoes"];
export const CAT_ICONS: Record<string, string> = {
  All:"🛍️","T-shirts":"👕",Shirts:"👔",Jeans:"👖",
  Shorts:"🩳",Hoodies:"🧥",Jackets:"🧤",Shoes:"👟",
};
export const STYLES    = ["All","Casual","Formal","Party","Gym"];
export const SORT_OPTS = ["Most Popular","Price: Low–High","Price: High–Low","Newest","Top Rated"];
export const COLORS    = [
  { label:"Red",    hex:"#ef4444", match:["red","crimson","coral","cherry"] },
  { label:"Blue",   hex:"#3b82f6", match:["blue","cobalt","navy","indigo","denim","washed","raw"] },
  { label:"White",  hex:"#f3f4f6", match:["white","ivory","chalk","cream","off-white","beige"] },
  { label:"Black",  hex:"#111827", match:["black","jet","dark","charcoal","moto","bw","moody"] },
  { label:"Grey",   hex:"#6b7280", match:["grey","gray","slate","stone","silver","bearded"] },
  { label:"Green",  hex:"#22c55e", match:["green","sage","forest","olive","teal","park"] },
  { label:"Brown",  hex:"#92400e", match:["brown","tan","loafer","mustard","boot","warm"] },
  { label:"Yellow", hex:"#eab308", match:["yellow","orange","gold","amber","purple","colorful"] },
];
export const DEFAULT_FILTERS: Filters = {
  category:"All", style:"All", color:"", size:"", maxPrice:400, sort:"Most Popular",
};

export const money = (n: number) => `$${Math.round(n)}`;
export const off   = (p: Product) =>
  p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;

export function filterProducts(f: Filters, q: string): Product[] {
  const s = q.trim().toLowerCase();
  return PRODUCTS.filter(p => {
    if (f.category !== "All" && p.category !== f.category) return false;
    if (f.style    !== "All" && p.style    !== f.style)    return false;
    if (f.size && !p.sizes.includes(f.size))               return false;
    if (p.price > f.maxPrice)                              return false;
    if (s && !`${p.name} ${p.category} ${p.style} ${p.desc}`.toLowerCase().includes(s)) return false;
    if (f.color) {
      const c = COLORS.find(c => c.label === f.color);
      if (c && !p.variants.some(v => c.match.some(t => v.name.toLowerCase().includes(t)))) return false;
    }
    return true;
  }).sort((a, b) => {
    if (f.sort === "Price: Low–High")  return a.price - b.price;
    if (f.sort === "Price: High–Low")  return b.price - a.price;
    if (f.sort === "Newest")           return b.id - a.id;
    if (f.sort === "Top Rated")        return b.rating - a.rating;
    return b.reviews - a.reviews;
  });
}

export function suggest(q: string) {
  const s = q.trim().toLowerCase();
  if (s.length < 2) return [];
  return PRODUCTS.filter(p => `${p.name} ${p.category}`.toLowerCase().includes(s)).slice(0, 6);
}

export const BRANDS = ["VERSACE","ZARA","GUCCI","PRADA","Calvin Klein","H&M","RALPH LAUREN","TOMMY HILFIGER"];

export const TESTIMONIALS = [
  { name:"Sarah M.", stars:5, role:"Verified buyer",
    text:"Blown away by the quality. Every piece has exceeded my expectations — I keep coming back." },
  { name:"Alex K.",  stars:5, role:"Verified buyer",
    text:"Finding clothes that match my style used to be hard. SHOP.CO makes it effortless." },
  { name:"James L.", stars:5, role:"Verified buyer",
    text:"The selection is exceptional. Unique fashion pieces I can't find anywhere else." },
  { name:"Mia R.",   stars:5, role:"Verified buyer",
    text:"Delivery was quick, packaging felt premium and the fit was exactly as described." },
  { name:"Omar P.",  stars:5, role:"Verified buyer",
    text:"Fabrics feel far better than the price suggests. SHOP.CO is my default wardrobe store." },
];

export const FAQS = [
  { q:"How long does delivery take?",        a:"Standard delivery 3-5 working days. Express next-day available before 4pm." },
  { q:"Can I return an item?",               a:"Yes — 30 days from delivery, unworn with tags attached. Full refund guaranteed." },
  { q:"How do I choose the right size?",     a:"Use the size guide on each product page. Between sizes? Size up for a relaxed fit." },
  { q:"What payment methods do you accept?", a:"All major cards, Apple Pay, Google Pay and PayPal at checkout." },
  { q:"Do you offer free shipping?",         a:"Yes — free standard shipping on all orders over $200." },
];
