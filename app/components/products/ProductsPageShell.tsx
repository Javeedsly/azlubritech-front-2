import Image from "next/image";
import type { ReactNode } from "react";

import { PAGE_COVER_SECTION_CLASS } from "@/lib/page-covers";
import type { ProductCategory } from "@/lib/products-data";



type Props = {
  categories: Pick<ProductCategory, "slug" | "label">[];
  activeCategorySlug: string;

  searchDefault?: string;
  children: ReactNode;
};

export function ProductsPageShell({


  children,
}: Props) {

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section
        className={`${PAGE_COVER_SECTION_CLASS} border-b border-slate-200/80 bg-white`}
      >
        <Image
          src="https://images.unsplash.com/photo-1487754180451-c456f7a85b94?w=1920&q=80"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/55 to-orange-900/45" />

      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:gap-10">
        
          <div className="min-w-0 flex-1">{children}</div>
        </div>
      </div>
    </main>
  );
}
