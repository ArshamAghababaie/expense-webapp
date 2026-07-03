import {
  Banknote,
  Users,
  BarChart2,
  CheckCircle2,
  Smartphone,
  Zap,
} from "lucide-react";

type DiscoverSectionProps = Record<string, never>;

const CARDS = [
  {
    Icon: Banknote,
    title: "Split Any Way",
    desc: "Equal splits, custom amounts, or percentage-based — handle any situation in seconds.",
    bg: "bg-[#FFD600]",
    dashed: false,
  },
  {
    Icon: Users,
    title: "Group Expenses",
    desc: "Create groups for trips, roommates, or weekly dinners. Invite anyone by link.",
    bg: "bg-(--l-green)",
    dashed: false,
  },
  {
    Icon: BarChart2,
    title: "See Who Owes What",
    desc: "Clear running balances so nobody's left doing mental math.",
    bg: "bg-(--l-blue)",
    dashed: false,
  },
  {
    Icon: CheckCircle2,
    title: "Mark as Settled",
    desc: "Log payments and close the loop. Your balance sheet stays clean.",
    bg: "bg-(--l-pink)",
    dashed: false,
  },
  {
    Icon: Smartphone,
    title: "Works on Mobile",
    desc: "Install as a PWA — use it like a native app on any device, online or off.",
    bg: "bg-(--l-orange)",
    dashed: false,
  },
  {
    Icon: Zap,
    title: "Real-time Updates",
    desc: "Add an expense and everyone in the group sees it instantly.",
    bg: "bg-[#F0F0F0]",
    dashed: true,
  },
];

export function DiscoverSection({}: DiscoverSectionProps) {
  return (
    <section
      id="discover"
      className="border-b-2 border-[#0F0F0F] bg-[#F0F0F0] py-14 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4">
        <p className="mb-3 text-[11px] uppercase tracking-[0.25em] text-[#0F0F0F] opacity-50">
          DISCOVER
        </p>
        <h2 className="font-display text-[clamp(36px,5vw,60px)] font-extrabold leading-tight text-[#0F0F0F]">
          Everything you need,
          <br />
          nothing you don&apos;t
        </h2>
        <p className="mt-3 max-w-125 text-[17px] text-[#0F0F0F] opacity-60">
          Built for real friend groups — not corporate expense reports.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((card) => (
            <div
              key={card.title}
              className={`discover-card rounded-lg border-2 p-7 shadow-[4px_4px_0_#0F0F0F] border-[#0F0F0F] ${card.bg}
              }`}
            >
              <span className="inline-flex">
                <card.Icon
                  width={32}
                  height={32}
                  strokeWidth={1.75}
                  className="mb-4"
                  color="#0F0F0F"
                />
              </span>
              <h3 className="font-display mb-2 text-xl font-bold text-[#0F0F0F]">
                {card.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-[#0F0F0F] opacity-75">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
