import QRCode from "qrcode";
import Image from "next/image";
import { shop } from "@/lib/shop";
import { disclosure } from "../../../disclosure";
import { notFound } from "next/navigation";
export const metadata = { title: "Counter sign", robots: { index: false } };
export default async function Counter() {
  if (disclosure.sample || !disclosure.publicUrl) notFound();
  const url = disclosure.publicUrl;
  const png = await QRCode.toDataURL(url, {
    width: 640,
    margin: 4,
    errorCorrectionLevel: "M",
  });
  return (
    <section className="section counter">
      <div className="shell">
        <h1>{shop.name}</h1>
        <p>Scan for pharmacy details and weekly stock</p>
        <Image
          unoptimized
          src={png}
          alt="QR code for the pharmacy website"
          width={320}
          height={320}
        />
        <p>{url}</p>
      </div>
    </section>
  );
}
