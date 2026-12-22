"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";

export function ReferralCard({ code, link }: { code: string; link: string }) {
  const [copied, setCopied] = useState<"link" | "code" | null>(null);

  async function copy(what: "link" | "code") {
    try {
      await navigator.clipboard.writeText(what === "link" ? link : code);
      setCopied(what);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      /* clipboard blocked; the value is visible to copy by hand */
    }
  }

  const share = `https://wa.me/?text=${encodeURIComponent(
    `Take a look at The Highland Pinnacle Estate in Trans-Woji, Port Harcourt, with 3, 6 and 12 month payment plans: ${link}`,
  )}`;

  return (
    <div className="bg-plum-800 p-6 text-white sm:p-8">
      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-gold-400">Your referral link</p>
      <p className="mt-2 max-w-xl font-medium text-white/75">
        Anyone who sends an enquiry after opening this link is credited to you for 30 days.
      </p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <input
          readOnly
          value={link}
          aria-label="Referral link"
          onFocus={(e) => e.currentTarget.select()}
          className="min-w-0 flex-1 border-2 border-plum-600 bg-plum-900 px-4 py-3 font-mono text-sm text-white outline-none focus:border-gold-400"
        />
        <button
          onClick={() => copy("link")}
          className="inline-flex items-center justify-center gap-2 bg-gold-400 px-5 py-3 text-xs font-extrabold uppercase tracking-widest text-plum-950 hover:bg-gold-300"
        >
          {copied === "link" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied === "link" ? "Copied" : "Copy link"}
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <a
          href={share}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border-2 border-white/60 px-4 py-2.5 text-xs font-extrabold uppercase tracking-widest hover:bg-white hover:text-plum-800"
        >
          <WhatsAppIcon className="h-4 w-4" /> Share on WhatsApp
        </a>
        <button onClick={() => copy("code")} className="text-sm font-bold text-white/80 hover:text-gold-400">
          Code: <span className="font-black tracking-widest text-gold-400">{code}</span>{" "}
          {copied === "code" && <span className="text-xs">(copied)</span>}
        </button>
      </div>
    </div>
  );
}
