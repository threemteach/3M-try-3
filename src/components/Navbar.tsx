"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/constants";
import { LanguageToggle } from "@/components/LanguageProvider";
import { usePageVisibility } from "./PageVisibilityProvider";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const visibility = usePageVisibility();
  const pathname = usePathname();
  const prefix = pathname === "/ar" || pathname.startsWith("/ar/") ? "/ar" : "";
  const localizedHref = useCallback(
    (href: string) => (href === "/" ? prefix || "/" : `${prefix}${href}`),
    [prefix]
  );

  useEffect(() => {
    const updateNavbar = () => setScrolled(window.scrollY > 36);
    updateNavbar();
    window.addEventListener("scroll", updateNavbar, { passive: true });
    return () => window.removeEventListener("scroll", updateNavbar);
  }, []);

  const glassStyle = {
    background: scrolled ? "rgba(48,36,81,0.88)" : "rgba(255,255,255,0.1)",
    backdropFilter: scrolled ? "blur(18px)" : "blur(7.5px)",
    WebkitBackdropFilter: scrolled ? "blur(18px)" : "blur(7.5px)",
    boxShadow: scrolled
      ? "0 12px 35px rgba(24,16,48,.24), inset 0 1px 0 rgba(255,255,255,.13)"
      : "-13px 43px 18px rgba(0,0,0,0.01), -7px 24px 15px rgba(0,0,0,0.04), -3px 11px 11px rgba(0,0,0,0.07), -1px 3px 6px rgba(0,0,0,0.08)",
  };

  const glassStateClass = scrolled
    ? "border-white/20 py-1.5 sm:py-2"
    : "border-white/10 py-2 sm:py-2.5 lg:py-3";

  const glassBaseClass =
    "navbar-glass pointer-events-auto flex items-center overflow-hidden rounded-[72px] border transition-[transform,border-color,background-color,box-shadow,padding] duration-300 hover:-translate-y-0.5 hover:border-white/30";

  return (
    <header
      dir="ltr"
      className={`navbar-shell pointer-events-none fixed left-0 right-0 top-0 z-[5000] hidden justify-center px-4 transition-[padding] duration-300 sm:flex ${
        scrolled ? "pt-2 md:pt-3" : "pt-4 md:pt-6 lg:pt-8"
      }`}
    >
      <div
        dir="ltr"
        className={`mx-4 flex w-full items-stretch justify-center gap-2.5 transition-[max-width] duration-300 sm:mx-6 md:mx-8 lg:mx-12 lg:gap-3.5 xl:mx-16 ${
          scrolled ? "max-w-[1180px]" : "max-w-[1400px]"
        }`}
      >
        <nav
          dir="ltr"
          className={`${glassBaseClass} min-w-0 flex-1 justify-between gap-4 px-4 sm:px-6 md:px-8 lg:px-10 ${glassStateClass}`}
          style={glassStyle}
        >
          <Link href={localizedHref("/")} prefetch className="shrink-0">
            <Image
              src="/3m_logo.png"
              alt="3M Logo"
              width={413}
              height={219}
              className={`w-auto object-contain transition-[height] duration-300 ${
                scrolled
                  ? "h-[30px] sm:h-[32px] md:h-[35px] lg:h-[38px]"
                  : "h-[32px] sm:h-[36px] md:h-[40px] lg:h-[46px]"
              }`}
              priority
            />
          </Link>

          <ul className="mx-auto flex min-w-0 items-center gap-4 overflow-x-auto whitespace-nowrap py-3 [scrollbar-width:none] lg:gap-5 xl:gap-7">
            {navLinks
              .filter((link) =>
                link.href === "/plans"
                  ? visibility.plans
                  : link.href === "/templates"
                    ? visibility.templates
                    : true
              )
              .map((link) => (
                <li key={link.href} className="shrink-0">
                  <Link
                    href={localizedHref(link.href)}
                    prefetch
                    className="block whitespace-nowrap text-[13px] font-semibold leading-none text-white transition-opacity hover:opacity-80 sm:text-[14px] md:text-[15px] lg:text-[17px] xl:text-[19px]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            <li className="shrink-0">
              <Link
                href={localizedHref("/workflow")}
                prefetch
                className="block whitespace-nowrap text-[13px] font-semibold leading-none text-white transition-opacity hover:opacity-80 sm:text-[14px] md:text-[15px] lg:text-[17px] xl:text-[19px]"
              >
                Process
              </Link>
            </li>
          </ul>
        </nav>

        <div
          dir="ltr"
          className={`${glassBaseClass} shrink-0 gap-2 px-2.5 sm:px-3 lg:gap-2.5 lg:px-4 ${glassStateClass}`}
          style={glassStyle}
        >
          <LanguageToggle />
          <Link
            href={localizedHref("/contact")}
            prefetch
            className="flex h-[30px] w-[85px] shrink-0 items-center justify-center whitespace-nowrap rounded-[150px] bg-white text-[12px] font-bold leading-none text-[#302451] transition-opacity hover:opacity-90 sm:h-[32px] sm:w-[95px] sm:text-[13px] md:h-[36px] md:w-[105px] md:text-[14px] lg:h-[40px] lg:w-[120px] lg:text-[16px]"
          >
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
}
