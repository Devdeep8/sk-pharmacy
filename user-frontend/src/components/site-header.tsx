import Link from "next/link";
import { ArrowUpRight, Search, MapPin, Cross } from "lucide-react";
import { navItems, shop } from "@/lib/shop";
import { MobileMenu } from "./mobile-menu";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-row">
        <Link className="brand" href="/">
          <Cross fill="currentColor" size={29} />
          {shop.name}
        </Link>
        <nav className="desktop" aria-label="Main">
          <Link href="/">Home</Link>
          <Link href="/stock">Products</Link>
          <Link href="/order">How to order</Link>
          <Link href="/near-me">Delivery</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="tools">
          <Link href="/search" aria-label="Search medicines">
            <Search />
          </Link>
          <Link href="/visit" aria-label="Visit pharmacy">
            <MapPin />
          </Link>
          <Link href="/order" className="btn">
            Order guide <ArrowUpRight />
          </Link>
          <MobileMenu items={navItems} />
        </div>
      </div>
    </header>
  );
}
