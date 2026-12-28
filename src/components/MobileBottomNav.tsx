"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, CreditCard, Ellipsis, LayoutTemplate, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { WhatsAppIcon } from "@/components/SocialIcons";
import ContactActionMenu from "@/components/ContactActionMenu";
import { usePageVisibility } from "./PageVisibilityProvider";

type NavItem = {
  href: string;
  label: string;
  labelAr: string;
  icon: (active: boolean) => ReactNode;
};

const navItems: NavItem[] = [
  {
    href: "/",
    label: "Home",
    labelAr: "الرئيسية",
    icon: (active) =>
      active ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M11.3 2.8a1.2 1.2 0 0 1 1.4 0l8 6.1A1.2 1.2 0 0 1 21 9.8V20a2 2 0 0 1-2 2h-4.5a1 1 0 0 1-1-1v-5.5h-3V21a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V9.8a1.2 1.2 0 0 1 .3-.9l8-6.1Z" />
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 10.5 12 3l9 7.5V20a1.5 1.5 0 0 1-1.5 1.5h-5v-6h-5v6h-5A1.5 1.5 0 0 1 3 20v-9.5Z" />
        </svg>
      ),
  },
  {
    href: "/projects",
    label: "Portfolio",
    labelAr: "الأعمال",
    icon: (active) =>
      active ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M9 3a2 2 0 0 0-2 2v1H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3V5a2 2 0 0 0-2-2H9Zm0 3V5h6v1H9Z" />
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2.5" y="7" width="19" height="14" rx="2.5" />
          <path d="M8.5 7V5a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 15.5 5v2" />
        </svg>
      ),
  },
  {
    href: "/about",
    label: "About",
    labelAr: "من نحن",
    icon: (active) =>
      active ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="9.5" cy="7.5" r="3.5" />
          <path d="M2.5 19.5c0-3.2 3.1-5.5 7-5.5s7 2.3 7 5.5a1 1 0 0 1-1 1h-12a1 1 0 0 1-1-1Z" />
          <circle cx="17.2" cy="8.5" r="2.5" />
          <path d="M16.5 14.3c2.8.4 5 2.2 5 4.9a1 1 0 0 1-1 1h-2.5a6.3 6.3 0 0 0-1.5-5.9Z" />
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="9.5" cy="7.5" r="3.5" />
          <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
          <circle cx="17.2" cy="8.5" r="2.3" />
          <path d="M17.2 14.5a4.8 4.8 0 0 1 4.3 4.8" />
        </svg>
      ),
  },
  {
    href: "/workflow",
    label: "Process",
    labelAr: "العمل",
    icon: (active) =>
      active ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <rect x="8.5" y="2.5" width="7" height="5" rx="1.5" />
          <rect x="2.5" y="16.5" width="7" height="5" rx="1.5" />
          <rect x="14.5" y="16.5" width="7" height="5" rx="1.5" />
          <path d="M11 7.5h2v3.5h5a1 1 0 0 1 1 1v4.5h-2V13H7v3.5H5V12a1 1 0 0 1 1-1h5V7.5Z" />
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="9" y="3" width="6" height="4.5" rx="1.2" />
          <rect x="3" y="16.5" width="6" height="4.5" rx="1.2" />
          <rect x="15" y="16.5" width="6" height="4.5" rx="1.2" />
          <path d="M12 7.5V12m-6 4.5V12h12v4.5" />
        </svg>
      ),
  },
];

export default function MobileBottomNav() {
  const visibility = usePageVisibility();
  const { isArabic } = useLanguage();
  const hasMore = visibility.plans || visibility.templates;
  const pathname = usePathname();
  const router = useRouter();
  const prefix = pathname === "/ar" || pathname.startsWith("/ar/") ? "/ar" : "";
  const pathWithoutLocale = prefix ? pathname.replace(/^\/ar(?=\/|$)/, "") || "/" : pathname;
  const [activeIndex, setActiveIndex] = useState(0);
  const [moreOpen, setMoreOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [lensLeft, setLensLeft] = useState(0);
  const [lensWidth, setLensWidth] = useState(84);
  const [hoverIndex, setHoverIndex] = useState(-1);
  const contactAreaRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLElement | null)[]>([]);
  const lensRef = useRef<HTMLDivElement>(null);
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lensAnimRef = useRef<{
    rafId: number;
    currentX: number;
    targetX: number;
    width: number;
  }>({ rafId: 0, currentX: 0, targetX: 0, width: 84 });
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    suppressClick: boolean;
  }>({ active: false, pointerId: -1, startX: 0, suppressClick: false });

  const contactLabel = isArabic
    ? "تواصل مع 3M tech"
    : "Contact 3M tech";

  useEffect(() => {
    const idx = navItems.findIndex((item) => {
      if (item.href === "/") return pathWithoutLocale === "/";
      return pathWithoutLocale.startsWith(item.href);
    });
    if (idx !== -1) {
      setActiveIndex(idx);
    } else if (
      hasMore &&
      (pathWithoutLocale.startsWith("/plans") || pathWithoutLocale.startsWith("/templates"))
    ) {
      setActiveIndex(4);
    } else {
      setActiveIndex(-1);
    }
    setMoreOpen(false);
    setContactOpen(false);
  }, [pathWithoutLocale, hasMore]);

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
    const dock = dockRef.current;
    if (!dock) return -1;
    const rect = dock.getBoundingClientRect();
    const totalTabs = navItems.length + (hasMore ? 1 : 0);
    let matched = -1;
    for (let i = 0; i < totalTabs; i++) {
      const el = tabRefs.current[i];
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (clientX >= r.left && clientX <= r.right) {
        matched = i;
        break;
      }
    }
    if (matched === -1) {
      matched = clientX < rect.left ? 0 : totalTabs - 1;
    }
    const fixedWidth = 84;
    const clampedLeft = Math.max(
      4,
      Math.min(rect.width - fixedWidth - 4, clientX - rect.left - fixedWidth / 2),
    );
    lensAnimRef.current.width = fixedWidth;
    lensAnimRef.current.targetX = clampedLeft;
    if (immediate) {
      lensAnimRef.current.currentX = clampedLeft;
      setLensWidth(fixedWidth);
      setLensLeft(clampedLeft);
      if (lensRef.current) {
        lensRef.current.style.transform = `translate3d(${clampedLeft}px, 0, 0) scale(1.04)`;
      }
    } else if (!lensAnimRef.current.rafId) {
      lensAnimRef.current.rafId = requestAnimationFrame(stepLensSmooth);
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
      dockRef.current?.setPointerCapture(pointerId);
    } catch {
      // Ignore if pointer capture is unavailable
    }
  };

  const handleDockPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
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

  const handleDockPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragStateRef.current.pointerId !== event.pointerId) return;
    if (!dragStateRef.current.active) {
      if (Math.abs(event.clientX - dragStateRef.current.startX) >= 6) {
        startGlassDrag(event.clientX, event.pointerId);
      }
      return;
    }
    updateLensFromClientX(event.clientX);
  };

  const handleDockPointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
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
      if (dockRef.current?.hasPointerCapture(event.pointerId)) {
        dockRef.current.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore
    }

    if (targetIndex >= 0 && targetIndex < navItems.length) {
      const targetItem = navItems[targetIndex];
      const href = targetItem.href === "/" ? prefix || "/" : `${prefix}${targetItem.href}`;
      setActiveIndex(targetIndex);
      setMoreOpen(false);
      router.push(href);
    } else if (hasMore && targetIndex === navItems.length) {
      setContactOpen(false);
      setMoreOpen(true);
    }
  };

  return (
    <nav
      dir="ltr"
      className="fixed inset-x-0 bottom-0 z-[1000] px-3 pb-[max(12px,env(safe-area-inset-bottom))] sm:hidden"
      aria-label={isArabic ? "التنقل الرئيسي للموبايل" : "Mobile navigation"}
    >
      <div className="relative mx-auto flex max-w-[392px] items-center gap-2.5">
        {hasMore && moreOpen && (
          <>
            <button
              type="button"
              aria-label={isArabic ? "إغلاق قائمة المزيد" : "Close more navigation"}
              className="fixed inset-0 z-[3] cursor-default"
              onClick={() => setMoreOpen(false)}
            />
            <div
              id="mobile-more-links"
              dir={isArabic ? "rtl" : "ltr"}
              className="liquid-glass-dock absolute bottom-[70px] right-[66px] z-[4] w-60 rounded-[24px] p-2.5 text-white"
              onKeyDown={(event) => {
                if (event.key === "Escape") setMoreOpen(false);
              }}
            >
              <div className="mb-2 flex items-center justify-between px-2.5 pt-1">
                <p className="text-[11px] font-bold tracking-wide text-white/75">
                  {isArabic ? "صفحات إضافية" : "More pages"}
                </p>
                <button
                  type="button"
                  onClick={() => setMoreOpen(false)}
                  aria-label={isArabic ? "إغلاق" : "Close"}
                  className="flex h-6 w-6 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X size={14} />
                </button>
              </div>
              <div className="flex flex-col gap-1.5">
                {visibility.plans && (
                  <Link
                    href={`${prefix}/plans`}
                    onClick={() => setMoreOpen(false)}
                    className="group flex items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.06] px-3 py-2.5 text-sm font-bold text-white transition-all hover:border-white/25 hover:bg-white/[0.14]"
                  >
                    <span className="glass-pill flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white">
                      <CreditCard size={15} />
                    </span>
                    <span className="flex-1">{isArabic ? "الخطط" : "Plans"}</span>
                    <ArrowUpRight size={15} className="rtl-arrow text-white/50 group-hover:text-white" />
                  </Link>
                )}
                {visibility.templates && (
                  <Link
                    href={`${prefix}/templates`}
                    onClick={() => setMoreOpen(false)}
                    className="group flex items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.06] px-3 py-2.5 text-sm font-bold text-white transition-all hover:border-white/25 hover:bg-white/[0.14]"
                  >
                    <span className="glass-pill flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white">
                      <LayoutTemplate size={15} />
                    </span>
                    <span className="flex-1">{isArabic ? "القوالب" : "Templates"}</span>
                    <ArrowUpRight size={15} className="rtl-arrow text-white/50 group-hover:text-white" />
                  </Link>
                )}
              </div>
            </div>
          </>
        )}

        <div
          ref={dockRef}
          onPointerDown={handleDockPointerDown}
          onPointerMove={handleDockPointerMove}
          onPointerUp={handleDockPointerEnd}
          onPointerCancel={handleDockPointerEnd}
          onClickCapture={(event) => {
            if (dragStateRef.current.suppressClick) {
              event.preventDefault();
              event.stopPropagation();
              dragStateRef.current.suppressClick = false;
            }
          }}
          style={{ touchAction: isDragging ? "none" : "pan-y" }}
          className="liquid-glass-dock relative flex h-[58px] min-w-0 flex-1 select-none items-center justify-between gap-1 rounded-full p-1.5"
        >
          {isDragging && (
            <div
              ref={lensRef}
              aria-hidden="true"
              className="liquid-glass-tab liquid-glass-tab-lifted pointer-events-none absolute left-0 top-1.5 z-20 h-[46px] rounded-full will-change-transform"
              style={{
                width: `${lensWidth}px`,
                transform: `translate3d(${lensLeft}px, 0, 0) scale(1.04)`,
              }}
            />
          )}
          {navItems.map((item, index) => {
            const isActive = activeIndex === index;
            const isHovered = isDragging && hoverIndex === index;
            const href = item.href === "/" ? prefix || "/" : `${prefix}${item.href}`;
            const text = isArabic ? item.labelAr : item.label;

            return (
              <Link
                key={item.href}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                href={href}
                prefetch
                draggable={false}
                aria-label={text}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setActiveIndex(index)}
                className={`relative z-10 flex h-full min-w-0 items-center justify-center rounded-full transition-all duration-200 ${
                  isActive
                    ? `${isDragging ? "" : "liquid-glass-tab "}shrink-0 gap-1.5 px-3 text-white`
                    : "flex-1 text-white/65 hover:text-white"
                } ${isHovered ? "scale-115 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.9)]" : ""}`}
              >
                <span className="flex shrink-0 items-center justify-center">
                  {item.icon(isActive || isHovered)}
                </span>
                {isActive && (
                  <span
                    dir={isArabic ? "rtl" : "ltr"}
                    className="whitespace-nowrap text-[11px] font-bold leading-none text-white"
                  >
                    {text}
                  </span>
                )}
              </Link>
            );
          })}

          {hasMore && (
            <button
              ref={(el) => {
                tabRefs.current[navItems.length] = el;
              }}
              type="button"
              aria-expanded={moreOpen}
              aria-controls={moreOpen ? "mobile-more-links" : undefined}
              aria-label={isArabic ? "المزيد" : "More"}
              onClick={() => {
                setContactOpen(false);
                setMoreOpen((current) => !current);
              }}
              className={`relative z-10 flex h-full min-w-0 items-center justify-center rounded-full transition-all duration-200 ${
                activeIndex === 4 || moreOpen
                  ? `${isDragging ? "" : "liquid-glass-tab "}shrink-0 gap-1.5 px-3.5 text-white`
                  : "flex-1 text-white/65 hover:text-white"
              } ${isDragging && hoverIndex === navItems.length ? "scale-115 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.9)]" : ""}`}
            >
              <Ellipsis size={20} strokeWidth={2.1} aria-hidden="true" />
              {(activeIndex === 4 || moreOpen) && (
                <span
                  dir={isArabic ? "rtl" : "ltr"}
                  className="whitespace-nowrap text-[11px] font-bold leading-none text-white"
                >
                  {isArabic ? "المزيد" : "More"}
                </span>
              )}
            </button>
          )}
        </div>

        <div ref={contactAreaRef} className="relative shrink-0">
          {contactOpen && (
            <ContactActionMenu
              id="mobile-contact-menu"
              isArabic={isArabic}
              containerRef={contactAreaRef}
              onClose={() => setContactOpen(false)}
              className="absolute bottom-[70px] right-0 z-[5]"
            />
          )}
          <button
            type="button"
            onClick={() => {
              setMoreOpen(false);
              setContactOpen((current) => !current);
            }}
            aria-expanded={contactOpen}
            aria-controls={contactOpen ? "mobile-contact-menu" : undefined}
            aria-label={contactLabel}
            title={contactLabel}
            className="liquid-glass-dark relative flex h-[58px] w-[58px] items-center justify-center rounded-full text-white"
          >
            <WhatsAppIcon className="h-[25px] w-[25px]" />
            <span
              aria-hidden="true"
              className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-[#25D366] ring-2 ring-white"
            />
          </button>
        </div>
      </div>
    </nav>
  );
}
