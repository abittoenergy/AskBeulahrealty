import { Logo } from "./Logo";
import { SITE, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

async function Copyright() {
  "use cache";
  return (
    <p>
      © {new Date().getFullYear()} {SITE.name}. All rights reserved.
    </p>
  );
}

export function Footer() {
  return (
    <footer className="border-t-4 border-gold-400 bg-plum-950 text-white/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo />
          <p className="mt-4 text-sm font-bold uppercase tracking-widest text-gold-400">
            {SITE.slogan}
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-xs font-bold uppercase tracking-widest">
          {[
            ["#about", "About"],
            ["#services", "Services"],
            ["#properties", "Properties"],
            ["#estate", "The Estate"],
            ["#plans", "Plans"],
            ["#process", "How It Works"],
            ["#feedback", "Feedback"],
            ["#consultants", "Consultants"],
            ["#contact", "Contact"],
            ["/portal/login", "Consultant log in"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="transition-colors hover:text-gold-400">
              {label}
            </a>
          ))}
        </nav>

        <div className="md:text-right">
          <a href={`tel:${SITE.phoneTel}`} className="text-2xl font-black tracking-tight text-white hover:text-gold-400">
            {SITE.phoneDisplay}
          </a>
          <a href={`mailto:${SITE.email}`} className="mt-1 block text-sm font-bold text-white/70 hover:text-gold-400">
            {SITE.email}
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
