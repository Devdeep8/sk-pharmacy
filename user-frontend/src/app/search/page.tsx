import Link from "next/link";
import { shop, waNumber } from "@/lib/shop";
import { SearchField } from "@/components/search-field";
import { Suspense } from "react";
export const metadata = { title: "Stock enquiry" };
export default function SearchPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="label">Stock enquiries</p>
        <h1>Ask about stock</h1>
        <p className="lede">
          Enter a medicine name and strength to prepare a stock enquiry for{" "}
          {shop.name}. Use only the product name. Leave out personal details and
          prescription images.
        </p>
        <Suspense>
          <SearchField whatsappNumber={waNumber} shopName={shop.name} />
        </Suspense>
        <div className="actions">
          <Link className="link" href="/stock">
            Search weekly stock
          </Link>
        </div>
      </div>
    </section>
  );
}
