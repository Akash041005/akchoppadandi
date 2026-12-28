"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteNavItems } from "@/data/navigation";

/**
 * Fixed-height top bar overlaid on the page art. The mark and the name link
 * home; routes without hero art sit below it with their own top padding.
 */
export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="top">
      <Link href="/" className="top-logo" aria-label="Akash Choppadandi, home">
        <svg viewBox="0 0 34 28" aria-hidden="true" focusable="false">
          <path
            d="M7 1.5 H27 L32.5 7 V21 L27 26.5 H7 L1.5 21 V7 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M17 6 L19.4 11.6 L25 14 L19.4 16.4 L17 22 L14.6 16.4 L9 14 L14.6 11.6 Z"
            fill="currentColor"
          />
          <circle cx="17" cy="14" r="1.9" fill="#ce5e32" />
        </svg>
        <span>Akash</span>
      </Link>

      <nav className="top-nav" aria-label="Primary">
        {siteNavItems.map((item) => {
          const current = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

          return (
            <Link
              key={item.id}
              href={item.href}
              className={item.optional ? "top-nav__optional" : undefined}
              aria-current={current ? "page" : undefined}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
