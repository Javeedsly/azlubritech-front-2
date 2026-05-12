import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductsPageShell } from "@/app/components/products/ProductsPageShell";
import { ProductsCategoryEmptyMessage } from "@/app/(main)/mehsullar/ProductsI18n";
import { getAllCategories, getCategoryBySlug } from "@/lib/products-data";

type PageProps = {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ q?: string }>;
};

export async function generateStaticParams() {
  return getAllCategories().map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) return { title: "Məhsullar" };
  return {
    title: `${cat.label} | Məhsullar | AzLubriTech`,
    description: `${cat.label} — məhsul siyahısı.`,
  };
}

export default async function MehsullarCategoryPage({ params, searchParams }: PageProps) {
  const { category: categorySlug } = await params;
  const { q } = await searchParams;

  const category = getCategoryBySlug(categorySlug);
  if (!category) notFound();

  let products = category.products;
  const query = q?.trim().toLowerCase();
  if (query) {
    products = products.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.shortDescription.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
    );
  }

  const categories = getAllCategories().map((c) => ({ slug: c.slug, label: c.label }));

  return (
    <ProductsPageShell
      categories={categories}
      activeCategorySlug={category.slug}
   
    
      searchDefault={q ?? ""}
    >
      {products.length === 0 ? (
        <ProductsCategoryEmptyMessage />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <Link
              key={product.slug}
              href={`/mehsullar/${category.slug}/${product.slug}`}
              className="group block rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-orange-300 hover:shadow-md"
            >
              <div className="relative aspect-square overflow-hidden rounded-lg bg-slate-50">
                <Image
                  src={product.imageSrc}
                  alt={product.imageAlt}
                  fill
                  className="object-contain p-4 transition-transform duration-300 group-hover:scale-[1.02]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                />
              </div>
              <p className="mt-4 text-center text-sm font-semibold uppercase tracking-wide text-slate-900 group-hover:text-orange-600">
                {product.title}
              </p>
              <p className="mt-2 line-clamp-2 text-center text-xs text-slate-600">
                {product.shortDescription}
              </p>
            </Link>
          ))}
        </div>
      )}
    </ProductsPageShell>
  );
}
