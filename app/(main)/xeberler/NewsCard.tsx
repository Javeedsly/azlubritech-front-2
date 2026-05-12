"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { HiPlay } from "react-icons/hi2";

import { hrefXeberDetail, type CardNews } from "@/lib/blog-posts";

const easeSoft = [0.25, 0.46, 0.45, 0.94] as const;

const MotionLink = motion.create(Link);

const cardClassName =
  "group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition hover:border-[#1f3763]/20 hover:shadow-md";

export default function NewsCard({
  item,
  staggerIndex = 0,
  readMoreLabel = "Ətraflı oxu →",
}: {
  item: CardNews;
  staggerIndex?: number;
  readMoreLabel?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const hasVideo = Boolean(item.videoUrl?.trim());

  function play() {
    const v = videoRef.current;
    if (!v) return;
    v.play().catch(() => {});
  }

  function reset() {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
  }

  const media = hasVideo ? (
    <>
      <video
        ref={videoRef}
        className="absolute inset-0 size-full object-cover"
        muted
        playsInline
        loop
        preload="metadata"
        poster={item.posterUrl}
      >
        <source src={item.videoUrl} type="video/mp4" />
      </video>
      <div className="pointer-events-none absolute inset-0 bg-black/15 transition group-hover:bg-black/5" />

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span
          className="flex size-14 items-center justify-center rounded-full bg-white/95 text-[#1f3763] shadow-lg ring-2 ring-white/40 transition duration-300 group-hover:scale-95 group-hover:opacity-0 md:size-16"
          aria-hidden
        >
          <HiPlay className="size-8 translate-x-0.5 md:size-9" />
        </span>
      </div>
    </>
  ) : (
    <>
      <Image
        src={item.posterUrl}
        alt=""
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-black/10 transition group-hover:bg-black/5" />
    </>
  );

  const inner = (
    <>
      <div className="relative aspect-video w-full overflow-hidden bg-slate-900">{media}</div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h2 className="line-clamp-3 text-base font-bold leading-snug text-[#1f3763] md:text-lg">
          {item.title}
        </h2>
        {item.excerpt ? (
          <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">{item.excerpt}</p>
        ) : null}
        <span className="mt-4 inline-flex text-sm font-semibold text-[#1f3763] group-hover:underline">
          {readMoreLabel}
        </span>
      </div>
    </>
  );

  const href = hrefXeberDetail(item);

  if (reduceMotion) {
    return (
      <Link
        href={href}
        className={cardClassName}
        onMouseEnter={hasVideo ? play : undefined}
        onMouseLeave={hasVideo ? reset : undefined}
        onFocus={hasVideo ? play : undefined}
        onBlur={hasVideo ? reset : undefined}
      >
        {inner}
      </Link>
    );
  }

  return (
    <MotionLink
      href={href}
      className={cardClassName}
      onMouseEnter={hasVideo ? play : undefined}
      onMouseLeave={hasVideo ? reset : undefined}
      onFocus={hasVideo ? play : undefined}
      onBlur={hasVideo ? reset : undefined}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: staggerIndex * 0.065,
        ease: easeSoft,
      }}
    >
      {inner}
    </MotionLink>
  );
}
