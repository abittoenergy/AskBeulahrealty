import { ArrowRight, MapPin } from "lucide-react";
import type { PublicPlan } from "@/lib/content";
import { ESTATE, whatsappLink } from "@/lib/site";
import { EstateScene } from "./EstateScene";
import { WhatsAppIcon } from "./icons";

export function Hero({ plans }: { plans: PublicPlan[] }) {
  // "From" shows the highlighted plan (the lowest price) if there is one.
  const from = plans.find((p) => p.featured) ?? plans[0];
  const TICKER = [
    "The Highland Pinnacle Estate",
    "Trans-Woji, Port Harcourt",
    ...(from ? [`From ${from.price}`] : []),
    "Flexible payment plans",
    "Necessary documentation",
  ];
  return (
    <>
      <section id="top" className="bg-plum-900 pt-20 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-24">
          <div>
            <p className="inline-block bg-gold-400 px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-plum-950">
              Real estate in Port Harcourt
            </p>

            <h1 className="mt-7 text-[2.6rem] font-black uppercase leading-[0.98] tracking-tight sm:text-6xl lg:text-[4.6rem]">
              Invest smart.
              <br />
              Build <span className="text-gold-400">generational</span>
              <br />
              wealth.
            </h1>

            <p className="mt-8 max-w-lg text-lg font-medium leading-relaxed text-white/80">
              Buying property is a big decision, so we keep everything clear:
              the price, the paperwork and the payment plan. No pressure, no
              confusion.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#estate"
                className="group inline-flex items-center justify-center gap-3 bg-gold-400 px-8 py-4 text-sm font-extrabold uppercase tracking-widest text-plum-950 shadow-[5px_5px_0_0_#fff] transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[2px_2px_0_0_#fff]"
              >
                See the estate
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={whatsappLink(
                  "Hello AskBeulah Realty, I'd like to know more about your estates.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 border-2 border-white px-8 py-4 text-sm font-extrabold uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-plum-900"
              >
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp us
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="stamp overflow-hidden rounded-t-[999px] border-4 border-gold-400 bg-[#e4d3f3]">
              <EstateScene className="block aspect-[520/620] w-full" />
            </div>
            <div className="absolute -bottom-5 -left-2 flex items-center gap-3 border-2 border-plum-950 bg-white px-4 py-3 text-plum-950 sm:-left-6">
              <MapPin className="h-5 w-5 text-plum-700" />
              <span className="text-xs font-extrabold uppercase tracking-wider">
                {ESTATE.location}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* price ticker */}
      <div aria-hidden className="overflow-hidden border-y-2 border-plum-950 bg-gold-400 py-4">
        <div className="ticker flex w-max whitespace-nowrap">
          {[0, 1].map((n) => (
            <div key={n} className="flex shrink-0 items-center">
              {TICKER.map((t) => (
                <span
                  key={t + n}
                  className="flex items-center text-sm font-extrabold uppercase tracking-[0.15em] text-plum-950"
                >
                  <span className="px-8">{t}</span>
                  <span className="text-plum-700">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
