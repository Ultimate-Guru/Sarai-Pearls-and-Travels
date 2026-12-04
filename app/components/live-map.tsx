"use client"

import Link from "next/link";
import { FiArrowUpRight, FiMapPin } from "react-icons/fi";

const mapQuery = encodeURIComponent(
    "Sarai Pearls Travels & Tours, 722 Road B Close, House 29, Festac Town, Lagos, Nigeria"
);

const embedUrl = `https://maps.google.com/maps?q=${mapQuery}&output=embed`;
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

type LiveMapProps = {
  title?: string;
  description?: string;
  compact?: boolean;
};

export default function LiveMap({
  title = "Find our office",
  description = "We'd be happy to welcome you to our Festac Town office.",
  compact = false,
}: LiveMapProps) {
  return (
    <section className="w-full">
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[.17em] text-green">
            Visit us
          </p>
          <h2 className="text-2xl font-normal tracking-tight text-forest">
            {title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#657167]">
            {description}
          </p>
        </div>

        <Link
          className="inline-flex min-h-10 w-fit shrink-0 items-center justify-center gap-2 rounded-full bg-green px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-forest"
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Get directions <FiArrowUpRight aria-hidden="true" />
        </Link>
      </div>

      <div className="overflow-hidden rounded-md border border-[#e1e6dc] bg-white">
        <iframe
          className={`block w-full border-0 ${compact ? "h-64 sm:h-72" : "h-80 sm:h-105"}`}
          title="Google Maps - Sarai Pearls Travels & Tours"
          src={embedUrl}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <div className="mt-4 flex items-start gap-3">
        <FiMapPin
          className="mt-0.5 size-5 shrink-0 text-green"
          aria-hidden="true"
        />
        <div>
          <p className="text-sm font-semibold text-forest">
            Sarai Pearls Travels &amp; Tours
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[#657167]">
            722 Road B Close, House 29, Festac Town, Lagos, Nigeria.
          </p>
        </div>
      </div>
    </section>
  );
}