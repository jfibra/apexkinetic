"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";

const TIERS = [
  { name: "Open Floor", monthly: 145, annual: 119, perks: ["Full Strength Lab & Turf Access", "Locker Room & Towel Service", "1 Mobility Session / Week"] },
  { name: "All-Access Performance", monthly: 225, annual: 189, featured: true, perks: ["Unlimited Coached Classes", "Unlimited Cold Plunge & Sauna", "Quarterly InBody & VO2 Assessment", "Guest Passes (2 / Month)"] },
  { name: "Private Athlete", monthly: 490, annual: 420, perks: ["Everything in All-Access", "4 Private 1:1 Coaching Sessions / Mo", "Dedicated Locker & Laundry", "Custom Nutrition Programming"] },
];

export default function MembershipPage() {
  const [annual, setAnnual] = useState(true);

  return (
    <div className="py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="font-athletic text-5xl font-extrabold uppercase sm:text-6xl">
            Club <span className="text-[#CCFF00]">Membership</span>
          </h1>
          <div className="mt-6 inline-flex rounded-sm bg-[#15171B] p-1">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 text-xs font-extrabold uppercase ${!annual ? "bg-[#CCFF00] text-[#0B0C0E]" : "text-zinc-400"}`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`px-5 py-2 text-xs font-extrabold uppercase ${annual ? "bg-[#CCFF00] text-[#0B0C0E]" : "text-zinc-400"}`}
            >
              Annual (Save 16%)
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {TIERS.map((t) => (
            <div
              key={t.name}
              className={`flex flex-col justify-between rounded-xl border p-8 ${
                t.featured ? "border-[#CCFF00] bg-[#15171B]" : "border-white/10 bg-[#15171B]/60"
              }`}
            >
              <div>
                <h2 className="font-athletic text-3xl font-bold uppercase text-white">
                  {t.name}
                </h2>
                <div className="mt-4 font-athletic text-5xl font-extrabold text-[#CCFF00]">
                  ${annual ? t.annual : t.monthly}
                  <span className="text-base font-normal text-zinc-400"> / mo</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-zinc-300">
                  {t.perks.map((p) => (
                    <li key={p} className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-[#CCFF00]" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/contact"
                className={`mt-8 flex h-12 items-center justify-center rounded-sm text-xs font-extrabold uppercase tracking-widest ${
                  t.featured ? "bg-[#CCFF00] text-[#0B0C0E]" : "bg-white/10 text-white hover:bg-[#CCFF00] hover:text-[#0B0C0E]"
                }`}
              >
                Start With 7-Day Pass
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
