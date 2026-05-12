"use client";

import { useCallback, useRef, useState } from "react";
import type { IconType } from "react-icons";
import { HiArrowTopRightOnSquare } from "react-icons/hi2";

import {
  catalogDownloadFilename,
  catalogFileDownloadHref,
  fetchCatalogPdfBlob,
  triggerBlobDownload,
} from "@/lib/catalogs";

type Props = {
  icon: IconType;
  value: string;
  label: string;
  /** Orijinal PDF ünvanı — `/api/isocertificate/download?url=...` üçün */
  pdfSourceUrl: string;
  openCertificateHint: string;
  ariaLabel: string;
  downloadFailed: string;
};

export default function BrandCertificateStatCard({
  icon: Icon,
  value,
  label,
  pdfSourceUrl,
  openCertificateHint,
  ariaLabel,
  downloadFailed,
}: Props) {
  const [busy, setBusy] = useState(false);
  const [showError, setShowError] = useState(false);
  const inFlight = useRef(false);

  const shellClass =
    "group flex w-full flex-col rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#f97316]/20 hover:shadow-md focus-visible:border-[#f97316]/30 focus-visible:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316]/50 focus-visible:ring-offset-2 enabled:cursor-pointer disabled:opacity-70";

  const runDownload = useCallback(async () => {
    if (inFlight.current) return;
    inFlight.current = true;
    setShowError(false);
    setBusy(true);
    try {
      const apiUrl = catalogFileDownloadHref(pdfSourceUrl);
      const blob = await fetchCatalogPdfBlob(apiUrl);
      if (!blob) {
        setShowError(true);
        return;
      }
      triggerBlobDownload(blob, catalogDownloadFilename(`${value} ${label}`));
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }, [pdfSourceUrl, value, label]);

  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        disabled={busy}
        onClick={runDownload}
        aria-label={ariaLabel}
        aria-busy={busy}
        className={shellClass}
      >
        <span
          className="mb-4 inline-flex size-12 items-center justify-center rounded-xl text-white shadow-inner transition-transform duration-300 group-hover:scale-105"
          style={{ backgroundColor: "#f97316" }}
        >
          <Icon className="size-6" aria-hidden />
        </span>
        <span className="flex items-center gap-2 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
          {value}
          <HiArrowTopRightOnSquare
            className="size-5 shrink-0 text-[#f97316] opacity-80 transition group-hover:opacity-100"
            aria-hidden
          />
        </span>
        <span className="mt-1 text-sm leading-snug text-slate-600">{label}</span>
        <span className="mt-2 text-xs font-medium text-[#f97316]/90">{openCertificateHint}</span>
      </button>
      {showError ? (
        <p className="text-xs text-red-600" role="alert">
          {downloadFailed}
        </p>
      ) : null}
    </div>
  );
}
