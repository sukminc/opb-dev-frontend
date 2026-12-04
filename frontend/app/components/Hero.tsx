import { ArrowRight, KeyRound, Mail, MapPin, ShieldCheck, Tag } from "lucide-react";
import { BikeShopVisual, CarWashVisual } from "./Solutions";

const trustChips = [
  { icon: ShieldCheck, text: "10+ years in QA & data" },
  { icon: MapPin, text: "Toronto-based" },
  { icon: Tag, text: "From $1,500" },
  { icon: KeyRound, text: "You own your system" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-12 pt-24 sm:pb-16 sm:pt-28">
      <div className="pointer-events-none absolute inset-0 paper-grid opacity-20 sm:opacity-24" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-52 bg-[radial-gradient(circle_at_top,_rgba(74,222,128,0.13),_transparent_72%)]" />

      <div className="relative mx-auto max-w-5xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#23402e] bg-[linear-gradient(180deg,#12241a_0%,#0c1710_100%)] px-4 py-2 shadow-[inset_0_1px_0_rgba(74,222,128,0.12)]">
          <span className="h-2 w-2 rounded-full bg-[#4ade80]" />
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#d9ecdf]">
            Small Business Solutions · Toronto, Canada
          </span>
        </div>

        <h1 className="mt-8 max-w-3xl text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.04em] text-[#e9f4ec] sm:text-[4rem]">
          Booking, payment &amp; membership systems for{" "}
          <span className="text-[#4ade80]">local shops.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-[1.05rem] leading-8 text-[#9db3a5] sm:text-[1.15rem]">
          For bike shops, car washes, salons, and any local business still
          running on phone calls, paper, and cash. Designed and built by a QA
          engineer — 10+ years making systems that don&apos;t break.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#solutions"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#4ade80] bg-[#4ade80] px-5 py-3 text-sm font-semibold text-[#0a0e0c] transition-colors hover:bg-[#22c55e]"
          >
            See what I&apos;d build
            <ArrowRight size={16} />
          </a>
          <a
            href="mailto:sukminc@gmail.com"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#2b4234] bg-[#0e1a12] px-5 py-3 text-sm font-medium text-[#d9ecdf] transition-colors hover:border-[#4ade80]"
          >
            <Mail size={15} />
            Email Chris
          </a>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {trustChips.map((chip) => (
            <span
              key={chip.text}
              className="inline-flex items-center gap-2 rounded-full border border-[#23402e] bg-[#12241a] px-3 py-1.5 text-xs font-medium text-[#d9ecdf]"
            >
              <chip.icon size={13} className="text-[#4ade80]" />
              {chip.text}
            </span>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <BikeShopVisual />
          <CarWashVisual />
        </div>

        <p className="mt-6 text-sm leading-7 text-[#9db3a5]">
          Also a Senior SDET — 10+ years in test automation and data quality,
          most recently Data QA Architect at theScore. The QA work is below;
          the solutions are the point of this page.
        </p>
      </div>
    </section>
  );
}
