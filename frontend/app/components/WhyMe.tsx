import { Blocks, KeyRound, ShieldCheck, Store } from "lucide-react";

const proofs = [
  {
    icon: ShieldCheck,
    title: "10+ years in QA & data quality",
    text: "Data QA Architect at theScore, Tech Lead at QA Consultants. I find the failure modes before your customers do.",
  },
  {
    icon: Store,
    title: "I work in a bike shop",
    text: "I see how a shop floor actually runs — the phone calls, the walk-ins, the messy catalog. I build for that reality, not a slide deck.",
  },
  {
    icon: Blocks,
    title: "Boring, reliable tools",
    text: "Square and Stripe for payments, not something I invented. If I disappear, your shop keeps running.",
  },
  {
    icon: KeyRound,
    title: "You own it",
    text: "The system, the customer list, the data. No commission on your sales, no lock-in.",
  },
];

export default function WhyMe() {
  return (
    <section id="why-me" className="px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#4ade80]">
          Why trust me
        </p>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[#e9f4ec] sm:text-3xl">
          Why a QA engineer?
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#9db3a5]">
          Anyone can build an app. The hard part is building one that still
          works on a busy Saturday — when the till is full, the phone is
          ringing, and nobody has time to babysit software. That&apos;s what I
          do for a living.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {proofs.map((proof) => (
            <div
              key={proof.title}
              className="rounded-[1.5rem] border border-[#223128] bg-[linear-gradient(180deg,rgba(18,26,20,0.96),rgba(11,17,13,0.94))] p-5"
            >
              <proof.icon size={18} className="text-[#4ade80]" />
              <p className="mt-4 text-sm font-semibold leading-6 text-[#e9f4ec]">{proof.title}</p>
              <p className="mt-2 text-xs leading-5 text-[#9db3a5]">{proof.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 overflow-hidden rounded-[1.2rem] border border-[#223128] bg-[#0d130f] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
          <div className="flex items-center gap-2 border-b border-[#1b261e] px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-3 font-mono text-[11px] text-[#7d8f84]">qa_regression — daily run</span>
          </div>
          <div className="px-5 py-4 font-mono text-[12.5px] leading-7 text-[#c9dccd]">
            <p><span className="text-[#4ade80]">$</span> airflow dags trigger qa_regression</p>
            <p><span className="text-[#4ade80]">✓</span> 15+ ETL workflows validated</p>
            <p><span className="text-[#4ade80]">✓</span> reconciliation: source ↔ target matched</p>
            <p><span className="text-[#4ade80]">✓</span> dq gates: all green — no corrupt data shipped</p>
          </div>
        </div>

        <p className="mt-6 text-sm leading-7 text-[#9db3a5]">
          If it&apos;s not a fit, I&apos;ll say so. I&apos;d rather lose a job
          than sell a shop a system it doesn&apos;t need.
        </p>
      </div>
    </section>
  );
}
