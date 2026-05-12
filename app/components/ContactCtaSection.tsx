"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { HiArrowUpRight } from "react-icons/hi2";

const SENTENCE = "Texniki sualınız var?";

/** Yazı animasiyası — daha yavaş ritm */
const TYPE_MS = 380;
const PAUSE_BEFORE_ERASE_MS = 2400;
const ERASE_MS = 110;
const PAUSE_BEFORE_RESTART_MS = 1100;

export default function ContactCtaSection() {
  const [text, setText] = useState("");

  useEffect(() => {
    let cancelled = false;
    let index = 0;
    let timeoutId: ReturnType<typeof setTimeout>;

    const type = () => {
      if (cancelled) return;
      setText(SENTENCE.slice(0, index));

      if (index < SENTENCE.length) {
        index += 1;
        timeoutId = setTimeout(type, TYPE_MS);
      } else {
        timeoutId = setTimeout(() => {
          if (!cancelled) erase();
        }, PAUSE_BEFORE_ERASE_MS);
      }
    };

    const erase = () => {
      if (cancelled) return;
      setText((current) => {
        if (cancelled) return current;
        if (current.length === 0) {
          index = 0;
          timeoutId = setTimeout(() => {
            if (!cancelled) type();
          }, PAUSE_BEFORE_RESTART_MS);
          return current;
        }
        const next = current.slice(0, -1);
        timeoutId = setTimeout(() => {
          if (!cancelled) erase();
        }, ERASE_MS);
        return next;
      });
    };

    type();

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-10">
          <h2 className="text-3xl font-bold tracking-tight text-slate-800 md:text-4xl">
            Let&apos;s Connect
          </h2>
          <p className="mt-2 text-sm text-slate-600 md:text-base">
            Industry solutions start with a simple contact.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-3xl bg-slate-900/90">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1512341689857-198e7e2f3ca0?w=1600&q=80"
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-slate-900/70" />
          </div>

          <div className="relative px-8 py-16 text-center md:px-16 md:py-20">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-200/80">
              Təklif və sifariş
            </p>
            <h3 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Bizimlə əlaqə saxlamaqdan çəkinməyin
            </h3>

            <p className="mt-4 text-base text-slate-200 md:text-lg">
              <span className="relative inline-flex items-center">
                <span className="font-mono text-slate-50/90">
                  {text}
                  <span className="inline-block h-[1.1em] w-[2px] translate-y-[2px] bg-slate-100">
                    &nbsp;
                  </span>
                </span>
              </span>
            </p>

            <div className="mt-8 flex justify-center">
              <Link
                href="/elaqe"
                className="inline-flex items-center gap-2 rounded-full border border-slate-100/80 bg-white/5 px-6 py-2.5 text-sm font-medium text-slate-50 shadow-sm backdrop-blur transition-all hover:bg-white/15 hover:shadow-lg hover:-translate-y-0.5"
              >
                Yazın
                <HiArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

