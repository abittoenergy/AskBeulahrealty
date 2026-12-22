import {
  FileCheck,
  Handshake,
  MapPinned,
  MessagesSquare,
  Scale,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { SERVICES } from "@/lib/properties";

const ICONS: Record<(typeof SERVICES)[number]["icon"], LucideIcon> = {
  land: MapPinned,
  consult: MessagesSquare,
  buysell: Handshake,
  valuation: Scale,
  advice: TrendingUp,
  docs: FileCheck,
};

export function Services() {
  return (
    <section id="services" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="flex items-center gap-4 text-xs font-extrabold uppercase tracking-[0.25em] text-plum-600">
            <span className="h-[3px] w-10 bg-gold-400" />
            Our services
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl font-black uppercase leading-[1.02] tracking-tight text-plum-800 sm:text-5xl lg:text-6xl">
            Everything you need to <span className="marker">buy well</span>.
          </h2>
        </Reveal>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <Reveal as="li" key={s.title} delay={(i % 3) * 80}>
                <div className="h-full border-2 border-plum-800 bg-white p-7 transition-transform hover:-translate-y-1">
                  <span className="grid h-12 w-12 place-items-center bg-plum-800 text-gold-400">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 text-xl font-extrabold uppercase leading-tight tracking-tight text-plum-800">
                    {s.title}
                  </h3>
                  <p className="mt-3 font-medium leading-relaxed text-ink/70">{s.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
