"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CHURCH_INFO, NAV_ITEMS } from "@/src/lib/church-data";
import { CloseIcon, MenuIcon } from "./Icons";

export default function Header() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenForPath(null);
        toggleBtnRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border-warm bg-background/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 rounded-lg py-1 pr-2 transition-opacity hover:opacity-90"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border-warm bg-white p-1 shadow-xs transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/logo/alive-forever-logo.svg"
              alt={`${CHURCH_INFO.name} logo`}
              width={38}
              height={38}
              className="h-9 w-9"
              priority
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-base font-bold tracking-tight text-espresso sm:text-lg">
              Alive Forever
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-accessible">
              Worship Center · Vijayawada
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-linen text-burgundy font-semibold"
                    : "text-espresso/85 hover:bg-linen/70 hover:text-burgundy"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden rounded-full bg-burgundy px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-burgundy-dark sm:inline-flex"
          >
            Plan Your Visit
          </Link>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() =>
              setOpenForPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-white text-espresso transition-colors hover:bg-linen lg:hidden"
          >
            {mobileOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        hidden={!mobileOpen}
        className="border-t border-border-warm bg-background px-4 pb-6 pt-3 shadow-lg lg:hidden"
      >
        <nav aria-label="Mobile navigation">
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpenForPath(null)}
                    aria-current={isActive ? "page" : undefined}
                    className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-linen font-semibold text-burgundy"
                        : "text-espresso hover:bg-linen/70 hover:text-burgundy"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 border-t border-border-warm pt-4">
            <Link
              href="/contact"
              onClick={() => setOpenForPath(null)}
              className="flex w-full items-center justify-center rounded-full bg-burgundy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-burgundy-dark"
            >
              Plan Your Visit
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
