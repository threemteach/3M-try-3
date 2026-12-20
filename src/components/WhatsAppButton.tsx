"use client";

import { useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { WhatsAppIcon } from "@/components/SocialIcons";
import ContactActionMenu from "@/components/ContactActionMenu";

export default function WhatsAppButton() {
  const { isArabic } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const label = isArabic ? "تواصل معنا" : "Chat with us";
  const accessibleLabel = isArabic
    ? "خيارات التواصل مع 3M tech"
    : "Contact options for 3M tech";

  return (
    <div ref={rootRef} className="whatsapp-fab-shell">
      {open && (
        <ContactActionMenu
          id="desktop-contact-menu"
          isArabic={isArabic}
          containerRef={rootRef}
          onClose={() => setOpen(false)}
          className={`absolute bottom-[calc(100%+12px)] ${isArabic ? "right-0" : "left-0"}`}
        />
      )}
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-controls={open ? "desktop-contact-menu" : undefined}
        className="whatsapp-fab group"
        aria-label={accessibleLabel}
        title={accessibleLabel}
      >
        <span className="whatsapp-fab-label" aria-hidden="true">
          {label}
        </span>
        <span className="whatsapp-fab-icon" aria-hidden="true">
          <WhatsAppIcon />
        </span>
      </button>
    </div>
  );
}
