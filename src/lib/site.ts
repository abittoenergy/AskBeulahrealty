export const SITE = {
  name: "AskBeulah Realty",
  tagline: "Your Best Real Estate Marketing Agency",
  slogan: "Invest smart. Live better tomorrow.",
  phoneDisplay: "0813 491 0724",
  phoneTel: "+2348134910724",
  whatsapp: "2348134910724",
  email: "askbeulah001@gmail.com",
  address: {
    street: "20 Peremabiri Str. D-line, Opp. Brooklyn Hotel",
    city: "Port Harcourt, Rivers State",
  },
  handle: "@AskBeulahRealty",
  socials: {
    facebook: "https://facebook.com/AskBeulahRealty",
    instagram: "https://instagram.com/AskBeulahRealty",
    tiktok: "https://tiktok.com/@AskBeulahRealty",
    youtube: "https://youtube.com/@AskBeulahRealty",
  },
} as const;

export const ESTATE = {
  name: "The Highland Pinnacle Estate",
  location: "Trans-Woji, Port Harcourt",
} as const;

export const AMENITIES = [
  { icon: "power", title: "Dependable Power Supply", text: "Light that stays on." },
  { icon: "water", title: "Water Supply", text: "Water provision for the estate." },
  { icon: "security", title: "Advanced Security", text: "Your family and property looked after." },
  { icon: "fence", title: "Perimeter Fencing", text: "A secured boundary all round." },
  { icon: "road", title: "Good Road Network", text: "Roads you can drive on, rain or shine." },
  { icon: "docs", title: "Necessary Documentation", text: "Paperwork in order, so ownership is clear." },
  { icon: "drainage", title: "Good Drainage", text: "Water drains away, not into your compound." },
] as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

const MAP_QUERY = "20 Peremabiri Street, D-Line, Port Harcourt, Rivers State, Nigeria";

/**
 * Where the address links to. To send people to the Google Business profile instead,
 * set NEXT_PUBLIC_GOOGLE_MAPS_URL to the profile's share link.
 */
export const MAPS_URL =
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;

export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`;
