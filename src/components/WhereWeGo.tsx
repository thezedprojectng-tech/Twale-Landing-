"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type CityId = "lagos" | "ibadan" | "abuja";

// Geographically projected onto 640x520
const CITIES: Record<
  CityId,
  {
    name: string;
    x: number;
    y: number;
    tagWidth: number;
    summary: string;
    corridors: string;
  }
> = {
  lagos: {
    name: "Lagos",
    x: 92,
    y: 368,
    tagWidth: 92,
    summary: "Pickup and delivery across Lagos, plus interstate connections.",
    corridors: "Lagos ↔ Ibadan • Lagos ↔ Abuja",
  },
  ibadan: {
    name: "Ibadan",
    x: 132,
    y: 316,
    tagWidth: 98,
    summary: "Local deliveries in Ibadan and direct interstate corridors.",
    corridors: "Ibadan ↔ Lagos • Ibadan ↔ Abuja",
  },
  abuja: {
    name: "Abuja",
    x: 274,
    y: 244,
    tagWidth: 92,
    summary: "Deliveries across Abuja with interstate links to the southwest.",
    corridors: "Abuja ↔ Ibadan • Abuja ↔ Lagos",
  },
};

export function WhereWeGo() {
  const [selectedCity, setSelectedCity] = useState<CityId>("lagos");
  const sectionRef = useRef<HTMLElement>(null);
  const routeLagosIbadanRef = useRef<SVGPathElement>(null);
  const routeIbadanAbujaRef = useRef<SVGPathElement>(null);
  const routeLagosAbujaRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const paths = [
      routeLagosIbadanRef.current,
      routeIbadanAbujaRef.current,
      routeLagosAbujaRef.current,
    ].filter(Boolean) as SVGPathElement[];

    const ctx = gsap.context(() => {
      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 65%",
        once: true,
        onEnter: () => {
          gsap.to(paths, {
            strokeDashoffset: 0,
            duration: 1.2,
            stagger: 0.2,
            ease: "power2.out",
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const active = CITIES[selectedCity];

  return (
    <section
      id="where-we-go"
      ref={sectionRef}
      aria-labelledby="where-we-go-heading"
      className="bg-paper px-4 py-16 text-ink sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Copy & City Selector */}
          <div className="lg:col-span-5">
            <h2
              id="where-we-go-heading"
              className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl"
            >
              Where we go.
            </h2>
            <p className="mt-4 font-sans text-lg leading-relaxed text-ink/85 sm:text-xl">
              Lagos, Abuja, and Ibadan — with interstate corridors connecting
              them. Tap a city on the map or below to inspect its corridors.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {(Object.keys(CITIES) as CityId[]).map((cityId) => {
                const isSelected = selectedCity === cityId;
                return (
                  <button
                    key={cityId}
                    type="button"
                    onClick={() => setSelectedCity(cityId)}
                    aria-pressed={isSelected}
                    className={`inline-flex items-center gap-2 rounded-full border-2 border-ink px-5 py-2.5 font-display text-base font-extrabold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                      isSelected
                        ? "bg-brand text-paper shadow-[0_4px_0_#0D1F1F]"
                        : "bg-paper text-ink hover:bg-accent"
                    }`}
                  >
                    <MapPin size={16} />
                    {CITIES[cityId].name}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-[1.75rem] border-2 border-ink bg-accent p-6 shadow-[0_6px_0_#0D1F1F]">
              <h3 className="font-display text-2xl font-extrabold text-ink">
                {active.name}
              </h3>
              <p className="mt-2 font-sans text-base leading-relaxed text-ink/90">
                {active.summary}
              </p>
              <p className="mt-3 font-display text-sm font-extrabold text-brand">
                {active.corridors}
              </p>
            </div>
          </div>

          {/* Illustrated Street & Corridor Nigeria Map */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[2rem] border-2 border-ink bg-brand shadow-[0_8px_0_#0D1F1F]">
              <svg
                viewBox="0 0 640 520"
                role="img"
                aria-label="Illustrated Nigeria map showing Lagos, Ibadan, and Abuja with highway network and interstate corridors"
                className="block h-auto w-full"
              >
                <defs>
                  <clipPath id="nigeria-land-clip">
                    <path d="M56 368 L58 342 L56 312 L62 280 L76 244 L88 212 L94 182 L94 148 L98 118 L108 86 L120 56 L142 46 L168 46 L198 54 L224 66 L256 72 L292 74 L328 70 L362 78 L398 72 L434 64 L468 62 L502 54 L532 50 L548 68 L562 92 L578 120 L584 146 L576 168 L556 188 L534 206 L522 228 L508 248 L488 266 L474 288 L458 312 L442 338 L420 350 L392 356 L368 370 L350 388 L334 408 L320 434 L310 454 L296 458 L278 462 L254 466 L232 470 L212 464 L196 450 L182 432 L166 412 L150 394 L132 380 L110 374 L86 370 L68 372 Z" />
                  </clipPath>
                </defs>

                {/* Subtle ocean grid outside Nigeria */}
                <g stroke="#FAFBF9" strokeOpacity="0.06" strokeWidth="1">
                  <line x1="160" y1="0" x2="160" y2="520" />
                  <line x1="320" y1="0" x2="320" y2="520" />
                  <line x1="480" y1="0" x2="480" y2="520" />
                  <line x1="0" y1="130" x2="640" y2="130" />
                  <line x1="0" y1="260" x2="640" y2="260" />
                  <line x1="0" y1="390" x2="640" y2="390" />
                </g>

                {/* Nigeria Landmass */}
                <path
                  d="M56 368 L58 342 L56 312 L62 280 L76 244 L88 212 L94 182 L94 148 L98 118 L108 86 L120 56 L142 46 L168 46 L198 54 L224 66 L256 72 L292 74 L328 70 L362 78 L398 72 L434 64 L468 62 L502 54 L532 50 L548 68 L562 92 L578 120 L584 146 L576 168 L556 188 L534 206 L522 228 L508 248 L488 266 L474 288 L458 312 L442 338 L420 350 L392 356 L368 370 L350 388 L334 408 L320 434 L310 454 L296 458 L278 462 L254 466 L232 470 L212 464 L196 450 L182 432 L166 412 L150 394 L132 380 L110 374 L86 370 L68 372 Z"
                  fill="#FAFBF9"
                />

                {/* Clipped Illustrated Road & Block Network inside Nigeria */}
                <g clipPath="url(#nigeria-land-clip)">
                  {/* Subtle urban/region blocks */}
                  <rect x="85" y="130" width="76" height="58" rx="8" fill="#0D1F1F" fillOpacity="0.06" />
                  <rect x="295" y="105" width="95" height="62" rx="8" fill="#0D1F1F" fillOpacity="0.06" />
                  <rect x="345" y="210" width="84" height="54" rx="8" fill="#0D1F1F" fillOpacity="0.06" />
                  <rect x="195" y="340" width="72" height="48" rx="8" fill="#0D1F1F" fillOpacity="0.06" />

                  {/* Secondary gray arterial roads */}
                  <g fill="none" stroke="#0D1F1F" strokeOpacity="0.14" strokeWidth="5" strokeLinecap="round">
                    <path d="M160 46 L185 170 L175 310 L195 455" />
                    <path d="M315 65 L302 205 L298 355 L286 465" />
                    <path d="M440 60 L418 195 L388 358" />
                    <path d="M75 185 L270 162 L495 178" />
                    <path d="M62 290 L265 278 L480 284" />
                  </g>

                  {/* Primary Warm Gold road grid (Chowdeck map feel) */}
                  <g fill="none" stroke="#FAC775" strokeOpacity="0.55" strokeWidth="7" strokeLinecap="round">
                    <path d="M118 52 L175 190 L274 244 L445 140 L565 135" />
                    <path d="M65 250 L205 245 L274 244 L360 325 L312 452" />
                    <path d="M92 368 L225 362 L392 356" />
                  </g>

                  {/* River Niger & Benue */}
                  <g fill="none" stroke="#003333" strokeOpacity="0.18" strokeWidth="5" strokeLinecap="round">
                    <path d="M110 144 C132 168, 152 192, 162 216 C172 240, 198 262, 222 284 C236 296, 240 310, 238 326 C236 364, 228 408, 214 460" />
                    <path d="M510 246 C460 258, 408 272, 356 286 C310 298, 268 310, 238 322" />
                  </g>
                </g>

                {/* Crisp Nigeria Outer Border */}
                <path
                  d="M56 368 L58 342 L56 312 L62 280 L76 244 L88 212 L94 182 L94 148 L98 118 L108 86 L120 56 L142 46 L168 46 L198 54 L224 66 L256 72 L292 74 L328 70 L362 78 L398 72 L434 64 L468 62 L502 54 L532 50 L548 68 L562 92 L578 120 L584 146 L576 168 L556 188 L534 206 L522 228 L508 248 L488 266 L474 288 L458 312 L442 338 L420 350 L392 356 L368 370 L350 388 L334 408 L320 434 L310 454 L296 458 L278 462 L254 466 L232 470 L212 464 L196 450 L182 432 L166 412 L150 394 L132 380 L110 374 L86 370 L68 372 Z"
                  fill="none"
                  stroke="#0D1F1F"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />

                {/* Animated Twale Interstate Corridors */}
                <path
                  ref={routeLagosIbadanRef}
                  d="M92 368 Q 106 338, 132 316"
                  fill="none"
                  stroke="#003333"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  ref={routeIbadanAbujaRef}
                  d="M132 316 Q 194 274, 274 244"
                  fill="none"
                  stroke="#003333"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  ref={routeLagosAbujaRef}
                  d="M92 368 Q 196 326, 274 244"
                  fill="none"
                  stroke="#0D1F1F"
                  strokeWidth="4"
                  strokeDasharray="8 6"
                  strokeLinecap="round"
                />

                {/* Chowdeck-style Bold Tag + Pin Markers */}
                {(Object.keys(CITIES) as CityId[]).map((cityId) => {
                  const city = CITIES[cityId];
                  const isSelected = selectedCity === cityId;
                  const tagX = city.x - city.tagWidth / 2;
                  const tagY = city.y - 62;
                  return (
                    <g
                      key={cityId}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${city.name}`}
                      onClick={() => setSelectedCity(cityId)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedCity(cityId);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      {/* Active halo */}
                      {isSelected && (
                        <circle
                          cx={city.x}
                          cy={city.y}
                          r="20"
                          fill="#FAC775"
                          fillOpacity="0.45"
                        />
                      )}

                      {/* Teardrop pin */}
                      <path
                        d={`M ${city.x} ${city.y} C ${city.x - 10} ${city.y - 10}, ${city.x - 11} ${city.y - 24}, ${city.x} ${city.y - 24} C ${city.x + 11} ${city.y - 24}, ${city.x + 10} ${city.y - 10}, ${city.x} ${city.y} Z`}
                        fill={isSelected ? "#FAC775" : "#003333"}
                        stroke="#0D1F1F"
                        strokeWidth="2.5"
                      />
                      <circle
                        cx={city.x}
                        cy={city.y - 15}
                        r="3.5"
                        fill={isSelected ? "#003333" : "#FAFBF9"}
                      />

                      {/* Bold rounded-rect tag box with dot */}
                      <rect
                        x={tagX}
                        y={tagY}
                        width={city.tagWidth}
                        height="30"
                        rx="8"
                        fill={isSelected ? "#FAC775" : "#003333"}
                        stroke="#0D1F1F"
                        strokeWidth="2.5"
                      />
                      <circle
                        cx={tagX + 14}
                        cy={tagY + 15}
                        r="3.5"
                        fill="none"
                        stroke={isSelected ? "#0D1F1F" : "#FAC775"}
                        strokeWidth="2"
                      />
                      <text
                        x={tagX + 26}
                        y={tagY + 20}
                        fill={isSelected ? "#0D1F1F" : "#FAFBF9"}
                        fontSize="14"
                        fontWeight="800"
                        fontFamily="var(--font-figtree), sans-serif"
                      >
                        {city.name}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Floating bottom helper pill (like Chowdeck map) */}
              <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center px-4">
                <div className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-4 py-2 text-xs font-semibold text-ink shadow-[0_3px_0_#0D1F1F] sm:text-sm">
                  <MapPin size={15} className="shrink-0 text-brand" />
                  <span>Click Lagos, Ibadan, or Abuja to view corridors</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
