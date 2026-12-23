export type Category = "delhi" | "agra" | "rajasthan";

export type TourPackage = {
  slug: string;
  title: string;
  category: Category;
  days: number;
  nights: number;
  groupLabel: string;
  rating: number;
  reviews: number;
  price: number;
  image: string;
  places: string[];
  overview: string;
  inclusions: string[];
};

export const categories: { id: Category; label: string }[] = [
  { id: "delhi", label: "Delhi" },
  { id: "agra", label: "Agra" },
  { id: "rajasthan", label: "Rajasthan" },
];

const defaultInclusions = [
  "Comfortable AC transport",
  "Handpicked 3★ / 4★ hotels",
  "Daily breakfast",
  "English / Hindi speaking guide",
  "All toll, parking & driver charges",
];

export const packages: TourPackage[] = [
  {
    slug: "2-nights-3-days-delhi-tour",
    title: "2 Nights 3 Days Delhi Tour",
    category: "delhi",
    days: 3,
    nights: 2,
    groupLabel: "Per Person",
    rating: 4.9,
    reviews: 128,
    price: 6599,
    image: "/images/dest-delhi.jpg",
    places: ["Red Fort", "Shantivan", "Raj Ghat", "India Gate", "Akshardham Temple", "Connaught Place", "Rashtrapati Bhavan"],
    overview:
      "Discover the heartbeat of India's capital in three well-paced days — from Mughal monuments of Old Delhi to the grand boulevards of Lutyens' New Delhi, with evenings free to explore the city's legendary food lanes.",
    inclusions: defaultInclusions,
  },
  {
    slug: "14-nights-15-days-spiritual-north-india",
    title: "14 Night 15 Days Delhi Tour",
    category: "delhi",
    days: 15,
    nights: 14,
    groupLabel: "Per Person",
    rating: 4.9,
    reviews: 86,
    price: 25999,
    image: "/images/blog-mountains.jpg",
    places: ["Delhi", "Allahabad", "Faizabad", "Ayodhya", "Sarnath", "Varanasi (Kashi)", "Gaya", "Bodh Gaya", "Haridwar", "Rishikesh", "Laxman Jhoola", "Kedarnath", "Gowrikund", "Badrinath", "Mana", "Joshimath", "Rudraprayag", "Delhi"],
    overview:
      "A soulful two-week circuit through North India's holiest towns — sacred ghats of Varanasi, the Buddhist heritage of Bodh Gaya and the Himalayan shrines of the Char Dham route, all starting and ending in Delhi.",
    inclusions: [...defaultInclusions, "Kedarnath helicopter assistance", "All darshan arrangements"],
  },
  {
    slug: "delhi-one-day-city-tour",
    title: "Delhi Packages",
    category: "delhi",
    days: 1,
    nights: 0,
    groupLabel: "Per Person",
    rating: 4.9,
    reviews: 212,
    price: 699,
    image: "/images/pkg-humayun.jpg",
    places: ["Chandni Chowk", "India Gate", "Red Fort", "Qutub Minar"],
    overview:
      "The perfect one-day introduction to Delhi. Ride through Chandni Chowk's bazaars, stand before the Red Fort and finish at the soaring Qutub Minar — all in a single comfortable day.",
    inclusions: ["AC transport", "Professional guide", "Bottled water", "All parking & tolls"],
  },
  {
    slug: "3-nights-4-days-agra-braj-tour",
    title: "3 Night 4 Days",
    category: "agra",
    days: 4,
    nights: 3,
    groupLabel: "Per Person",
    rating: 4.9,
    reviews: 74,
    price: 9999,
    image: "/images/pkg-taj-arch.jpg",
    places: ["Agra", "Mathura", "Vrindavan"],
    overview:
      "Combine the marble majesty of Agra with the devotional charm of Mathura and Vrindavan — Lord Krishna's birthplace — on this relaxed four-day Braj journey.",
    inclusions: defaultInclusions,
  },
  {
    slug: "agra-same-day-taj-mahal-tour",
    title: "One Day",
    category: "agra",
    days: 1,
    nights: 0,
    groupLabel: "Per Person",
    rating: 4.9,
    reviews: 318,
    price: 999,
    image: "/images/dest-agra.jpg",
    places: ["Taj Mahal", "Agra Fort"],
    overview:
      "Leave Delhi early via the Yamuna Expressway and witness the Taj Mahal in soft morning light, followed by the red sandstone ramparts of Agra Fort before heading back the same evening.",
    inclusions: ["AC transport", "Monument guide", "Skip-the-line assistance", "Bottled water"],
  },
  {
    slug: "agra-sunrise-heritage-tour",
    title: "Agra Sunrise Special",
    category: "agra",
    days: 2,
    nights: 1,
    groupLabel: "12 people",
    rating: 4.8,
    reviews: 51,
    price: 2999,
    image: "/images/pkg-taj-garden.jpg",
    places: ["Taj Mahal at Sunrise", "Mehtab Bagh", "Itimad-ud-Daulah", "Kinari Bazaar"],
    overview:
      "An overnight stay in Agra lets you catch the Taj at sunrise — the most magical hour — and enjoy the lesser-known 'Baby Taj' and the sunset view from Mehtab Bagh.",
    inclusions: defaultInclusions,
  },
  {
    slug: "4-days-3-nights-jaisalmer-desert-tour",
    title: "4 Days 3 Night",
    category: "rajasthan",
    days: 4,
    nights: 3,
    groupLabel: "Per Person",
    rating: 4.9,
    reviews: 97,
    price: 13999,
    image: "/images/pkg-golden-fort.jpg",
    places: ["Hawa Mahal", "Jaisalmer Fort", "Gadisar Lake", "Bada Bagh", "Kuldhara Village", "Khaba Fort", "Sam Sand Dunes", "Patwon Ki Haveli"],
    overview:
      "Golden forts, abandoned villages and a night under the stars at the Sam Sand Dunes — this desert escape captures the romance of Rajasthan's Thar.",
    inclusions: [...defaultInclusions, "Desert camp with dinner", "Camel safari"],
  },
  {
    slug: "jaipur-pink-city-tour",
    title: "Pink City Jaipur",
    category: "rajasthan",
    days: 3,
    nights: 2,
    groupLabel: "12 people",
    rating: 4.8,
    reviews: 64,
    price: 7499,
    image: "/images/dest-rajasthan.jpg",
    places: ["Hawa Mahal", "Amber Fort", "City Palace", "Jantar Mantar", "Nahargarh Fort"],
    overview:
      "Explore Jaipur's honey-pink palaces, ride up to the hilltop Amber Fort and shop for block prints and gems in the bustling old-city bazaars.",
    inclusions: defaultInclusions,
  },
  {
    slug: "golden-triangle-tour",
    title: "Golden Triangle Tour",
    category: "rajasthan",
    days: 6,
    nights: 5,
    groupLabel: "Per Person",
    rating: 5.0,
    reviews: 143,
    price: 18999,
    image: "/images/pkg-taj-sunset.jpg",
    places: ["Delhi", "Agra", "Taj Mahal", "Fatehpur Sikri", "Jaipur", "Amber Fort"],
    overview:
      "India's most-loved circuit: Delhi, Agra and Jaipur in six unhurried days, with the Taj Mahal, Fatehpur Sikri and Amber Fort as the highlights.",
    inclusions: defaultInclusions,
  },
];

export const getPackage = (slug: string) => packages.find((p) => p.slug === slug);
export const formatINR = (n: number) => n.toLocaleString("en-IN");
