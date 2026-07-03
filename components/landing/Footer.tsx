type FooterProps = Record<string, never>;

const NAV_LINKS = [
  { label: "Discover", href: "#discover" },
  { label: "Features", href: "#features" },
  { label: "Open App", href: "/login" },
  // { label: "Sign In", href: "/login" },
];

export function Footer({}: FooterProps) {
  return (
    <footer className="bg-[#0F0F0F] py-16 pb-8 text-white">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <img
                src="/icons/icon-192.png"
                alt="SplitMate"
                className="h-12 w-12 rounded-lg"
              />
              <span className="font-display text-[22px] font-bold text-white">
                SplitMate
              </span>
            </div>
            <p className="mt-2 text-sm opacity-50 max-w-75 text-white/70">
              Shared expenses, zero drama. SplitMate makes it easy to track and
              settle bills with friends.
            </p>
          </div>

          <div>
            <p className="font-display mb-5 text-[13px] font-bold tracking-[0.15em] text-white uppercase opacity-40">
              Explore
            </p>
            <div className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block py-1 text-[15px] border-b border-b-transparent text-neutral-400 no-underline hover:text-[#FFD600] hover:border-b hover:border-[#FFD600]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-display mb-5 text-[13px] font-bold tracking-[0.15em] text-white uppercase opacity-40">
              Follow Mates!
            </p>
            <div className="flex flex-col">
              <a
                href="#"
                className="inline-flex w-fit items-center gap-2.5 py-2 text-[15px] font-medium text-white/65 no-underline hover:text-[#FFD600]"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="currentColor"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                {/* Follow on X */}
              </a>
              <a
                href="#"
                className="inline-flex w-fit items-center gap-2.5 py-2 text-[15px] font-medium text-white/65 no-underline hover:text-[#FFD600]"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
                {/* Follow on Instagram */}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-6">
          <span className="text-[13px] text-white/30">
            © 2026 SplitMate. All rights reserved.
          </span>
          <span className="text-[13px] text-white/30">
            Made by astronaut.codeman
          </span>
        </div>
      </div>
    </footer>
  );
}
