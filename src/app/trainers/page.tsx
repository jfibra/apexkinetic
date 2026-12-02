import type { Metadata } from "next";
import Link from "next/link";
import { TRAINERS } from "@/data/club";

export const metadata: Metadata = {
  title: "Instructors",
};

export default function TrainersPage() {
  return (
    <div className="bg-[#F7F6F2] pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7D7165]">
          Meet The Studio
        </span>
        <h1 className="mt-2 font-athletic text-5xl font-medium text-[#2B2622] sm:text-6xl">
          Our Instructors
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#6A655C]">
          Certified strength coaches, reformer specialists, and breathwork guides
          committed to attentive, form-first coaching.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {TRAINERS.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-[#E2DDD3] bg-white p-8"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-15 w-15 items-center justify-center rounded-full bg-[#2B2622] font-athletic text-xl font-medium text-[#F7F6F2]">
                  {t.initials}
                </div>
                <div>
                  <h2 className="font-athletic text-3xl font-medium text-[#2B2622]">
                    {t.name}
                  </h2>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#7D7165]">
                    {t.role} · {t.cert}
                  </p>
                </div>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-[#6A655C]">{t.bio}</p>
              <Link
                href="/schedule"
                className="mt-6 inline-block text-xs font-semibold uppercase tracking-widest text-[#2B2622] underline underline-offset-8 hover:text-[#7D7165]"
              >
                Book With {t.name.split(" ")[0]} →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
