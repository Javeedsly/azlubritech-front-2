import type { Metadata } from "next";

import KataloqlarCatalogGrid from "./KataloqlarCatalogGrid";

export const metadata: Metadata = {
  title: "Kataloqlar | AzLubriTech",
  description: "Brend kataloqları — PDF yükləmə",
};

export default function KataloqlarPage() {
  return (
    <main className="min-h-screen bg-white">
      <KataloqlarCatalogGrid />
    </main>
  );
}
