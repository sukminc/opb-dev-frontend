"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import {
  ArrowLeft,
  Bell,
  Bike,
  CheckCircle2,
  Heart,
  LogIn,
  Mail,
  Tag,
  Wrench,
} from "lucide-react";

// Interactive demo — a clickable prototype of the "My Bikes" app for GEARS.
// Simple by design: log in, add any bike from the catalog, get sale and
// service notifications. Sample data only: no real account, no real
// notifications, nothing is saved, no backend. Details (warranty terms,
// service booking, Lightspeed) come later.
type BikeStatus = "owned" | "watching";

type CatalogBike = {
  id: string;
  brand: string;
  model: string;
  type: string;
  price: number;
  salePrice: number | null;
  note: string;
};

const brands = ["All", "Trek", "Specialized", "Giant", "Cannondale", "Rocky Mountain"];

const catalog: CatalogBike[] = [
  { id: "domane", brand: "Trek", model: "Domane AL 2", type: "Road", price: 1599, salePrice: null, note: "Endurance road" },
  { id: "allez", brand: "Specialized", model: "Allez", type: "Road", price: 1799, salePrice: null, note: "Entry road" },
  { id: "aethos", brand: "Specialized", model: "S-Works Aethos", type: "Road", price: 12999, salePrice: null, note: "Dream bike — sale expected soon" },
  { id: "contend", brand: "Giant", model: "Contend AR 3", type: "Road", price: 1499, salePrice: 1299, note: "All-rounder road" },
  { id: "synapse", brand: "Cannondale", model: "Synapse 1", type: "Road", price: 3299, salePrice: null, note: "Endurance road" },
  { id: "fusion", brand: "Rocky Mountain", model: "Fusion 10", type: "MTN", price: 949, salePrice: null, note: "Trail hardtail" },
];

type MyBike = { id: string; status: BikeStatus };

function price(n: number) {
  return `$${n.toLocaleString("en-CA")}`;
}

export default function MyBikeDemo() {
  const [email, setEmail] = useState("alex@example.com");
  const [loggedIn, setLoggedIn] = useState(false);
  const [brandFilter, setBrandFilter] = useState("All");
  const [myBikes, setMyBikes] = useState<MyBike[]>([]);
  const [tab, setTab] = useState<"catalog" | "bikes" | "alerts">("catalog");

  const addBike = (id: string, status: BikeStatus) => {
    setMyBikes((prev) =>
      prev.some((b) => b.id === id) ? prev : [...prev, { id, status }],
    );
  };

  const removeBike = (id: string) => {
    setMyBikes((prev) => prev.filter((b) => b.id !== id));
  };

  const bikeById = (id: string) => catalog.find((b) => b.id === id)!;
  const statusOf = (id: string) => myBikes.find((b) => b.id === id)?.status;

  const visibleCatalog =
    brandFilter === "All" ? catalog : catalog.filter((b) => b.brand === brandFilter);

  // Notifications are derived from what the user added — this is the
  // "sale or service notification" the app is for.
  const alerts: { icon: "tag" | "wrench" | "mail"; text: string }[] = [];
  if (loggedIn) {
    alerts.push({
      icon: "mail",
      text: "Welcome to GEARS My Bikes — add any bike from the catalog and we'll keep you posted.",
    });
    for (const mine of myBikes) {
      const bike = bikeById(mine.id);
      if (mine.status === "watching" && bike.salePrice) {
        alerts.push({
          icon: "tag",
          text: `On sale now: ${bike.brand} ${bike.model} — ${price(bike.salePrice)} (was ${price(bike.price)}).`,
        });
      } else if (mine.status === "watching") {
        alerts.push({
          icon: "tag",
          text: `Sale alert on: we'll email you when the ${bike.brand} ${bike.model} goes on sale.`,
        });
      } else {
        alerts.push({
          icon: "wrench",
          text: `Service reminder: your ${bike.brand} ${bike.model} is due for its 6-month check — we'll remind you in spring.`,
        });
      }
    }
  }

  const inputClass =
    "w-full rounded-xl border border-[#2b4234] bg-[#0d130f] px-4 py-3 text-sm text-[#e9f4ec] placeholder:text-[#7d8f84] focus:border-[#4ade80] focus:outline-none";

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
            My Bikes. <span className="text-[#4ade80]">The GEARS app.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-[1.05rem] leading-8 text-[#9db3a5]">
            Log in, add any bike from the GEARS catalog, and get sale and
            service notifications. Try it below: this is a clickable demo, not
            a real account.
          </p>

          {/* Phone frame */}
          <div className="mx-auto mt-10 flex max-w-sm flex-col overflow-hidden rounded-[2.5rem] border border-[#223128] bg-[#0d130f] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between border-b border-[#1b261e] px-5 py-3">
              <span className="flex items-center gap-2 text-xs font-semibold text-[#e9f4ec]">
                <Bike size={15} className="text-[#4ade80]" />
                GEARS · My Bikes
              </span>
              <span className="font-mono text-[11px] text-[#7d8f84]">9:41</span>
            </div>

            {!loggedIn ? (
              <div className="px-5 py-8">
                <p className="text-lg font-semibold tracking-[-0.03em] text-[#e9f4ec]">
                  Log in to GEARS
                </p>
                <p className="mt-1 text-xs leading-5 text-[#9db3a5]">
                  The same email the shop already has on file. No password in
                  this demo.
                </p>
                <label htmlFor="demo-email" className="mb-1.5 mt-5 block text-xs font-medium text-[#d9ecdf]">
                  Email
                </label>
                <input
                  id="demo-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() => setLoggedIn(true)}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#4ade80] bg-[#4ade80] px-5 py-3 text-sm font-semibold text-[#0a0e0c] transition-colors hover:bg-[#22c55e]"
                >
                  <LogIn size={15} />
                  Log in
                </button>
                <p className="mt-4 text-center text-xs text-[#7d8f84]">
                  Demo login — no real account, nothing is saved.
                </p>
              </div>
            ) : (
              <>
                <div className="max-h-[540px] flex-1 overflow-y-auto px-5 py-5">
                  {tab === "catalog" && (
                    <div>
                      <p className="text-lg font-semibold tracking-[-0.03em] text-[#e9f4ec]">
                        Catalog
                      </p>
                      <p className="mt-1 text-xs leading-5 text-[#9db3a5]">
                        Every bike GEARS carries. Add any of them to My Bikes.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {brands.map((b) => (
                          <button
                            key={b}
                            type="button"
                            onClick={() => setBrandFilter(b)}
                            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                              brandFilter === b
                                ? "border-[#4ade80] bg-[#4ade80] text-[#0a0e0c]"
                                : "border-[#2b4234] text-[#d9ecdf] hover:border-[#4ade80]"
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                      <div className="mt-4 space-y-3">
                        {visibleCatalog.map((bike) => {
                          const status = statusOf(bike.id);
                          return (
                            <article
                              key={bike.id}
                              data-testid={`bike-${bike.id}`}
                              className="rounded-3xl border border-[#223128] bg-[#10160f] px-4 py-4"
                            >
                              <div className="flex h-20 items-center justify-center gap-2 rounded-2xl border border-[#1b261e] bg-[#0d130f] text-[#4ade80]">
                                <Bike size={28} />
                                <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#7d8f84]">
                                  {bike.brand}
                                </span>
                              </div>
                              <p className="mt-3 text-sm font-semibold text-[#e9f4ec]">
                                {bike.brand} {bike.model}
                              </p>
                              <p className="mt-0.5 text-xs text-[#9db3a5]">
                                {bike.type} · {bike.note}
                              </p>
                              <p className="mt-2 text-sm font-semibold text-[#e9f4ec]">
                                {bike.salePrice ? (
                                  <>
                                    <span className="text-[#4ade80]">{price(bike.salePrice)}</span>{" "}
                                    <span className="font-normal text-[#7d8f84] line-through">
                                      {price(bike.price)}
                                    </span>{" "}
                                    <span className="rounded-full bg-[#4ade80]/15 px-2 py-0.5 text-[11px] font-semibold text-[#4ade80]">
                                      SALE
                                    </span>
                                  </>
                                ) : (
                                  price(bike.price)
                                )}
                              </p>
                              {status ? (
                                <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[#4ade80]">
                                  <CheckCircle2 size={14} />
                                  {status === "owned"
                                    ? "In My Bikes — service alerts on"
                                    : "In My Bikes — sale alerts on"}
                                </p>
                              ) : (
                                <div className="mt-3 flex gap-2">
                                  <button
                                    type="button"
                                    onClick={() => addBike(bike.id, "owned")}
                                    className="flex-1 rounded-full border border-[#4ade80] bg-[#4ade80] px-3 py-2 text-xs font-semibold text-[#0a0e0c] transition-colors hover:bg-[#22c55e]"
                                  >
                                    I own this
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => addBike(bike.id, "watching")}
                                    className="flex-1 rounded-full border border-[#2b4234] bg-[#0e1a12] px-3 py-2 text-xs font-medium text-[#d9ecdf] transition-colors hover:border-[#4ade80]"
                                  >
                                    <Heart size={12} className="mr-1 inline" />
                                    Want it
                                  </button>
                                </div>
                              )}
                            </article>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {tab === "bikes" && (
                    <div>
                      <p className="text-lg font-semibold tracking-[-0.03em] text-[#e9f4ec]">
                        My Bikes
                      </p>
                      <p className="mt-1 text-xs leading-5 text-[#9db3a5]">
                        Bikes you own and bikes you want — sale and service
                        alerts follow each one.
                      </p>
                      {myBikes.length === 0 ? (
                        <div className="mt-6 rounded-3xl border border-dashed border-[#2b4234] px-5 py-8 text-center">
                          <Bike size={24} className="mx-auto text-[#4ade80]" />
                          <p className="mt-3 text-sm text-[#9db3a5]">
                            No bikes yet. Add any bike from the catalog.
                          </p>
                        </div>
                      ) : (
                        <div className="mt-4 space-y-3">
                          {myBikes.map((mine) => {
                            const bike = bikeById(mine.id);
                            return (
                              <article
                                key={mine.id}
                                data-testid={`mybike-${mine.id}`}
                                className="rounded-3xl border border-[#223128] bg-[#10160f] px-4 py-4"
                              >
                                <p className="text-sm font-semibold text-[#e9f4ec]">
                                  {bike.brand} {bike.model}
                                </p>
                                <p className="mt-1 text-xs text-[#9db3a5]">
                                  {bike.salePrice ? (
                                    <>
                                      <span className="font-semibold text-[#4ade80]">
                                        {price(bike.salePrice)}
                                      </span>{" "}
                                      <span className="line-through">{price(bike.price)}</span>
                                    </>
                                  ) : (
                                    price(bike.price)
                                  )}
                                </p>
                                <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#4ade80]">
                                  {mine.status === "owned" ? (
                                    <>
                                      <Wrench size={13} />
                                      Owned — service alerts on
                                    </>
                                  ) : (
                                    <>
                                      <Tag size={13} />
                                      Watching — sale alerts on
                                    </>
                                  )}
                                </p>
                                <button
                                  type="button"
                                  onClick={() => removeBike(mine.id)}
                                  className="mt-3 text-xs text-[#7d8f84] underline-offset-2 transition-colors hover:text-[#e9f4ec] hover:underline"
                                >
                                  Remove
                                </button>
                              </article>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}

                  {tab === "alerts" && (
                    <div>
                      <p className="text-lg font-semibold tracking-[-0.03em] text-[#e9f4ec]">
                        Notifications
                      </p>
                      <p className="mt-1 text-xs leading-5 text-[#9db3a5]">
                        Sale and service alerts for your bikes — sent to {email || "your email"}.
                      </p>
                      <div className="mt-4 space-y-3">
                        {alerts.map((alert, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-3 rounded-3xl border border-[#223128] bg-[#10160f] px-4 py-3.5"
                          >
                            {alert.icon === "tag" ? (
                              <Tag size={15} className="mt-0.5 flex-shrink-0 text-[#4ade80]" />
                            ) : alert.icon === "wrench" ? (
                              <Wrench size={15} className="mt-0.5 flex-shrink-0 text-[#4ade80]" />
                            ) : (
                              <Mail size={15} className="mt-0.5 flex-shrink-0 text-[#4ade80]" />
                            )}
                            <p className="text-xs leading-5 text-[#d9ecdf]">{alert.text}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex border-t border-[#1b261e]">
                  {(
                    [
                      { id: "catalog", label: "Catalog", icon: Bike },
                      { id: "bikes", label: "My Bikes", icon: Heart },
                      { id: "alerts", label: "Alerts", icon: Bell },
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      data-testid={`tab-${t.id}`}
                      onClick={() => setTab(t.id)}
                      className={`flex flex-1 flex-col items-center gap-1 py-3 text-[11px] font-medium transition-colors ${
                        tab === t.id ? "text-[#4ade80]" : "text-[#7d8f84] hover:text-[#d9ecdf]"
                      }`}
                    >
                      <span className="relative">
                        <t.icon size={17} />
                        {t.id === "bikes" && myBikes.length > 0 && (
                          <span className="absolute -right-2 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#4ade80] text-[9px] font-bold text-[#0a0e0c]">
                            {myBikes.length}
                          </span>
                        )}
                        {t.id === "alerts" && (
                          <span className="absolute -right-2 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#4ade80] text-[9px] font-bold text-[#0a0e0c]">
                            {alerts.length}
                          </span>
                        )}
                      </span>
                      {t.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="mx-auto mt-10 max-w-2xl">
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#4ade80]">
              What this demo shows
            </p>
            <ul className="mt-4 space-y-2.5">
              <li className="flex items-start gap-3 text-sm leading-6 text-[#9db3a5]">
                <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-[#4ade80]" />
                Log in with your email — the same one the shop already has on file.
              </li>
              <li className="flex items-start gap-3 text-sm leading-6 text-[#9db3a5]">
                <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-[#4ade80]" />
                Add any bike from the catalog — five brands GEARS carries.
              </li>
              <li className="flex items-start gap-3 text-sm leading-6 text-[#9db3a5]">
                <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-[#4ade80]" />
                Sale alerts for bikes you want, service reminders for bikes you own.
              </li>
            </ul>
            <p className="mt-6 text-sm leading-7 text-[#7d8f84]">
              This is a concept demo with sample data — no real account, no
              real notifications, nothing is saved. Details like warranty terms
              and service booking come later. Want this for your shop?{" "}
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
