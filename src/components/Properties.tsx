"use client";

import { useId, useMemo, useState } from "react";
import { MapPin, Search } from "lucide-react";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./icons";
import { PROPERTY_TABS, type Listing } from "@/lib/properties";
import { whatsappLink } from "@/lib/site";

function matches(l: Listing, q: string) {
  if (!q) return true;
  const hay = [l.name, l.location, l.note, ...l.options.map((o) => `${o.label ?? ""} ${o.price}`)]
    .join(" ")
    .toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => hay.includes(word));
}

function ListingCard({ listing }: { listing: Listing }) {
  const single = listing.options.length === 1 && !listing.options[0].label;
  const message = `Hello AskBeulah Realty, I'm interested in ${listing.name}${
    listing.location ? ` (${listing.location})` : ""
  }. Please send me more details.`;

  return (
    <article className="flex h-full flex-col border-2 border-plum-800 bg-white">
      <header className="border-b-2 border-plum-800 bg-plum-800 px-5 py-4 text-white">
        <h3 className="text-lg font-extrabold uppercase leading-tight tracking-tight">{listing.name}</h3>
        {listing.location && (
          <p className="mt-1.5 flex items-start gap-1.5 text-sm font-semibold text-gold-300">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            {listing.location}
          </p>
        )}
      </header>

      <div className="flex-1 px-5 py-5">
        {listing.note && (
          <p className="mb-4 text-xs font-extrabold uppercase tracking-widest text-plum-600">{listing.note}</p>
        )}

        {single ? (
          <p className="text-4xl font-black tracking-tight text-plum-800">{listing.options[0].price}</p>
        ) : (
          <ul className="divide-y divide-plum-800/15">
            {listing.options.map((o, i) => (
              <li key={`${o.label}-${o.price}-${i}`} className="flex items-baseline justify-between gap-4 py-2">
                <span className="text-sm font-semibold text-ink/75">{o.label ?? "Price"}</span>
                <span className="text-lg font-black text-plum-800">{o.price}</span>
              </li>
            ))}
          </ul>
        )}

        {listing.perks && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {listing.perks.map((p) => (
              <li key={p} className="bg-sand px-2.5 py-1 text-xs font-bold text-plum-800">
                {p}
              </li>
            ))}
          </ul>
        )}
      </div>

      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 border-t-2 border-plum-800 px-5 py-3.5 text-xs font-extrabold uppercase tracking-widest text-plum-800 transition-colors hover:bg-gold-400 hover:text-plum-950"
      >
        <WhatsAppIcon className="h-4 w-4" />
        Enquire about this
      </a>
    </article>
  );
}

export function Properties() {
  const [tabId, setTabId] = useState<(typeof PROPERTY_TABS)[number]["id"]>(PROPERTY_TABS[0].id);
  const [query, setQuery] = useState("");
  const searchId = useId();

  const tab = PROPERTY_TABS.find((t) => t.id === tabId) ?? PROPERTY_TABS[0];

  const sections = useMemo(
    () =>
      tab.sections
        .map((s) => ({ ...s, listings: s.listings.filter((l) => matches(l, query.trim())) }))
        .filter((s) => s.listings.length > 0),
    [tab, query],
  );
  const total = sections.reduce((n, s) => n + s.listings.length, 0);

  return (
    <section id="properties" className="bg-sand py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="flex items-center gap-4 text-xs font-extrabold uppercase tracking-[0.25em] text-plum-600">
            <span className="h-[3px] w-10 bg-gold-400" />
            Available properties
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl font-black uppercase leading-[1.02] tracking-tight text-plum-800 sm:text-5xl lg:text-6xl">
            Find your <span className="marker">next plot</span> or home.
          </h2>
          <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-ink/70">
            Land and homes across Port Harcourt and Abuja, plus off-plan packages. Tap enquire on
            any listing and we will send you the details on WhatsApp.
          </p>
        </Reveal>

        <div className="mt-12 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div role="tablist" aria-label="Location" className="flex flex-wrap gap-3">
            {PROPERTY_TABS.map((t) => {
              const active = t.id === tabId;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTabId(t.id)}
                  className={`border-2 border-plum-800 px-5 py-3 text-xs font-extrabold uppercase tracking-widest transition-colors ${
                    active ? "bg-plum-800 text-white" : "bg-transparent text-plum-800 hover:bg-plum-100"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:max-w-sm">
            <label htmlFor={searchId} className="sr-only">
              Search properties
            </label>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-plum-600" />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by estate or area"
              className="w-full border-2 border-plum-800 bg-white py-3 pl-11 pr-4 text-sm font-semibold text-ink outline-none placeholder:text-ink/40 focus:ring-4 focus:ring-gold-400/50"
            />
          </div>
        </div>

        <p className="mt-6 text-sm font-bold text-ink/60" aria-live="polite">
          {total} {total === 1 ? "listing" : "listings"}
        </p>

        {total === 0 ? (
          <div className="mt-6 border-2 border-dashed border-plum-800/40 bg-white/50 p-10 text-center">
            <p className="font-extrabold uppercase tracking-tight text-plum-800">Nothing matches that search</p>
            <p className="mt-2 text-sm font-medium text-ink/65">
              Try another word, or{" "}
              <a
                className="font-bold text-plum-600 underline underline-offset-4"
                href={whatsappLink(`Hello AskBeulah Realty, I'm looking for a property${query ? ` around "${query}"` : ""}.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                ask us on WhatsApp
              </a>
              .
            </p>
          </div>
        ) : (
          sections.map((s) => (
            <div key={s.title ?? "all"} className="mt-8">
              {s.title && (
                <h3 className="mb-5 border-b-2 border-plum-800 pb-2 text-sm font-extrabold uppercase tracking-[0.25em] text-plum-600">
                  {s.title}
                </h3>
              )}
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {s.listings.map((l) => (
                  <li key={`${l.name}-${l.location ?? ""}`}>
                    <ListingCard listing={l} />
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}

        <p className="mt-10 text-xs font-medium text-ink/55">
          Prices and availability can change. Confirm the current price with us before you pay.
        </p>
      </div>
    </section>
  );
}
