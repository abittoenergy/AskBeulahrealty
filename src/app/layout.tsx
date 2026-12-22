import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const description =
  "AskBeulah Realty helps you buy property in Port Harcourt with clear paperwork and payment plans that fit. See The Highland Pinnacle Estate in Trans-Woji.";

export const metadata: Metadata = {
  // TODO: replace with the production domain once deployed
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "AskBeulah Realty | Invest Smart. Build Generational Wealth.",
    template: "%s | AskBeulah Realty",
  },
  description,
  applicationName: "AskBeulah Realty",
  keywords: [
    "AskBeulah Realty",
    "real estate Port Harcourt",
    "Trans-Woji",
    "The Highland Pinnacle Estate",
    "invest in real estate Nigeria",
  ],
  openGraph: {
    title: "AskBeulah Realty | Invest Smart. Build Generational Wealth.",
    description,
    siteName: "AskBeulah Realty",
    type: "website",
    locale: "en_NG",
    images: [
      {
        url: "/highland-pinnacle-flyer.jpg",
        width: 991,
        height: 1024,
        alt: "The Highland Pinnacle Estate, Trans-Woji, Port Harcourt",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#2e0f47",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${montserrat.variable} antialiased`}>
      <body className="min-h-screen bg-paper font-sans text-ink">{children}</body>
    </html>
  );
}
