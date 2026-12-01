"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [claimed, setClaimed] = useState(false);

  return (
    <div className="py-16 lg:py-20">
      <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-athletic text-5xl font-extrabold uppercase">
          Claim Your <span className="text-[#CCFF00]">7-Day Pass</span>
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          Experience the strength floor, coached classes, and thermal recovery suite (demo form).
        </p>

        <div className="mt-8 rounded-xl border border-white/10 bg-[#15171B] p-8">
          {claimed ? (
            <div className="py-6 text-center">
              <CheckCircle2 className="mx-auto h-11 w-11 text-[#CCFF00]" />
              <h2 className="mt-3 font-athletic text-3xl font-bold uppercase">
                Pass Activated
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Show your email at Fulton Market reception to begin your 7-day trial.
              </p>
              <button
                type="button"
                onClick={() => setClaimed(false)}
                className="mt-6 rounded-sm bg-[#CCFF00] px-6 py-2.5 text-xs font-extrabold uppercase text-[#0B0C0E]"
              >
                Register Another Guest
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setClaimed(true);
              }}
              className="space-y-4"
            >
              <input required placeholder="Full Name *" className="h-12 w-full rounded-sm border border-white/15 bg-[#0B0C0E] px-4 text-sm text-white outline-none focus:border-[#CCFF00]" />
              <input required type="email" placeholder="Email Address *" className="h-12 w-full rounded-sm border border-white/15 bg-[#0B0C0E] px-4 text-sm text-white outline-none focus:border-[#CCFF00]" />
              <select className="h-12 w-full rounded-sm border border-white/15 bg-[#0B0C0E] px-4 text-sm text-white outline-none focus:border-[#CCFF00]">
                <option>Primary Goal: Strength &amp; Hypertrophy</option>
                <option>Primary Goal: Hybrid Conditioning</option>
                <option>Primary Goal: Mobility &amp; Recovery</option>
              </select>
              <button type="submit" className="h-12 w-full rounded-sm bg-[#CCFF00] text-xs font-extrabold uppercase tracking-[0.2em] text-[#0B0C0E] transition hover:bg-white">
                Activate 7-Day Free Pass
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
