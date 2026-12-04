import type { LucideIcon } from "lucide-react";
import {
  ArrowLeftRight,
  ArrowRight,
  BellRing,
  CalendarCheck,
  CreditCard,
  Eye,
  Repeat,
  Tags,
} from "lucide-react";

const scenarios: {
  label: string;
  title: string;
  demoHref?: string;
  points: { icon: LucideIcon; text: string }[];
}[] = [
  {
    label: "Scenario 1",
    title: "A local bike shop",
    demoHref: "/demo/my-bike",
    points: [
      { icon: CalendarCheck, text: "My Bikes — customers add their bikes from the catalog." },
      { icon: BellRing, text: "Service reminders — the shop stays in touch without phone calls." },
      { icon: ArrowLeftRight, text: "Request service in one tap — the shop confirms your drop-off time." },
      { icon: Tags, text: "Clean vendor catalog — one naming rule for every size." },
    ],
  },
];

const steps = [
  { icon: Eye, title: "See it", text: "Live status. No guessing, no wasted trip." },
  { icon: CreditCard, title: "Book & pay", text: "In the app. No cash at the till." },
  { icon: Repeat, title: "Come back", text: "Membership makes the second visit easy." },
];

export function BikeShopVisual() {
  return (
    <div className="rounded-3xl border border-[#223128] bg-[#0d130f] px-5 py-4">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-xs font-semibold text-[#e9f4ec]">
          <CalendarCheck size={15} className="text-[#4ade80]" />
          Service request
        </span>
        <span className="rounded-full bg-[#4ade80]/15 px-2.5 py-1 text-[10px] font-semibold text-[#4ade80]">
          Awaiting confirmation
        </span>
      </div>
      <p className="mt-3 text-sm text-[#9db3a5]">
        Preferred: Sat · 10:00 — Full Tune-Up
      </p>
      <p className="mt-1 flex items-center gap-1.5 text-xs text-[#7d8f84]">
        <BellRing size={12} className="text-[#4ade80]" />
        Reminder sent — SMS + email
      </p>
    </div>
  );
}

export default function Solutions() {
  return (
    <section id="solutions" className="px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#4ade80]">
          Small Business Solutions
        </p>

        <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[#e9f4ec] sm:text-3xl">
          Start with the bike shop.
        </h2>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#9db3a5]">
          One app, built for a bike shop first. Customers keep their bike&apos;s
          details in one place and request service in one tap — the shop
          confirms the drop-off time. The scenario below is a
          plan, not client work.
        </p>

        <div className="mt-8 max-w-2xl">
          {scenarios.map((scenario) => (
            <div
              key={scenario.label}
              className="rounded-[2rem] border border-[#223128] bg-[linear-gradient(135deg,#10160f_0%,#0b100d_100%)] px-8 py-8"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-[#4ade80]/40 bg-[#4ade80]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4ade80]">
                  Planned scenario
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#86b598]">
                  Not a client project
                </span>
              </div>

              <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-[#e9f4ec]">
                {scenario.label} — {scenario.title}
              </h3>

              <div className="mt-5">
                <BikeShopVisual />
              </div>

              <ul className="mt-6 space-y-3">
                {scenario.points.map((point) => (
                  <li key={point.text} className="flex items-start gap-3">
                    <point.icon size={16} className="mt-0.5 flex-shrink-0 text-[#4ade80]" />
                    <p className="text-sm leading-6 text-[#9db3a5]">{point.text}</p>
                  </li>
                ))}
              </ul>

              {scenario.demoHref && (
                <a
                  href={scenario.demoHref}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-[#4ade80] bg-[#4ade80] px-5 py-3 text-sm font-semibold text-[#0a0e0c] transition-colors hover:bg-[#22c55e]"
                >
                  Try the interactive demo
                  <ArrowRight size={16} />
                </a>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="relative flex items-start gap-3 rounded-[1.5rem] border border-[#223128] bg-[linear-gradient(180deg,rgba(18,26,20,0.96),rgba(11,17,13,0.94))] p-5"
            >
              <step.icon size={18} className="mt-0.5 flex-shrink-0 text-[#4ade80]" />
              <div>
                <p className="text-sm font-semibold text-[#e9f4ec]">
                  {i + 1}. {step.title}
                </p>
                <p className="mt-1 text-xs leading-5 text-[#9db3a5]">{step.text}</p>
              </div>
              {i < steps.length - 1 && (
                <ArrowRight
                  size={14}
                  className="absolute -right-2.5 top-1/2 z-10 hidden -translate-y-1/2 text-[#4ade80] sm:block"
                />
              )}
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm leading-7 text-[#9db3a5]">
          Same idea, different shop — car wash, barbershop, dry cleaner, auto
          repair, pet grooming, restaurant, fitness studio, florist, repair
          shop.{" "}
          <a
            href="#contact"
            className="text-[#4ade80] transition-colors hover:text-[#22c55e]"
          >
            Tell me about yours.
          </a>
        </p>
      </div>
    </section>
  );
}
