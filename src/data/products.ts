export interface Product {
  id: string;
  name: string;
  description: string;
  oldPrice: number;
  newPrice: number;
  discount: number;
  rating: number;
  reviews: number;
  images: string[];
  category: string;
  inStock: boolean;
  stockCount: number;
  tags: string[];
  featured: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Royal Diamond Necklace",
    description: "An exquisite diamond necklace featuring a cascade of brilliant-cut diamonds set in 18K white gold. Each diamond has been hand-selected for exceptional clarity and fire, creating a breathtaking display of light.",
    oldPrice: 12999,
    newPrice: 9999,
    discount: 23,
    rating: 4.9,
    reviews: 128,
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1515562141589-67f0d569b986?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=600&fit=crop",
    ],
    category: "Necklaces",
    inStock: true,
    stockCount: 5,
    tags: ["diamond", "luxury", "new-arrival"],
    featured: true,
  },
  {
    id: "2",
    name: "Sapphire Elegance Ring",
    description: "A stunning sapphire ring surrounded by a halo of brilliant diamonds, set in platinum. The deep blue sapphire is natural and untreated, sourced from Sri Lanka.",
    oldPrice: 8500,
    newPrice: 6799,
    discount: 20,
    rating: 4.8,
    reviews: 95,
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&h=600&fit=crop",
    ],
    category: "Rings",
    inStock: true,
    stockCount: 8,
    tags: ["sapphire", "popular"],
    featured: true,
  },
  {
    id: "3",
    name: "Pearl Drop Earrings",
    description: "Elegant South Sea pearl drop earrings with diamond accents in 18K gold. These lustrous pearls exhibit a beautiful orient and are perfectly matched.",
    oldPrice: 4200,
    newPrice: 3499,
    discount: 17,
    rating: 4.7,
    reviews: 73,
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=600&h=600&fit=crop",
    ],
    category: "Earrings",
    inStock: true,
    stockCount: 12,
    tags: ["pearl", "elegant"],
    featured: true,
  },
  {
    id: "4",
    name: "Gold Heritage Bracelet",
    description: "A handcrafted 22K gold bracelet featuring intricate filigree work inspired by royal heritage designs. Each link is meticulously crafted by master artisans.",
    oldPrice: 6800,
    newPrice: 5499,
    discount: 19,
    rating: 4.6,
    reviews: 62,
    images: [
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&h=600&fit=crop",
    ],
    category: "Bracelets",
    inStock: true,
    stockCount: 7,
    tags: ["gold", "heritage"],
    featured: true,
  },
  {
    id: "5",
    name: "Emerald Luxe Pendant",
    description: "A magnificent Colombian emerald pendant set in 18K rose gold with a diamond-studded bail. The vivid green emerald is eye-clean with exceptional saturation.",
    oldPrice: 7200,
    newPrice: 5999,
    discount: 17,
    rating: 4.8,
    reviews: 84,
    images: [
      "https://images.unsplash.com/photo-1599458252573-56ae36120de1?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=600&h=600&fit=crop",
    ],
    category: "Pendants",
    inStock: true,
    stockCount: 4,
    tags: ["emerald", "luxury", "new-arrival"],
    featured: true,
  },
  {
    id: "6",
    name: "Diamond Eternity Band",
    description: "A classic diamond eternity band featuring round brilliant diamonds channel-set in platinum. Perfect as a wedding band or anniversary ring.",
    oldPrice: 5500,
    newPrice: 4299,
    discount: 22,
    rating: 4.9,
    reviews: 156,
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&h=600&fit=crop",
    ],
    category: "Rings",
    inStock: true,
    stockCount: 15,
    tags: ["diamond", "wedding", "popular"],
    featured: true,
  },
  {
    id: "7",
    name: "Ruby Passion Necklace",
    description: "A striking Burmese ruby necklace in 18K yellow gold. The pigeon blood red ruby is surrounded by a constellation of brilliant diamonds.",
    oldPrice: 15000,
    newPrice: 11999,
    discount: 20,
    rating: 4.7,
    reviews: 41,
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=600&fit=crop",
    ],
    category: "Necklaces",
    inStock: true,
    stockCount: 3,
    tags: ["ruby", "luxury"],
    featured: false,
  },
  {
    id: "8",
    name: "Vintage Rose Gold Watch",
    description: "An elegant timepiece featuring a mother-of-pearl dial with diamond hour markers, set in a rose gold case with an alligator leather strap.",
    oldPrice: 9800,
    newPrice: 7999,
    discount: 18,
    rating: 4.5,
    reviews: 58,
    images: [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=600&fit=crop",
    ],
    category: "Watches",
    inStock: true,
    stockCount: 6,
    tags: ["watch", "vintage"],
    featured: false,
  },
];

export const categories = [
  "All",
  "Necklaces",
  "Rings",
  "Earrings",
  "Bracelets",
  "Pendants",
  "Watches",
];

export const heroSlides = [
  {
    id: 1,
    title: "Timeless Elegance",
    subtitle: "Discover Our New Collection",
    description: "Handcrafted luxury jewelry that tells your unique story",
    image: "https://images.unsplash.com/photo-1515562141589-67f0d569b986?w=1400&h=700&fit=crop",
    cta: "Shop Now",
  },
  {
    id: 2,
    title: "Royal Heritage",
    subtitle: "Exclusive Diamond Collection",
    description: "Where brilliance meets artistry in every facet",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1400&h=700&fit=crop",
    cta: "Explore",
  },
  {
    id: 3,
    title: "Gift of Luxury",
    subtitle: "Up to 25% Off Selected Pieces",
    description: "Make every moment unforgettable with our curated selection",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1400&h=700&fit=crop",
    cta: "View Offers",
  },
];
