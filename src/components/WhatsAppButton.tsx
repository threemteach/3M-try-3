"use client";

import { SITE_PHONE } from "@/lib/constants";
import { useLanguage } from "@/components/LanguageProvider";
import { WhatsAppIcon } from "@/components/SocialIcons";

export default function WhatsAppButton() {
  const { isArabic } = useLanguage();
  const whatsappUrl = `https://wa.me/${SITE_PHONE.replace(/\D/g, "")}`;
  const label = isArabic ? "تواصل معنا" : "Chat with us";
  const accessibleLabel = isArabic
    ? "تواصل مع 3M tech عبر واتساب"
    : "Chat with 3M tech on WhatsApp";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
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
    </a>
  );
}
