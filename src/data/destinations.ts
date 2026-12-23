import { packages, type Category } from "./packages";

export type Destination = {
  id: string;
  name: string;
  image: string;
  category?: Category;
  blurb: string;
};

export const destinations: Destination[] = [
  { id: "delhi", name: "Delhi", category: "delhi", image: "/images/dest-delhi.jpg", blurb: "Mughal grandeur meets modern capital." },
  { id: "agra", name: "Agra", category: "agra", image: "/images/dest-agra.jpg", blurb: "Home of the timeless Taj Mahal." },
  { id: "rajasthan", name: "Rajasthan", category: "rajasthan", image: "/images/dest-rajasthan.jpg", blurb: "Forts, palaces and golden dunes." },
  { id: "kerala", name: "Kerala", image: "/images/blog-kerala.jpg", blurb: "Palm-fringed backwaters and houseboats." },
  { id: "kashmir", name: "Kashmir", image: "/images/blog-kashmir.jpg", blurb: "Meadows and snow peaks of paradise." },
  { id: "punjab", name: "Amritsar", image: "/images/blog-golden-temple.jpg", blurb: "The serene Golden Temple." },
  { id: "himachal", name: "Himachal", image: "/images/blog-himalaya.jpg", blurb: "Snowy treks in the high Himalaya." },
  { id: "goa", name: "Goa", image: "/images/blog-goa.jpg", blurb: "Sun, sand and laid-back beaches." },
  { id: "tamil-nadu", name: "Tamil Nadu", image: "/images/blog-temple.jpg", blurb: "Towering Dravidian temples." },
];

export const listingCount = (d: Destination) =>
  d.category ? packages.filter((p) => p.category === d.category).length : 0;
