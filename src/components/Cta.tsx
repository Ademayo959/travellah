import Photo from "./Photo";
import { images } from "@/lib/images";

export default function Cta() {
  return (
    <section id="contact" className="p-3 pt-0 sm:p-4 sm:pt-0">
      <div className="relative isolate flex min-h-[560px] flex-col overflow-hidden rounded-[24px] text-white lg:min-h-[690px] lg:rounded-[32px]">
        <Photo src={images.cta} alt="Temple gate at sunset" position="center 40%" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/30 to-black/55" />

        <a
          href="#home"
          className="relative z-10 px-6 py-5 text-lg font-semibold tracking-tight sm:px-10 sm:py-7"
        >
          travellah
        </a>

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-16 text-center">
          <h2 className="h-display max-w-[900px] text-[34px] sm:text-5xl lg:text-[56px]">
            Don&apos;t wait any longer! Start your adventure and explore new
            experiences today
          </h2>
          <form className="mt-10 flex w-full max-w-md items-center gap-2 rounded-full bg-white/90 p-1.5 text-foreground backdrop-blur-md">
            <label htmlFor="email" className="sr-only">
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="Enter your email"
              className="min-w-0 flex-1 bg-transparent px-5 text-sm outline-none placeholder:text-muted"
            />
            <button
              type="submit"
              className="rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-foreground/85"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
