import Image from "next/image";
import Link from "next/link";
import {
  FACEBOOK_URL,
  INSTAGRAM_URL,
  SITE_PHONE,
  TIKTOK_URL,
} from "@/lib/constants";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  socialIconButtonClass,
} from "@/components/SocialIcons";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Our Work" },
  { href: "/about", label: "About" },
  { href: "/plans", label: "Subscription Plans" },
  { href: "/templates", label: "Ready-made Templates" },
  { href: "/#process", label: "Process" },
];
export default function Footer({ visibility }: { visibility: { plans: boolean; templates: boolean } }) {
  const currentYear = new Date().getFullYear();
  const visibleLinks = quickLinks.filter(({ href }) =>
    (href !== "/plans" || visibility.plans) && (href !== "/templates" || visibility.templates)
  );

  const heading = "mb-3 w-fit border-b border-white/50 pb-1 text-base font-semibold text-white";
  return (
    <footer className="overflow-hidden bg-[#302451] pt-12 text-[#e4deec] sm:pt-20">
      <div className="mx-auto w-[90%] max-w-[1180px]">
        <a href="#" aria-label="Scroll back to the top" className="mx-auto mb-12 block w-32 sm:w-48">
          <Image src="/logo-wordmark-white.svg" width={413} height={337} alt="3M Techs" className="h-auto w-full" />
        </a>
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 text-start sm:grid-cols-[1.5fr_.8fr_1fr] sm:gap-8">
          <div>
            <h2 className={heading}>Follow on</h2>
            <nav aria-label="Social media" className="mt-3 flex items-center gap-5 sm:mt-4">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className={socialIconButtonClass}
          >
            <InstagramIcon />
          </a>
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className={socialIconButtonClass}
          >
            <FacebookIcon />
          </a>
          <a
            href={TIKTOK_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="TikTok"
            className={socialIconButtonClass}
          >
            <TikTokIcon />
          </a>
        </nav>
          </div>
          <div>
            <h2 className={heading}>Quick Links</h2>
            <ul className="space-y-1.5">{visibleLinks.map(link => <li key={link.href}><Link href={link.href} className="hover:underline">{link.label}</Link></li>)}</ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <h2 className={heading}>Contact</h2>
            <address className="flex flex-col items-start gap-2 not-italic">
              <a href="mailto:info.3mtechs@gmail.com" dir="ltr" className="break-all hover:underline">info.3mtechs@gmail.com</a>
              <a href={`https://wa.me/${SITE_PHONE.replace(/\D/g, "")}`} dir="ltr" className="hover:underline">+20 10 6188 43 70</a>
            </address>
          </div>
        </div>
        <div className="mt-9 flex flex-wrap items-baseline justify-between gap-3 pb-5 text-sm">
          <p>© {currentYear} 3M tech · All rights reserved</p>
          <div className="flex gap-6"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div>
        </div>
      </div>
      <Image src="/footer-signature.svg" width={794} height={139} alt="" className="block h-auto w-full opacity-60" />
      <div aria-hidden="true" className="h-[calc(5rem+env(safe-area-inset-bottom))] sm:hidden" />
    </footer>
  );
}
