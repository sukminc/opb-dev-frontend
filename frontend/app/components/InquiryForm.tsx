"use client";

import { useState } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";

// Inquiry delivery: FormSubmit (free, no account). The form posts to
// https://formsubmit.co/ajax/sukminc@gmail.com and the reply lands in
// Gmail. FIRST SUBMISSION NEEDS A ONE-CLICK ACTIVATION: FormSubmit sends
// an activation email to sukminc@gmail.com — click it once and later
// submissions go straight through. If that flow is ever unwanted, swap
// this fetch for a Google Form link or a custom inbox.
const FORM_URL = "https://formsubmit.co/ajax/sukminc@gmail.com";

const businessTypes = [
  "Bike shop",
  "Car wash",
  "Barbershop / salon",
  "Dry cleaner",
  "Auto repair",
  "Pet grooming",
  "Restaurant / café",
  "Martial arts / fitness studio",
  "Florist",
  "Repair shop",
  "Other",
];

const nextSteps = [
  { n: "1", title: "You tell me what eats your time", text: "One form. Two minutes." },
  { n: "2", title: "I reply within one business day", text: "An honest answer, not a sales call." },
  { n: "3", title: "Short call, then a plan + a fixed price", text: "What I'd build, what it costs, what it doesn't include." },
];

const inputClass =
  "w-full rounded-xl border border-[#2b4234] bg-[#0d130f] px-4 py-3 text-sm text-[#e9f4ec] placeholder:text-[#7d8f84] focus:border-[#4ade80] focus:outline-none";

export default function InquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    const data = new FormData(e.currentTarget);
    const body = {
      name: data.get("name"),
      business: data.get("business"),
      email: data.get("email"),
      phone: data.get("phone") || "—",
      bestTime: data.get("bestTime") || "—",
      message: data.get("message"),
      _subject: "New business inquiry — OnePercentBetter Solutions",
    };
    try {
      const res = await fetch(FORM_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(body),
      });
      const json = await res.json();
      if (res.ok && json?.success === "true") {
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#4ade80]">
          Business inquiries
        </p>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[#e9f4ec] sm:text-3xl">
          Tell me how your shop runs.
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#9db3a5]">
          What kind of shop, and what eats your time today. I&apos;ll tell you
          honestly whether I can help — and if I can&apos;t, I&apos;ll say so.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {nextSteps.map((step) => (
            <div
              key={step.n}
              className="rounded-[1.5rem] border border-[#223128] bg-[linear-gradient(180deg,rgba(18,26,20,0.96),rgba(11,17,13,0.94))] p-5"
            >
              <p className="font-mono text-xs text-[#4ade80]">{step.n}</p>
              <p className="mt-3 text-sm font-semibold leading-6 text-[#e9f4ec]">{step.title}</p>
              <p className="mt-1 text-xs leading-5 text-[#9db3a5]">{step.text}</p>
            </div>
          ))}
        </div>

        {status === "sent" ? (
          <div className="mt-8 rounded-[2rem] border border-[#4ade80]/40 bg-[linear-gradient(135deg,#12241a_0%,#0c1710_100%)] px-8 py-10 text-center">
            <CheckCircle2 size={28} className="mx-auto text-[#4ade80]" />
            <p className="mt-4 text-xl font-semibold tracking-[-0.03em] text-[#e9f4ec]">
              Got it — thank you.
            </p>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#9db3a5]">
              I&apos;ll reply within one business day. If you don&apos;t hear
              back, email me directly at{" "}
              <a href="mailto:sukminc@gmail.com" className="text-[#4ade80]">
                sukminc@gmail.com
              </a>
              .
            </p>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            className="mt-8 rounded-[2rem] border border-[#223128] bg-[linear-gradient(135deg,#10160f_0%,#0b100d_100%)] px-6 py-8 sm:px-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="inq-name" className="mb-2 block text-xs font-medium text-[#d9ecdf]">
                  Your name
                </label>
                <input id="inq-name" name="name" required autoComplete="name" placeholder="e.g. Alex Kim" className={inputClass} />
              </div>
              <div>
                <label htmlFor="inq-business" className="mb-2 block text-xs font-medium text-[#d9ecdf]">
                  What kind of shop?
                </label>
                <select id="inq-business" name="business" required defaultValue="" className={inputClass}>
                  <option value="" disabled>
                    Choose one
                  </option>
                  {businessTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="inq-email" className="mb-2 block text-xs font-medium text-[#d9ecdf]">
                  Email
                </label>
                <input id="inq-email" name="email" type="email" required autoComplete="email" placeholder="you@yourshop.ca" className={inputClass} />
              </div>
              <div>
                <label htmlFor="inq-phone" className="mb-2 block text-xs font-medium text-[#d9ecdf]">
                  Phone <span className="text-[#7d8f84]">(optional)</span>
                </label>
                <input id="inq-phone" name="phone" type="tel" autoComplete="tel" placeholder="(416) 555-0100" className={inputClass} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="inq-message" className="mb-2 block text-xs font-medium text-[#d9ecdf]">
                  What eats your time today?
                </label>
                <textarea
                  id="inq-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="e.g. No-shows, phone bookings all day, cash at the till, customers asking if we're busy…"
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="inq-besttime" className="mb-2 block text-xs font-medium text-[#d9ecdf]">
                  Best time to reach you <span className="text-[#7d8f84]">(optional)</span>
                </label>
                <input id="inq-besttime" name="bestTime" placeholder="e.g. Weekday mornings before 10" className={inputClass} />
              </div>
            </div>

            {status === "error" && (
              <p className="mt-4 text-sm leading-6 text-[#f59e0b]">
                Something went wrong sending that. Please email me directly at{" "}
                <a href="mailto:sukminc@gmail.com" className="text-[#4ade80]">
                  sukminc@gmail.com
                </a>
                .
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-[#4ade80] bg-[#4ade80] px-5 py-3 text-sm font-semibold text-[#0a0e0c] transition-colors hover:bg-[#22c55e] disabled:opacity-60"
            >
              <Send size={15} />
              {status === "sending" ? "Sending…" : "Send inquiry"}
            </button>
            <p className="mt-4 text-xs leading-5 text-[#7d8f84]">
              Your details stay between you and me — no newsletters, no
              sharing. Prefer email?{" "}
              <a href="mailto:sukminc@gmail.com" className="inline-flex items-center gap-1 text-[#4ade80]">
                <Mail size={12} />
                sukminc@gmail.com
              </a>
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
