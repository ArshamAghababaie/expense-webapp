import { ParallaxCardStack } from "@/components/landing/ParallaxCardStack";

type HeroSectionProps = Record<string, never>;

export function HeroSection({}: HeroSectionProps) {
  return (
    // <section className="relative overflow-hidden border-b-[3px] border-[#0F0F0F] bg-[rgb(253,200,47)] min-h-100svh">
    <section className="relative overflow-hidden border-b-[3px] border-[#0F0F0F] bg-[#FFD600] min-h-100svh">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 h-100 w-100 rounded-full border-[3px] border-[rgba(15,15,15,0.12)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-45 w-45 bg-[repeating-linear-gradient(45deg,transparent,transparent_8px,rgba(15,15,15,0.08)_8px,rgba(15,15,15,0.08)_10px)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-15 left-[40%] h-8 w-8 rotate-20 bg-[#0F0F0F] opacity-15"
      />

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 py-14 md:min-h-svh md:flex-row md:justify-between md:gap-8 md:py-20">
        <div className="w-full md:w-[55%]">
          {/* <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0F0F0F] opacity-60">
            SPLIT · TRACK · SETTLE
          </p> */}

          <h1 className="font-display mt-4 text-[clamp(40px,10vw,88px)] font-extrabold leading-none text-[#0F0F0F]">
            Split bills,
            <br />
            Not <br />
            mates{" "}
            <span className="inline-block rotate-[-1.5deg] border-2 border-[#0F0F0F] bg-[#0F0F0F] px-3 py-0 text-[#FFD600]">
              SplitMate!
            </span>
          </h1>

          <p className="mt-6 max-w-110 text-[17px] leading-relaxed text-[#0F0F0F] opacity-75">
            Track shared expenses, settle debts, and keep everyone on the same
            page — without the awkwardness.
          </p>

          <div className="group w-fit mt-9 flex">
            <div className="relative">
              <a
                href="/login"
                className="font-display inline-block items-center rounded-lg border-2 border-[#0F0F0F] bg-bg px-7 py-3.5 text-base font-bold text-[#0F0F0F] shadow-[4px_4px_0_#0F0F0F] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5 no-underline"
              >
                Get Started
              </a>
              <span className="absolute -top-3 -left-2 z-10 -rotate-7 inline-block border-2 border-[#0F0F0F] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] bg-black text-primary shadow-[4px_4px_0_rgba(255,214,0)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5">
                Free to use
              </span>
              {/* <span className="absolute -top-3 -right-16 z-10 -rotate-7 inline-block border-2 border-[#0F0F0F] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] bg-black text-primary shadow-[4px_4px_0_rgba(255,214,0)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5">
                Any device
              </span> */}
            </div>
            {/* <a
              href="#how-it-works"
              className="font-display inline-flex items-center rounded-lg border-2 border-[#0F0F0F] bg-[#0F0F0F] px-7 py-3.5 text-base font-bold text-[#FFD600] shadow-[4px_4px_0_rgba(0,0,0,0.3)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5 no-underline"
            >
              How It Works
            </a> */}
          </div>

          {/* <div className="ml-8 mt-5 flex flex-wrap items-center">
            <span className="text-[13px] text-[#0F0F0F] opacity-55">
              No credit card · Works on any device
            </span>
          </div> */}
        </div>

        <div className="w-full max-h-75 overflow-hidden md:max-h-none md:w-[45%] md:overflow-visible">
          <ParallaxCardStack />
        </div>
      </div>
    </section>
  );
}
