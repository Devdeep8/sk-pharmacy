import Link from "next/link";
export const metadata = { title: "Purchase guide" };
export default function OrderPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="label">Purchase guide</p>
        <h1>At the counter</h1>
        <p className="lede">
          Use this website to check the weekly list and prepare questions.
          Purchases and prescription checks take place at the pharmacy.
        </p>
        <div className="steps">
          {[
            [
              "Check the item",
              "Match the medicine name, strength and pack size with your list. Confirm availability before travelling.",
            ],
            [
              "Bring your prescription",
              "Present a valid prescription for prescription medicines. Ask the pharmacist about any differences before purchase.",
            ],
            [
              "Check your bill",
              "Review the quantity, price and expiry date on the pack. Keep your receipt for any follow-up questions.",
            ],
          ].map(([title, copy], i) => (
            <div className="step" key={title}>
              <span className="step-num">{i + 1}</span>
              <div>
                <h2>{title}</h2>
                <p>{copy}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="actions">
          <Link className="btn" href="/stock">
            Weekly stock
          </Link>
          <Link className="link" href="/visit">
            Plan a visit
          </Link>
        </div>
      </div>
    </section>
  );
}
