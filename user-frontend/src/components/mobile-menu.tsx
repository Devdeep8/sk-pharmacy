"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";
import type { NavItem } from "@/lib/shop";

export function MobileMenu({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const path = usePathname().replace(/\/$/, "") || "/";

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    }
    function dismiss(event: Event) {
      const target = event.target;
      if (
        target instanceof Node &&
        !button.current?.contains(target) &&
        !panel.current?.contains(target)
      )
        setOpen(false);
    }
    const desktop = window.matchMedia("(min-width: 1051px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      desktop.removeEventListener("change", close);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  return (
    <>
      <button
        ref={button}
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
      </button>
      {open && (
        <nav
          ref={panel}
          id="mobile-nav"
          className="menu-panel"
          aria-label="Site"
          data-lenis-prevent
        >
          {[{ href: "/", label: "Home" }, ...items].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="menu-link"
              aria-current={path === item.href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
              <ChevronRight aria-hidden="true" size={18} />
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}
