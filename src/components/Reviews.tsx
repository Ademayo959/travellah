import Image from "next/image";
import { portraits } from "@/lib/images";

type Review = { name: string; text: string; photo: string };

const reviews: Review[] = [
  {
    name: "Alex Buckmaster",
    text: "Traveling with this service was a game changer for me. The seamless planning let me enjoy every moment of the trip.",
  },
  {
    name: "Doreen Calle",
    text: "The flexibility and range of options made it easy to build a trip that matched exactly what we wanted.",
  },
  {
    name: "Justin Rodriguez",
    text: "The best part about traveling with this team is the care they put into every single detail of the journey.",
  },
  {
    name: "Corina McCoy",
    text: "The community support is great. We asked questions anytime and got helpful answers right away.",
  },
  {
    name: "Amara Okafor",
    text: "From visas to hotels, everything was handled. I just showed up and enjoyed the trip.",
  },
  {
    name: "Daniel Reyes",
    text: "Our group of twelve traveled without a single hiccup. The local guides were outstanding.",
  },
].map((r, i) => ({ ...r, photo: portraits[i] }));

function Card({ r }: { r: Review }) {
  return (
    <figure className="w-[320px] shrink-0 rounded-2xl border border-line bg-white p-6 sm:w-[410px]">
      <div className="flex items-center gap-3">
        <Image
          src={r.photo}
          alt=""
          width={36}
          height={36}
          className="size-9 rounded-full bg-slate-200 object-cover"
        />
        <figcaption className="text-sm font-medium">{r.name}</figcaption>
      </div>
      <blockquote className="mt-3 text-sm leading-relaxed text-muted">
        {r.text}
      </blockquote>
    </figure>
  );
}

function Row({ items, dir }: { items: Review[]; dir: "left" | "right" }) {
  // Content is rendered twice so the -50% translate loops seamlessly.
  return (
    <div className="marquee overflow-hidden">
      <div className={`marquee-track marquee-${dir}`}>
        {[...items, ...items].map((r, i) => (
          <div key={`${r.name}-${i}`} aria-hidden={i >= items.length}>
            <Card r={r} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Reviews() {
  const top = reviews.slice(0, 3);
  const bottom = reviews.slice(3);

  return (
    <section className="pb-20 sm:pb-16">
      <div className="wrap text-center">
        <p className="eyebrow">Review</p>
        <h2 className="h-display mt-3 text-3xl sm:text-4xl lg:text-[44px]">
          Your trusted partner in travel
        </h2>
      </div>

      <div className="relative mt-12 space-y-4">
        <Row items={top} dir="left" />
        <Row items={bottom} dir="right" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white via-white/80 to-transparent sm:w-48" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white via-white/80 to-transparent sm:w-48" />
      </div>
    </section>
  );
}
