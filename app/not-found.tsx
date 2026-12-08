import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowLeft, FiArrowUpRight, FiCompass } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Page not found | Sarai Pearls Travels & Tours",
  description: "The page you were looking for could not be found.",
};

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-[calc(100svh-127px)] items-center overflow-hidden bg-[#f2f4e9] px-[7%] py-16 text-forest max-sm:min-h-[calc(100svh-76px)]">
      <div
        className="absolute inset-0 -z-10 opacity-60 bg-[linear-gradient(rgba(23,75,42,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(23,75,42,.07)_1px,transparent_1px)] bg-size-[44px_44px] max-sm:bg-size-[32px_32px]"
        aria-hidden="true"
      />
      <div className="absolute -right-32 -top-36 size-96 rounded-full border border-[#cbdcba] max-sm:size-72" aria-hidden="true" />
      <div className="absolute -right-12 -top-24 size-56 rounded-full border border-[#d9e4ce] max-sm:size-44" aria-hidden="true" />

      <section className="mx-auto grid w-full max-w-277.5 grid-cols-[1fr_.75fr] items-center gap-[8%] max-md:grid-cols-1 max-md:text-center">
        <div>
          <p className="mb-5 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] text-green max-md:justify-center">
            <span className="h-px w-6 bg-leaf" />
            LOST? YOU&apos;RE NOT THE FIRST
          </p>
          <h1 className="m-0 text-[clamp(96px,13vw,180px)] font-normal leading-[.78] tracking-[-.07em] text-forest">
            4<span className="inline-grid size-[.72em] place-items-center rounded-full border-[.045em] border-leaf align-[.02em] text-[.72em] text-green">
              <FiCompass className="size-[.48em]" aria-hidden="true" />
            </span>4
          </h1>
          <h2 className="mt-8 text-[clamp(34px,4vw,58px)] font-normal leading-tight tracking-[-.055em] max-sm:mt-6">
            This page took<br />a <span className="text-green">wrong turn.</span>
          </h2>
          <p className="mt-5 max-w-110 text-[15px] leading-[1.8] text-[#667368] max-md:mx-auto max-sm:text-sm">
            The route may have changed, or the address might be out of date.
            Let&apos;s get you back on track.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 max-md:justify-center max-sm:flex-col">
            <Link
              className="inline-flex min-h-12.5 items-center justify-center gap-3 rounded-md bg-lime px-5 text-sm font-semibold text-deep-forest transition-colors hover:bg-[#d4ef98]"
              href="/">
              <FiArrowLeft aria-hidden="true" />
              Back to home
            </Link>
            <Link
              className="inline-flex min-h-12.5 items-center justify-center gap-3 rounded-md border border-[#cad4c4] bg-white/70 px-5 text-sm font-semibold text-green transition-colors hover:border-lime hover:bg-white"
              href="/contact">
              Ask for help
              <FiArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-105 max-md:hidden" aria-hidden="true">
          <div className="absolute inset-[7%] rotate-[-7deg] rounded-[50%] border border-[#cbd6c0] bg-white/45 shadow-[0_24px_70px_rgba(23,75,42,.10)]" />
          <div className="absolute inset-[17%] rotate-11 rounded-full border border-dashed border-[#9daf98]" />
          <div className="absolute left-1/2 top-1/2 size-[46%] -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[18%] bg-forest shadow-[0_18px_45px_rgba(16,60,35,.18)]" />
          <div className="absolute left-1/2 top-1/2 size-[34%] -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[14%] border-[clamp(8px,1.2vw,16px)] border-lime bg-[#eaf1dc]" />
          <FiCompass className="absolute left-1/2 top-1/2 size-[18%] -translate-x-1/2 -translate-y-1/2 text-forest" strokeWidth={1.4} />
          <div className="absolute left-[14%] top-[13%] grid size-13 place-items-center rounded-full bg-lime text-sm font-semibold text-forest shadow-md">
            N
          </div>
        </div>
      </section>
    </main>
  );
}
