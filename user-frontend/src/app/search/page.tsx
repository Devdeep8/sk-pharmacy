import { shop, waNumber } from "@/lib/shop";
import { SearchField } from "@/components/search-field";
import { Suspense } from "react";
export const metadata = { title: "Find a medicine" };
export default function SearchPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="label">Stock enquiries</p>
        <h1>Find a medicine</h1>
        <p className="lede">
          Enter a medicine name and strength to prepare a stock enquiry for{" "}
          {shop.name}. The pharmacy confirms availability directly.
        </p>
        <Suspense>
          <SearchField whatsappNumber={waNumber} shopName={shop.name} />
        </Suspense>
      </div>
    </section>
  );
}
