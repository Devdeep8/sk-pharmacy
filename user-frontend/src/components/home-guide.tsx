import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { waNumber } from "@/lib/shop";

const questions = [
  [
    "Can I check a medicine that isn’t listed?",
    "Yes. Use the stock enquiry page to prepare a question with the exact name and strength. Confirm availability at the counter.",
  ],
  [
    "When will I know the price?",
    "Ask for the current price at the counter before buying. Keep the bill for your records.",
  ],
  [
    "Does the pharmacy deliver to my street?",
    "Ask at the counter about your area and the specific item. This website does not arrange delivery.",
  ],
  [
    "Can I collect my order instead?",
    "Check availability with the pharmacy first. Bring your prescription for prescription medicines.",
  ],
];

export function HomeGuide() {
  return (
    <>
      <section className="guide">
        <div className="shell info">
          <div className="shop-photo" aria-hidden="true" />
          <div>
            <p className="label">Visit guide</p>
            <h2>
              Prepare your
              <br />
              medicine list
            </h2>
            <ol>
              <li>
                Copy the medicine name and strength from the pack or
                prescription.
              </li>
              <li>
                Add the quantity you need for each item, one item per line.
              </li>
              <li>
                Bring your list and any required prescription to the counter.
              </li>
            </ol>
            <Link className="btn" href="/order">
              Purchase guide <ArrowUpRight />
            </Link>
          </div>
        </div>
      </section>
      <section className="shell questions">
        <div>
          <p className="label">Frequently asked questions</p>
          <h2>Before your visit</h2>
          <Link href="/contact" className="link">
            Contact the pharmacy <ArrowUpRight size={16} />
          </Link>
        </div>
        <div>
          {questions.map(([title, answer]) => (
            <details key={title} name="orders">
              <summary>
                {title}
                <Plus aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
          {!waNumber && (
            <details name="orders">
              <summary>
                Can I send my list online today?
                <Plus aria-hidden="true" />
              </summary>
              <p>
                WhatsApp ordering is currently unavailable. You can still
                prepare an enquiry on the search page and copy the text for
                later.
              </p>
            </details>
          )}
        </div>
      </section>
    </>
  );
}
