export const SITE_URL = "https://www.3mtechs.com";
export const SITE_NAME = "3M tech";
export const SITE_DESCRIPTION =
  "3M tech is a software and digital product studio building websites, UI/UX experiences, e-commerce stores, custom digital solutions, and educational platforms for businesses in Egypt and the Gulf.";
export const SITE_SHORT_DESCRIPTION =
  "Web development, UI/UX, e-commerce, digital solutions, and educational platforms for businesses in Egypt and the Gulf.";
export const SITE_PHONE = "+201092231472";
export const SITE_PHONE_LOCAL = "01092231472";
export const SITE_PHONE_DISPLAY = "+20 10 9223 1472";

export function getDefaultWhatsAppMessage(isArabic: boolean) {
  return isArabic
    ? "مرحبًا 3M tech، أريد الاستفسار عن خدماتكم ومناقشة مشروع جديد."
    : "Hello 3M tech, I'd like to inquire about your services and discuss a new project.";
}

export function getWhatsAppUrl(message?: string) {
  const base = `https://wa.me/${SITE_PHONE.replace(/\D/g, "")}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function getTelUrl() {
  return `tel:${SITE_PHONE}`;
}
export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61590725834401";
export const INSTAGRAM_URL = "https://www.instagram.com/3mtechs/";
export const TIKTOK_URL = "https://www.tiktok.com/@3mtechs";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Our Work" },
  { href: "/about", label: "About Us" },
  { href: "/plans", label: "Plans" },
  { href: "/templates", label: "Templates" },
] as const;
