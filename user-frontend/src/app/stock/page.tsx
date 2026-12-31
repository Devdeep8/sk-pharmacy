import Link from "next/link";
import { Suspense } from "react";
import { Inventory, StockTable } from "@/components/inventory";
import { disclosure as data } from "../../../disclosure";
export const metadata = { title: "Weekly stock" };
export default function StockPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="label">
          Stock date · <time dateTime={data.stockDate}>{data.stockDate}</time>
        </p>
        <h1>Weekly stock</h1>
        <p className="lede">
          {data.sample
            ? "Sample quantities for this preview. These items do not represent actual availability."
            : "Quantities reflect the date shown. Check with the pharmacy before travelling."}
        </p>
        <Suspense
          fallback={
            <div className="inventory">
              <StockTable items={data.inventory} />
            </div>
          }
        >
          <Inventory items={data.inventory} />
        </Suspense>
        <div className="actions">
          <Link className="btn" href="/search">
            Ask about an item
          </Link>
          <Link className="link" href="/pharmacy">
            Pharmacy details
          </Link>
        </div>
      </div>
    </section>
  );
}
