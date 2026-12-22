import { Check } from "lucide-react";
import { Reveal } from "./Reveal";
import { WHY_INVEST } from "@/lib/properties";

export function WhyUs() {
  return (
    <section id="why" className="bg-plum-950 py-20 text-white sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <Reveal>
          <p className="flex items-center gap-4 text-xs font-extrabold uppercase tracking-[0.25em] text-gold-400">
            <span className="h-[3px] w-10 bg-gold-400" />
            Do you know?
          </p>
          <h2 className="mt-6 text-4xl font-black uppercase leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
            Own verified land,
            <br />
            <span className="text-gold-400">no stress.</span>
          </h2>
          <p className="mt-8 max-w-xl text-lg font-medium leading-relaxed text-white/75">
            With {"AskBeulah's"} Realty, you can own verified land in prime locations with
            convenient instalment payment plans, no stress and no hidden charges.
          </p>
          <p className="mt-5 max-w-xl text-lg font-medium leading-relaxed text-white/75">
            We make land ownership simple, secure and rewarding, whether {"you're"} buying to
            build, invest, or grow generational wealth.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="stamp border-2 border-plum-950 bg-paper p-7 text-ink sm:p-10">
            <h3 className="text-2xl font-black uppercase tracking-tight text-plum-800">
              Why invest with us?
            </h3>
            <ul className="mt-6 divide-y-2 divide-plum-800/15">
              {WHY_INVEST.map((item) => (
                <li key={item} className="flex items-center gap-4 py-4">
                  <span className="grid h-7 w-7 shrink-0 place-items-center bg-plum-800 text-gold-400">
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </span>
                  <span className="font-extrabold uppercase tracking-tight text-plum-800">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
