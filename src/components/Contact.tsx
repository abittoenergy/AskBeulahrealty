"use client";

import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { MAPS_EMBED_URL, MAPS_URL, SITE, whatsappLink } from "@/lib/site";
import type { PublicPlan } from "@/lib/content";
import { submitEnquiry } from "@/app/actions/enquiry";
import { Reveal } from "./Reveal";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "./icons";

const SOCIALS = [
  { label: "Facebook", href: SITE.socials.facebook, Icon: FacebookIcon },
  { label: "Instagram", href: SITE.socials.instagram, Icon: InstagramIcon },
  { label: "TikTok", href: SITE.socials.tiktok, Icon: TikTokIcon },
  { label: "YouTube", href: SITE.socials.youtube, Icon: YouTubeIcon },
];

const field =
  "w-full border-2 border-plum-600 bg-white px-4 py-3.5 font-medium text-ink placeholder:text-ink/40 outline-none transition focus:border-gold-400 focus:ring-4 focus:ring-gold-400/30";

export function Contact({ plans }: { plans: PublicPlan[] }) {
  const [plan, setPlan] = useState<string>(plans[0]?.id ?? "");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const selected = plans.find((p) => p.id === plan);

    const text = [
      "Hello AskBeulah Realty,",
      `My name is ${name}.`,
      selected
        ? `I'm interested in The Highland Pinnacle Estate on the ${selected.label} plan (${selected.price}).`
        : "I'm interested in The Highland Pinnacle Estate.",
      message && `Message: ${message}`,
      `You can reach me on ${phone}.`,
    ]
      .filter(Boolean)
      .join("\n");

    // Save the enquiry for the team, and open WhatsApp straight away so the
    // browser doesn't block the new tab. A failed save never stops the chat.
    void submitEnquiry(data).catch(() => undefined);
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contact" className="bg-plum-900 py-20 text-white sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="flex items-center gap-4 text-xs font-extrabold uppercase tracking-[0.25em] text-gold-400">
            <span className="h-[3px] w-10 bg-gold-400" />
            Get in touch
          </p>
          <h2 className="mt-6 text-4xl font-black uppercase leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
            Ready to <span className="text-gold-400">invest?</span>
            <br />
            Let&apos;s talk.
          </h2>
          <p className="mt-6 max-w-md text-lg font-medium leading-relaxed text-white/75">
            Send your details and we&apos;ll pick up the conversation on
            WhatsApp. Prefer a call? Dial the number below.
          </p>

          <div className="mt-10 space-y-4">
            <a
              href={`tel:${SITE.phoneTel}`}
              className="group flex items-center gap-5 border-2 border-plum-600 p-5 transition-colors hover:border-gold-400"
            >
              <span className="grid h-12 w-12 place-items-center bg-gold-400 text-plum-950">
                <Phone className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-bold uppercase tracking-widest text-white/55">
                  Call us
                </span>
                <span className="text-2xl font-black tracking-tight">{SITE.phoneDisplay}</span>
              </span>
            </a>

            <a
              href={`mailto:${SITE.email}`}
              className="group flex items-center gap-5 border-2 border-plum-600 p-5 transition-colors hover:border-gold-400"
            >
              <span className="grid h-12 w-12 place-items-center bg-white text-plum-900">
                <Mail className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold uppercase tracking-widest text-white/55">
                  Email
                </span>
                <span className="block truncate text-lg font-black tracking-tight sm:text-xl">{SITE.email}</span>
              </span>
            </a>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-5 border-2 border-plum-600 p-5 transition-colors hover:border-gold-400"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center bg-gold-400 text-plum-950">
                <MapPin className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold uppercase tracking-widest text-white/55">
                  Visit us · Open in Google Maps
                </span>
                <span className="block text-lg font-black leading-snug tracking-tight sm:text-xl">{SITE.address.street}</span>
                <span className="block text-sm font-semibold text-white/70">{SITE.address.city}</span>
              </span>
            </a>

            <a
              href={whatsappLink("Hello AskBeulah Realty, I'd like to make an enquiry.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-5 border-2 border-plum-600 p-5 transition-colors hover:border-gold-400"
            >
              <span className="grid h-12 w-12 place-items-center bg-[#25D366] text-white">
                <WhatsAppIcon className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-xs font-bold uppercase tracking-widest text-white/55">
                  WhatsApp
                </span>
                <span className="text-2xl font-black tracking-tight">Message us now</span>
              </span>
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <span className="text-sm font-bold text-white/60">{SITE.handle}</span>
            <ul className="flex gap-2">
              {SOCIALS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-10 w-10 place-items-center border-2 border-plum-600 text-white transition-colors hover:border-gold-400 hover:bg-gold-400 hover:text-plum-950"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <form onSubmit={onSubmit} className="stamp border-2 border-plum-950 bg-paper p-7 text-ink sm:p-10">
            <h3 className="text-2xl font-black uppercase tracking-tight text-plum-800">
              Make an enquiry
            </h3>
            <div className="mt-6 space-y-5">
              <label className="block">
                <span className="mb-2 block text-xs font-extrabold uppercase tracking-widest text-plum-800">Full name</span>
                <input name="name" required autoComplete="name" placeholder="Your name" className={field} />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-extrabold uppercase tracking-widest text-plum-800">Phone number</span>
                <input name="phone" required type="tel" autoComplete="tel" placeholder="080 0000 0000" className={field} />
              </label>

              {plans.length > 0 && (
              <fieldset>
                <legend className="mb-2 block text-xs font-extrabold uppercase tracking-widest text-plum-800">
                  Payment plan
                </legend>
                <div className={`grid gap-3 ${plans.length === 1 ? "grid-cols-1" : plans.length === 2 ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-3"}`}>
                  {plans.map((p) => (
                    <label key={p.id} className="cursor-pointer">
                      <input
                        type="radio"
                        name="plan"
                        value={p.id}
                        checked={plan === p.id}
                        onChange={() => setPlan(p.id)}
                        className="peer sr-only"
                      />
                      <span className="block border-2 border-plum-800 bg-white px-2 py-3 text-center transition peer-checked:bg-plum-800 peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-gold-400/50">
                        <span className="block text-[0.65rem] font-bold uppercase tracking-wider opacity-70">{p.label}</span>
                        <span className="text-xl font-black">{p.price}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              )}

              <label className="block">
                <span className="mb-2 block text-xs font-extrabold uppercase tracking-widest text-plum-800">
                  Message <span className="font-medium normal-case tracking-normal text-ink/45">(optional)</span>
                </span>
                <textarea name="message" rows={3} placeholder="Anything you'd like us to know" className={`${field} resize-none`} />
              </label>
            </div>

            <button
              type="submit"
              className="mt-7 inline-flex w-full items-center justify-center gap-3 bg-plum-800 px-6 py-4 text-sm font-extrabold uppercase tracking-widest text-white transition-colors hover:bg-plum-600"
            >
              Send on WhatsApp
              <Send className="h-4 w-4" />
            </button>
            <p className="mt-4 text-center text-xs font-medium text-ink/55">
              This opens WhatsApp with your details already filled in.
            </p>
          </form>
        </Reveal>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-gold-400">Our office</p>
              <p className="mt-2 text-xl font-black tracking-tight sm:text-2xl">
                {SITE.address.street}, {SITE.address.city}
              </p>
            </div>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-gold-400 hover:text-white"
            >
              <MapPin className="h-4 w-4" /> Get directions
            </a>
          </div>
          <div className="mt-5 border-2 border-plum-600">
            <iframe
              title="AskBeulah Realty on Google Maps"
              src={MAPS_EMBED_URL}
              className="block h-72 w-full border-0 sm:h-96"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
