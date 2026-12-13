"use client";

import { useState } from "react";

const faqs = [
  {
    q: "How do I book a trip with your travel services?",
    a: "Pick a package or send us your plans through the contact form. A travel advisor confirms details and handles the booking for you.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept major credit and debit cards, bank transfers, and selected digital wallets.",
  },
  {
    q: "How do I know if my booking is confirmed?",
    a: "You receive a confirmation email with your itinerary and booking reference within minutes of payment.",
  },
  {
    q: "Do you offer group travel packages?",
    a: "Yes. We build custom itineraries for families, friends, and corporate groups with special rates.",
  },
  {
    q: "Do you offer travel insurance?",
    a: "Yes. Optional coverage can be added at checkout for medical, cancellation, and baggage protection.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="wrap pb-20 lg:pb-28">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
        <div>
          <p className="eyebrow">FAQs</p>
          <h2 className="h-display mt-4 max-w-md text-3xl sm:text-4xl lg:text-[44px]">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted lg:text-base">
            Whether it&apos;s the ease of a quick booking or the details of a
            custom trip, find the answers you need here.
          </p>
        </div>

        <ul className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li
                key={f.q}
                className="rounded-xl border border-line transition-colors hover:border-foreground/20"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-sm lg:text-base font-medium"
                >
                  {f.q}
                  <span
                    aria-hidden
                    className={`text-lg leading-none text-muted transition-transform ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  id={`faq-${i}`}
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <p className="overflow-hidden px-6 text-sm leading-relaxed text-muted">
                    <span className="block pb-4">{f.a}</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
