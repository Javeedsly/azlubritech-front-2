import { Suspense } from "react";

import { PAGE_COVER_SECTION_CLASS } from "@/lib/page-covers";

import MehsullarIndexClient from "./MehsullarIndexClient";

function MehsullarFallback() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className={`${PAGE_COVER_SECTION_CLASS} animate-pulse bg-slate-200`} />
      <div className="mx-auto -mt-10 max-w-8xl px-4 pb-12 md:px-6">
        <div className="h-96 rounded-2xl bg-slate-200/80" />
      </div>
    </main>
  );
}

export default function MehsullarPage() {
  return (
    <Suspense fallback={<MehsullarFallback />}>
      <MehsullarIndexClient />
    </Suspense>
  );
}
