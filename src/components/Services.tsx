import Photo from "./Photo";
import { images } from "@/lib/images";

function Card({
  title,
  text,
  src,
  className = "",
}: {
  title: string;
  text: string;
  src: string;
  className?: string;
}) {
  return (
    <article
      className={`group relative isolate overflow-hidden rounded-[20px] text-white ${className}`}
    >
      <Photo
        src={src}
        alt={title}
        className="transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <div className="absolute inset-x-6 bottom-6">
        <h3 className="text-base font-medium lg:text-lg">{title}</h3>
        <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-white/80 lg:text-sm">
          {text}
        </p>
      </div>
    </article>
  );
}

export default function Services() {
  return (
    <section id="services" className="wrap pb-20 lg:pb-28">
      <p className="eyebrow">Our service</p>
      <h2 className="h-display mt-5 text-3xl sm:text-4xl lg:text-[44px]">
        Explore endless options with our service
      </h2>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted lg:text-base">
        Delivering a seamless and unforgettable travel experience with tailored
        support at every step.
      </p>

      <div className="mt-12 grid gap-4 lg:h-[580px] lg:grid-cols-2 lg:grid-rows-2">
        <Card
          title="Comprehensive Travel Support"
          text="From flights and stays to visas and local transport, we handle every detail so you can focus on the trip."
          src={images.serviceMain}
          className="min-h-[360px] lg:row-span-2"
        />
        <Card
          title="Expert Travel Advice"
          text="Insider tips from seasoned travel specialists to plan smarter and travel with confidence."
          src={images.serviceAdvice}
          className="min-h-[260px]"
        />
        <Card
          title="Diverse Destinations"
          text="Choose from over 65 handpicked destinations across the globe."
          src={images.serviceDestinations}
          className="min-h-[260px]"
        />
      </div>
    </section>
  );
}
