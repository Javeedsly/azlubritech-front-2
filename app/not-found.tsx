import Link from "next/link";
import type { Metadata } from "next";
import { HiArrowLeft, HiHome } from "react-icons/hi2";

export const metadata: Metadata = {
  title: "404 — Səhifə tapılmadı | AzLubriTech",
  description: "Axtardığınız səhifə mövcud deyil və ya köçürülüb.",
};

const quickLinks = [
  { href: "/kataloqlar", label: "Kataloqlar" },
  { href: "/qalereya", label: "Qalereya" },
  { href: "/xeberler", label: "Xəbərlər" },
  { href: "/elaqe", label: "Əlaqə" },
] as const;

export default function NotFound() {
  return (
    <main className="relative flex min-h-dvh flex-col justify-center overflow-hidden bg-linear-to-b from-slate-50 via-white to-orange-50/30 px-4 py-16 md:py-20">
      <div
        className="pointer-events-none absolute left-1/2 top-24 size-[min(90vw,520px)] -translate-x-1/2 rounded-full bg-orange-400/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto flex max-w-lg flex-col items-center text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-orange-600">
          Xəta 404
        </p>
        <h1 className="mt-4 text-7xl font-bold tabular-nums tracking-tight text-slate-900 md:text-8xl">
          404
        </h1>
        <p className="mt-6 text-lg font-medium text-slate-800 md:text-xl">
          Səhifə tapılmadı
        </p>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 md:text-base">
          Axtardığınız ünvan mövcud deyil, silinib və ya ünvanı səhv yazmısınız. Ana səhifəyə
          qayıdın və ya aşağıdakı keçidlərdən istifadə edin.
        </p>

        <div className="mt-10 flex w-full max-w-sm flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600"
          >
            <HiHome className="size-5 shrink-0" aria-hidden />
            Ana səhifə
          </Link>
          <Link
            href="/haqqimizda"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-orange-300 hover:bg-orange-50/50"
          >
            <HiArrowLeft className="size-5 shrink-0" aria-hidden />
            Haqqımızda
          </Link>
        </div>

        <nav
          className="mt-12 w-full border-t border-slate-200/90 pt-10"
          aria-label="Tez keçidlər"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Faydalı səhifələr
          </p>
          <ul className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
            {quickLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="font-medium text-orange-600 underline-offset-4 transition hover:text-orange-700 hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
