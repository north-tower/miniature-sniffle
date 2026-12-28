"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, MessageCircle, X } from "lucide-react";
import {
  contactWhatsappHref,
  products as fallbackProducts,
  siteContacts as fallbackContacts,
  type Product,
  type SiteContact,
} from "@/lib/products";


function useHomeHref() {
  const pathname = usePathname();
  return (hash: string) => (pathname === "/" ? `#${hash}` : `/#${hash}`);
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const href = useHomeHref();
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const onProducts = pathname.startsWith("/products");

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const setHeaderHeight = () => {
      const height = `${el.offsetHeight}px`;
      document.documentElement.style.setProperty("--header-h", height);
      document.documentElement.style.setProperty("--site-header-height", height);
    };

    setHeaderHeight();
    const observer = new ResizeObserver(setHeaderHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header" ref={headerRef}>
      <Link
        className="brand"
        href="/"
        aria-label="AfyaGold home"
        onClick={() => setMenuOpen(false)}
      >
        <img
          className="brand__logo"
          src="/assets/afyagold-logo.jpeg"
          alt="AfyaGold Distributors Kenya logo"
          width="46"
          height="46"
        />
        <span className="brand__name">
          Afya<span>Gold</span>
        </span>
      </Link>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>

      <nav
        className={`main-nav${menuOpen ? " main-nav--open" : ""}`}
        aria-label="Main navigation"
      >
        <Link
          href="/products"
          aria-current={onProducts ? "page" : undefined}
          onClick={() => setMenuOpen(false)}
        >
          Products
        </Link>
        <a href={href("wholesale")} onClick={() => setMenuOpen(false)}>
          Wholesale
        </a>
        <a href={href("about")} onClick={() => setMenuOpen(false)}>
          About
        </a>
        <a
          className="nav-cta"
          href={href("contact")}
          onClick={() => setMenuOpen(false)}
        >
          Get in touch
        </a>
      </nav>
    </header>
  );
}

export function ClosingNote() {
  return (
    <section className="closing-note" aria-label="Brand sign-off">
      <span className="closing-note__leaf" aria-hidden="true">✦</span>
      <p>Good farms are built one thoughtful choice at a time.</p>
      <span className="closing-note__leaf" aria-hidden="true">✦</span>
    </section>
  );
}

export function SiteFooter({
  products = fallbackProducts,
  contacts = fallbackContacts,
}: {
  products?: Product[];
  contacts?: SiteContact[];
}) {
  const href = useHomeHref();
  const featured = products.slice(0, 4);

  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <Link className="brand" href="/" aria-label="AfyaGold home">
            <img
              className="brand__logo"
              src="/assets/afyagold-logo.jpeg"
              alt=""
              width="36"
              height="36"
            />
            <span className="brand__name">
              Afya<span>Gold</span>
            </span>
          </Link>
          <p>Dairy minerals and livestock supplements, distributed by Max Yield Gold across Kenya.</p>
        </div>

        <nav className="site-footer__links" aria-label="Footer">
          <span>Visit</span>
          <Link href="/products">All products</Link>
          <a href={href("wholesale")}>Wholesale</a>
          <a href={href("about")}>About</a>
          <a href={href("contact")}>WhatsApp enquiry</a>
        </nav>

        <nav className="site-footer__links" aria-label="Featured products">
          <span>The range</span>
          {featured.map(product => (
            <Link key={product.id} href={`/products/${product.id}`}>
              {product.name}
            </Link>
          ))}
          <Link href="/products">See the full range</Link>
        </nav>

        <div className="site-footer__talk">
          <span>Talk to the team</span>
          {contacts.map(contact => (
            <a
              key={contact.tel}
              className="site-footer__wa"
              href={contactWhatsappHref(contact)}
              target="_blank"
              rel="noreferrer"
              aria-label={`WhatsApp AfyaGold at ${contact.display}`}
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>
                <small>WhatsApp</small>
                {contact.display}
              </span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          ))}
          {contacts.map(contact => (
            <a key={`tel-${contact.tel}`} href={`tel:${contact.tel}`}>
              Call {contact.display}
            </a>
          ))}
          <a
            href="https://vm.tiktok.com/ZS9m1PwA3R8U1-RKjHm/"
            target="_blank"
            rel="noreferrer"
          >
            AfyaGold on TikTok
          </a>
        </div>
      </div>

      <div className="site-footer__bottom">
        <span>© 2026 AfyaGold Distributors Kenya</span>
        <span>Max Yield Gold · Made for Kenyan farm life</span>
      </div>
    </footer>
  );
}
