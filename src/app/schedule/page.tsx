"use client";

import React, { useState } from "react";
import { Clock, Check } from "lucide-react";
import { CLASSES, type GymClass } from "@/data/club";

const DAYS: Array<"All" | GymClass["day"]> = ["All", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DISCS: Array<"All" | GymClass["discipline"]> = ["All", "Strength", "HIIT", "Mobility", "Recovery"];

export default function SchedulePage() {
  const [day, setDay] = useState<"All" | GymClass["day"]>("All");
  const [disc, setDisc] = useState<"All" | GymClass["discipline"]>("All");
  const [reserved, setReserved] = useState<string[]>([]);

  const list = CLASSES.filter(
    (c) => (day === "All" || c.day === day) && (disc === "All" || c.discipline === disc)
  );

  const toggleReserve = (id: string) =>
    setReserved((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <div className="pt-28 pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7D7165]">
          Weekly Timetable
        </span>
        <h1 className="mt-2 font-athletic text-5xl font-semibold text-[#2B2622]">
          Book a Studio Class
        </h1>

        <div className="mt-8 flex flex-wrap gap-2">
          {DAYS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDay(d)}
              className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                day === d
                  ? "bg-[#2B2622] text-white"
                  : "border border-[#DCD6C9] bg-white text-[#2B2622] hover:bg-[#EBE8E0]"
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {DISCS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDisc(d)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                disc === d
                  ? "bg-[#7D7165] text-white"
                  : "bg-[#EBE8E0] text-[#5C5349]"
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        <div className="mt-8 space-y-3">
          {list.map((c) => {
            const booked = reserved.includes(c.id);
            return (
              <div
                key={c.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2DDD3] bg-white p-5 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-5">
                  <div className="w-24 shrink-0">
                    <div className="text-xs font-bold uppercase text-[#7D7165]">
                      {c.day}
                    </div>
                    <div className="font-athletic text-xl font-semibold text-[#2B2622]">
                      {c.time}
                    </div>
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-[#7D7165]">
                      {c.discipline} • {c.coach}
                    </span>
                    <h2 className="font-athletic text-2xl font-semibold text-[#2B2622]">
                      {c.name}
                    </h2>
                    <div className="mt-0.5 flex items-center gap-3 text-xs text-[#7D7165]">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" /> {c.duration}
                      </span>
                      <span>{booked ? c.spotsLeft - 1 : c.spotsLeft} spots left</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleReserve(c.id)}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-widest transition ${
                    booked
                      ? "bg-[#EBE8E0] text-[#2B2622]"
                      : "bg-[#2B2622] text-white hover:bg-[#7D7165]"
                  }`}
                >
                  {booked ? (
                    <>
                      <Check className="h-4 w-4" /> Reserved
                    </>
                  ) : (
                    "Reserve Spot"
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
