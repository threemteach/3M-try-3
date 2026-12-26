import Link from "next/link";
import { ArrowRight, CheckCircle2, CreditCard, FileEdit, FolderKanban, LayoutTemplate, Plus } from "lucide-react";
import { getAllProjectsForAdmin } from "@/lib/projects";
import { requireAdmin } from "@/lib/auth";
import AdminProjectsView from "@/components/admin/AdminProjectsView";

export default async function AdminDashboard() {
  const projectsPromise = getAllProjectsForAdmin();
  const { supabase } = await requireAdmin();
  const [projects, { data: catalog, error: catalogError }] = await Promise.all([
    projectsPromise,
    supabase.from("catalog_items").select("kind,is_published"),
  ]);
  const published = projects.filter((project) => project.isPublished).length;
  const drafts = projects.length - published;
  const plansRows = (catalog ?? []).filter((item) => item.kind === "plans");
  const templateRows = (catalog ?? []).filter((item) => item.kind === "templates");

  return (
    <>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6d59a3]">
            Studio Overview
          </p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#1f1b2d] sm:text-3xl">
            Projects &amp; Catalog
          </h1>
          <p className="mt-1 text-sm text-[#6b6578]">
            Create, publish, reorder, and manage every project and catalog item shown on the site.
          </p>
        </div>
        <Link
          href="/admin/projects/new"
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#302451] px-5 text-sm font-bold text-white shadow-[0_12px_28px_-8px_rgba(48,36,81,0.45)] transition hover:-translate-y-0.5 hover:bg-[#41326c]"
        >
          <Plus size={17} /> New project
        </Link>
      </div>

      {/* Executive KPI Cards */}
      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-[#e4e0ee] bg-white p-5 shadow-[0_6px_22px_-12px_rgba(31,27,45,0.1)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#6b6578]">Total Projects</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f3effb] text-[#302451]">
              <FolderKanban size={17} />
            </span>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-[#1f1b2d]">{projects.length}</p>
          <p className="mt-1 text-xs font-medium text-[#7c768a]">
            {published} live · {drafts} {drafts === 1 ? "draft" : "drafts"}
          </p>
        </div>

        <div className="rounded-2xl border border-[#e4e0ee] bg-white p-5 shadow-[0_6px_22px_-12px_rgba(31,27,45,0.1)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#6b6578]">Published</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 size={17} />
            </span>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-[#1f1b2d]">{published}</p>
          <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-emerald-700">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-emerald-100">
              <FileEdit size={10} />
            </span>
            {drafts} awaiting publish
          </p>
        </div>

        <Link
          href="/admin/catalog?type=plans"
          className="group rounded-2xl border border-[#e4e0ee] bg-white p-5 shadow-[0_6px_22px_-12px_rgba(31,27,45,0.1)] transition hover:border-[#b7a8db]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#6b6578]">Subscription Plans</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f3effb] text-[#302451]">
              <CreditCard size={17} />
            </span>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-[#1f1b2d]">
            {catalogError ? "—" : plansRows.length}
          </p>
          <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#6d59a3] group-hover:underline">
            {catalogError
              ? "Open setup"
              : `${plansRows.filter((item) => item.is_published).length} published`}
            <ArrowRight size={12} />
          </p>
        </Link>

        <Link
          href="/admin/catalog?type=templates"
          className="group rounded-2xl border border-[#e4e0ee] bg-white p-5 shadow-[0_6px_22px_-12px_rgba(31,27,45,0.1)] transition hover:border-[#b7a8db]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#6b6578]">Ready-Made Templates</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f3effb] text-[#302451]">
              <LayoutTemplate size={17} />
            </span>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-[#1f1b2d]">
            {catalogError ? "—" : templateRows.length}
          </p>
          <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#6d59a3] group-hover:underline">
            {catalogError
              ? "Open setup"
              : `${templateRows.filter((item) => item.is_published).length} published`}
            <ArrowRight size={12} />
          </p>
        </Link>
      </div>

      <AdminProjectsView projects={projects} />
    </>
  );
}
