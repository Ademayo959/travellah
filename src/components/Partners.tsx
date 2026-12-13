const partners = [
  { name: "pendoor", cls: "font-semibold" },
  { name: "airbnb", cls: "font-bold" },
  { name: "Booking.com", cls: "font-extrabold" },
  { name: "traveloka", cls: "font-semibold" },
  { name: "tiket.com", cls: "font-bold" },
];

export default function Partners() {
  return (
    <section aria-label="Partners" className="wrap pb-20 lg:pb-28">
      <ul className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6 text-2xl tracking-tight text-foreground lg:text-[34px]">
        {partners.map((p) => (
          <li key={p.name} className={p.cls}>
            {p.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
