import Photo from "./Photo";
import { images } from "@/lib/images";

const packages = [
  { title: "All-Inclusive Packages", text: "Flights, hotels, meals, and guided tours bundled into one worry-free price.", src: images.packageAllInclusive },
  { title: "Cultural Immersion", text: "Explore temples, traditions, and local life.", src: images.packageCultural },
  { title: "Adventure Escapes", text: "Hikes, dives, and thrills for the bold.", src: images.packageAdventure },
];

export default function Packages() {
  return (
    <section id="packages" className="wrap pb-20 lg:pb-28">
      <div className="mx-auto max-w-3xl text-center">
        <p className="eyebrow">Your packages</p>
        <h2 className="h-display mt-5 text-3xl sm:text-4xl lg:text-[44px]">
          Discover our exceptional selection of travel packages and destinations
        </h2>
      </div>

      <div className="mt-12 grid gap-4 lg:h-[440px] lg:grid-cols-[2fr_1fr_1fr]">
        {packages.map((p) => (
          <article
            key={p.title}
            className="group relative isolate min-h-[360px] overflow-hidden rounded-[20px] text-white"
          >
            <Photo
              src={p.src}
              alt={p.title}
              className="transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
            <div className="absolute inset-x-6 bottom-6">
              <h3 className="text-base font-medium lg:text-lg">{p.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/80 lg:text-sm">
                {p.text}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
