import type { Metadata } from "next";

import BrandItem1PageClient from "./BrandItem1PageClient";

export const metadata: Metadata = {
  title: "Item 1 | AzLubriTech",
  description: "Brend — Item 1",
};

export default function BrandItem1Page() {
  return <BrandItem1PageClient />;
}
