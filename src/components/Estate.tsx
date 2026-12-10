import {
  Droplets,
  Fence,
  FileText,
  MapPin,
  Route,
  ShieldCheck,
  Waves,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { AMENITIES, ESTATE } from "@/lib/site";
import { Reveal } from "./Reveal";

const ICONS: Record<(typeof AMENITIES)[number]["icon"], LucideIcon> = {
  power: Zap,
  water: Droplets,
  security: ShieldCheck,
  fence: Fence,
  road: Route,
  docs: FileText,
  drainage: Waves,
};

export function Estate() {
  return (
    <section id="estate" className="bg-plum-900 py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="grid items-end gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="flex items-center gap-4 text-xs font-extrabold uppercase tracking-[0.25em] text-gold-400">
              <span className="h-[3px] w-10 bg-gold-400" />
              The estate
            </p>
            <h2 className="mt-6 text-4xl font-black uppercase leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
              {ESTATE.name}
            </h2>
          </div>
          <div>
            <p className="inline-flex items-center gap-2 bg-gold-400 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-plum-950">
              <MapPin className="h-4 w-4" />
              {ESTATE.location}
            </p>
            <p className="mt-5 text-lg font-medium leading-relaxed text-white/75">
              Seven things we know every buyer asks about. Here is what the
              estate comes with.
            </p>
          </div>
        </Reveal>

        <ul className="mt-14 grid border-l-2 border-t-2 border-plum-600 sm:grid-cols-2 lg:grid-cols-4">
          {AMENITIES.map((a, i) => {
            const Icon = ICONS[a.icon];
            return (
              <Reveal as="li" key={a.title} delay={(i % 4) * 60}>
                <div className="group flex h-full flex-col border-b-2 border-r-2 border-plum-600 p-7 transition-colors hover:bg-plum-800">
                  <div className="flex items-start justify-between">
                    <Icon className="h-9 w-9 text-gold-400" strokeWidth={1.75} />
                    <span className="text-sm font-extrabold text-plum-600">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-8 text-lg font-extrabold uppercase leading-tight tracking-tight">
                    {a.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-white/65">
                    {a.text}
                  </p>
                </div>
              </Reveal>
            );
          })}

          <Reveal as="li" delay={240}>
            <a
              href="#contact"
              className="flex h-full min-h-56 flex-col justify-between border-b-2 border-r-2 border-plum-600 bg-gold-400 p-7 text-plum-950 transition-colors hover:bg-gold-300"
            >
              <p className="text-2xl font-black uppercase leading-tight tracking-tight">
                Secure your future with AskBeulah Realty
              </p>
              <span className="mt-6 text-xs font-extrabold uppercase tracking-widest">
                Make an enquiry →
              </span>
            </a>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
