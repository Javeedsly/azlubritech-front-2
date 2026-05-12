import type { Metadata } from "next";

import XeberlerListingClient from "./XeberlerListingClient";

export const metadata: Metadata = {
  title: "Xəbərlər | AzLubriTech",
  description: "Şirkət xəbərləri və elanlar",
};

export default function XeberlerPage() {
  return <XeberlerListingClient />;
}
