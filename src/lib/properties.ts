// Property listings, copied from the AskBeulah's Realty "Available Properties" brochure.
// Edit this file to add, remove or re-price a listing: the website updates from it.

export type PriceOption = {
  /** e.g. "500 SQM", "3 Bedroom", "Phase 1". Leave out for a single price. */
  label?: string;
  price: string;
};

export type Listing = {
  name: string;
  location?: string;
  /** Short extra line, e.g. "Off-plan · 18-month payment plan". */
  note?: string;
  options: PriceOption[];
  /** Extra bullet points, e.g. amenities. */
  perks?: string[];
};

export type ListingSection = {
  title?: string;
  listings: Listing[];
};

export type PropertyTab = {
  id: "port-harcourt" | "abuja" | "off-plan";
  label: string;
  sections: ListingSection[];
};

export const PROPERTY_TABS: PropertyTab[] = [
  {
    id: "port-harcourt",
    label: "Port Harcourt",
    sections: [
      {
        listings: [
          { name: "Summerview Estate", location: "Abara-Etche", options: [{ price: "₦2.5M" }] },
          { name: "Brooklyn City Estate", location: "Igwuruta-Ali", options: [{ price: "₦3.5M" }] },
          { name: "Jade's Court Exclusive Estate", location: "Iriebe", options: [{ price: "₦25M" }] },
          {
            name: "Wealth City Estate",
            location: "Obiri-Ikwerre",
            options: [
              { label: "Phase 1", price: "₦30M" },
              { label: "Phase 2", price: "₦25M" },
              { label: "Commercial (with C of O)", price: "₦35M" },
            ],
          },
          { name: "Jasmine Heights Estate", location: "Eleme", options: [{ price: "₦5.5M" }] },
          {
            name: "Prime Court's Gardens",
            location: "Woji-Alesa",
            options: [
              { label: "Residential", price: "₦25M" },
              { label: "Commercial", price: "₦30M" },
            ],
          },
          { name: "Serenity Valley", location: "Isiokpo", options: [{ price: "₦4M" }] },
          { name: "Gracewood Residence", location: "Eneka", options: [{ price: "₦12M" }] },
          { name: "Prime Court Annex", location: "Woji-Alesa", options: [{ price: "₦40M" }] },
          { name: "Lakeview (Phase 2)", location: "Abara-Etche", options: [{ price: "₦1.5M" }] },
          { name: "Pearl Royale", options: [{ price: "₦2.5M" }] },
          { name: "Amber City", location: "Eneka", options: [{ price: "₦8M" }] },
          { name: "Imperial Crest", location: "Obirikwere", options: [{ price: "₦20M" }] },
          { name: "Estate at Igwuruta", location: "Igwuruta", options: [{ price: "₦20M" }] },
          {
            name: "Next Port Estate",
            location: "Elele Express Road, Rivers State",
            options: [{ price: "₦1.8M" }],
          },
          { name: "Cash Flow", location: "Elele", options: [{ price: "₦900K" }] },
          {
            name: "The Grosvenor",
            location: "Behind Salvation Ministries",
            options: [{ price: "₦15M & ₦25M" }],
          },
          { name: "Eden Luxury Resort", options: [{ price: "₦25M" }] },
          { name: "Treasure Estate", location: "Obirikwere", options: [{ price: "₦45M" }] },
          { name: "Pinnacle Estate", location: "Banana Highland, Woji-Alesa", options: [{ price: "₦45M" }] },
        ],
      },
    ],
  },
  {
    id: "abuja",
    label: "Abuja",
    sections: [
      {
        listings: [
          {
            name: "Maple Estate",
            location: "Katampe",
            note: "3 Bedroom block of flat",
            options: [{ price: "₦180M" }],
          },
          {
            name: "New Haven Estate Katampe",
            location: "Life Camp",
            note: "4 Bedroom duplex (carcass)",
            options: [{ price: "₦180M" }],
          },
          {
            name: "Tehila Estate Jahi",
            location: "Jahi, behind Next Cash and Carry",
            note: "4 Bedroom terrace duplex",
            options: [{ price: "₦400M" }],
          },
          {
            name: "Sunset Haven Estate",
            location: "Karsana",
            options: [
              { label: "500 SQM", price: "₦50M" },
              { label: "350 SQM", price: "₦35M" },
            ],
          },
          {
            name: "Skyline Crest Estate",
            location: "Hutu Royal",
            options: [
              { label: "2000 SQM", price: "₦135M" },
              { label: "750 SQM", price: "₦50M" },
              { label: "500 SQM", price: "₦38M" },
              { label: "400 SQM", price: "₦35M" },
              { label: "250 SQM", price: "₦18M" },
              { label: "150 SQM", price: "₦11M" },
            ],
          },
          {
            name: "Millionaire City Estate",
            location: "Kuchiako Layout, Kuje",
            options: [
              { label: "500 SQM", price: "₦5M" },
              { label: "350 SQM", price: "₦4M" },
              { label: "250 SQM", price: "₦3M" },
            ],
          },
          {
            name: "Golden Crest (Land)",
            location: "Apo Wase District",
            options: [
              { label: "500 SQM", price: "₦26M" },
              { label: "350 SQM", price: "₦22M" },
              { label: "250 SQM", price: "₦18M" },
            ],
          },
          {
            name: "Imperial Gardens (Land)",
            location: "Asokoro Ext. (Karu District)",
            options: [
              { label: "500 SQM", price: "₦60M" },
              { label: "400 SQM", price: "₦50M" },
              { label: "250 SQM", price: "₦36M" },
            ],
          },
          {
            name: "Vintage Gardens",
            location: "Jahi",
            options: [
              { label: "5 Bedroom fully detached + BQ", price: "₦850M" },
              { label: "5 Bedroom semi-detached + BQ", price: "₦750M" },
              { label: "4 Bedroom quadruplex + BQ", price: "₦650M" },
              { label: "4 Bedroom terrace + BQ", price: "₦500M" },
              { label: "3 Bedroom maisonette", price: "₦330M" },
              { label: "2 Bedroom apartment", price: "₦280M" },
              { label: "1 Bedroom apartment", price: "₦220M" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "off-plan",
    label: "Off-plan packages",
    sections: [
      {
        title: "Port Harcourt",
        listings: [
          {
            name: "Garden City",
            location: "Opposite Naf Harmony, G.R.A Phase IV",
            options: [
              { label: "2 Bedroom", price: "₦150M" },
              { label: "3 Bedroom", price: "₦185M" },
            ],
          },
          {
            name: "G.R.A Phase 2",
            location: "Port Harcourt",
            options: [
              { label: "1 Bedroom", price: "₦150M" },
              { label: "2 Bedroom", price: "₦250M" },
              { label: "3 Bedroom", price: "₦300M" },
              { label: "4 Bedroom duplex with BQ (Lemaco)", price: "₦850M" },
              { label: "4 Bedroom duplex, Peter Odili (Jubilee)", price: "₦420M" },
            ],
          },
          {
            name: "Sylvester's Place",
            location: "G.R.A Phase 2",
            note: "Off-plan · 18-month payment plan",
            options: [
              { label: "2 Bedroom", price: "₦230M" },
              { label: "3 Bedroom", price: "₦360M" },
            ],
            perks: [
              "Conference hall",
              "Swimming pool",
              "Children's play area",
              "Central air conditioning",
            ],
          },
          {
            name: "Concord Residence",
            location: "Rumibkwe",
            options: [
              { label: "3 Bedroom", price: "₦250M" },
              { label: "4 Bedroom", price: "₦300M" },
            ],
          },
          { name: "Revelation Residence", location: "Eneka", options: [{ price: "₦270M" }] },
        ],
      },
      {
        title: "Abuja",
        listings: [
          {
            name: "Prime City Estate",
            location: "Idu",
            options: [
              { label: "5 Bedroom", price: "₦270M" },
              { label: "4 Bedroom semi-detached", price: "₦230M" },
              { label: "4 Bedroom quadruplex", price: "₦200M" },
              { label: "4 Bedroom terrace", price: "₦180M" },
            ],
          },
          {
            name: "Grand Monarch Estate",
            location: "Kabusa",
            options: [
              { label: "500 SQM", price: "₦20M" },
              { label: "400 SQM", price: "₦18M" },
              { label: "250 SQM", price: "₦12M" },
            ],
          },
        ],
      },
    ],
  },
];

export const SERVICES = [
  { icon: "land", title: "Sales of landed properties", text: "Verified land in prime locations, on payment plans that fit." },
  { icon: "consult", title: "Real estate consulting", text: "Straight answers on where to buy, what to pay and what to avoid." },
  { icon: "buysell", title: "Property buying and selling", text: "We help you buy well, and sell at the right price." },
  { icon: "valuation", title: "Property valuation", text: "Know what a property is really worth before you commit." },
  { icon: "advice", title: "Investment advisory", text: "Match your budget and goals to the right property." },
  { icon: "docs", title: "Land documentation support", text: "Help getting the paperwork done properly." },
] as const;

export const WHY_INVEST = [
  "Government approved lands",
  "Strategic growth locations",
  "Flexible payment options",
  "Transparent documentation",
  "Professional real estate guidance",
] as const;

export const TESTIMONIALS = [
  {
    name: "Erasmus Shammah",
    quote:
      "Working with this real estate team is an excellent experience. They are professional, responsive, transparent, and genuinely focused on helping clients find the right property. The entire process is smooth, from inspection to documentation and closing. Highly recommended for anyone looking for a trustworthy real estate company.",
  },
  {
    name: "Yakubu Haruna",
    quote:
      "From the first conversation, I could tell they understood the real estate market. They helped me identify a property that actually made sense for my investment goals and handled the process professionally. Communication was excellent and everything went smoothly.",
  },
] as const;
