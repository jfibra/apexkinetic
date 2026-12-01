import Link from "next/link";
import { Dumbbell, Flame, Activity, Snowflake } from "lucide-react";
import { TRAINERS } from "@/data/club";

const CLASSES_PREVIEW = [
  { icon: Dumbbell, title: "Strength & Sculpt", desc: "Controlled barbell and reformer resistance engineered for joint longevity." },
  { icon: Flame, title: "Power Conditioning", desc: "Dynamic athletic intervals paired with coached pacing and breath control." },
  { icon: Activity, title: "Mobility & Flow", desc: "Deep restorative movement, spine articulation, and athletic yoga." },
  { icon: Snowflake, title: "Thermal Recovery", desc: "Finnish cedar sauna, 39°F cold plunge, and guided breathwork resets." },
];

export default function HomePage() {
  return (
    <>
      {/* Exact The7 Solis Pilates (fse-pilates) Bottom-Left Editorial Hero */}
      <section className="relative flex min-h-[88vh] items-end overflow-hidden bg-[#52463B] pb-16 pt-28 lg:pb-24">
        <img
          src="/images/studio-hero.jpg"
          alt="Apex Movement & Recovery Studio"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2B2622]/80 via-[#2B2622]/35 to-[#2B2622]/40" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="font-athletic text-5xl leading-[1.03] font-medium text-white sm:text-6xl lg:text-7xl">
              Precision in movement.
              <br />
              Balance in life.
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/90 sm:text-base">
              Whether you&apos;re seeking strength, mobility, or restorative
              thermal recovery, discover coached sessions tailored to your
              journey.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/programs"
                className="rounded-full border border-white/80 px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-white/15"
              >
                About Studio
              </Link>
              <Link
                href="/schedule"
                className="rounded-full bg-white px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#2B2622] transition hover:bg-[#EBE8E0]"
              >
                Our Classes
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome & Discover Classes (Warm Sandstone Palette) */}
      <section className="bg-[#F7F6F2] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7D7165]">
              Welcome to Apex Studio
            </span>
            <h2 className="mt-2 font-athletic text-4xl font-semibold text-[#2B2622] sm:text-5xl">
              Discover Our Classes
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CLASSES_PREVIEW.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E2DDD3] bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EBE8E0] text-[#2B2622]">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-athletic text-2xl font-semibold text-[#2B2622]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#7D7165]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coaches Strip */}
      <section className="bg-[#EBE8E0] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <h2 className="font-athletic text-4xl font-semibold text-[#2B2622]">
              Our Instructors
            </h2>
            <Link href="/trainers" className="text-xs font-semibold uppercase tracking-widest text-[#2B2622] underline underline-offset-8">
              Meet the Team →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRAINERS.map((t) => (
              <div key={t.name} className="rounded-2xl bg-[#F7F6F2] p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2B2622] font-athletic text-lg font-semibold text-[#F7F6F2]">
                  {t.initials}
                </div>
                <h3 className="mt-4 font-athletic text-2xl font-semibold text-[#2B2622]">
                  {t.name}
                </h3>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#7D7165]">
                  {t.role}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#7D7165]">{t.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
