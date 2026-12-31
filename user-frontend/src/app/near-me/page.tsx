import Link from "next/link";
export const metadata = { title: "Delivery enquiries" };
export default function Delivery() {
  return (
    <section className="section">
      <div className="shell">
        <p className="label">Local services</p>
        <h1>Delivery enquiries</h1>
        <p className="lede">
          This site does not accept orders, prescriptions or payments. Check
          with the pharmacy whether delivery is available for your item and
          location.
        </p>
        <div className="actions">
          <Link className="btn" href="/contact">
            Contact the pharmacy
          </Link>
          <Link className="link" href="/visit">
            Visit the store
          </Link>
        </div>
      </div>
    </section>
  );
}
