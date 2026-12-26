"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LanguageToggle } from "@/components/LanguageProvider";

export default function MobileHeader() {
  const pathname = usePathname();
  const prefix = pathname === "/ar" || pathname.startsWith("/ar/") ? "/ar" : "";

  return (
    <header
      dir="ltr"
      className="absolute inset-x-0 top-0 z-[1100] flex h-[58px] items-center px-5 sm:hidden"
    >
      <div dir="ltr" className="mx-auto grid w-full max-w-[520px] grid-cols-[1fr_auto_1fr] items-center gap-2">
        <div dir="ltr" className="justify-self-start">
          <LanguageToggle compact />
        </div>

        <Link href={prefix || "/"} prefetch aria-label="3M tech home" className="justify-self-center shrink-0">
          <Image
            src="/3m_logo.png"
            alt="3M Logo"
            width={413}
            height={219}
            className="h-[32px] w-auto object-contain"
            priority
          />
        </Link>

        <Link
          href={`${prefix}/contact`}
          prefetch
          className="justify-self-end flex h-[32px] w-[94px] shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-white px-2 text-[11px] font-bold text-[#302451] shadow-md"
        >
          Contact
        </Link>
      </div>
    </header>
  );
}
