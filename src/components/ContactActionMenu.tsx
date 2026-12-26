"use client";

import { useEffect, type RefObject } from "react";
import { ArrowUpRight, Phone, X } from "lucide-react";
import {
  SITE_PHONE_LOCAL,
  getDefaultWhatsAppMessage,
  getTelUrl,
  getWhatsAppUrl,
} from "@/lib/constants";
import { WhatsAppIcon } from "@/components/SocialIcons";

export default function ContactActionMenu({
  id,
  isArabic,
  containerRef,
  onClose,
  className = "",
}: {
  id: string;
  isArabic: boolean;
  containerRef: RefObject<HTMLElement | null>;
  onClose: () => void;
  className?: string;
}) {
  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (target && !containerRef.current?.contains(target)) {
        onClose();
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [containerRef, onClose]);

  const whatsappUrl = getWhatsAppUrl(getDefaultWhatsAppMessage(isArabic));

  return (
    <div
      id={id}
      role="dialog"
      aria-label={isArabic ? "خيارات التواصل" : "Contact options"}
      dir={isArabic ? "rtl" : "ltr"}
      className={`liquid-glass-dock w-72 rounded-[26px] p-2.5 text-white ${className}`}
    >
      <div className="mb-2 flex items-center justify-between px-2.5 pt-1">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#25D366]" />
          </span>
          <p className="text-[11px] font-bold tracking-wide text-white/80">
            {isArabic ? "اختر طريقة التواصل" : "Choose how to reach us"}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={isArabic ? "إغلاق" : "Close"}
          className="flex h-6 w-6 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X size={14} />
        </button>
      </div>

      <div className="flex flex-col gap-1.5">
        <a
          href={getTelUrl()}
          onClick={onClose}
          className="group flex items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.06] px-3 py-2.5 text-start transition-all duration-200 hover:border-white/25 hover:bg-white/[0.13]"
        >
          <span
            aria-hidden="true"
            className="glass-pill flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white"
          >
            <Phone size={17} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-bold leading-5 text-white">
              {isArabic ? "اتصال هاتفي" : "Call us"}
            </span>
            <span dir="ltr" className="block text-xs font-medium text-white/70">
              {SITE_PHONE_LOCAL}
            </span>
          </span>
          <ArrowUpRight
            size={16}
            aria-hidden="true"
            className="rtl-arrow shrink-0 text-white/45 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
          />
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          className="group flex items-center gap-3 rounded-2xl border border-[#25D366]/25 bg-[#25D366]/[0.09] px-3 py-2.5 text-start transition-all duration-200 hover:border-[#25D366]/50 hover:bg-[#25D366]/[0.18]"
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#4ade80]/50 bg-[#25D366]/25 text-[#4ade80] shadow-[0_6px_18px_rgba(37,211,102,0.28)]"
          >
            <WhatsAppIcon className="h-[19px] w-[19px]" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-bold leading-5 text-white">
              {isArabic ? "إرسال رسالة واتساب" : "Send WhatsApp message"}
            </span>
            <span className="block text-[11px] font-medium text-white/70">
              {isArabic ? "بدء محادثة برسالة جاهزة" : "Pre-filled message ready"}
            </span>
          </span>
          <ArrowUpRight
            size={16}
            aria-hidden="true"
            className="rtl-arrow shrink-0 text-[#4ade80]/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4ade80]"
          />
        </a>
      </div>
    </div>
  );
}
