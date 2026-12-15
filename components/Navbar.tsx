"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks, site } from "@/lib/site";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* thin utility strip */}
      <div className="bg-maroon-dark text-[0.78rem] text-paper/85">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-5 gap-y-1 px-5 py-1.5 sm:px-8">
          <span>{site.address}</span>
          <a href={`tel:${site.phoneHref}`} className="hover:text-paper">
            {site.phone}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-rule bg-cream">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo-rls.svg"
              alt=""
              width={46}
              height={46}
              priority
              className="h-11 w-11 shrink-0"
            />
            <span className="leading-tight">
              <span className="block font-display text-base font-bold text-ink sm:text-lg">
                Rajasthani Lok Sansthan
              </span>
              <span className="block text-[10px] uppercase tracking-[0.18em] text-ink-soft">
                Nohar &middot; Rajasthan
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`link-underline text-sm transition-colors ${
                  isActive(link.href)
                    ? "font-semibold text-maroon"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Link
              href="/donate"
              className="border border-maroon bg-maroon px-5 py-2.5 text-sm font-semibold text-paper transition hover:bg-transparent hover:text-maroon"
            >
              Donate
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="border border-rule px-3 py-2 text-sm text-ink lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>

        {open && (
          <div className="border-t border-rule bg-cream px-5 pb-5 pt-1 sm:px-8 lg:hidden">
            <nav className="flex flex-col">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`border-b border-rule py-3 text-sm ${
                    isActive(link.href)
                      ? "font-semibold text-maroon"
                      : "text-ink-soft"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/donate"
                onClick={() => setOpen(false)}
                className="mt-4 bg-maroon px-4 py-3 text-center text-sm font-semibold text-paper"
              >
                Donate
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
