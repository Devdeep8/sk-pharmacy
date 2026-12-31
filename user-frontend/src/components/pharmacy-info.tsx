import { disclosure } from "../../disclosure";
import Link from "next/link";
import {
  addressIsSet,
  hoursIsSet,
  mapsHref,
  phoneIsSet,
  shop,
  telHref,
  waHref,
  whatsappIsSet,
} from "@/lib/shop";

export function PharmacyInfo({ visit = false }: { visit?: boolean }) {
  const available = phoneIsSet || whatsappIsSet || addressIsSet || hoursIsSet;
  return (
    <section className="section">
      <div className="shell info">
        <div>
          <p className="label">{shop.name}</p>
          <h1>{visit ? "Plan your visit" : "Get in touch"}</h1>
          {available ? (
            <div className="rows">
              {hoursIsSet && (
                <div className="row">
                  <strong>Hours</strong>
                  {shop.hours}
                </div>
              )}
              {addressIsSet && (
                <div className="row">
                  <strong>Address</strong>
                  {disclosure.sample ? (
                    shop.address
                  ) : (
                    <a className="link" href={mapsHref()}>
                      {shop.address} ↗
                    </a>
                  )}
                </div>
              )}
              {phoneIsSet && (
                <div className="row">
                  <strong>Phone</strong>
                  <a className="link" href={telHref()}>
                    {shop.phone}
                  </a>
                </div>
              )}
              {whatsappIsSet && (
                <div className="row">
                  <a className="btn" href={waHref("Hello " + shop.name)}>
                    Message on WhatsApp
                  </a>
                </div>
              )}
            </div>
          ) : (
            <p className="lede">
              {visit
                ? "Our address and opening hours are currently unavailable."
                : "Phone and WhatsApp enquiries are currently unavailable."}{" "}
              You can still browse our product range and prepare a medicine
              list.
            </p>
          )}
          <div className="actions">
            <Link className="btn" href="/stock">
              Browse stock
            </Link>
            <Link className="link" href="/search">
              Prepare an enquiry
            </Link>
          </div>
        </div>
        <div className="shop-photo" />
      </div>
    </section>
  );
}
