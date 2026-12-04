"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import {
  ArrowLeft,
  ArrowRight,
  Bike,
  CalendarCheck,
  Camera,
  CheckCircle2,
  Mail,
  ShieldCheck,
  Wrench,
} from "lucide-react";

// Interactive demo — a clickable prototype of the "My Bike" customer app
// for GEARS. Sample data only: no real booking is made, nothing is saved,
// no backend. Built to show Ira what the app would feel like, before any
// real coding starts.
type Step = "register" | "bikes" | "book" | "done";

const services = [
  { name: "Full Tune-Up", price: "$89", detail: "Drivetrain, brakes, gears, wheels — the works." },
  { name: "Basic Tune", price: "$49", detail: "Gears + brakes adjusted, chain lubed, safety check." },
  { name: "Brake & Gear Adjust", price: "$35", detail: "Shifting and braking dialled in." },
];

const dates = ["Sat, Dec 5", "Tue, Dec 8", "Sat, Dec 12"];
const times = ["10:00", "13:00", "15:00"];

const stepLabels: { id: Step; label: string }[] = [
  { id: "register", label: "Register" },
  { id: "bikes", label: "My bikes" },
  { id: "book", label: "Book" },
  { id: "done", label: "Done" },
];

const inputClass =
  "w-full rounded-xl border border-[#2b4234] bg-[#0d130f] px-4 py-3 text-sm text-[#e9f4ec] placeholder:text-[#7d8f84] focus:border-[#4ade80] focus:outline-none";

export default function MyBikeDemo() {
  const [step, setStep] = useState<Step>("register");
  const [model, setModel] = useState("Trek Domane AL 2");
  const [serial, setSerial] = useState("GEA-2025-0417");
  const [purchaseDate, setPurchaseDate] = useState("2025-11-15");
  const [email, setEmail] = useState("alex@example.com");
  const [photoAdded, setPhotoAdded] = useState(false);
  const [service, setService] = useState(services[0]);
  const [date, setDate] = useState(dates[0]);
  const [time, setTime] = useState(times[0]);

  const stepIndex = stepLabels.findIndex((s) => s.id === step);

  return (
    <main className="min-h-screen overflow-x-hidden bg-transparent text-[#e9f4ec]">
      <Navbar />
      <section className="relative overflow-hidden px-6 pb-16 pt-24 sm:pt-28">
        <div className="pointer-events-none absolute inset-0 paper-grid opacity-20 sm:opacity-24" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-52 bg-[radial-gradient(circle_at_top,_rgba(74,222,128,0.13),_transparent_72%)]" />

        <div className="relative mx-auto max-w-5xl">
          <Link
            href="/#solutions"
            className="inline-flex items-center gap-1.5 text-sm text-[#9db3a5] transition-colors hover:text-[#4ade80]"
          >
            <ArrowLeft size={15} />
            Back to Solutions
          </Link>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#23402e] bg-[linear-gradient(180deg,#12241a_0%,#0c1710_100%)] px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#4ade80]" />
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#d9ecdf]">
              Interactive demo · Concept prototype · Sample data
            </span>
          </div>

          <h1 className="mt-6 text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.04em] text-[#e9f4ec] sm:text-[3.5rem]">
            My Bike. <span className="text-[#4ade80]">The GEARS app.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-[1.05rem] leading-8 text-[#9db3a5]">
            Register your bike once. Book service in one tap — your bike&apos;s
            details are already filled in. Try it below: this is a clickable
            demo, not a real booking.
          </p>

          {/* Phone frame */}
          <div className="mx-auto mt-10 max-w-sm overflow-hidden rounded-[2.5rem] border border-[#223128] bg-[#0d130f] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between border-b border-[#1b261e] px-5 py-3">
              <span className="flex items-center gap-2 text-xs font-semibold text-[#e9f4ec]">
                <Bike size={15} className="text-[#4ade80]" />
                GEARS · My Bike
              </span>
              <span className="font-mono text-[11px] text-[#7d8f84]">9:41</span>
            </div>

            <div className="flex items-center gap-1 px-5 pt-4">
              {stepLabels.map((s, i) => (
                <div key={s.id} className="flex flex-1 items-center gap-1">
                  <span
                    className={`h-1.5 flex-1 rounded-full ${i <= stepIndex ? "bg-[#4ade80]" : "bg-[#223128]"}`}
                  />
                </div>
              ))}
            </div>
            <p className="px-5 pt-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#7d8f84]">
              Step {stepIndex + 1} of 4 — {stepLabels[stepIndex].label}
            </p>

            <div className="px-5 py-5">
              {step === "register" && (
                <div>
                  <p className="text-lg font-semibold tracking-[-0.03em] text-[#e9f4ec]">
                    Register your bike
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#9db3a5]">
                    One minute. Your serial number is on the card from the shop.
                  </p>
                  <div className="mt-4 space-y-3">
                    <div>
                      <label htmlFor="demo-model" className="mb-1.5 block text-xs font-medium text-[#d9ecdf]">
                        Bike
                      </label>
                      <select id="demo-model" value={model} onChange={(e) => setModel(e.target.value)} className={inputClass}>
                        <option>Trek Domane AL 2</option>
                        <option>Specialized Allez</option>
                        <option>Giant Contend AR 3</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="demo-serial" className="mb-1.5 block text-xs font-medium text-[#d9ecdf]">
                        Serial number
                      </label>
                      <input id="demo-serial" value={serial} onChange={(e) => setSerial(e.target.value)} className={inputClass} />
                    </div>
                    <div>
                      <label htmlFor="demo-date" className="mb-1.5 block text-xs font-medium text-[#d9ecdf]">
                        Purchase date
                      </label>
                      <input id="demo-date" type="date" value={purchaseDate} onChange={(e) => setPurchaseDate(e.target.value)} className={inputClass} />
                    </div>
                    <div>
                      <label htmlFor="demo-email" className="mb-1.5 block text-xs font-medium text-[#d9ecdf]">
                        Email (your login)
                      </label>
                      <input id="demo-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
                    </div>
                    <button
                      type="button"
                      onClick={() => setPhotoAdded((v) => !v)}
                      className={`flex w-full items-center justify-center gap-2 rounded-xl border border-dashed px-4 py-4 text-sm transition-colors ${
                        photoAdded
                          ? "border-[#4ade80]/60 bg-[#4ade80]/10 text-[#4ade80]"
                          : "border-[#2b4234] text-[#9db3a5] hover:border-[#4ade80]"
                      }`}
                    >
                      {photoAdded ? (
                        <>
                          <CheckCircle2 size={16} />
                          Catalog photo added
                        </>
                      ) : (
                        <>
                          <Camera size={16} />
                          Add catalog photo
                        </>
                      )}
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep("bikes")}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#4ade80] bg-[#4ade80] px-5 py-3 text-sm font-semibold text-[#0a0e0c] transition-colors hover:bg-[#22c55e]"
                  >
                    Register my bike
                    <ArrowRight size={16} />
                  </button>
                </div>
              )}

              {step === "bikes" && (
                <div>
                  <p className="text-lg font-semibold tracking-[-0.03em] text-[#e9f4ec]">My bikes</p>
                  <div className="mt-4 rounded-3xl border border-[#223128] bg-[#10160f] px-5 py-4">
                    <p className="flex items-center gap-2 text-sm font-semibold text-[#e9f4ec]">
                      <Bike size={16} className="text-[#4ade80]" />
                      {model}
                    </p>
                    <p className="mt-2 font-mono text-xs text-[#9db3a5]">Serial {serial || "—"}</p>
                    <p className="mt-1 text-xs text-[#9db3a5]">Bought {purchaseDate || "—"}</p>
                    <p className="mt-3 flex items-center gap-1.5 border-t border-[#1b261e] pt-3 text-xs text-[#7d8f84]">
                      <ShieldCheck size={13} className="text-[#4ade80]" />
                      Registered — theft protection on
                    </p>
                    <p className="mt-1.5 text-xs text-[#7d8f84]">
                      Next tune-up reminder: Spring 2027 — we&apos;ll email you.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep("book")}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#4ade80] bg-[#4ade80] px-5 py-3 text-sm font-semibold text-[#0a0e0c] transition-colors hover:bg-[#22c55e]"
                  >
                    <Wrench size={15} />
                    Book service
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep("register")}
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#2b4234] bg-[#0e1a12] px-5 py-3 text-sm font-medium text-[#d9ecdf] transition-colors hover:border-[#4ade80]"
                  >
                    Register another bike
                  </button>
                </div>
              )}

              {step === "book" && (
                <div>
                  <p className="text-lg font-semibold tracking-[-0.03em] text-[#e9f4ec]">Book service</p>
                  <p className="mt-1 flex items-center gap-2 text-xs text-[#9db3a5]">
                    <Bike size={13} className="text-[#4ade80]" />
                    {model} · {serial || "—"}
                  </p>
                  <div className="mt-4 space-y-2">
                    {services.map((s) => (
                      <button
                        key={s.name}
                        type="button"
                        onClick={() => setService(s)}
                        className={`w-full rounded-2xl border px-4 py-3 text-left transition-colors ${
                          service.name === s.name
                            ? "border-[#4ade80]/60 bg-[#4ade80]/10"
                            : "border-[#223128] bg-[#10160f] hover:border-[#4ade80]/40"
                        }`}
                      >
                        <span className="flex items-center justify-between text-sm font-semibold text-[#e9f4ec]">
                          {s.name}
                          <span className="text-[#4ade80]">{s.price}</span>
                        </span>
                        <span className="mt-1 block text-xs leading-5 text-[#9db3a5]">{s.detail}</span>
                      </button>
                    ))}
                  </div>
                  <p className="mb-2 mt-5 text-xs font-medium text-[#d9ecdf]">Pick a day</p>
                  <div className="flex gap-2">
                    {dates.map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setDate(d)}
                        className={`flex-1 rounded-full border px-2 py-2 text-xs font-medium transition-colors ${
                          date === d
                            ? "border-[#4ade80] bg-[#4ade80] text-[#0a0e0c]"
                            : "border-[#2b4234] text-[#d9ecdf] hover:border-[#4ade80]"
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                  <p className="mb-2 mt-4 text-xs font-medium text-[#d9ecdf]">Pick a time</p>
                  <div className="flex gap-2">
                    {times.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTime(t)}
                        className={`flex-1 rounded-full border px-2 py-2 text-xs font-medium transition-colors ${
                          time === t
                            ? "border-[#4ade80] bg-[#4ade80] text-[#0a0e0c]"
                            : "border-[#2b4234] text-[#d9ecdf] hover:border-[#4ade80]"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep("done")}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#4ade80] bg-[#4ade80] px-5 py-3 text-sm font-semibold text-[#0a0e0c] transition-colors hover:bg-[#22c55e]"
                  >
                    <CalendarCheck size={15} />
                    Confirm booking
                  </button>
                </div>
              )}

              {step === "done" && (
                <div className="text-center">
                  <CheckCircle2 size={36} className="mx-auto text-[#4ade80]" />
                  <p className="mt-4 text-lg font-semibold tracking-[-0.03em] text-[#e9f4ec]">
                    You&apos;re booked!
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#9db3a5]">
                    {service.name} · {service.price}
                    <br />
                    {date} at {time} · {model}
                  </p>
                  <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-[#9db3a5]">
                    <Mail size={13} className="text-[#4ade80]" />
                    Confirmation sent to {email || "your email"}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-[#7d8f84]">
                    This service is now in your bike&apos;s service history.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStep("bikes")}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#4ade80] bg-[#4ade80] px-5 py-3 text-sm font-semibold text-[#0a0e0c] transition-colors hover:bg-[#22c55e]"
                  >
                    Back to My bikes
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep("book")}
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#2b4234] bg-[#0e1a12] px-5 py-3 text-sm font-medium text-[#d9ecdf] transition-colors hover:border-[#4ade80]"
                  >
                    Book another service
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="mx-auto mt-10 max-w-2xl">
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#4ade80]">
              What this demo shows
            </p>
            <ul className="mt-4 space-y-2.5">
              <li className="flex items-start gap-3 text-sm leading-6 text-[#9db3a5]">
                <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-[#4ade80]" />
                Register your bike in a minute — serial number + catalog photo.
              </li>
              <li className="flex items-start gap-3 text-sm leading-6 text-[#9db3a5]">
                <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-[#4ade80]" />
                Book service in one tap — your bike&apos;s details are already filled in.
              </li>
              <li className="flex items-start gap-3 text-sm leading-6 text-[#9db3a5]">
                <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-[#4ade80]" />
                History and reminders build over time — the shop knows your bike.
              </li>
            </ul>
            <p className="mt-6 text-sm leading-7 text-[#7d8f84]">
              This is a concept demo with sample data — no real booking is
              made and nothing is saved. Want this for your shop?{" "}
              <Link href="/#contact" className="text-[#4ade80] transition-colors hover:text-[#22c55e]">
                Tell me about your shop.
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
