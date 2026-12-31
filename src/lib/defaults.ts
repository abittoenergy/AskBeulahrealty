// Starter content. It is copied into the database the first time an admin opens
// "Price plans" or "Client feedback"; after that, the admins own it.

export const DEFAULT_PLAN_FEATURES = ["Estate infrastructure included", "Necessary documentation"];

export const DEFAULT_PLANS = [
  {
    slug: "3-months",
    label: "3 Months",
    price: "₦45M",
    note: "Pay within 3 months and pay the least. This is the lowest price on offer.",
    tag: "Lowest price",
    featured: true,
    features: DEFAULT_PLAN_FEATURES,
    active: true,
    order: 1,
  },
  {
    slug: "6-months",
    label: "6 Months",
    price: "₦47M",
    note: "Half a year to settle up, for ₦2M more than the 3-month price.",
    tag: "",
    featured: false,
    features: DEFAULT_PLAN_FEATURES,
    active: true,
    order: 2,
  },
  {
    slug: "12-months",
    label: "12 Months",
    price: "₦50M",
    note: "A full year to pay, if you want the lightest monthly load.",
    tag: "",
    featured: false,
    features: DEFAULT_PLAN_FEATURES,
    active: true,
    order: 3,
  },
];

export const DEFAULT_TESTIMONIALS = [
  {
    name: "Erasmus Shammah",
    role: "",
    quote:
      "Working with this real estate team is an excellent experience. They are professional, responsive, transparent, and genuinely focused on helping clients find the right property. The entire process is smooth, from inspection to documentation and closing. Highly recommended for anyone looking for a trustworthy real estate company.",
    rating: 5,
    published: true,
    order: 1,
  },
  {
    name: "Yakubu Haruna",
    role: "",
    quote:
      "From the first conversation, I could tell they understood the real estate market. They helped me identify a property that actually made sense for my investment goals and handled the process professionally. Communication was excellent and everything went smoothly.",
    rating: 5,
    published: true,
    order: 2,
  },
];
