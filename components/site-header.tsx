"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { BriefLink } from "@/components/brief-link";
import { Wordmark } from "@/components/mark";

type NavLink = {
  href: string;
  label: string;
};

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader({ services }: { services: readonly NavLink[] }) {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [mobilePath, setMobilePath] = useState<string | null>(null);
  const [servicesPath, setServicesPath] = useState<string | null>(null);
  const mobileOpen = mobilePath === pathname;
  const servicesOpen = servicesPath === pathname;
  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileId = useId();
  const servicesId = useId();
  const servicesCurrent = pathname.startsWith("/services");
  const darkHero =
    pathname === "/" ||
    pathname === "/about" ||
    pathname === "/contact" ||
    /^\/services\/(build|connect|modernize|lead)$/.test(pathname);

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
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobilePath(null);
        menuButtonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  useEffect(() => {
    if (!servicesOpen) {
      return;
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesPath(null);
        servicesButtonRef.current?.focus();
      }
    }
    function onPointer(event: MouseEvent) {
      if (!servicesRef.current?.contains(event.target as Node)) {
        setServicesPath(null);
      }
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [servicesOpen]);

  const bar =
    solid || mobileOpen
      ? "bg-ink/95 text-bone border-bone/15"
      : darkHero
        ? "bg-transparent text-bone border-transparent"
        : "bg-bone text-ink border-stone";

  return (
    <header className={`on-ink fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-colors ${bar}`}>
      <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link href="/" className="text-bone">
          <Wordmark />
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          <div ref={servicesRef} className="relative flex items-center">
            <Link href="/services" aria-current={servicesCurrent ? "page" : undefined} className={navClass(servicesCurrent)}>
              Services
            </Link>
            <button
              ref={servicesButtonRef}
              type="button"
              className="inline-flex size-11 items-center justify-center"
              aria-expanded={servicesOpen}
              aria-controls={servicesId}
              onClick={() => setServicesPath((current) => (current === pathname ? null : pathname))}
            >
              <span className="sr-only">Show service pages</span>
              <Chevron open={servicesOpen} />
            </button>
            <div id={servicesId} hidden={!servicesOpen} className="absolute left-0 top-full z-50 mt-2 w-64 border border-stone bg-bone p-1 text-ink">
              <ul>
                <li>
                  <MenuLink href="/services" pathname={pathname} label="All services" />
                </li>
                {services.map((service) => (
                  <li key={service.href}>
                    <MenuLink href={service.href} pathname={pathname} label={service.label} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Link href="/about" aria-current={isCurrent(pathname, "/about") ? "page" : undefined} className={navClass(isCurrent(pathname, "/about"))}>
            About
          </Link>
          <BriefLink className="ml-3" current={pathname === "/contact"} />
        </nav>
        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex size-11 items-center justify-center md:hidden"
          aria-expanded={mobileOpen}
          aria-controls={mobileId}
          onClick={() => setMobilePath((current) => (current === pathname ? null : pathname))}
        >
          <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
          <MenuGlyph open={mobileOpen} />
        </button>
      </div>
      <nav id={mobileId} aria-label="Mobile" hidden={!mobileOpen} className="border-t border-bone/15 bg-ink text-bone md:hidden">
        <ul className="mx-auto flex w-full max-w-[1280px] flex-col px-5 py-3 sm:px-8">
          <li>
            <MobileLink href="/services" pathname={pathname}>
              Services
            </MobileLink>
          </li>
          {services.map((service) => (
            <li key={service.href}>
              <MobileLink href={service.href} pathname={pathname} nested>
                {service.label}
              </MobileLink>
            </li>
          ))}
          <li>
            <MobileLink href="/about" pathname={pathname}>
              About
            </MobileLink>
          </li>
          <li className="py-2">
            <BriefLink className="w-full" current={pathname === "/contact"} />
          </li>
        </ul>
      </nav>
    </header>
  );
}

function navClass(active: boolean) {
  return `inline-flex min-h-11 items-center px-3 text-sm ${active ? "underline decoration-amber underline-offset-8" : ""}`;
}

function MenuLink({ href, pathname, label }: { href: string; pathname: string; label: string }) {
  const current = pathname === href;
  return (
    <Link href={href} aria-current={current ? "page" : undefined} className={`block px-3 py-2.5 text-sm ${current ? "text-ink" : "text-body"}`}>
      {label}
    </Link>
  );
}

function MobileLink({
  href,
  pathname,
  children,
  nested = false,
}: {
  href: string;
  pathname: string;
  children: string;
  nested?: boolean;
}) {
  const current = pathname === href;
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={`flex min-h-11 items-center ${nested ? "pl-4 text-sm text-bone/70" : "text-base"} ${current ? "underline decoration-amber underline-offset-4" : ""}`}
    >
      {children}
    </Link>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={`size-4 ${open ? "rotate-180" : ""}`}>
      <path d="M5 7.5 10 12.5 15 7.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function MenuGlyph({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6">
      <path d={open ? "M6 6 18 18M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
