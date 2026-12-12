"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type CityId = "lagos" | "ibadan" | "abuja";

// Coordinates projected from real Nigerian lat/lon onto 600x500 viewBox
const CITIES: Record<
  CityId,
  {
    name: string;
    x: number;
    y: number;
    labelX: number;
    labelY: number;
    summary: string;
    corridors: string;
  }
> = {
  lagos: {
    name: "Lagos",
    x: 80,
    y: 346,
    labelX: 98,
    labelY: 346,
    summary: "Pickup and delivery across Lagos, plus interstate connections.",
    corridors: "Lagos ↔ Ibadan • Lagos ↔ Abuja",
  },
  ibadan: {
    name: "Ibadan",
    x: 103,
    y: 311,
    labelX: 121,
    labelY: 304,
    summary: "Local deliveries in Ibadan and direct interstate corridors.",
    corridors: "Ibadan ↔ Lagos • Ibadan ↔ Abuja",
  },
  abuja: {
    name: "Abuja",
    x: 251,
    y: 240,
    labelX: 270,
    labelY: 240,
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

          {/* Geographically Accurate Nigeria Map */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[2rem] border-2 border-ink bg-brand p-3 shadow-[0_8px_0_#0D1F1F] sm:p-6">
              <svg
                viewBox="0 0 600 475"
                role="img"
                aria-label="Accurate map of Nigeria showing Lagos, Ibadan, and Abuja with Niger and Benue rivers and interstate corridors"
                className="h-auto w-full"
              >
                {/* Subtle coordinate graticule */}
                <g stroke="#FAFBF9" strokeOpacity="0.08" strokeWidth="1">
                  <line x1="150" y1="0" x2="150" y2="475" />
                  <line x1="300" y1="0" x2="300" y2="475" />
                  <line x1="450" y1="0" x2="450" y2="475" />
                  <line x1="0" y1="120" x2="600" y2="120" />
                  <line x1="0" y1="240" x2="600" y2="240" />
                  <line x1="0" y1="360" x2="600" y2="360" />
                </g>

                {/* Nigeria accurate coastline & international border */}
                <path
                  d="M51 351 L55 310 L55 264 L72 222 L89 181 L89 131 L100 90 L110 48 L138 42 L168 44 L210 58 L251 69 L292 66 L334 73 L376 62 L418 60 L458 54 L497 48 L516 74 L530 98 L542 126 L542 152 L522 178 L492 202 L476 226 L459 252 L440 284 L418 318 L382 328 L347 343 L325 366 L309 389 L293 422 L272 426 L251 430 L224 436 L197 439 L180 420 L164 401 L148 380 L130 364 L112 356 L97 351 L74 352 Z"
                  fill="#FAFBF9"
                  stroke="#0D1F1F"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />

                {/* Niger River & Benue River (Lokoja confluence) */}
                <g
                  fill="none"
                  stroke="#003333"
                  strokeOpacity="0.22"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {/* River Niger: NW -> Kainji -> Lokoja -> Niger Delta */}
                  <path d="M104 134 C135 162, 160 198, 184 228 C202 252, 212 272, 220 293 C224 332, 214 378, 198 434" />
                  {/* River Benue: East -> Makurdi -> Lokoja */}
                  <path d="M468 228 C416 244, 368 262, 314 274 C272 284, 244 288, 220 293" />
                </g>

                {/* Atlantic Ocean / Gulf of Guinea label */}
                <text
                  x="36"
                  y="452"
                  fill="#FAFBF9"
                  fillOpacity="0.45"
                  fontSize="12"
                  fontWeight="600"
                  letterSpacing="0.14em"
                  fontFamily="var(--font-figtree), sans-serif"
                >
                  GULF OF GUINEA
                </text>

                {/* Interstate Corridors (drawn via GSAP) */}
                <path
                  ref={routeLagosIbadanRef}
                  d="M80 346 Q88 326 103 311"
                  fill="none"
                  stroke="#003333"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <path
                  ref={routeIbadanAbujaRef}
                  d="M103 311 Q165 268 251 240"
                  fill="none"
                  stroke="#003333"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <path
                  ref={routeLagosAbujaRef}
                  d="M80 346 Q175 316 251 240"
                  fill="none"
                  stroke="#FAC775"
                  strokeWidth="4"
                  strokeLinecap="round"
                />

                {/* Clickable City Pins */}
                {(Object.keys(CITIES) as CityId[]).map((cityId) => {
                  const city = CITIES[cityId];
                  const isSelected = selectedCity === cityId;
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
                      {isSelected && (
                        <circle
                          cx={city.x}
                          cy={city.y}
                          r="24"
                          fill="#FAC775"
                          fillOpacity="0.35"
                        />
                      )}
                      <circle
                        cx={city.x}
                        cy={city.y}
                        r={isSelected ? 14 : 10}
                        fill={isSelected ? "#FAC775" : "#003333"}
                        stroke="#0D1F1F"
                        strokeWidth="3"
                      />
                      <circle
                        cx={city.x}
                        cy={city.y}
                        r="4.5"
                        fill={isSelected ? "#003333" : "#FAFBF9"}
                      />
                      <rect
                        x={city.labelX}
                        y={city.labelY - 14}
                        width={city.name.length * 10 + 22}
                        height="28"
                        rx="14"
                        fill={isSelected ? "#003333" : "#FAFBF9"}
                        stroke="#0D1F1F"
                        strokeWidth="2.5"
                      />
                      <text
                        x={city.labelX + 11}
                        y={city.labelY + 5}
                        fill={isSelected ? "#FAFBF9" : "#0D1F1F"}
                        fontSize="13"
                        fontWeight="800"
                        fontFamily="var(--font-figtree), sans-serif"
                      >
                        {city.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
