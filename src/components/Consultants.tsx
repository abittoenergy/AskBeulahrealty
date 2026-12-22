import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

const POINTS = [
  { n: "01", title: "Your own link", text: "Get a personal referral link. Every enquiry that comes through it is credited to you." },
  { n: "02", title: "Track everything", text: "Watch each lead move from first call to sale, right from your dashboard." },
  { n: "03", title: "Get paid", text: "Earn commission on every sale you bring in, and see exactly what is paid and what is pending." },
];

export function Consultants() {
  return (
    <section id="consultants" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="stamp grid gap-10 border-4 border-plum-950 bg-gold-400 p-8 sm:p-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <Reveal>
            <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-plum-800">For consultants</p>
            <h2 className="mt-5 text-4xl font-black uppercase leading-[1.02] tracking-tight text-plum-950 sm:text-5xl">
              Know people who want to invest?
              <br />
              <span className="text-plum-700">Earn from it.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg font-semibold leading-relaxed text-plum-950/80">
              Join the AskBeulah Realty consultant network. Share the estate with your circle and we handle the
              rest.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/portal/register"
                className="inline-flex items-center justify-center gap-3 bg-plum-900 px-8 py-4 text-sm font-extrabold uppercase tracking-widest text-white shadow-[5px_5px_0_0_#fff] transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[2px_2px_0_0_#fff]"
              >
                Become a consultant <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/portal/login"
                className="inline-flex items-center justify-center border-2 border-plum-950 px-8 py-4 text-sm font-extrabold uppercase tracking-widest text-plum-950 transition-colors hover:bg-plum-950 hover:text-gold-400"
              >
                Consultant log in
              </Link>
            </div>
          </Reveal>

          <ul className="space-y-6">
            {POINTS.map((p, i) => (
              <Reveal as="li" key={p.n} delay={i * 80}>
                <div className="flex gap-5 border-t-2 border-plum-950 pt-5">
                  <span className="text-3xl font-black leading-none text-plum-700">{p.n}</span>
                  <div>
                    <h3 className="text-lg font-extrabold uppercase tracking-tight text-plum-950">{p.title}</h3>
                    <p className="mt-1 font-semibold leading-relaxed text-plum-950/75">{p.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
