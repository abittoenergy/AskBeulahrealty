import { Logo } from "./Logo";
import { MAPS_URL, SITE, whatsappLink } from "@/lib/site";
import { MapPin } from "lucide-react";
import { WhatsAppIcon } from "./icons";

async function Copyright() {
  "use cache";
  return (
    <p>
      © {new Date().getFullYear()} {SITE.name}. All rights reserved.
    </p>
  );
}

const EXPLORE: [string, string][] = [
  ["#about", "About"],
  ["#services", "Services"],
  ["#properties", "Properties"],
  ["#plans", "Plans"],
  ["/blog", "Blog"],
];

const MORE: [string, string][] = [
  ["#process", "How it works"],
  ["#consultants", "Consultants"],
  ["#contact", "Contact"],
  ["/portal/login", "Consultant log in"],
];

export function Footer({ home = "" }: { home?: "" | "/" }) {
  const to = (href: string) => (href.startsWith("#") ? `${home}${href}` : href);
  const linkCls = "text-sm font-semibold text-white/70 transition-colors hover:text-gold-400";
  const headCls = "text-xs font-extrabold uppercase tracking-[0.25em] text-gold-400";

  return (
    <footer className="border-t-4 border-gold-400 bg-plum-950 text-white/70">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-5 text-sm font-bold uppercase tracking-widest text-gold-400">{SITE.slogan}</p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 md:col-span-3">
          <ul className="space-y-3">
            <li className={headCls}>Explore</li>
            {EXPLORE.map(([href, label]) => (
              <li key={href}>
                <a href={to(href)} className={linkCls}>{label}</a>
              </li>
            ))}
          </ul>
          <ul className="space-y-3">
            <li className={headCls}>More</li>
            {MORE.map(([href, label]) => (
              <li key={href}>
                <a href={to(href)} className={linkCls}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-4 md:col-span-4">
          <p className={headCls}>Get in touch</p>
          <a href={`tel:${SITE.phoneTel}`} className="block text-2xl font-black tracking-tight text-white hover:text-gold-400">
            {SITE.phoneDisplay}
          </a>
          <a href={`mailto:${SITE.email}`} className="block text-sm font-semibold text-white/70 hover:text-gold-400">
            {SITE.email}
          </a>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-2 text-sm font-medium leading-snug text-white/70 transition-colors hover:text-gold-400"
          >
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
            <span>
              {SITE.address.street}
              <br />
              {SITE.address.city}
            </span>
          </a>
        </div>
      </div>
      <div className="border-t border-plum-800 py-6 text-center text-xs font-medium text-white/45">
        <Copyright />
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink("Hello AskBeulah Realty, I'd like to make an enquiry.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with AskBeulah Realty on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center border-2 border-plum-950 bg-[#25D366] text-white shadow-[4px_4px_0_0_#1f0833] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#1f0833]"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
