import Link from "next/link";
import { areaIsSet, shop } from "@/lib/shop";
export const metadata = { title: "Local delivery" };
export default function Delivery() {
  return (
    <section className="section">
      <div className="shell">
        <p className="label">Delivery & pickup</p>
        <h1>Local delivery</h1>
        <p className="lede">
          {areaIsSet
            ? "We deliver in " + shop.area + " and nearby streets."
            : "Delivery depends on your location."}{" "}
          Include your neighbourhood with your medicine list so the pharmacy can
          confirm coverage. You can also request collection at the counter.
        </p>
        <div className="actions">
          <Link className="btn" href="/order">
            How to order
          </Link>
          <Link className="link" href="/visit">
            Visit the pharmacy
          </Link>
        </div>
      </div>
    </section>
  );
}
