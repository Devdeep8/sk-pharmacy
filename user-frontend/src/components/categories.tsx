import { shop } from "@/lib/shop";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const photos: Record<string, string> = {
  "Tablets & capsules": "tablets",
  Syrups: "shop",
  "Baby care": "baby",
  "Health devices": "devices",
};
export function Categories() {
  return (
    <div className="cards">
      {shop.stock.map((item) => (
        <Link key={item} href={"/stock?category=" + encodeURIComponent(item)}>
          <div
            style={{
              backgroundImage: "url(/" + (photos[item] || "shop") + ".webp)",
            }}
          />
          {item}
          <ArrowUpRight />
        </Link>
      ))}
    </div>
  );
}
