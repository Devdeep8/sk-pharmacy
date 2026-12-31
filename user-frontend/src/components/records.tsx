import Link from "next/link";
import Image from "next/image";
import {
  Building2,
  UserRound,
  ArrowUpRight,
  ClipboardList,
} from "lucide-react";
import { disclosure as data } from "../../disclosure";
import { shop } from "@/lib/shop";

export function Records({ home = false }: { home?: boolean }) {
  const Heading = home ? "h2" : "h1";
  const { pharmacist } = data;
  return (
    <section className="records">
      <div className="shell">
        <p className="label">Uttar Pradesh · Independent retail pharmacy</p>
        <Heading>Pharmacy details</Heading>
        {data.sample && (
          <p className="sample-note">
            Illustrative records only. The names, address, licence numbers and
            stock below are fictional.
          </p>
        )}
        <div className="record-grid">
          <article>
            <Building2 />
            <h3>{shop.name}</h3>
            <p>{shop.address}</p>
            <dl>
              <dt>Licence holder</dt>
              <dd>{data.holder}</dd>
              <dt>Retail drug licences</dt>
              <dd>{data.licences.join(" · ")}</dd>
            </dl>
          </article>
          <article>
            {pharmacist.photo ? (
              <Image
                className="portrait"
                src={pharmacist.photo}
                width={86}
                height={102}
                alt={pharmacist.name}
              />
            ) : (
              <UserRound />
            )}
            <h3>Registered pharmacist</h3>
            <p>{pharmacist.name}</p>
            <dl>
              <dt>Registration number</dt>
              <dd>{pharmacist.registration}</dd>
            </dl>
            {!pharmacist.photo && <small>Photograph pending</small>}
          </article>
          <article>
            <ClipboardList />
            <h3>Weekly stock</h3>
            <p>{data.inventory.length} listed items</p>
            <dl>
              <dt>Stock date</dt>
              <dd>
                <time dateTime={data.stockDate}>
                  {new Date(data.stockDate).toLocaleDateString("en-IN", {
                    dateStyle: "long",
                    timeZone: "Asia/Kolkata",
                  })}
                </time>
              </dd>
            </dl>
            <Link className="btn" href="/stock">
              View stock <ArrowUpRight />
            </Link>
          </article>
        </div>
        {!home && (
          <div className="actions">
            <Link className="link" href="/visit">
              Opening hours
            </Link>
            <Link className="link" href="/contact">
              Contact the pharmacy
            </Link>
            {!data.sample && (
              <Link href="/counter" className="link">
                Counter QR code
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
