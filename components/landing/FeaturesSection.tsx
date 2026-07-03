import { ParallaxVisual } from "@/components/landing/ParallaxVisual";
import { Plus, Users, UtensilsCrossed, CheckCircle2 } from "lucide-react";

type FeaturesSectionProps = Record<string, never>;

function AccentTag({ color, children }: { color: string; children: string }) {
  return (
    <span
      className={`mb-4 inline-block border-2 border-[#0F0F0F] px-2.5 py-0.5 text-xs font-bold tracking-widest uppercase text-[#0F0F0F] shadow-[2px_2px_0_#0F0F0F] ${color}`}
    >
      {children}
    </span>
  );
}

function GroupsVisual() {
  const avatars = [
    { bg: "bg-[#FFD600]", label: "A" },
    { bg: "bg-(--l-green)", label: "S" },
    { bg: "bg-(--l-blue)", label: "M" },
    { bg: "bg-white", label: null },
  ];
  return (
    <div className="flex flex-col items-center">
      <div className="flex">
        {avatars.map((a, i) => (
          <div
            key={i}
            className={`font-display relative flex h-14 w-14 items-center justify-center rounded-full border-[3px] border-[#0F0F0F] text-xl font-bold text-[#0F0F0F] shadow-[3px_3px_0_#0F0F0F] ${a.bg} ${
              i < avatars.length - 1 ? "-mr-2.5" : ""
            }`}
          >
            {a.label ?? <Plus size={20} strokeWidth={2.5} />}
          </div>
        ))}
      </div>
      <div className="mt-5 inline-flex items-center gap-1.5 rounded-lg border-2 border-[#0F0F0F] bg-white px-3.5 py-1.5 text-[13px] font-semibold text-[#0F0F0F] shadow-[2px_2px_0_#0F0F0F]">
        <Users size={14} strokeWidth={2} />
        Weekend Trip · 4 members
      </div>
    </div>
  );
}

function ExpensesVisual() {
  const rows = [
    { name: "Ali", amount: "₺80,000", highlight: false },
    { name: "Sara", amount: "₺80,000", highlight: false },
    { name: "You", amount: "₺80,000", highlight: true },
  ];
  return (
    <div className="mx-auto max-w-[360px] rotate-2 rounded-lg border-2 border-[#0F0F0F] bg-white p-6 shadow-[6px_6px_0_#0F0F0F]">
      <p className="text-lg font-bold text-[#0F0F0F]">
        <UtensilsCrossed
          width={20}
          height={20}
          strokeWidth={2}
          className="mr-1.5 inline align-middle"
        />
        Pizza Night
      </p>
      <div className="my-3 h-px bg-[rgba(15,15,15,0.1)]" />
      <p className="font-bold text-[#0F0F0F]">Total: ₺240,000</p>
      <div className="mt-3 flex flex-col gap-1">
        {rows.map((row) => (
          <div
            key={row.name}
            className={`flex items-center justify-between rounded-lg px-2 py-1.5 ${
              row.highlight ? "bg-[#FFD600]" : "bg-transparent"
            }`}
          >
            <span className="text-sm font-semibold text-[#0F0F0F]">
              ● {row.name}
            </span>
            <span className="text-sm font-semibold text-[#0F0F0F]">
              {row.amount}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SettleVisual() {
  return (
    <div className="mx-auto max-w-[360px] rounded-lg border-2 border-[#0F0F0F] bg-white p-6 shadow-[6px_6px_0_#0F0F0F]">
      <div className="flex items-center justify-center gap-4">
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border-3 border-[#0F0F0F] bg-(--l-blue) font-bold text-[#0F0F0F]">
            A
          </div>
          <span className="text-[13px] font-semibold text-[#0F0F0F]">Ali</span>
        </div>
        <span className="text-2xl pb-6 text-[#0F0F0F] mx-6">→</span>
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border-3 border-[#0F0F0F] bg-(--l-pink) font-bold text-[#0F0F0F]">
            S
          </div>
          <span className="text-[13px] font-semibold text-[#0F0F0F]">Sara</span>
        </div>
      </div>
      <p className="font-display mt-3 text-center text-xl font-bold text-[#0F0F0F]">
        ₺160,000
      </p>
      <button
        type="button"
        className="mt-4 w-full rounded-lg border-2 border-[#0F0F0F] bg-[#22C55E] p-3.5 font-bold text-[#0F0F0F] shadow-[3px_3px_0_#0F0F0F]"
      >
        Mark as Settled
        <CheckCircle2
          size={18}
          strokeWidth={2}
          className="ml-1.5 inline align-middle"
        />
      </button>
    </div>
  );
}

const ROWS = [
  {
    id: "groups",
    tagColor: "bg-(--l-blue)",
    tag: "GROUPS",
    title: "Your group, your rules",
    body: "Create separate groups for every situation — the weekend trip, the shared apartment, the team lunch. Invite anyone by link, even if they haven't signed up yet.",
    visual: <GroupsVisual />,
    bgClass: "bg-white",
    direction: 1 as const,
  },
  {
    id: "expenses",
    tagColor: "bg-(--l-green)",
    tag: "EXPENSES",
    title: "Log it in seconds",
    body: "Add an expense, pick who's involved, split it equally or by custom amount. Done. SplitMate does the math so your group chat can stay about what matters.",
    visual: <ExpensesVisual />,
    bgClass: "bg-[#F0F0F0]",
    direction: -1 as const,
  },
  {
    id: "settle",
    tagColor: "bg-(--l-pink)",
    tag: "SETTLE UP",
    title: "Make it official",
    body: "When someone pays you back, mark it done. Balances update for everyone instantly. No more 'wait, did you Venmo me?' moments.",
    visual: <SettleVisual />,
    bgClass: "bg-white",
    direction: 1 as const,
  },
];

export function FeaturesSection({}: FeaturesSectionProps) {
  return (
    <section id="features">
      {ROWS.map((row, i) => (
        <div
          key={row.id}
          className={`${row.bgClass} border-[#0F0F0F] py-14 md:py-20 ${
            i === ROWS.length - 1 ? "border-b-2" : ""
          }`}
        >
          <div
            className={`mx-auto flex max-w-6xl flex-col gap-10 px-4 md:items-center md:gap-16 ${
              i % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"
            }`}
          >
            <div className="md:w-[60%]">
              <AccentTag color={row.tagColor}>{row.tag}</AccentTag>
              <h3 className="font-display mb-4 text-[clamp(28px,4vw,44px)] leading-tight font-extrabold text-[#0F0F0F]">
                {row.title}
              </h3>
              <p className="max-w-120 text-base leading-relaxed text-[#0F0F0F] opacity-75">
                {row.body}
              </p>
            </div>
            <div className="md:w-[40%]">
              <ParallaxVisual direction={row.direction}>
                {row.visual}
              </ParallaxVisual>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
