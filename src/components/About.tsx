import { Reveal } from "./Reveal";

const POINTS = [
  {
    n: "01",
    title: "Invest smart",
    text: "Property has built more family wealth than almost anything else. We help you pick well, with the facts in front of you.",
  },
  {
    n: "02",
    title: "Papers in order",
    text: "Every estate we market comes with the necessary documentation. You will know exactly what you are buying and what you will hold.",
  },
  {
    n: "03",
    title: "A real person answers",
    text: "Call or message and someone picks up. We stay with you from your first question to the day you get your documents.",
  },
];

export function About() {
  return (
    <section id="about" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal>
            <p className="flex items-center gap-4 text-xs font-extrabold uppercase tracking-[0.25em] text-plum-600">
              <span className="h-[3px] w-10 bg-gold-400" />
              About us
            </p>
            <h2 className="mt-6 text-4xl font-black uppercase leading-[1.02] tracking-tight text-plum-800 sm:text-5xl lg:text-6xl">
              A big decision,
              <br />
              made <span className="marker">simple</span>.
            </h2>
          </Reveal>

          <Reveal delay={100} className="space-y-5 text-lg font-medium leading-relaxed text-ink/75 lg:pt-14">
            <p>
              AskBeulah Realty is a real estate marketing agency. We introduce
              you to estates, explain the options honestly and walk you through
              buying.
            </p>
            <p>
              Whether this is your first property or your fifth, the goal is the
              same: you invest smart today, so you can live better tomorrow.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 border-b-2 border-plum-800">
          {POINTS.map((p, i) => (
            <Reveal as="li" key={p.n} delay={i * 80}>
              <div className="grid items-baseline gap-3 border-t-2 border-plum-800 py-8 md:grid-cols-[9rem_1fr_1.4fr] md:gap-8">
                <span className="outline-num text-6xl font-black leading-none">{p.n}</span>
                <h3 className="text-2xl font-extrabold uppercase tracking-tight text-plum-800">
                  {p.title}
                </h3>
                <p className="font-medium leading-relaxed text-ink/70">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
