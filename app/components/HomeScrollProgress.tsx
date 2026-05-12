"use client";

import { useEffect, useRef, useState } from "react";
import { FaArrowDownLong, FaArrowUpLong } from "react-icons/fa6";

function scrollPercent(): number {
  if (typeof document === "undefined") return 0;
  const el = document.documentElement;
  const scrollTop = window.scrollY ?? el.scrollTop;
  const scrollable = el.scrollHeight - window.innerHeight;
  if (scrollable <= 0) return 0;
  return Math.min(100, Math.max(0, (scrollTop / scrollable) * 100));
}

export default function HomeScrollProgress() {
  const [pct, setPct] = useState(0);
  const [goingDown, setGoingDown] = useState(true);
  const [footerVisible, setFooterVisible] = useState(false);
  /** Hero/banner hələ ekranda olduqda və ya səhifə ən yuxarıda (≈0%) — göstərici gizli */
  const [heroInView, setHeroInView] = useState(true);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY ?? 0;

    const update = () => {
      const y = window.scrollY ?? 0;
      const delta = y - lastY.current;
      if (delta > 2) setGoingDown(true);
      else if (delta < -2) setGoingDown(false);
      lastY.current = y;
      setPct(Math.round(scrollPercent()));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setFooterVisible(entry.isIntersecting);
      },
      { root: null, rootMargin: "0px", threshold: 0 }
    );

    io.observe(footer);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const hero = document.getElementById("home-hero");
    if (!hero) {
      setHeroInView(false);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        setHeroInView(entry.isIntersecting);
      },
      { root: null, rootMargin: "0px", threshold: 0 }
    );

    io.observe(hero);
    return () => io.disconnect();
  }, []);

  /** 0% + hero/banner zonası + footer — bu hallarda göstərici gizlidir */
  const showWidget = !footerVisible && !heroInView && pct > 0;

  return (
    <div
      className={`pointer-events-none fixed bottom-6 left-1/2 z-40 flex -translate-x-1/2 flex-col items-center transition-all duration-300 ease-out md:bottom-8 ${
        showWidget ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      }`}
      aria-hidden={!showWidget}
    >
      <div className="flex min-w-[100px] flex-col items-center gap-1 rounded-xl border border-slate-200/90 bg-white/95 px-4 py-1 shadow-lg shadow-slate-900/10 backdrop-blur-md">
        <div
          className="h-1.5 w-full max-w-[120px] overflow-hidden rounded-full bg-slate-200"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Səhifə boyu sürüşmə faizi"
        >
          <div
            className="h-full rounded-full bg-[#f97316] transition-[width] duration-150 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="flex items-center gap-2.5 text-slate-800">
          <span
            className="min-w-10 text-center text-xs font-bold tabular-nums"
            aria-live="polite"
          >
            {pct}%
          </span>
          {goingDown ? (
            <FaArrowDownLong
              className="size-[0.9rem]  shrink-0 text-[#f97316] motion-safe:animate-bounce"
              aria-hidden
            />
          ) : (
            <FaArrowUpLong
              className="size-[0.9rem] shrink-0 text-[#f97316] motion-safe:animate-bounce"
              aria-hidden
            />
          )}
        </div>
      </div>
    </div>
  );
}
