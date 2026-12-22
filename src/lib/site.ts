export const SITE = {
  name: "AskBeulah Realty",
  tagline: "Your Best Real Estate Marketing Agency",
  slogan: "Invest smart. Live better tomorrow.",
  phoneDisplay: "0813 491 0724",
  phoneTel: "+2348134910724",
  whatsapp: "2348134910724",
  email: "askbeulah001@gmail.com",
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

export const PLANS = [
  {
    id: "3-months",
    label: "3 Months",
    price: "₦45M",
    note: "Pay within 3 months and pay the least. This is the lowest price on offer.",
    tag: "Lowest price",
    featured: true,
  },
  {
    id: "6-months",
    label: "6 Months",
    price: "₦47M",
    note: "Half a year to settle up, for ₦2M more than the 3-month price.",
    tag: null,
    featured: false,
  },
  {
    id: "12-months",
    label: "12 Months",
    price: "₦50M",
    note: "A full year to pay, if you want the lightest monthly load.",
    tag: null,
    featured: false,
  },
] as const;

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
