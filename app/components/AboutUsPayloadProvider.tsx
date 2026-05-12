"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { type AboutPageLang } from "@/lib/about-page-copy";
import {
  ABOUT_US_GET_API_URL,
  type AboutUsApiResponse,
} from "@/lib/about-us-api";

const APP_LANG_KEY = "app-language";

type Status = "idle" | "loading" | "error";

type AboutUsPayloadContextValue = {
  payload: AboutUsApiResponse | null;
  status: Status;
  language: AboutPageLang;
};

const AboutUsPayloadContext = createContext<AboutUsPayloadContextValue | null>(null);

export function AboutUsPayloadProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<AboutPageLang>(() => {
    if (typeof window === "undefined") return "az";
    const saved = window.localStorage.getItem(APP_LANG_KEY) as AboutPageLang | null;
    return saved === "az" || saved === "en" || saved === "ru" ? saved : "az";
  });

  const [payload, setPayload] = useState<AboutUsApiResponse | null>(null);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onLang = (event: Event) => {
      const next = (event as CustomEvent<AboutPageLang>).detail;
      if (next === "az" || next === "en" || next === "ru") setLanguage(next);
    };
    window.addEventListener("app-language-change", onLang);
    return () => window.removeEventListener("app-language-change", onLang);
  }, []);

  useEffect(() => {
    let mounted = true;
    const controller = new AbortController();

    (async () => {
      setStatus("loading");
      try {
        const res = await fetch(ABOUT_US_GET_API_URL, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!res.ok) {
          if (mounted) setStatus("error");
          return;
        }
        const json = (await res.json()) as AboutUsApiResponse;
        if (!mounted) return;
        setPayload(json);
        setStatus("idle");
      } catch {
        if (mounted) setStatus("error");
      }
    })();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, []);

  const value = useMemo(
    () => ({ payload, status, language }),
    [payload, status, language]
  );

  return (
    <AboutUsPayloadContext.Provider value={value}>{children}</AboutUsPayloadContext.Provider>
  );
}

export function useAboutUsPayload(): AboutUsPayloadContextValue {
  const ctx = useContext(AboutUsPayloadContext);
  if (!ctx) {
    throw new Error("useAboutUsPayload must be used within AboutUsPayloadProvider");
  }
  return ctx;
}
