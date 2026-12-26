import Image from "next/image";
import Link from "next/link";
import { logoutAction } from "@/app/login/actions";
import AdminNavigation from "./AdminNavigation";
import { ExternalLink, LogOut, Plus, ShieldCheck } from "lucide-react";

export default function AdminShell({
  email,
  children,
}: {
  email: string;
  children: React.ReactNode;
}) {
  const initial = (email?.[0] ?? "A").toUpperCase();

  return (
    <div dir="ltr" className="admin-workspace min-h-screen bg-[#f4f3f8] text-[#1f1b2d] lg:pl-[256px]">
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-[256px] flex-col border-r border-[#e4e0ee] bg-white lg:flex">
        <Link href="/admin" className="flex h-[72px] items-center gap-3 border-b border-[#ece9f4] px-6">
          <Image src="/logo-mark-dark.svg" alt="3M tech" width={413} height={219} className="h-8 w-auto" />
          <div className="leading-tight">
            <span className="block text-sm font-bold text-[#302451]">3M Studio</span>
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#858094]">
              Admin Panel
            </span>
          </div>
        </Link>

        <p className="px-6 pb-2.5 pt-6 text-[10px] font-bold uppercase tracking-[0.14em] text-[#858094]">
          Manage content
        </p>
        <AdminNavigation />

        <div className="mt-auto border-t border-[#ece9f4] p-4">
          <div className="flex items-center gap-3 rounded-2xl bg-[#f7f5fb] p-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#302451] text-xs font-bold text-white">
              {initial}
            </span>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1 text-xs font-bold text-[#302451]">
                Administrator
                <ShieldCheck size={12} className="text-emerald-600" />
              </p>
              <p className="truncate text-[11px] text-[#706a7d]" title={email}>
                {email}
              </p>
            </div>
          </div>
        </div>
      </aside>

      <header className="sticky top-0 z-40 border-b border-[#e4e0ee] bg-white/85 px-4 py-3.5 backdrop-blur-xl sm:px-7">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            <Link href="/admin" aria-label="Admin dashboard" className="lg:hidden">
              <Image src="/logo-mark-dark.svg" alt="3M tech" width={413} height={219} className="h-8 w-auto" />
            </Link>
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-[#1f1b2d]">Content Management</p>
              <p className="text-[11px] font-medium text-[#7c768a]">3M tech · Studio Workspace</p>
            </div>
          </div>
          <nav className="flex items-center gap-2">
            <Link
              href="/admin/projects/new"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#302451] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#41326c]"
            >
              <Plus size={14} /> New project
            </Link>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#ded9ea] bg-white px-3.5 py-2 text-xs font-semibold text-[#302451] transition hover:bg-[#f6f4fb]"
            >
              <ExternalLink size={14} /> View website
            </Link>
            <form action={logoutAction}>
              <button className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#6b6578] transition hover:bg-[#f2eff8] hover:text-[#302451]">
                <LogOut size={14} /> Sign out
              </button>
            </form>
          </nav>
        </div>
      </header>

      <div className="border-b border-[#e4e0ee] bg-white py-2 lg:hidden">
        <AdminNavigation />
      </div>

      <main className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-7 sm:py-9">
        {children}
      </main>
    </div>
  );
}
