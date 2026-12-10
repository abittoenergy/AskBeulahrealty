import { Reveal } from "./Reveal";

const STEPS = [
  {
    title: "Reach out",
    text: "Call or message us on WhatsApp. Ask anything you like.",
  },
  {
    title: "Choose a plan",
    text: "Settle on the 3, 6 or 12 month plan that fits your budget.",
  },
  {
    title: "Make your payments",
    text: "Pay according to your plan. We keep you updated at every step.",
  },
  {
    title: "Get your documents",
    text: "Receive the necessary documentation and own with confidence.",
  },
];

export function Process() {
  return (
    <section id="process" className="bg-sand py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="flex items-center gap-4 text-xs font-extrabold uppercase tracking-[0.25em] text-plum-600">
            <span className="h-[3px] w-10 bg-gold-400" />
            How it works
          </p>
          <h2 className="mt-6 text-4xl font-black uppercase leading-[1.02] tracking-tight text-plum-800 sm:text-5xl lg:text-6xl">
            Four steps.
            <br />
            That&apos;s all.
          </h2>
        </Reveal>

        <ol className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 80}>
              <div className="border-t-4 border-plum-800 pt-6">
                <span className="outline-num text-7xl font-black leading-none">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-xl font-extrabold uppercase tracking-tight text-plum-800">
                  {s.title}
                </h3>
                <p className="mt-3 font-medium leading-relaxed text-ink/70">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
