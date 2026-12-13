const stats = [
  { value: "200+", label: "Happy Customers" },
  { value: "65+", label: "Top Destinations" },
  { value: "50+", label: "Experienced Guides" },
];

export default function About() {
  return (
    <section id="about" className="wrap py-20 lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-24">
        <div>
          <p className="eyebrow">About us</p>
          <h2 className="h-display mt-5 text-[26px] sm:text-3xl lg:text-[40px]">
            We are a passionate team of travel enthusiasts dedicated to making
            your travel dreams come true.{" "}
            <span className="text-muted">
              Our mission is to provide you with the best travel experiences.
            </span>
          </h2>
        </div>
        <dl className="grid grid-cols-3 gap-4 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="text-4xl font-medium tracking-tight lg:text-5xl">
                {s.value}
              </dt>
              <dd className="mt-2 text-xs text-muted lg:text-sm">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
