import type { LucideIcon } from "lucide-react";
import {
  ArrowLeftRight,
  ArrowRight,
  BellRing,
  CalendarCheck,
  CalendarClock,
  CreditCard,
  Dumbbell,
  Eye,
  Flower2,
  Gift,
  Hammer,
  PawPrint,
  QrCode,
  Repeat,
  Scissors,
  Shirt,
  Smartphone,
  Snowflake,
  Tags,
  UtensilsCrossed,
  Wallet,
  Wrench,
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
      { icon: CalendarCheck, text: "Online booking — book, pay a deposit, get reminders." },
      { icon: Tags, text: "Clean vendor catalog — one naming rule for every size." },
      { icon: BellRing, text: "Service reminders + win-back from existing customers." },
      { icon: ArrowLeftRight, text: "POS ↔ website ↔ accounting — one set of numbers." },
    ],
  },
  {
    label: "Scenario 2",
    title: "A local hand car wash",
    points: [
      { icon: Smartphone, text: "Live bay status — see the wait before you drive over." },
      { icon: QrCode, text: "Pay per wash — scan, tap, done. No cash at the till." },
      { icon: Wallet, text: "Top up $50 / $100 in the app." },
      { icon: Gift, text: "Gift cards + monthly pass — about $49–$59/mo." },
      { icon: CalendarClock, text: "Online booking for 1–4 hr detailing jobs." },
      { icon: Snowflake, text: "Winter is peak season — road salt — so a salt-season membership sells itself." },
    ],
  },
];

const moreScenarios = [
  {
    icon: Scissors,
    label: "Scenario 3",
    title: "Barbershop / salon",
    hook: "Is my barber free right now?",
    points: ["Live chair status", "Online booking", "No-show deposit"],
  },
  {
    icon: Shirt,
    label: "Scenario 4",
    title: "Dry cleaner",
    hook: "Is my suit ready?",
    points: ["Garment tracking", "Ready alerts", "Weekly pickup subscription"],
  },
  {
    icon: Wrench,
    label: "Scenario 5",
    title: "Auto repair shop",
    hook: "What did you do to my car?",
    points: ["Service history by plate", "Maintenance reminders", "Photo inspection + in-app approval"],
  },
  {
    icon: PawPrint,
    label: "Scenario 6",
    title: "Pet grooming",
    hook: "When's my dog's next cut?",
    points: ["Booking", "Vaccination reminders", "Before / after photos"],
  },
  {
    icon: UtensilsCrossed,
    label: "Scenario 7",
    title: "Small restaurant",
    hook: "Keep the 30%.",
    points: ["Own ordering", "Loyalty points", "Pickup pre-orders"],
  },
  {
    icon: Dumbbell,
    label: "Scenario 8",
    title: "Martial arts / fitness studio",
    hook: "Who's coming tonight?",
    points: ["Class booking", "Membership freeze", "Belt & progress tracking"],
  },
  {
    icon: Flower2,
    label: "Scenario 9",
    title: "Florist",
    hook: "Never miss an anniversary.",
    points: ["Occasion reminders", "Flower subscription", "Delivery tracking"],
  },
  {
    icon: Hammer,
    label: "Scenario 10",
    title: "Repair shop",
    hook: "Is it fixed yet?",
    points: ["Ticket tracking", "Ready alerts", "Quote approval + warranty"],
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
          Service booking
        </span>
        <span className="rounded-full bg-[#4ade80]/15 px-2.5 py-1 text-[10px] font-semibold text-[#4ade80]">
          Confirmed
        </span>
      </div>
      <p className="mt-3 text-sm text-[#9db3a5]">
        Sat · 10:00 — Full Tune-Up
      </p>
      <p className="mt-1 flex items-center gap-1.5 text-xs text-[#7d8f84]">
        <BellRing size={12} className="text-[#4ade80]" />
        Reminder sent — SMS + email
      </p>
    </div>
  );
}

export function CarWashVisual() {
  const bays = [
    { name: "Bay 1", busy: true },
    { name: "Bay 2", busy: true },
    { name: "Bay 3", busy: false },
    { name: "Bay 4", busy: false },
  ];
  return (
    <div className="rounded-3xl border border-[#223128] bg-[#0d130f] px-5 py-4">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-xs font-semibold text-[#e9f4ec]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ade80] opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4ade80]" />
          </span>
          LIVE · Bay status
        </span>
        <span className="flex items-center gap-1.5 text-xs text-[#9db3a5]">
          <Wallet size={13} className="text-[#4ade80]" />
          $100.00
        </span>
      </div>
      <div className="mt-3 space-y-2">
        {bays.map((bay) => (
          <div key={bay.name} className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-[#c9dccd]">
              <span
                className={`h-2 w-2 rounded-full ${bay.busy ? "bg-[#f59e0b]" : "bg-[#4ade80]"}`}
              />
              {bay.name}
            </span>
            <span className={bay.busy ? "text-xs text-[#f59e0b]" : "text-xs text-[#4ade80]"}>
              {bay.busy ? "Busy" : "Free"}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-3 border-t border-[#1b261e] pt-3 text-xs text-[#7d8f84]">
        2 bays free — no wait right now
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
          Systems for local shops.
        </h2>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#9db3a5]">
          Booking, payment, and membership systems for local shops — the same
          data-quality discipline I bring to QA work. The scenarios below are
          plans, not client work.
        </p>

        <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#23402e] bg-[#12241a] px-3 py-1.5 text-xs font-medium text-[#d9ecdf]">
          From $2,500 build + $200/month — hosting, maintenance, support
        </p>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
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
                {scenario.label === "Scenario 1" ? <BikeShopVisual /> : <CarWashVisual />}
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

        <h3 className="mt-12 text-xl font-semibold tracking-[-0.03em] text-[#e9f4ec]">
          More scenarios.
        </h3>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-[#9db3a5]">
          The same system, fitted to a different shop. Every one of these is
          a business that could run on an app today — and doesn&apos;t yet.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {moreScenarios.map((scenario) => (
            <div
              key={scenario.label}
              className="rounded-[1.5rem] border border-[#223128] bg-[linear-gradient(180deg,rgba(18,26,20,0.96),rgba(11,17,13,0.94))] p-5"
            >
              <div className="flex items-center gap-3">
                <scenario.icon size={18} className="flex-shrink-0 text-[#4ade80]" />
                <p className="text-sm font-semibold text-[#e9f4ec]">
                  {scenario.label} — {scenario.title}
                </p>
              </div>
              <p className="mt-3 text-sm italic leading-6 text-[#d9ecdf]">
                “{scenario.hook}”
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {scenario.points.map((point) => (
                  <span
                    key={point}
                    className="rounded-full border border-[#23402e] bg-[#12241a] px-2.5 py-1 text-[11px] text-[#9db3a5]"
                  >
                    {point}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm leading-7 text-[#9db3a5]">
          Have a shop that could use this?{" "}
          <a
            href="#contact"
            className="text-[#4ade80] transition-colors hover:text-[#22c55e]"
          >
            Tell me about it below.
          </a>
        </p>
      </div>
    </section>
  );
}
