import { Mail } from "lucide-react";

const faqs = [
  {
    q: "Do I have to change how my shop runs today?",
    a: "No. QR payments and gift cards sit next to cash; booking sits next to the phone. You change what you want, when you want.",
  },
  {
    q: "Who updates the busy status?",
    a: "Your staff tap a car in and out at the counter — one tap. If nobody taps, the app falls back to your usual busy hours, so it never lies for long.",
  },
  {
    q: "What happens if something breaks?",
    a: "Monthly support covers hosting, fixes, and updates. If the app is down, I fix it — that's what the monthly fee is for.",
  },
  {
    q: "Do you take a cut of my sales?",
    a: "No. Flat monthly fee, no commission, and no per-transaction cut beyond what Square or Stripe charge.",
  },
  {
    q: "How long does it take?",
    a: "QR payments and gift cards in days. The full app in about 2–3 weeks, including a test run with real customers.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#4ade80]">
          FAQ
        </p>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[#e9f4ec] sm:text-3xl">
          Questions shops ask.
        </h2>

        <div className="mt-8 space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.q}
              className="rounded-[1.5rem] border border-[#223128] bg-[linear-gradient(180deg,rgba(18,26,20,0.96),rgba(11,17,13,0.94))] px-6 py-5"
            >
              <p className="text-sm font-semibold leading-6 text-[#e9f4ec]">{faq.q}</p>
              <p className="mt-2 text-sm leading-7 text-[#9db3a5]">{faq.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-[2rem] border border-[#4ade80]/40 bg-[linear-gradient(135deg,#12241a_0%,#0c1710_100%)] px-8 py-8 text-center">
          <p className="text-xl font-semibold tracking-[-0.03em] text-[#e9f4ec]">
            Tell me how your shop runs.
          </p>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#9db3a5]">
            One email is enough to start — what kind of shop, and what eats
            your time today. I&apos;ll tell you honestly whether I can help.
          </p>
          <a
            href="mailto:sukminc@gmail.com"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-[#4ade80] bg-[#4ade80] px-5 py-3 text-sm font-semibold text-[#0a0e0c] transition-colors hover:bg-[#22c55e]"
          >
            <Mail size={15} />
            sukminc@gmail.com
          </a>
          <p className="mt-4 text-xs text-[#7d8f84]">Toronto, Canada · English / 한국어</p>
        </div>
      </div>
    </section>
  );
}
