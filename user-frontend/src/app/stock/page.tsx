import { Categories } from "@/components/categories";
import Link from "next/link";
export const metadata = { title: "Products" };
export default function StockPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="label">Products</p>
        <h1>Daily essentials</h1>
        <p className="lede">
          Choose a category to ask about availability, or{" "}
          <Link className="link" href="/search">
            find a specific medicine
          </Link>
          .
        </p>
        <Categories />
      </div>
    </section>
  );
}
