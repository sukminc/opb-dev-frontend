const scenarios = [
  {
    label: "Scenario 1",
    title: "A local bike shop",
    points: [
      "Online booking for service appointments — book online, pay a deposit, get SMS and email reminders.",
      "Vendor catalog data normalization — consistent naming and sizing across suppliers (standardized size codes, for example), so inventory stays clean and searchable.",
      "Service reminders and win-back campaigns built from existing customer data.",
      "Cross-system reconciliation between point-of-sale, website, and accounting, so the numbers agree.",
    ],
  },
  {
    label: "Scenario 2",
    title: "A local hand car wash",
    points: [
      "A simple installable web app (PWA — no app store) showing LIVE bay status: 4 bays, how many are busy right now, and the expected wait.",
      "An in-app wallet — top up $50 or $100, pay per wash by scanning a QR code at the counter.",
      "QR-code payment per wash package — card or Apple Pay, no cash handling at the till.",
      "Digital gift cards, and a monthly pass — unlimited basic wash, about $49–$59/month.",
      "Online booking for longer detailing jobs (1–4 hours).",
      "Winter is peak season for a Canadian car wash — road salt — so a salt-season membership is the natural offer.",
    ],
  },
];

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
          I design and build the booking, payment, and membership systems a
          local shop runs on — the same data-quality discipline I bring to QA
          work, applied to the shop floor. The two scenarios below are plans:
          examples of what I would build, not client work. Pricing starts at
          a $2,500 build + $200/month for hosting, maintenance, and support.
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

              <ul className="mt-6 space-y-2.5">
                {scenario.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#4ade80]" />
                    <p className="text-sm leading-7 text-[#9db3a5]">{point}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm leading-7 text-[#9db3a5]">
          Have a shop that could use this?{" "}
          <a
            href="mailto:sukminc@gmail.com"
            className="text-[#4ade80] transition-colors hover:text-[#22c55e]"
          >
            sukminc@gmail.com
          </a>
        </p>
      </div>
    </section>
  );
}
