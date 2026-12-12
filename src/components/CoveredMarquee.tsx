import {
  BadgeCheck,
  Code2,
  Feather,
  Link2,
  MapPin,
  PrinterCheck,
  Receipt,
  ShieldCheck,
} from "lucide-react";

const ROW_ONE = [
  { label: "Price before you book", icon: Receipt },
  { label: "Verified drivers", icon: ShieldCheck },
  { label: "Tracking link", icon: Link2 },
  { label: "Collection code", icon: Code2 },
];

const ROW_TWO = [
  { label: "Landmark directions", icon: MapPin },
  { label: "No printing", icon: PrinterCheck },
  { label: "Light on data", icon: Feather },
  { label: "Proof of delivery", icon: BadgeCheck },
];

function MarqueePill({
  label,
  icon: Icon,
  dark,
}: {
  label: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
  dark?: boolean;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-3 rounded-full border-2 border-ink px-5 py-2.5 font-display text-base font-extrabold shadow-[0_4px_0_#0D1F1F] transition-transform duration-150 hover:-translate-y-0.5 sm:px-6 sm:py-3 sm:text-lg ${
        dark ? "bg-brand text-paper" : "bg-accent text-ink"
      }`}
    >
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink ${
          dark ? "bg-accent text-ink" : "bg-paper text-ink"
        }`}
      >
        <Icon size={16} strokeWidth={2.5} />
      </span>
      <span>{label}</span>
    </span>
  );
}

export function CoveredMarquee() {
  return (
    <section
      aria-labelledby="covered-heading"
      className="overflow-hidden bg-brand py-16 text-paper sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-12">
          <h2
            id="covered-heading"
            className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-paper sm:text-5xl lg:col-span-7 lg:text-6xl"
          >
            Twale has you covered.
          </h2>
          <p className="font-sans text-lg leading-relaxed text-paper/85 lg:col-span-5">
            Every trip is built around clear pricing, real tracking, and
            protection for your money.
          </p>
        </div>
      </div>

      {/* Layered parcel-tape marquee bands scrolling in opposite directions */}
      <div className="marquee-track mt-12 flex flex-col gap-5 sm:mt-16">
        <div className="-mx-4 -rotate-1 border-y-2 border-ink bg-accent py-4 shadow-[0_6px_0_#0D1F1F]">
          <div className="flex w-max animate-marquee-left gap-4 px-2">
            {[...ROW_ONE, ...ROW_ONE, ...ROW_ONE, ...ROW_ONE].map((item, i) => (
              <MarqueePill
                key={`r1-${i}`}
                label={item.label}
                icon={item.icon}
                dark={i % 2 === 0}
              />
            ))}
          </div>
        </div>

        <div className="-mx-4 rotate-1 border-y-2 border-ink bg-paper py-4 shadow-[0_6px_0_#0D1F1F]">
          <div className="flex w-max animate-marquee-right gap-4 px-2">
            {[...ROW_TWO, ...ROW_TWO, ...ROW_TWO, ...ROW_TWO].map((item, i) => (
              <MarqueePill
                key={`r2-${i}`}
                label={item.label}
                icon={item.icon}
                dark={i % 2 === 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
