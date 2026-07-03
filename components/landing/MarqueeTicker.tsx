type MarqueeTickerProps = Record<string, never>;

const ITEMS = [
  "SPLIT THE BILL",
  "NO AWKWARD MOMENTS",
  "SETTLE UP FAST",
  "TRACK EVERY EXPENSE",
  "ZERO DRAMA",
  "FREE TO USE",
];

function TickerContent() {
  return (
    <>
      {ITEMS.map((item, i) => (
        <span key={i} className="inline-flex items-center">
          <span className="font-display text-[15px] font-semibold tracking-[0.08em] text-[#FFD600] uppercase">
            {item}
          </span>
          <span className="mx-6 text-[rgba(255,214,0,0.4)]" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </>
  );
}

export function MarqueeTicker({}: MarqueeTickerProps) {
  return (
    <div className="relative z-10 -my-1 h-14 -rotate-1 overflow-hidden border-y-2 border-[#0F0F0F] bg-[#0F0F0F]">
      <div className="flex h-full items-center">
        <div className="ticker-track">
          <TickerContent />
          <TickerContent />
        </div>
      </div>
    </div>
  );
}
