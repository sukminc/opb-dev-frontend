"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import {
  ArrowLeft,
  Bell,
  Bike,
  CalendarCheck,
  CheckCircle2,
  ExternalLink,
  Heart,
  LogIn,
  Mail,
  Store,
  Tag,
  Wrench,
} from "lucide-react";

// Interactive demo — a clickable prototype of the "My Bikes" app for a
// local bike shop. Simple by design: log in, add any bike from the catalog,
// get sale and service notifications, and book a service in one tap — the
// shop gets the bike's full specs by email. No shop branding: this demo is
// for any bike shop, not one shop. Sample data only: no real account, no
// real emails, nothing is saved, no backend. Details (warranty terms,
// Lightspeed) come later.
type BikeStatus = "owned" | "watching";

type CatalogBike = {
  id: string;
  brand: string;
  model: string;
  type: string;
  price: number;
  salePrice: number | null;
  note: string;
  specs: string;
  serial: string;
  purchased: string;
  image: string;
  // Real product page on the shop's public webstore — a plain link, no
  // Lightspeed integration. The shop already has the website; the app
  // just sends the buyer there.
  shopUrl: string;
};

const brands = ["All", "Trek", "Specialized", "Giant", "Cannondale"];

// Real bikes, real prices, real photos from the shop's public catalog
// (shop.gearsbikeshop.com, verified Dec 4, 2026). Photos are the shop's own
// catalog images, hotlinked from its public image CDN.
const catalog: CatalogBike[] = [
  { id: "domane", brand: "Trek", model: "Domane AL 2 Gen 4", type: "Road", price: 1499.99, salePrice: null, note: "Endurance road", specs: "100 Series Alpha Aluminum · Shimano Claris 8-speed · carbon fork", serial: "SN-2025-0417", purchased: "Aug 2025", image: "https://www.sefiles.net/images/library/large/trek-domane-al-2-gen-4-iv-1258665-2.png", shopUrl: "https://shop.gearsbikeshop.com/product/trek-domane-al-2-gen-4-1258665-1.htm" },
  { id: "allez", brand: "Specialized", model: "Allez", type: "Road", price: 1600, salePrice: 1449.99, note: "Entry road", specs: "E5 alloy · full carbon fork · disc brakes", serial: "SN-2025-0523", purchased: "Mar 2025", image: "https://www.sefiles.net/images/library/large/specialized-allez-e5-930808-1.png", shopUrl: "https://shop.gearsbikeshop.com/product/specialized-allez-930808-1.htm" },
  { id: "aethos", brand: "Specialized", model: "S-Works Aethos 2", type: "Road", price: 18500, salePrice: 15999.99, note: "Dream bike — on sale now", specs: "FACT 12r carbon · Shimano Dura-Ace Di2 · Roval Alpinist CLX III", serial: "SN-2025-0611", purchased: "—", image: "https://www.sefiles.net/images/library/large/specialized-aethos-sw-di2-1246379-1.png", shopUrl: "https://shop.gearsbikeshop.com/product/specialized-s-works-aethos-2-1246379-1.htm" },
  { id: "contend", brand: "Giant", model: "Contend AR 2", type: "Road", price: 1574.99, salePrice: null, note: "All-rounder road", specs: "ALUXX-grade aluminum · Shimano CUES 2×10 · Giant D-Fuse", serial: "SN-2025-0730", purchased: "Jun 2025", image: "https://www.sefiles.net/images/library/large/giant-contend-ar-2-can-1245537-1.png", shopUrl: "https://shop.gearsbikeshop.com/product/giant-contend-ar-2-1245537-1.htm" },
  { id: "synapse", brand: "Cannondale", model: "Synapse 1", type: "Road", price: 2799, salePrice: null, note: "Endurance road", specs: "SmartForm C2 alloy · Shimano 105 12-speed · DT Swiss R470", serial: "SN-2025-0802", purchased: "May 2025", image: "https://www.sefiles.net/images/library/large/cannondale-synapse-1-744954-11.png", shopUrl: "https://shop.gearsbikeshop.com/product/cannondale-synapse-1-744954-1.htm" },
];

const services = [
  { name: "Full Tune-Up", price: "$89", detail: "Drivetrain, brakes, gears, wheels — the works." },
  { name: "Basic Tune", price: "$49", detail: "Gears + brakes adjusted, chain lubed, safety check." },
  { name: "Brake & Gear Adjust", price: "$35", detail: "Shifting and braking dialled in." },
];

const dates = ["Sat, Dec 5", "Tue, Dec 8", "Sat, Dec 12"];
const times = ["10:00", "13:00", "15:00"];

type MyBike = { id: string; status: BikeStatus };
type Booking = { bikeId: string; service: string; price: string; date: string; time: string };

function price(n: number) {
  return `$${n.toLocaleString("en-CA")}`;
}

// Real catalog photo from the shop's public image CDN. If the photo ever
// fails to load, show the bike icon in its place — the img stays in the DOM
// so the card never silently loses its photo slot.
function BikePhoto({ bike, className }: { bike: CatalogBike; className?: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`relative ${className ?? "h-28"}`}>
      <img
        src={bike.image}
        alt={`${bike.brand} ${bike.model}`}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`h-full w-full rounded-2xl border border-[#1b261e] bg-white object-contain ${failed ? "hidden" : ""}`}
      />
      {failed && (
        <div className="flex h-full w-full items-center justify-center rounded-2xl border border-[#1b261e] bg-[#0d130f] text-[#4ade80]">
          <Bike size={26} />
        </div>
      )}
    </div>
  );
}

function BookingEmail({
  bike,
  booking,
  name,
  email,
}: {
  bike: CatalogBike;
  booking: Booking;
  name: string;
  email: string;
}) {
  return (
    <div className="rounded-2xl border border-[#223128] bg-[#0d130f] px-4 py-3 text-left">
      <p className="text-xs text-[#9db3a5]">To: service@yourbikeshop.com</p>
      <p className="mt-1 text-xs text-[#9db3a5]">
        Subject: New service booking — {name} — {bike.brand} {bike.model}
      </p>
      <div className="mt-3 space-y-1 border-t border-[#1b261e] pt-3 text-xs leading-5 text-[#d9ecdf]">
        <p>Customer: {name} ({email})</p>
        <p>Bike: {bike.brand} {bike.model} · {bike.type}</p>
        <p>Serial: {bike.serial}</p>
        <p>Specs: {bike.specs}</p>
        <p>Purchased: {bike.purchased}</p>
        <p>Service: {booking.service} ({booking.price})</p>
        <p>When: {booking.date} at {booking.time}</p>
      </div>
      <p className="mt-3 text-[11px] text-[#7d8f84]">
        Sent from the My Bikes app — no long email to write.
      </p>
    </div>
  );
}

export default function MyBikeDemo() {
  const [name, setName] = useState("Alex Kim");
  const [email, setEmail] = useState("alex@example.com");
  const [loggedIn, setLoggedIn] = useState(false);
  const [brandFilter, setBrandFilter] = useState("All");
  const [myBikes, setMyBikes] = useState<MyBike[]>([]);
  const [tab, setTab] = useState<"catalog" | "bikes" | "alerts" | "shop">("catalog");
  const [bookingFor, setBookingFor] = useState<string | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [justBooked, setJustBooked] = useState<Booking | null>(null);
  const [service, setService] = useState(services[0]);
  const [date, setDate] = useState(dates[0]);
  const [time, setTime] = useState(times[0]);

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
      text: "Welcome to My Bikes — add any bike from the catalog and we'll keep you posted.",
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
            My Bikes.{" "}
            <span className="text-[#4ade80]">The app for your local bike shop.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-[1.05rem] leading-8 text-[#9db3a5]">
            Log in, add any bike from the catalog, and get sale and service
            alerts. Book a service in one tap — the shop gets your bike&apos;s
            full specs by email.
          </p>

          {/* Phone frame */}
          <div className="mx-auto mt-10 flex max-w-sm flex-col overflow-hidden rounded-[2.5rem] border border-[#223128] bg-[#0d130f] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between border-b border-[#1b261e] px-5 py-3">
              <span className="flex items-center gap-2 text-xs font-semibold text-[#e9f4ec]">
                <Bike size={15} className="text-[#4ade80]" />
                My Bikes
              </span>
              <span className="font-mono text-[11px] text-[#7d8f84]">9:41</span>
            </div>

            {!loggedIn ? (
              <div className="px-5 py-8">
                <p className="text-lg font-semibold tracking-[-0.03em] text-[#e9f4ec]">
                  Log in
                </p>
                <p className="mt-1 text-xs leading-5 text-[#9db3a5]">
                  The same email the shop already has on file. No password in
                  this demo.
                </p>
                <label htmlFor="demo-name" className="mb-1.5 mt-5 block text-xs font-medium text-[#d9ecdf]">
                  Name
                </label>
                <input
                  id="demo-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                />
                <label htmlFor="demo-email" className="mb-1.5 mt-4 block text-xs font-medium text-[#d9ecdf]">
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
            ) : justBooked ? (
              <div className="max-h-[540px] flex-1 overflow-y-auto px-5 py-5 text-center">
                <CheckCircle2 size={36} className="mx-auto text-[#4ade80]" />
                <p className="mt-4 text-lg font-semibold tracking-[-0.03em] text-[#e9f4ec]">
                  You&apos;re booked!
                </p>
                <p className="mt-2 text-sm leading-6 text-[#9db3a5]">
                  {justBooked.service} · {justBooked.price}
                  <br />
                  {justBooked.date} at {justBooked.time} ·{" "}
                  {bikeById(justBooked.bikeId).brand}{" "}
                  {bikeById(justBooked.bikeId).model}
                </p>
                <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-[#9db3a5]">
                  <Mail size={13} className="text-[#4ade80]" />
                  Email sent to the shop
                </p>
                <div className="mt-4">
                  <BookingEmail
                    bike={bikeById(justBooked.bikeId)}
                    booking={justBooked}
                    name={name}
                    email={email}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setJustBooked(null);
                    setTab("shop");
                  }}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#4ade80] bg-[#4ade80] px-5 py-3 text-sm font-semibold text-[#0a0e0c] transition-colors hover:bg-[#22c55e]"
                >
                  <Store size={15} />
                  See what the shop receives
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setJustBooked(null);
                    setTab("bikes");
                  }}
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#2b4234] bg-[#0e1a12] px-5 py-3 text-sm font-medium text-[#d9ecdf] transition-colors hover:border-[#4ade80]"
                >
                  Back to My Bikes
                </button>
              </div>
            ) : bookingFor ? (
              <div className="max-h-[540px] flex-1 overflow-y-auto px-5 py-5">
                <button
                  type="button"
                  onClick={() => setBookingFor(null)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#9db3a5] transition-colors hover:text-[#4ade80]"
                >
                  <ArrowLeft size={13} />
                  Back
                </button>
                <p className="mt-3 text-lg font-semibold tracking-[-0.03em] text-[#e9f4ec]">
                  Book service
                </p>
                <p className="mt-1 flex items-center gap-2 text-xs text-[#9db3a5]">
                  <Bike size={13} className="text-[#4ade80]" />
                  {bikeById(bookingFor).brand} {bikeById(bookingFor).model} ·{" "}
                  {bikeById(bookingFor).serial}
                </p>
                <p className="mt-1 text-xs text-[#7d8f84]">
                  {bikeById(bookingFor).specs}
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
                  onClick={() => {
                    const booking: Booking = {
                      bikeId: bookingFor,
                      service: service.name,
                      price: service.price,
                      date,
                      time,
                    };
                    setBookings((prev) => [booking, ...prev]);
                    setJustBooked(booking);
                    setBookingFor(null);
                  }}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#4ade80] bg-[#4ade80] px-5 py-3 text-sm font-semibold text-[#0a0e0c] transition-colors hover:bg-[#22c55e]"
                >
                  <CalendarCheck size={15} />
                  Confirm booking
                </button>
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
                        Every bike the shop carries. Add any of them to My Bikes.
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
                              <BikePhoto bike={bike} />
                              <p className="mt-3 text-sm font-semibold text-[#e9f4ec]">
                                {bike.brand} {bike.model}
                              </p>
                              <p className="mt-0.5 text-xs text-[#9db3a5]">{bike.note}</p>
                              <p className="mt-1.5 text-[11px] leading-4 text-[#7d8f84]">
                                {bike.specs}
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
                              <a
                                href={bike.shopUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#9db3a5] underline-offset-2 transition-colors hover:text-[#4ade80] hover:underline"
                              >
                                Buy on the shop website
                                <ExternalLink size={12} />
                              </a>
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
                                <div className="mt-3">
                                  <BikePhoto bike={bike} className="h-20" />
                                </div>
                                <p className="mt-2 text-xs text-[#9db3a5]">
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
                                <p className="mt-1.5 text-[11px] leading-4 text-[#7d8f84]">
                                  Serial {bike.serial} · Bought {bike.purchased}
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
                                {mine.status === "owned" && (
                                  <button
                                    type="button"
                                    onClick={() => setBookingFor(mine.id)}
                                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#4ade80] bg-[#4ade80] px-3 py-2 text-xs font-semibold text-[#0a0e0c] transition-colors hover:bg-[#22c55e]"
                                  >
                                    <Wrench size={13} />
                                    Book service
                                  </button>
                                )}
                                <a
                                  href={bike.shopUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#9db3a5] underline-offset-2 transition-colors hover:text-[#4ade80] hover:underline"
                                >
                                  Buy on the shop website
                                  <ExternalLink size={12} />
                                </a>
                                <button
                                  type="button"
                                  onClick={() => removeBike(mine.id)}
                                  className="mt-3 text-xs text-[#7d8f84] underline-offset-2 transition-colors hover:text-[#e9ecdf] hover:underline"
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

                  {tab === "shop" && (
                    <div>
                      <p className="text-lg font-semibold tracking-[-0.03em] text-[#e9f4ec]">
                        Shop inbox
                      </p>
                      <p className="mt-1 text-xs leading-5 text-[#9db3a5]">
                        What the shop receives — every booking arrives as an
                        email with the customer and bike details included.
                      </p>
                      {bookings.length === 0 ? (
                        <div className="mt-6 rounded-3xl border border-dashed border-[#2b4234] px-5 py-8 text-center">
                          <Store size={24} className="mx-auto text-[#4ade80]" />
                          <p className="mt-3 text-sm text-[#9db3a5]">
                            No bookings yet. Book a service from My Bikes and
                            it will appear here.
                          </p>
                        </div>
                      ) : (
                        <div className="mt-4 space-y-3">
                          {bookings.map((booking, i) => (
                            <div key={i} data-testid={`shop-booking-${i}`}>
                              <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-[#4ade80]">
                                <span className="rounded-full bg-[#4ade80]/15 px-2 py-0.5 text-[11px] font-semibold">
                                  NEW
                                </span>
                                Service booking · {booking.date} at {booking.time}
                              </p>
                              <BookingEmail
                                bike={bikeById(booking.bikeId)}
                                booking={booking}
                                name={name}
                                email={email}
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex border-t border-[#1b261e]">
                  {(
                    [
                      { id: "catalog", label: "Catalog", icon: Bike },
                      { id: "bikes", label: "My Bikes", icon: Heart },
                      { id: "alerts", label: "Alerts", icon: Bell },
                      { id: "shop", label: "Shop", icon: Store },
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
                        {t.id === "shop" && bookings.length > 0 && (
                          <span className="absolute -right-2 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#4ade80] text-[9px] font-bold text-[#0a0e0c]">
                            {bookings.length}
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
                Add any bike from the catalog — real bikes and prices from the shop.
              </li>
              <li className="flex items-start gap-3 text-sm leading-6 text-[#9db3a5]">
                <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-[#4ade80]" />
                Book a service in one tap — the shop gets your bike&apos;s full specs by email.
              </li>
              <li className="flex items-start gap-3 text-sm leading-6 text-[#9db3a5]">
                <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-[#4ade80]" />
                The shop sees every booking in its inbox — no long emails to read.
              </li>
            </ul>
            <p className="mt-6 text-sm leading-7 text-[#7d8f84]">
              This is a concept demo with sample data — no real account, no
              real emails, nothing is saved. Details like warranty terms come
              later. Want this for your shop?{" "}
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
