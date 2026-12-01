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
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 rounded-lg py-1 pr-2 transition-opacity hover:opacity-90"
        >
          <Image
            src="/logo/alive-forever-logo.svg"
            alt={`${CHURCH_INFO.name} logo`}
            width={44}
            height={44}
            className="h-11 w-11 shrink-0"
            priority
          />
          <div className="flex flex-col leading-tight">
            <span className="text-base font-bold tracking-tight text-navy sm:text-lg">
              Alive Forever
            </span>
            <span className="text-xs font-medium tracking-wide text-logo-blue-accessible">
              Worship Center · Vijayawada
            </span>
          </div>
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
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-surface-tint text-logo-blue-accessible underline decoration-logo-teal decoration-2 underline-offset-8"
                    : "text-navy hover:bg-surface-tint hover:text-logo-blue-accessible"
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
            className="hidden rounded-lg bg-logo-blue-accessible px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-navy sm:inline-flex"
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle text-navy transition-colors hover:bg-surface-tint lg:hidden"
          >
            {mobileOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-border-subtle bg-white px-4 pb-5 pt-3 lg:hidden"
        >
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
                    className={`block rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-surface-tint text-logo-blue-accessible"
                        : "text-navy hover:bg-surface-tint hover:text-logo-blue-accessible"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 border-t border-border-subtle pt-4">
            <Link
              href="/contact"
              onClick={() => setOpenForPath(null)}
              className="flex w-full items-center justify-center rounded-lg bg-logo-blue-accessible px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy"
            >
              Plan Your Visit
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
