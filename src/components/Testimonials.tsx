import { Quote, Star } from "lucide-react";
import { Reveal } from "./Reveal";
import type { PublicTestimonial } from "@/lib/content";

export function Testimonials({ items }: { items: PublicTestimonial[] }) {
  if (items.length === 0) return null;
  return (
    <section id="feedback" className="bg-plum-900 py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="flex items-center gap-4 text-xs font-extrabold uppercase tracking-[0.25em] text-gold-400">
            <span className="h-[3px] w-10 bg-gold-400" />
            Feedback
          </p>
          <h2 className="mt-6 text-4xl font-black uppercase leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
            In our clients&apos; <span className="text-gold-400">words</span>.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {items.map((t, i) => (
            <Reveal key={t.id} delay={(i % 2) * 100} className={i % 2 === 1 ? "lg:mt-12" : ""}>
              <figure
                className={`relative h-full border-2 p-8 sm:p-10 ${
                  i % 2 === 0
                    ? "border-plum-950 bg-plum-950 shadow-[8px_8px_0_0_#e7b92c]"
                    : "border-plum-950 bg-plum-600 shadow-[8px_8px_0_0_#1f0833]"
                }`}
              >
                <Quote className="h-9 w-9 text-gold-400" aria-hidden />
                <div className="mt-5 flex gap-1 text-gold-400" role="img" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, n) => (
                    <Star key={n} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-5 text-lg font-medium leading-relaxed text-white/90">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-7 border-t-2 border-white/15 pt-5 text-sm font-extrabold uppercase tracking-widest text-gold-400">
                  {t.name}
                  {t.role && <span className="mt-1 block text-xs font-semibold normal-case tracking-normal text-white/60">{t.role}</span>}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
