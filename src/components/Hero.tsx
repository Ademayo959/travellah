import Photo from "./Photo";
import { images } from "@/lib/images";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Our Services", href: "#services" },
  { label: "Our Packages", href: "#packages" },
];

export default function Hero() {
  return (
    <section id="home" className="p-3 sm:p-4">
      <div className="relative isolate flex min-h-[640px] flex-col overflow-hidden rounded-[24px] text-white lg:min-h-[880px] lg:rounded-[32px]">
        <Photo src={images.hero} alt="Balinese temple on a lake" priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/5 to-black/55" />

        <header className="relative z-10 flex items-center justify-between px-6 py-5 sm:px-10 sm:py-7">
          <a href="#home" className="text-lg font-semibold tracking-tight">
            travellah
          </a>
          <nav className="glass hidden items-center gap-1 rounded-full p-1 text-[13px] md:flex">
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                className={`rounded-full px-4 py-2 transition ${
                  i === 0 ? "bg-white text-foreground" : "hover:bg-white/20"
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="glass rounded-full px-5 py-2.5 text-[13px] font-medium transition hover:bg-white hover:text-foreground"
          >
            Contact Us
          </a>
        </header>

        <div className="relative z-10 mx-auto flex w-full flex-1 flex-col items-center justify-center px-6 pb-16 text-center">
          <h1 className="h-display reveal max-w-[1000px] text-[38px] sm:text-5xl lg:text-[64px]">
            Begin your dream journey with our expert guidance and support
          </h1>

          <form
            className="reveal mt-10 flex w-full max-w-[760px] flex-col gap-2 liquid-glass rounded-3xl p-2 text-left text-white sm:flex-row sm:items-center sm:rounded-full"
            style={{ animationDelay: "0.15s" }}
          >
            {[
              { label: "Destination", ph: "Where to?" },
              { label: "Date", ph: "Add dates" },
              { label: "Trip type", ph: "Any" },
            ].map((f) => (
              <label key={f.label} className="flex-1 px-5 py-1.5">
                <span className="block text-[10px] font-medium uppercase tracking-wider text-white/70">
                  {f.label}
                </span>
                <input
                  placeholder={f.ph}
                  className="w-full bg-transparent text-sm outline-none placeholder:text-white"
                />
              </label>
            ))}
            <button
              type="submit"
              className="rounded-full bg-white px-8 py-4 text-sm font-semibold text-foreground shadow-lg shadow-black/10 transition hover:bg-white/90"
            >
              Explore
            </button>
          </form>
        </div>

        <p className="relative z-10 px-6 pb-7 text-right text-xs text-white/85 lg:px-12">
          Scroll to explore ↓
        </p>
      </div>
    </section>
  );
}
