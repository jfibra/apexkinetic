import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Programs",
};

const PROGRAMS = [
  { name: "Hypertrophy & Barbell Lab", freq: "4× Weekly", desc: "Progressive overload cycles tracked via linear velocity sensors." },
  { name: "Hybrid Engine Conditioning", freq: "3× Weekly", desc: "Zone-2 aerobic base paired with high-output sled and erg intervals." },
  { name: "Athletic Mobility & Core", freq: "Daily", desc: "End-range joint strength and rotational power for injury resilience." },
  { name: "Contrast Thermal Protocol", freq: "Unlimited", desc: "Guided 195°F sauna and 39°F cold immersion circuits." },
];

export default function ProgramsPage() {
  return (
    <div className="py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-athletic text-5xl font-extrabold uppercase sm:text-6xl">
          Training <span className="text-[#CCFF00]">Programs</span>
        </h1>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {PROGRAMS.map((p) => (
            <div key={p.name} className="rounded-xl border border-white/10 bg-[#15171B] p-8">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#CCFF00]">
                {p.freq}
              </span>
              <h2 className="mt-2 font-athletic text-3xl font-bold uppercase text-white">
                {p.name}
              </h2>
              <p className="mt-3 text-sm text-zinc-400">{p.desc}</p>
              <Link href="/schedule" className="mt-6 inline-block text-xs font-extrabold uppercase tracking-widest text-[#CCFF00]">
                View Class Times →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
