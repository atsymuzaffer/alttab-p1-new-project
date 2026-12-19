// Üst menü: logo, sayfa bağlantıları, tema düğmesi ve "Yeni etkinlik" butonu.
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";
import { ButtonLink } from "./ui/Button";
import { Icon } from "./ui/Icon";

const NAV_ITEMS = [{ href: "/", label: "Etkinlikler" }];

export function SiteHeader() {
  const pathname = usePathname();
  // Etkinlik detayları da "Etkinlikler" bölümüne aittir.
  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/" || /^\/events\/\d+/.test(pathname)
      : pathname.startsWith(href);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="brand">
          <span className="brand-mark">
            <Icon name="logo" size={18} />
          </span>
          <span className="brand-name">Etkinlik Kayıt</span>
        </Link>

        <nav aria-label="Ana menü" className="site-nav">
          {NAV_ITEMS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="nav-link"
              aria-current={isActive(href) ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="site-actions">
          <ThemeToggle />
          <ButtonLink
            href="/events/new"
            icon="plus"
            className="new-event-button"
          >
            <span className="new-event-label">Yeni etkinlik</span>
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
