"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ButtonLink } from "@/components/button-link";
import { Logo } from "@/components/logo";

type NavLink = {
  href: string;
  label: string;
};

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader({ services }: { services: readonly NavLink[] }) {
  const pathname = usePathname();
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [servicesOpenPath, setServicesOpenPath] = useState<string | null>(null);
  const mobileOpen = mobileOpenPath === pathname;
  const servicesOpen = servicesOpenPath === pathname;
  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuId = useId();
  const servicesMenuId = useId();
  const servicesSection = pathname.startsWith("/services");

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpenPath(null);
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
        setServicesOpenPath(null);
        servicesButtonRef.current?.focus();
      }
    }

    function onPointer(event: MouseEvent) {
      if (!servicesRef.current?.contains(event.target as Node)) {
        setServicesOpenPath(null);
      }
    }

    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [servicesOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-10">
        <Link href="/" className="rounded-md">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          <div className="relative" ref={servicesRef}>
            <div className="flex items-center">
              <Link
                href="/services"
                aria-current={servicesSection ? "page" : undefined}
                className={navClass(servicesSection)}
              >
                Services
              </Link>
              <button
                ref={servicesButtonRef}
                type="button"
                className="inline-flex size-11 items-center justify-center rounded-lg text-ink"
                aria-expanded={servicesOpen}
                aria-controls={servicesMenuId}
                onClick={() =>
                  setServicesOpenPath((current) => (current === pathname ? null : pathname))
                }
              >
                <span className="sr-only">Show service pages</span>
                <Chevron open={servicesOpen} />
              </button>
            </div>
            <div
              id={servicesMenuId}
              hidden={!servicesOpen}
              className="absolute left-0 top-full z-50 mt-1 w-64 rounded-xl border border-line bg-raised p-2 shadow-sm"
            >
              <ul className="flex flex-col">
                <li>
                  <ServiceMenuLink href="/services" pathname={pathname} label="All services" />
                </li>
                {services.map((service) => (
                  <li key={service.href}>
                    <ServiceMenuLink href={service.href} pathname={pathname} label={service.label} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Link
            href="/about"
            aria-current={isActive(pathname, "/about") ? "page" : undefined}
            className={navClass(isActive(pathname, "/about"))}
          >
            About
          </Link>
          <ButtonLink href="/contact" className="ml-2" current={pathname === "/contact"}>
            Start a project
          </ButtonLink>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-lg text-ink md:hidden"
          aria-expanded={mobileOpen}
          aria-controls={mobileMenuId}
          onClick={() => setMobileOpenPath((current) => (current === pathname ? null : pathname))}
        >
          <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
          <MenuGlyph open={mobileOpen} />
        </button>
      </div>

      <nav
        id={mobileMenuId}
        aria-label="Mobile"
        hidden={!mobileOpen}
        className="border-t border-line bg-paper md:hidden"
      >
        <ul className="mx-auto flex w-full max-w-6xl flex-col px-5 py-3 sm:px-8">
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
            <ButtonLink href="/contact" className="w-full">
              Start a project
            </ButtonLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

function ServiceMenuLink({
  href,
  pathname,
  label,
}: {
  href: string;
  pathname: string;
  label: string;
}) {
  const current = pathname === href;
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={`block rounded-lg px-3 py-2.5 text-sm text-ink hover:bg-paper ${current ? "bg-paper font-semibold underline decoration-accent decoration-2 underline-offset-4" : "font-medium"}`}
    >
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
      className={`flex min-h-11 items-center rounded-lg ${nested ? "pl-6 text-sm font-medium text-slate" : "px-1 text-base font-semibold text-ink"} ${current ? "underline decoration-accent decoration-2 underline-offset-4" : ""}`}
    >
      {children}
    </Link>
  );
}

function navClass(active: boolean) {
  return `inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-ink ${active ? "underline decoration-accent decoration-2 underline-offset-[0.55rem]" : ""}`;
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={`size-4 transition-transform ${open ? "rotate-180" : ""}`}
    >
      <path
        d="M5 7.5 10 12.5 15 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MenuGlyph({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6">
      {open ? (
        <path
          d="M6 6 18 18M18 6 6 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M4 7h16M4 12h16M4 17h16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
