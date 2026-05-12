import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductsBrandCategoriesHeading } from "@/app/(main)/mehsullar/ProductsI18n";
import { PAGE_COVER_SECTION_CLASS } from "@/lib/page-covers";
import {
  getAllCategories,
  getAllProductBrandCatalogs,
  getProductBrandCatalogBySlug,
} from "@/lib/products-data";

type PageProps = {
  params: Promise<{ brand: string }>;
};

export async function generateStaticParams() {
  return getAllProductBrandCatalogs().map((b) => ({ brand: b.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { brand } = await params;
  const item = getProductBrandCatalogBySlug(brand);
  if (!item) return { title: "Məhsullar" };
  return {
    title: `${item.label} | Məhsullar | AzLubriTech`,
    description: `${item.label} brendinə uyğun məhsul kateqoriyaları və siyahı.`,
  };
}

export default async function MehsullarBrandPage({ params }: PageProps) {
  const { brand } = await params;
  const selectedBrand = getProductBrandCatalogBySlug(brand);
  if (!selectedBrand) notFound();

  const categories = getAllCategories().filter((c) => selectedBrand.categorySlugs.includes(c.slug));
  if (categories.length === 0) notFound();

  const allProducts = categories.flatMap((category) =>
    category.products.map((product) => ({ category, product }))
  );

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className={PAGE_COVER_SECTION_CLASS}>
        <Image
          src={selectedBrand.imageSrc}
          alt={selectedBrand.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <h1 className="text-center text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-6xl">
            {selectedBrand.label}
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:gap-10">
          <aside className="w-full shrink-0 lg:w-72">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <ProductsBrandCategoriesHeading />
              <ul className="space-y-1">
                {categories.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/mehsullar/${cat.slug}`}
                      className="block rounded-md py-2 pl-1 text-sm text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
                    >
                      <span className="mr-2 text-slate-300" aria-hidden>
                        •
                      </span>
                      {cat.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {allProducts.map(({ category, product }) => (
                <Link
                  key={`${category.slug}-${product.slug}`}
                  href={`/mehsullar/${category.slug}/${product.slug}`}
                  className="group block rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-orange-300 hover:shadow-md"
                >
                  <div className="relative aspect-square overflow-hidden rounded-lg bg-slate-50">
                    <Image
                      src={product.imageSrc}
                      alt={product.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-contain p-4 transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <p className="mt-4 text-center text-sm font-semibold uppercase tracking-wide text-slate-900 group-hover:text-orange-600">
                    {product.title}
                  </p>
                  <p className="mt-1 text-center text-xs text-slate-500">{category.label}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
