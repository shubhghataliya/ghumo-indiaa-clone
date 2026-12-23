export type Blog = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Travel Guide" | "Culture" | "Adventure" | "Tips";
  image: string;
  author: string;
  date: string;
  readTime: number;
  body: { heading?: string; text: string }[];
};

export const blogCategories = ["All", "Travel Guide", "Culture", "Adventure", "Tips"] as const;

export const blogs: Blog[] = [
  {
    slug: "kerala-backwaters-houseboat-guide",
    title: "A Slow Journey Through Kerala's Backwaters",
    excerpt: "Everything you need to know before booking a houseboat in Alleppey — the best season, routes and what to eat on board.",
    category: "Travel Guide",
    image: "/images/blog-kerala.jpg",
    author: "Ritika Sharma",
    date: "2026-11-28",
    readTime: 6,
    body: [
      { text: "Kerala's backwaters are a maze of lagoons, canals and lakes stretching more than 900 kilometres. Gliding through them on a traditional kettuvallam (houseboat) is one of the most peaceful experiences India has to offer." },
      { heading: "When to go", text: "October to March brings pleasant weather and calm waters. The monsoon months paint everything a vivid green but expect sudden showers." },
      { heading: "Choosing your houseboat", text: "Houseboats range from single-bedroom budget options to luxury floating villas. Always check for a licensed operator and ask whether meals are cooked fresh on board." },
      { heading: "What to eat", text: "Don't miss karimeen pollichathu (pearl spot fish in banana leaf), appam with stew and fresh tender coconut water bought straight from village shores." },
    ],
  },
  {
    slug: "golden-temple-amritsar-first-visit",
    title: "Your First Visit to the Golden Temple, Amritsar",
    excerpt: "Etiquette, the langar experience and the best time to see Harmandir Sahib glowing on the water.",
    category: "Culture",
    image: "/images/blog-golden-temple.jpg",
    author: "Harpreet Singh",
    date: "2026-11-12",
    readTime: 5,
    body: [
      { text: "Harmandir Sahib, the Golden Temple, welcomes more than 100,000 visitors every day regardless of faith. Its gilded sanctum reflected in the Amrit Sarovar is a sight that stays with you." },
      { heading: "Temple etiquette", text: "Cover your head, remove your shoes and wash your feet before entering. Scarves are provided free at the entrance." },
      { heading: "The langar", text: "The community kitchen serves free meals to everyone, around the clock. Sitting on the floor and sharing a simple meal with strangers is a humbling experience." },
    ],
  },
  {
    slug: "himalayan-winter-trek-beginners",
    title: "5 Beginner-Friendly Himalayan Winter Treks",
    excerpt: "Snow-covered trails that don't need technical experience — just warm layers and a sense of adventure.",
    category: "Adventure",
    image: "/images/blog-himalaya.jpg",
    author: "Arjun Mehta",
    date: "2026-10-30",
    readTime: 7,
    body: [
      { text: "Winter in the Himalaya transforms familiar trails into quiet, snow-blanketed wonderlands. These five treks are ideal for first-timers." },
      { heading: "Kedarkantha", text: "The classic winter trek: a gradual climb through pine forests to a summit with 360° views." },
      { heading: "Brahmatal", text: "Frozen alpine lakes and close-up views of Mt Trishul make this a photographer's favourite." },
      { heading: "Packing essentials", text: "Thermal base layers, a down jacket, waterproof trekking shoes, gaiters and a good pair of sunglasses for snow glare." },
    ],
  },
  {
    slug: "kashmir-in-spring",
    title: "Why Spring Is the Best Time to Visit Kashmir",
    excerpt: "Tulip gardens, meadows waking up and pleasant days — Kashmir truly lives up to its 'paradise on earth' title in April.",
    category: "Travel Guide",
    image: "/images/blog-kashmir.jpg",
    author: "Ritika Sharma",
    date: "2026-10-14",
    readTime: 4,
    body: [
      { text: "As the snow melts, the valleys of Kashmir burst into colour. Spring is short, but it's the most rewarding season to visit." },
      { heading: "Tulip festival", text: "Asia's largest tulip garden in Srinagar blooms for just a few weeks in April with over 1.5 million flowers." },
      { heading: "Pahalgam & Sonamarg", text: "The meadows turn emerald green, perfect for pony rides and gentle hikes along gushing rivers." },
    ],
  },
  {
    slug: "south-india-temple-trail",
    title: "The Great Temple Trail of Tamil Nadu",
    excerpt: "Towering gopurams, centuries-old rituals and the art of Dravidian architecture explained.",
    category: "Culture",
    image: "/images/blog-temple.jpg",
    author: "Meera Iyer",
    date: "2026-09-22",
    readTime: 6,
    body: [
      { text: "Tamil Nadu is home to some of the largest and most intricately carved temples in the world, many still in active worship after a thousand years." },
      { heading: "Madurai Meenakshi", text: "Its 14 gopurams are covered in thousands of painted figures. Visit for the evening ceremony when the deity is carried to the bedchamber." },
      { heading: "Thanjavur", text: "The Brihadeeswarar Temple, a UNESCO site, was built entirely of granite in 1010 AD." },
    ],
  },
  {
    slug: "smart-packing-tips-india-trip",
    title: "12 Smart Packing Tips for Your India Trip",
    excerpt: "From modest clothing for temples to the medicine kit you'll be glad you carried — a practical checklist.",
    category: "Tips",
    image: "/images/blog-mountains.jpg",
    author: "Arjun Mehta",
    date: "2026-09-05",
    readTime: 3,
    body: [
      { text: "India's climate and culture vary hugely by region, so smart packing makes every leg of your trip smoother." },
      { heading: "Clothing", text: "Pack light cotton for the plains, layers for the hills and at least one outfit that covers shoulders and knees for religious sites." },
      { heading: "Health kit", text: "Carry ORS sachets, a basic antiseptic, any prescription medicines and a reusable water bottle with a filter." },
    ],
  },
  {
    slug: "goa-beyond-the-beaches",
    title: "Goa Beyond the Beaches",
    excerpt: "Portuguese-era churches, spice plantations and quiet villages — discover Goa's other side.",
    category: "Travel Guide",
    image: "/images/blog-goa.jpg",
    author: "Meera Iyer",
    date: "2026-08-18",
    readTime: 5,
    body: [
      { text: "Goa is famous for its beaches, but a short drive inland reveals colourful Latin quarters, waterfalls and centuries-old churches." },
      { heading: "Fontainhas", text: "Panaji's Latin quarter is a maze of yellow and blue houses — perfect for a morning photo walk." },
      { heading: "Dudhsagar Falls", text: "The four-tiered waterfall is at its best just after the monsoon, between October and December." },
    ],
  },
];

export const getBlog = (slug: string) => blogs.find((b) => b.slug === slug);
export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
