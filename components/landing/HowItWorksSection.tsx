import { Fragment } from "react";
import { UserPlus, Receipt, BadgeCheck } from "lucide-react";

type HowItWorksSectionProps = Record<string, never>;

const STEPS = [
  {
    number: "01",
    Icon: UserPlus,
    title: "Create a group",
    body: "Add your friends in seconds — even before they sign up.",
  },
  {
    number: "02",
    Icon: Receipt,
    title: "Add an expense",
    body: "Log it, choose who's in, and split however makes sense.",
  },
  {
    number: "03",
    Icon: BadgeCheck,
    title: "Settle up",
    body: "See exactly who owes what. Mark it paid when it's done.",
  },
];

export function HowItWorksSection({}: HowItWorksSectionProps) {
  return (
    <section
      id="how-it-works"
      className="border-b-2 border-[#0F0F0F] bg-white py-14 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4">
        <p className="mb-3 text-[11px] uppercase tracking-[0.25em] text-[#0F0F0F] opacity-50">
          HOW IT WORKS
        </p>
        <h2 className="font-display text-[clamp(36px,5vw,60px)] font-extrabold leading-tight text-[#0F0F0F]">
          From split to settled in three steps
        </h2>

        <div className="mt-12 flex flex-col items-stretch gap-8 md:flex-row md:items-center md:gap-0">
          {STEPS.map((step, i) => (
            <Fragment key={step.title}>
              <div className="relative flex-1 overflow-hidden rounded-lg border-2 border-[#0F0F0F] bg-[#F0F0F0] p-8 shadow-[4px_4px_0_#0F0F0F]">
                <span
                  aria-hidden="true"
                  className="font-display absolute -top-7 -right-5 text-[150px] leading-none font-extrabold text-[#0F0F0F] opacity-[0.06] select-none"
                >
                  {step.number}
                </span>

                <span className="inline-flex">
                  <step.Icon
                    width={32}
                    height={32}
                    strokeWidth={1.75}
                    className="mb-4"
                    color="#0F0F0F"
                  />
                </span>
                <h3 className="font-display text-[22px] font-bold text-[#0F0F0F]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#0F0F0F] opacity-70">
                  {step.body}
                </p>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className="step-connector hidden md:block"
                  aria-hidden="true"
                />
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
