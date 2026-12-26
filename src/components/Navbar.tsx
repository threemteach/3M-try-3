"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { navLinks } from "@/lib/constants";
import { LanguageToggle } from "@/components/LanguageProvider";
import { usePageVisibility } from "./PageVisibilityProvider";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const visibility = usePageVisibility();
  const pathname = usePathname();
  const router = useRouter();
  const prefix = pathname === "/ar" || pathname.startsWith("/ar/") ? "/ar" : "";
  const pathWithoutLocale = prefix ? pathname.replace(/^\/ar(?=\/|$)/, "") || "/" : pathname;
  const localizedHref = useCallback(
    (href: string) => (href === "/" ? prefix || "/" : `${prefix}${href}`),
    [prefix]
  );

  const visibleLinks = useMemo(
    () => [
      ...navLinks.filter((link) =>
        link.href === "/plans"
          ? visibility.plans
          : link.href === "/templates"
            ? visibility.templates
            : true
      ),
      { href: "/workflow", label: "Process" },
    ],
    [visibility.plans, visibility.templates]
  );

  const activeIndex = useMemo(
    () =>
      visibleLinks.findIndex((link) =>
        link.href === "/" ? pathWithoutLocale === "/" : pathWithoutLocale.startsWith(link.href)
      ),
    [visibleLinks, pathWithoutLocale]
  );

  const [isDragging, setIsDragging] = useState(false);
  const [hoverIndex, setHoverIndex] = useState(-1);
  const [lensLeft, setLensLeft] = useState(0);
  const [lensWidth, setLensWidth] = useState(96);
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const lensRef = useRef<HTMLDivElement>(null);
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lensAnimRef = useRef<{ rafId: number; currentX: number; targetX: number }>({
    rafId: 0,
    currentX: 0,
    targetX: 0,
  });
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    suppressClick: boolean;
  }>({ active: false, pointerId: -1, startX: 0, suppressClick: false });

  useEffect(() => {
    const updateNavbar = () => setScrolled(window.scrollY > 36);
    updateNavbar();
    window.addEventListener("scroll", updateNavbar, { passive: true });
    return () => window.removeEventListener("scroll", updateNavbar);
  }, []);

  useEffect(() => {
    return () => {
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
      if (lensAnimRef.current.rafId) cancelAnimationFrame(lensAnimRef.current.rafId);
    };
  }, []);

  const stepLensSmooth = () => {
    const anim = lensAnimRef.current;
    const diff = anim.targetX - anim.currentX;
    anim.currentX += diff * 0.35;
    if (Math.abs(diff) < 0.25) {
      anim.currentX = anim.targetX;
      anim.rafId = 0;
    } else {
      anim.rafId = requestAnimationFrame(stepLensSmooth);
    }
    if (lensRef.current) {
      lensRef.current.style.transform = `translate3d(${anim.currentX}px, 0, 0) scale(1.04)`;
    }
  };

  const updateLensFromClientX = (clientX: number, immediate = false) => {
    const list = listRef.current;
    if (!list) return -1;
    const rect = list.getBoundingClientRect();
    let matched = -1;
    let targetW = 96;
    for (let i = 0; i < visibleLinks.length; i++) {
      const el = itemRefs.current[i];
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (clientX >= r.left && clientX <= r.right) {
        matched = i;
        targetW = Math.max(76, r.width + 16);
        break;
      }
    }
    if (matched === -1) {
      matched = clientX < rect.left ? 0 : visibleLinks.length - 1;
    }
    const clampedLeft = Math.max(
      0,
      Math.min(rect.width - targetW, clientX - rect.left - targetW / 2)
    );
    lensAnimRef.current.targetX = clampedLeft;
    if (immediate) {
      lensAnimRef.current.currentX = clampedLeft;
      setLensWidth(targetW);
      setLensLeft(clampedLeft);
      if (lensRef.current) {
        lensRef.current.style.transform = `translate3d(${clampedLeft}px, 0, 0) scale(1.04)`;
      }
    } else {
      setLensWidth(targetW);
      if (!lensAnimRef.current.rafId) {
        lensAnimRef.current.rafId = requestAnimationFrame(stepLensSmooth);
      }
    }
    setHoverIndex(matched);
    return matched;
  };

  const startGlassDrag = (clientX: number, pointerId: number) => {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    dragStateRef.current.active = true;
    dragStateRef.current.suppressClick = true;
    setIsDragging(true);
    updateLensFromClientX(clientX, true);
    try {
      listRef.current?.setPointerCapture(pointerId);
    } catch {
      // Ignore if pointer capture is unavailable
    }
  };

  const handleListPointerDown = (event: React.PointerEvent<HTMLUListElement>) => {
    if (event.button !== 0) return;
    dragStateRef.current = {
      active: false,
      pointerId: event.pointerId,
      startX: event.clientX,
      suppressClick: false,
    };
    if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    const { clientX, pointerId } = event;
    holdTimerRef.current = setTimeout(() => {
      startGlassDrag(clientX, pointerId);
    }, 110);
  };

  const handleListPointerMove = (event: React.PointerEvent<HTMLUListElement>) => {
    if (dragStateRef.current.pointerId !== event.pointerId) return;
    if (!dragStateRef.current.active) {
      if (Math.abs(event.clientX - dragStateRef.current.startX) >= 6) {
        startGlassDrag(event.clientX, event.pointerId);
      }
      return;
    }
    updateLensFromClientX(event.clientX);
  };

  const handleListPointerEnd = (event: React.PointerEvent<HTMLUListElement>) => {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (!dragStateRef.current.active) {
      dragStateRef.current.pointerId = -1;
      return;
    }
    if (lensAnimRef.current.rafId) {
      cancelAnimationFrame(lensAnimRef.current.rafId);
      lensAnimRef.current.rafId = 0;
    }
    const targetIndex = updateLensFromClientX(event.clientX, true);
    dragStateRef.current.active = false;
    dragStateRef.current.pointerId = -1;
    setIsDragging(false);
    setHoverIndex(-1);
    try {
      if (listRef.current?.hasPointerCapture(event.pointerId)) {
        listRef.current.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore
    }
    if (targetIndex >= 0 && targetIndex < visibleLinks.length) {
      router.push(localizedHref(visibleLinks[targetIndex].href));
    }
  };

  const glassStateClass = scrolled
    ? "py-1.5 sm:py-2"
    : "py-2 sm:py-2.5 lg:py-3";

  const glassBaseClass =
    "navbar-glass liquid-glass-dock pointer-events-auto flex items-center overflow-hidden rounded-[72px] transition-[transform,padding] duration-300 hover:-translate-y-0.5";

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

          <ul
            ref={listRef}
            onPointerDown={handleListPointerDown}
            onPointerMove={handleListPointerMove}
            onPointerUp={handleListPointerEnd}
            onPointerCancel={handleListPointerEnd}
            onClickCapture={(event) => {
              if (dragStateRef.current.suppressClick) {
                event.preventDefault();
                event.stopPropagation();
                dragStateRef.current.suppressClick = false;
              }
            }}
            style={{ touchAction: isDragging ? "none" : "pan-y" }}
            className="relative mx-auto flex min-w-0 select-none items-center gap-2 overflow-visible whitespace-nowrap py-1.5 lg:gap-3 xl:gap-5"
          >
            {isDragging && (
              <div
                ref={lensRef}
                aria-hidden="true"
                className="liquid-glass-tab liquid-glass-tab-lifted pointer-events-none absolute inset-y-0 left-0 z-20 rounded-full will-change-transform"
                style={{
                  width: `${lensWidth}px`,
                  transform: `translate3d(${lensLeft}px, 0, 0) scale(1.04)`,
                }}
              />
            )}
            {visibleLinks.map((link, index) => {
              const isActive = activeIndex === index;
              const isHovered = isDragging && hoverIndex === index;
              return (
                <li
                  key={link.href}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  className="relative z-10 shrink-0"
                >
                  <Link
                    href={localizedHref(link.href)}
                    prefetch
                    draggable={false}
                    className={`block whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-semibold leading-none text-white transition-all duration-200 sm:text-[14px] md:text-[15px] lg:text-[17px] xl:text-[19px] ${
                      isActive && !isDragging
                        ? "liquid-glass-tab"
                        : "hover:opacity-85"
                    } ${isHovered ? "scale-105 drop-shadow-[0_0_10px_rgba(255,255,255,0.9)]" : ""}`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div
          dir="ltr"
          className={`${glassBaseClass} shrink-0 gap-2 px-2.5 sm:px-3 lg:gap-2.5 lg:px-4 ${glassStateClass}`}
        >
          <LanguageToggle />
          <Link
            href={localizedHref("/contact")}
            prefetch
            className="glass-pill flex h-[30px] w-[85px] shrink-0 items-center justify-center whitespace-nowrap rounded-full text-[12px] font-bold leading-none text-white sm:h-[32px] sm:w-[95px] sm:text-[13px] md:h-[36px] md:w-[105px] md:text-[14px] lg:h-[40px] lg:w-[120px] lg:text-[16px]"
          >
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
}
