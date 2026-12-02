"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";

const TIERS = [
  { name: "Studio Essentials", monthly: 145, annual: 119, perks: ["Full Strength & Reformer Floor Access", "Organic Locker Room & Towel Service", "1 Mobility Session / Week"] },
  { name: "All-Access Sanctuary", monthly: 225, annual: 189, featured: true, perks: ["Unlimited Coached Classes", "Unlimited Cold Plunge & Cedar Sauna", "Quarterly Movement & VO2 Assessment", "Guest Passes (2 / Month)"] },
  { name: "Private Practice", monthly: 490, annual: 420, perks: ["Everything in All-Access", "4 Private 1:1 Coaching Sessions / Mo", "Dedicated Locker & Laundry", "Custom Nutrition Programming"] },
];

export default function MembershipPage() {
  const [annual, setAnnual] = useState(true);

  return (
    <div className="bg-[#F7F6F2] pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7D7165]">
            Studio Membership
          </span>
          <h1 className="mt-2 font-athletic text-5xl font-medium text-[#2B2622] sm:text-6xl">
            Plans &amp; Packages
          </h1>
          <div className="mt-7 inline-flex rounded-full border border-[#DCD6C9] bg-white p-1">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                !annual ? "bg-[#2B2622] text-white" : "text-[#6A655C]"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                annual ? "bg-[#2B2622] text-white" : "text-[#6A655C]"
              }`}
            >
              Annual (Save 16%)
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {TIERS.map((t) => (
            <div
              key={t.name}
              className={`flex flex-col justify-between rounded-2xl border p-8 ${
                t.featured
                  ? "border-[#2B2622] bg-[#2B2622] text-[#F7F6F2] shadow-xl"
                  : "border-[#E2DDD3] bg-white text-[#2B2622]"
              }`}
            >
              <div>
                <h2 className="font-athletic text-3xl font-medium">{t.name}</h2>
                <div className="mt-4 font-athletic text-5xl font-medium">
                  ${annual ? t.annual : t.monthly}
                  <span className={`text-base font-normal ${t.featured ? "text-[#C9C2B8]" : "text-[#7D7165]"}`}>
                    {" "}/ mo
                  </span>
                </div>
                <ul className={`mt-6 space-y-3 text-sm ${t.featured ? "text-[#E6E2DA]" : "text-[#6A655C]"}`}>
                  {t.perks.map((p) => (
                    <li key={p} className="flex items-center gap-2.5">
                      <Check className={`h-4 w-4 shrink-0 ${t.featured ? "text-[#D9CBB8]" : "text-[#2B2622]"}`} />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/contact"
                className={`mt-8 flex h-12 items-center justify-center rounded-full text-xs font-semibold uppercase tracking-[0.18em] transition ${
                  t.featured
                    ? "bg-[#F7F6F2] text-[#2B2622] hover:bg-[#EBE8E0]"
                    : "bg-[#2B2622] text-white hover:bg-[#7D7165]"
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
