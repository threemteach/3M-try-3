"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CreditCard, Eye, FolderKanban, LayoutTemplate } from "lucide-react";

const links = [
  { href: "/admin", label: "Projects", icon: FolderKanban },
  { href: "/admin/catalog?type=plans", label: "Plans", icon: CreditCard },
  { href: "/admin/catalog?type=templates", label: "Templates", icon: LayoutTemplate },
  { href: "/admin/visibility", label: "Page visibility", icon: Eye },
];

export default function AdminNavigation() {
  const pathname = usePathname();
  const router = useRouter();
  const [type, setType] = useState("plans");

  useEffect(() => {
    links.forEach((link) => router.prefetch(link.href));
  }, [router]);

  useEffect(() => {
    setType(new URLSearchParams(window.location.search).get("type") || "plans");
  }, [pathname]);

  return (
    <nav aria-label="Content management" className="flex gap-1.5 overflow-x-auto px-2 lg:flex-col lg:px-3">
      {links.map(({ href, label, icon: Icon }) => {
        const active =
          href === "/admin"
            ? pathname === "/admin" || pathname.startsWith("/admin/projects")
            : href.startsWith("/admin/catalog")
              ? pathname === "/admin/catalog" && href.endsWith(type)
              : pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`group relative inline-flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13px] font-semibold transition-all duration-150 lg:flex-none ${
              active
                ? "bg-[#302451] text-white shadow-[0_8px_20px_-6px_rgba(48,36,81,0.45)]"
                : "text-[#5c5866] hover:bg-[#f2eff8] hover:text-[#302451]"
            }`}
          >
            <Icon
              size={17}
              className={active ? "text-[#d8caff]" : "text-[#858094] transition-colors group-hover:text-[#302451]"}
            />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
