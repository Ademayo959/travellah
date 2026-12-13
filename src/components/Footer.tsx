const columns = [
  { title: "Company", links: ["About", "Blog", "Contact", "Career"] },
  { title: "Support", links: ["FAQs", "Support Center", "Security"] },
  { title: "Legal", links: ["Service Member", "Cookie", "Terms & Conditions"] },
];

export default function Footer() {
  return (
    <footer className="mx-3 mb-3 rounded-[24px] bg-[#0f1115] px-6 py-14 text-white sm:mx-4 sm:mb-4 lg:rounded-[32px] lg:px-20 lg:py-20">
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <p className="text-2xl font-semibold tracking-tight">travellah</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
            Experience unforgettable journeys with expert guidance, curated
            packages, and support at every step.
          </p>
          <div className="mt-6 flex gap-3 text-xs text-white/70">
            {["IG", "X", "YT"].map((s) => (
              <a
                key={s}
                href="#"
                aria-label={s}
                className="grid size-9 place-items-center rounded-full border border-white/15 transition hover:bg-white hover:text-foreground"
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {columns.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-medium">{c.title}</h4>
              <ul className="mt-5 space-y-3 text-sm text-white/60">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="transition hover:text-white">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <p className="mx-auto mt-16 max-w-[1440px] border-t border-white/10 pt-6 text-xs text-white/40">
        © 2026 Travellah. All rights reserved.
      </p>
    </footer>
  );
}
