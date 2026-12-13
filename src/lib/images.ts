export const images = {
  hero: "/images/temple-lake.jpeg",
  serviceMain: "/images/travel-support.jpeg",
  serviceAdvice: "/images/expert-travel-advice.jpeg",
  serviceDestinations: "/images/temple-gate.jpeg",
  packageAllInclusive: "/images/all-inclusive-package.jpeg",
  packageCultural: "/images/cultural-package.jpeg",
  packageAdventure: "/images/adventure-package.jpeg",
  cta: "/images/temple-gate.jpeg",
} as const;

export const portraits = [1, 2, 3, 4, 5, 6].map(
  (n) => `/images/portraits/portrait-${n}.jpeg`,
);
