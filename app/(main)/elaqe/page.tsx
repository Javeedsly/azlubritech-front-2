import type { Metadata } from "next";

import ElaqePageContent from "./ElaqePageContent";

export const metadata: Metadata = {
  title: "Əlaqə | AzLubriTech",
  description: "Ünvan, telefon və əlaqə formu — AzLubriTech",
};

export default function ElaqePage() {
  return <ElaqePageContent />;
}
