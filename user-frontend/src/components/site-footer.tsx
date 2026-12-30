import Link from "next/link";
import { navItems, shop } from "@/lib/shop";
import { Cross } from "lucide-react";

export function SiteFooter() {
  return (
    <footer>
      <div className="shell">
        <Link className="brand" href="/">
          <Cross fill="currentColor" />
          {shop.name}
        </Link>
        <nav aria-label="Footer">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.short}
            </Link>
          ))}
        </nav>
        <small>
          © {new Date().getFullYear()} {shop.name}
        </small>
      </div>
    </footer>
  );
}
