import type { Metadata } from "next";
import { TRAINERS } from "@/data/club";

export const metadata: Metadata = {
  title: "Trainers",
};

export default function TrainersPage() {
  return (
    <div className="py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-athletic text-5xl font-extrabold uppercase sm:text-6xl">
          Performance <span className="text-[#CCFF00]">Coaches</span>
        </h1>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {TRAINERS.map((t) => (
            <div key={t.name} className="rounded-xl border border-white/10 bg-[#15171B] p-7">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-[#CCFF00] font-athletic text-2xl font-extrabold text-[#0B0C0E]">
                  {t.initials}
                </div>
                <div>
                  <h2 className="font-athletic text-3xl font-bold uppercase">{t.name}</h2>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#CCFF00]">
                    {t.role} • {t.cert}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">{t.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
