import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  position?: string;
};

/** Fills its (relative) parent. A soft gradient shows while the image loads. */
export default function Photo({
  src,
  alt,
  className = "",
  priority,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  position = "center",
}: Props) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      style={{ objectPosition: position }}
      className={`bg-gradient-to-br from-slate-200 to-slate-300 object-cover ${className}`}
    />
  );
}
