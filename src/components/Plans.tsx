import { Check } from "lucide-react";
import type { PublicPlan } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import { Reveal } from "./Reveal";

export function Plans({ plans }: { plans: PublicPlan[] }) {
  if (plans.length === 0) return null;
  return (
    <section id="plans" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <p className="flex items-center gap-4 text-xs font-extrabold uppercase tracking-[0.25em] text-plum-600">
            <span className="h-[3px] w-10 bg-gold-400" />
            Payment plans
          </p>
          <h2 className="mt-6 text-4xl font-black uppercase leading-[1.02] tracking-tight text-plum-800 sm:text-5xl lg:text-6xl">
            Pick the pace
            <br />
            that <span className="marker">suits you</span>.
          </h2>
          <p className="mt-6 text-lg font-medium leading-relaxed text-ink/70">
            Same estate, same documents. The only difference is how long you
            take to pay. Pay faster and you pay less.
          </p>
        </Reveal>

        <ul className={`mt-14 grid gap-8 lg:gap-10 ${plans.length === 1 ? "max-w-md" : plans.length === 2 ? "max-w-4xl lg:grid-cols-2" : "lg:grid-cols-3"}`}>
          {plans.map((plan, i) => (
            <Reveal as="li" key={plan.id} delay={i * 100}>
              <div
                className={`relative flex h-full flex-col border-2 p-8 ${
                  plan.featured
                    ? "stamp border-plum-950 bg-plum-800 text-white"
                    : "border-plum-800 bg-white"
                }`}
              >
                {plan.tag && (
                  <span className="absolute -top-4 left-8 bg-gold-400 px-3 py-1.5 text-xs font-extrabold uppercase tracking-widest text-plum-950">
                    {plan.tag}
                  </span>
                )}
                <p
                  className={`text-sm font-extrabold uppercase tracking-[0.2em] ${
                    plan.featured ? "text-gold-400" : "text-plum-600"
                  }`}
                >
                  {plan.label}
                </p>
                <p className="mt-4 text-7xl font-black leading-none tracking-tight">
                  {plan.price}
                </p>
                <p
                  className={`mt-5 font-medium leading-relaxed ${
                    plan.featured ? "text-white/80" : "text-ink/70"
                  }`}
                >
                  {plan.note}
                </p>

                <ul
                  className={`mb-8 mt-6 space-y-3 border-t-2 pt-6 text-sm font-semibold empty:hidden ${
                    plan.featured ? "border-plum-600" : "border-plum-100"
                  }`}
                >
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <Check
                        className={`h-5 w-5 shrink-0 ${plan.featured ? "text-gold-400" : "text-plum-600"}`}
                        strokeWidth={3}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href={whatsappLink(
                    `Hello AskBeulah Realty, I'm interested in The Highland Pinnacle Estate on the ${plan.label} plan (${plan.price}).`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-auto block px-6 py-4 text-center text-sm font-extrabold uppercase tracking-widest transition-colors ${
                    plan.featured
                      ? "bg-gold-400 text-plum-950 hover:bg-gold-300"
                      : "bg-plum-800 text-white hover:bg-plum-600"
                  }`}
                >
                  Choose this plan
                </a>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
