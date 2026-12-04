import { Check, Mail } from "lucide-react";

const tiers = [
  {
    name: "Essentials",
    tagline: "Get paid without cash",
    price: "From $1,500 build + $150/mo",
    points: ["QR payments per package", "Digital gift cards"],
    note: "For shops that want to stop handling cash first.",
    recommended: false,
  },
  {
    name: "Full system",
    tagline: "The app your customers use",
    price: "From $2,500 build + $200/mo",
    points: [
      "Live bay / status board",
      "Wallet top-ups",
      "Online booking + reminders",
      "Monthly pass",
    ],
    note: "For shops that want the whole thing.",
    recommended: true,
  },
  {
    name: "Data & cleanup",
    tagline: "Fix the back office",
    price: "Quoted per project",
    points: [
      "Vendor catalog cleanup",
      "Reconciliation: POS ↔ website ↔ accounting",
      "Clean data your accountant can use",
    ],
    note: "For shops whose numbers don't agree.",
    recommended: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#4ade80]">
          Pricing
        </p>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[#e9f4ec] sm:text-3xl">
          Clear pricing.
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#9db3a5]">
          No commission on your sales. No lock-in — the system and the data
          are yours.
        </p>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-[2rem] border bg-[linear-gradient(135deg,#10160f_0%,#0b100d_100%)] px-8 py-8 ${
                tier.recommended ? "border-[#4ade80]/60" : "border-[#223128]"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#4ade80]">
                  {tier.name}
                </p>
                {tier.recommended && (
                  <span className="rounded-full bg-[#4ade80] px-2.5 py-1 text-[10px] font-semibold text-[#0a0e0c]">
                    Recommended
                  </span>
                )}
              </div>
              <p className="mt-4 text-xl font-semibold tracking-[-0.03em] text-[#e9f4ec]">
                {tier.tagline}
              </p>
              <p className="mt-2 text-sm font-semibold text-[#4ade80]">{tier.price}</p>
              <ul className="mt-5 space-y-2.5">
                {tier.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check size={15} className="mt-0.5 flex-shrink-0 text-[#4ade80]" />
                    <span className="text-sm leading-6 text-[#9db3a5]">{point}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-5 text-[#7d8f84]">{tier.note}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm leading-7 text-[#9db3a5]">
          Not sure which fits?{" "}
          <a
            href="mailto:sukminc@gmail.com"
            className="inline-flex items-center gap-1.5 text-[#4ade80] transition-colors hover:text-[#22c55e]"
          >
            <Mail size={14} />
            sukminc@gmail.com
          </a>
        </p>
      </div>
    </section>
  );
}
