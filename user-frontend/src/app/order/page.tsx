import {
  areaIsSet,
  phoneIsSet,
  shop,
  telHref,
  waHref,
  whatsappIsSet,
} from "@/lib/shop";

export const metadata = {
  title: "How to order",
  description:
    "Three steps: send your list on WhatsApp, the shop confirms and packs, then delivery or collection.",
};

export default function OrderPage() {
  return (
    <section className="section">
      <div className="shell">
        <p className="label">Order</p>
        <h1>How to order</h1>
        <p className="lede">
          The whole order happens in one WhatsApp chat — there are no accounts
          and no forms to fill on this site.
        </p>

        <div className="steps">
          <div className="step">
            <p className="step-num">1</p>
            <div>
              <h2>Send your list</h2>
              <p>
                Message the medicines you need on WhatsApp — one name per line,
                or a photo of the prescription.
              </p>
            </div>
          </div>
          <div className="step">
            <p className="step-num">2</p>
            <div>
              <h2>We confirm and pack</h2>
              <p>
                The shop replies on WhatsApp to confirm what is available and
                the amount to pay. The order is packed once you confirm.
              </p>
            </div>
          </div>
          <div className="step">
            <p className="step-num">3</p>
            <div>
              <h2>Delivery or collection</h2>
              <p>Choose local delivery or collect your order at the counter.</p>
            </div>
          </div>
        </div>

        <div className="rows">
          <div className="row">
            <p className="row-label">Delivery area</p>
            <p>
              {areaIsSet
                ? shop.area
                : "Ask about coverage for your neighbourhood."}
            </p>
          </div>
          <div className="row">
            <p className="row-label">Outside the area?</p>
            <p>
              Send the list anyway — the shop will tell you on WhatsApp whether
              delivery is possible.
            </p>
          </div>
        </div>

        <div className="actions">
          {whatsappIsSet ? (
            <a
              className="btn"
              href={waHref(
                `Hello ${shop.name}, I would like to place an order.`,
              )}
            >
              Open WhatsApp
            </a>
          ) : (
            <p>WhatsApp ordering is currently unavailable.</p>
          )}
          {phoneIsSet && (
            <a className="btn btn-secondary" href={telHref()}>
              Call the shop
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
