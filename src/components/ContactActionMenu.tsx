"use client";

import { useEffect, type RefObject } from "react";
import { Phone } from "lucide-react";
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
      className={`w-64 rounded-2xl border border-[#302451]/14 bg-white/95 p-2 text-[#302451] shadow-[0_18px_40px_rgba(24,16,48,0.24)] backdrop-blur-xl ${className}`}
    >
      <p className="px-3 py-1.5 text-[11px] font-bold text-[#302451]/60">
        {isArabic ? "اختر طريقة التواصل" : "Choose how to reach us"}
      </p>

      <a
        href={getTelUrl()}
        onClick={onClose}
        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-start transition-colors hover:bg-[#f0edf5]"
      >
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ece7f5] text-[#302451]"
        >
          <Phone size={17} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-bold leading-5 text-[#302451]">
            {isArabic ? "اتصال هاتفي" : "Call us"}
          </span>
          <span dir="ltr" className="block text-xs text-[#5d5370]">
            {SITE_PHONE_LOCAL}
          </span>
        </span>
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClose}
        className="mt-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-start transition-colors hover:bg-[#eaf9f0]"
      >
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25D366]/15 text-[#14883e]"
        >
          <WhatsAppIcon className="h-[18px] w-[18px]" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-bold leading-5 text-[#302451]">
            {isArabic ? "إرسال رسالة واتساب" : "Send WhatsApp message"}
          </span>
          <span className="block text-[11px] text-[#5d5370]">
            {isArabic ? "بدء محادثة برسالة جاهزة" : "Pre-filled message ready"}
          </span>
        </span>
      </a>
    </div>
  );
}
