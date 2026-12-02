import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Programs",
};

const PROGRAMS = [
  { name: "Strength & Reformer Sculpt", freq: "4× Weekly", desc: "Controlled resistance and reformer alignment engineered for lasting joint longevity." },
  { name: "Hybrid Engine Conditioning", freq: "3× Weekly", desc: "Zone-2 aerobic base paired with coached erg intervals and breath mechanics." },
  { name: "Athletic Mobility & Flow", freq: "Daily", desc: "End-range joint strength, spinal articulation, and restorative flow." },
  { name: "Contrast Thermal Protocol", freq: "Unlimited", desc: "Guided 195°F Finnish cedar sauna and 39°F cold immersion circuits." },
];

export default function ProgramsPage() {
  return (
    <div className="bg-[#F7F6F2] pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7D7165]">
          Studio Disciplines
        </span>
        <h1 className="mt-2 font-athletic text-5xl font-medium text-[#2B2622] sm:text-6xl">
          Training Programs
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#6A655C]">
          Four complementary movement and thermal recovery pillars designed to
          build balanced strength, mobility, and nervous-system resilience.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PROGRAMS.map((p) => (
            <div
              key={p.name}
              className="flex flex-col justify-between rounded-2xl border border-[#E2DDD3] bg-white p-8 transition hover:shadow-md"
            >
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#7D7165]">
                  {p.freq}
                </span>
                <h2 className="mt-2 font-athletic text-3xl font-medium text-[#2B2622]">
                  {p.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#6A655C]">
                  {p.desc}
                </p>
              </div>
              <Link
                href="/schedule"
                className="mt-6 inline-block text-xs font-semibold uppercase tracking-widest text-[#2B2622] underline underline-offset-8 hover:text-[#7D7165]"
              >
                View Class Times →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
