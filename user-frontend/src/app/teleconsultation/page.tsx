import { notFound } from "next/navigation";
import { hasTeleconsultation, shop, waHref, whatsappIsSet } from "@/lib/shop";

export const metadata = {
  title: "Teleconsultation",
  description:
    "Talk to a doctor without travelling — how a teleconsultation is booked on WhatsApp.",
};

/**
 * This page exists only when the shop block lists specialities. With the
 * block still holding an empty specialities list, the route renders the
 * site’s 404 and is left out of the navigation entirely.
 */
export default function TeleconsultationPage() {
  if (!hasTeleconsultation) {
    notFound();
  }

  return (
    <>
      <section className="section">
        <div className="shell">
          <p className="label">Teleconsultation</p>
          <h1>Teleconsultation</h1>
          <p className="lede">
            {shop.name} also arranges teleconsultations — speak to a doctor from
            home, then collect the prescribed medicines from the shop or have
            them delivered.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <h2 className="label">Specialities</h2>
          <div className="stock-list">
            {shop.specialities.map((speciality, index) => (
              <div className="stock-item" key={speciality.name}>
                <p className="stock-num">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div>
                  <p className="stock-name">{speciality.name}</p>
                  <p>{speciality.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <h2 className="label">How a booking works</h2>
          <div className="steps">
            <div className="step">
              <p className="step-num">1</p>
              <div>
                <h2>Message the shop</h2>
                <p>
                  Send a WhatsApp message saying which speciality you need and a
                  line about the problem.
                </p>
              </div>
            </div>
            <div className="step">
              <p className="step-num">2</p>
              <div>
                <h2>Get a slot</h2>
                <p>
                  The shop confirms a time for the consultation with the doctor.
                </p>
              </div>
            </div>
            <div className="step">
              <p className="step-num">3</p>
              <div>
                <h2>Speak to the doctor</h2>
                <p>
                  The consultation happens over a phone or video call, as the
                  doctor advises. Prescribed medicines can be delivered or
                  collected.
                </p>
              </div>
            </div>
          </div>
          <div className="actions">
            {whatsappIsSet ? (
              <a
                className="btn"
                href={waHref("Hello, I would like to book a teleconsultation.")}
              >
                Book on WhatsApp
              </a>
            ) : (
              <p>WhatsApp ordering is currently unavailable.</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
