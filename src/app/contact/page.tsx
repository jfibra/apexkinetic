"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [claimed, setClaimed] = useState(false);

  return (
    <div className="bg-[#F7F6F2] pt-28 pb-24">
      <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7D7165]">
            Introductory Offer
          </span>
          <h1 className="mt-2 font-athletic text-5xl font-medium text-[#2B2622]">
            Claim Your 7-Day Pass
          </h1>
          <p className="mt-3 text-sm text-[#6A655C]">
            Experience the movement studio, coached classes, and thermal recovery suite (demo form).
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-[#E2DDD3] bg-white p-8 shadow-xs">
          {claimed ? (
            <div className="py-6 text-center">
              <CheckCircle2 className="mx-auto h-11 w-11 text-[#2B2622]" />
              <h2 className="mt-3 font-athletic text-3xl font-medium text-[#2B2622]">
                Pass Activated
              </h2>
              <p className="mt-2 text-sm text-[#6A655C]">
                Show your email at Fulton Market reception to begin your 7-day trial.
              </p>
              <button
                type="button"
                onClick={() => setClaimed(false)}
                className="mt-6 rounded-full bg-[#2B2622] px-7 py-2.5 text-xs font-semibold uppercase tracking-widest text-white"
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
              <input required placeholder="Full Name *" className="h-12 w-full rounded-xl border border-[#DCD6C9] bg-[#F7F6F2] px-4 text-sm text-[#2B2622] outline-none focus:border-[#2B2622] focus:bg-white" />
              <input required type="email" placeholder="Email Address *" className="h-12 w-full rounded-xl border border-[#DCD6C9] bg-[#F7F6F2] px-4 text-sm text-[#2B2622] outline-none focus:border-[#2B2622] focus:bg-white" />
              <select className="h-12 w-full rounded-xl border border-[#DCD6C9] bg-[#F7F6F2] px-4 text-sm text-[#2B2622] outline-none focus:border-[#2B2622] focus:bg-white">
                <option>Primary Goal: Strength &amp; Reformer Sculpt</option>
                <option>Primary Goal: Hybrid Conditioning</option>
                <option>Primary Goal: Mobility &amp; Thermal Recovery</option>
              </select>
              <button type="submit" className="h-12 w-full rounded-full bg-[#2B2622] text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#7D7165]">
                Activate 7-Day Free Pass
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
