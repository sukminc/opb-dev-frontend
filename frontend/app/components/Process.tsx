import { ClipboardList, FlaskConical, LifeBuoy, MessagesSquare } from "lucide-react";

const steps = [
  {
    icon: MessagesSquare,
    title: "Tell me how your shop runs",
    text: "A short call or a visit. I watch how bookings, payments, and reminders actually happen today.",
  },
  {
    icon: ClipboardList,
    title: "You get a plan + a fixed price",
    text: "What I'd build, what it costs, what it doesn't include. No hourly billing, no surprises.",
  },
  {
    icon: FlaskConical,
    title: "I build it, you test it",
    text: "You try it with real customers before it goes live. If something's off, I fix it.",
  },
  {
    icon: LifeBuoy,
    title: "Launch + monthly support",
    text: "Hosting, updates, and fixes for $150–$200/mo. The system and the data stay yours.",
  },
];

export default function Process() {
  return (
    <section id="process" className="px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#4ade80]">
          How it works
        </p>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[#e9f4ec] sm:text-3xl">
          Four steps. No surprises.
        </h2>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="rounded-[1.5rem] border border-[#223128] bg-[linear-gradient(180deg,rgba(18,26,20,0.96),rgba(11,17,13,0.94))] p-5"
            >
              <div className="flex items-center justify-between">
                <step.icon size={18} className="text-[#4ade80]" />
                <span className="font-mono text-xs text-[#7d8f84]">0{i + 1}</span>
              </div>
              <p className="mt-4 text-sm font-semibold leading-6 text-[#e9f4ec]">{step.title}</p>
              <p className="mt-2 text-xs leading-5 text-[#9db3a5]">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
