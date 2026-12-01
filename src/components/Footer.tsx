import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#E2DDD3] bg-[#EBE8E0] text-[#5C5349]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="font-athletic text-3xl font-semibold tracking-wider uppercase text-[#2B2622]">
              APEX
            </div>
            <p className="mt-2 text-xs text-[#7D7165]">
              740 West Fulton Market, Chicago • Open Daily 5:00 AM – 10:00 PM
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-xs font-semibold uppercase tracking-widest text-[#2B2622]">
            <Link href="/programs" className="hover:text-[#7D7165]">Programs</Link>
            <Link href="/schedule" className="hover:text-[#7D7165]">Classes</Link>
            <Link href="/trainers" className="hover:text-[#7D7165]">Trainers</Link>
            <Link href="/membership" className="hover:text-[#7D7165]">Membership</Link>
          </div>
        </div>
        <div className="mt-10 border-t border-[#DCD6C9] pt-6 text-xs text-[#7D7165]">
          © 2026 Apex Kinetic Studio (Demo Portfolio). All rights reserved.
        </div>
      </div>
    </footer>
  );
}
