import type { Metadata } from "next";

import GallerySection from "./GallerySection";

export const metadata: Metadata = {
  title: "Qalereya | AzLubriTech",
  description: "Şirkət və məhsul foto qalereyası",
};

export default function QalereyaPage() {
  return (
    <main className="min-h-screen bg-white">
      <GallerySection />
    </main>
  );
}
