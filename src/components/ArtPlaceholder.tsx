import Image from "next/image";

interface ArtPlaceholderProps {
  name: string;
  alt: string;
  width: number;
  height: number;
  src?: string;
  className?: string;
  tone?: "on-dark" | "on-light";
  fitBoxClass?: string;
}

export function ArtPlaceholder({
  name,
  alt,
  width,
  height,
  src,
  className = "",
  tone = "on-dark",
  fitBoxClass,
}: ArtPlaceholderProps) {
  if (src) {
    if (fitBoxClass) {
      return (
        <div
          className={`relative w-full overflow-hidden rounded-3xl ${fitBoxClass} ${className}`}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 560px"
            className="object-contain"
            priority={name === "hero-rider"}
          />
        </div>
      );
    }

    return (
      <div
        className={`relative w-full overflow-hidden rounded-3xl ${className}`}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 60vw, 820px"
          className="block h-auto w-full object-contain"
          priority={name === "hero-rider"}
        />
      </div>
    );
  }

  const surface =
    tone === "on-dark"
      ? "bg-paper text-ink border-ink shadow-[0_6px_0_#0D1F1F]"
      : "bg-brand text-paper border-ink shadow-[0_6px_0_#0D1F1F]";

  return (
    <div
      role="img"
      aria-label={alt}
      style={{ aspectRatio: `${width} / ${height}` }}
      className={`relative flex w-full flex-col items-center justify-center rounded-3xl border-2 p-6 text-center ${surface} ${className}`}
    >
      <div
        className={`flex h-full w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed p-4 ${
          tone === "on-dark" ? "border-brand/35" : "border-paper/35"
        }`}
      >
        <span className="rounded-full bg-accent px-3 py-1 font-sans text-xs font-semibold text-ink border border-ink">
          /public/art/{name}
        </span>
        <p className="mt-3 font-display text-lg font-extrabold leading-tight">
          {alt}
        </p>
        <span className="mt-1 font-sans text-xs font-semibold opacity-70">
          {width} × {height}px illustration slot
        </span>
      </div>
    </div>
  );
}
