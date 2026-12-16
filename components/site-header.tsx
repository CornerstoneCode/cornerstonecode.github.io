"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { BriefLink } from "@/components/brief-link";
import { Wordmark } from "@/components/mark";
import { siteConfig } from "@/lib/site-config";
import { BIRMINGHAM_PATH, isDarkHero, normalizePath, primaryNav } from "@/lib/site";

function isCurrent(pathname: string, href: string) {
  const current = normalizePath(pathname);
  const target = normalizePath(href);
  return current === target || current.startsWith(`${target}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [mobilePath, setMobilePath] = useState<string | null>(null);
  const mobileOpen = mobilePath === pathname;
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const mobileId = useId();
  const darkHero = isDarkHero(pathname);

  useEffect(() => {
    function onScroll() {
      setSolid(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobilePath(null);
        menuButtonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const onDark = solid || mobileOpen || darkHero;
  const bar =
    solid || mobileOpen
      ? "bg-raised/95 text-bone border-ink-line"
      : darkHero
        ? "bg-transparent text-bone border-transparent"
        : "bg-bone/95 text-copy border-line";
  const activeMark = onDark ? "decoration-amber" : "decoration-bronze";

  return (
    <header style={{ viewTransitionName: "site-header" }} className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-colors duration-200 ${bar} ${solid || mobileOpen || darkHero ? "on-ink" : ""}`}>
      <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-3 px-5 py-3 sm:px-8">
        <Link href="/" className="shrink-0">
          <Wordmark />
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {primaryNav.map((item) => {
            const current = isCurrent(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={`nav-link inline-flex min-h-11 items-center px-2.5 text-sm ${current ? `underline decoration-2 underline-offset-8 ${activeMark}` : ""}`}
              >
                {item.label}
              </Link>
            );
          })}
          {siteConfig.consultingEnabled ? <BriefLink className="ml-2" current={pathname === "/contact"} /> : null}
        </nav>
        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex size-11 items-center justify-center lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls={mobileId}
          onClick={() => setMobilePath((current) => (current === pathname ? null : pathname))}
        >
          <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
          <MenuGlyph open={mobileOpen} />
        </button>
      </div>
      <nav
        id={mobileId}
        aria-label="Mobile"
        hidden={!mobileOpen}
        tabIndex={mobileOpen ? 0 : undefined}
        className="max-h-[calc(100svh-4.25rem)] overflow-y-auto border-t border-ink-line bg-raised text-bone lg:hidden"
      >
        <ul className="mx-auto flex w-full max-w-[1280px] flex-col px-5 py-4 sm:px-8">
          {primaryNav.map((item, index) => (
            <li key={item.href}>
              <Link
                ref={index === 0 ? firstLinkRef : undefined}
                href={item.href}
                aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                className={`nav-link flex min-h-12 items-center text-lg ${isCurrent(pathname, item.href) ? "underline decoration-amber underline-offset-4" : ""}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
          {siteConfig.consultingEnabled ? (
            <>
              <li>
                <Link href="/offers" className="flex min-h-12 items-center text-lg text-mist">
                  Starter offers
                </Link>
              </li>
              <li>
                <Link href={BIRMINGHAM_PATH} className="flex min-h-12 items-center text-lg text-mist">
                  Birmingham
                </Link>
              </li>
              <li className="py-3">
                <BriefLink className="w-full" current={pathname === "/contact"} />
              </li>
            </>
          ) : null}
        </ul>
      </nav>
    </header>
  );
}

function MenuGlyph({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6">
      <path d={open ? "M6 6 18 18M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
