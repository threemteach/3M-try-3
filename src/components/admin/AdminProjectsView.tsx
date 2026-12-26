"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  FolderOpen,
  LayoutGrid,
  List,
  Pencil,
  Plus,
  Search,
} from "lucide-react";
import type { Project } from "@/lib/projects";
import DeleteProjectButton from "@/components/admin/DeleteProjectButton";

type StatusFilter = "all" | "published" | "drafts";
type ViewMode = "grid" | "list";

export default function AdminProjectsView({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [view, setView] = useState<ViewMode>("grid");

  const publishedCount = useMemo(
    () => projects.filter((project) => project.isPublished).length,
    [projects]
  );
  const draftCount = projects.length - publishedCount;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      if (status === "published" && !project.isPublished) return false;
      if (status === "drafts" && project.isPublished) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        (project.client ?? "").toLowerCase().includes(q) ||
        project.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [projects, query, status]);

  if (projects.length === 0) {
    return (
      <div className="mt-6 rounded-3xl border border-dashed border-[#302451]/20 bg-white px-6 py-16 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f3effb] text-[#302451]">
          <FolderOpen size={24} />
        </div>
        <p className="mt-4 text-lg font-bold text-[#1f1b2d]">No projects yet</p>
        <p className="mx-auto mt-1.5 max-w-md text-sm text-[#6b6578]">
          Create your first project to populate the homepage showcase and portfolio grid.
        </p>
        <Link
          href="/admin/projects/new"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#302451] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#41326c]"
        >
          <Plus size={16} /> Create first project
        </Link>
      </div>
    );
  }

  return (
    <section className="mt-6 space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#e4e0ee] bg-white p-3.5 shadow-[0_6px_24px_-12px_rgba(31,27,45,0.08)] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ["all", "All", projects.length],
              ["published", "Published", publishedCount],
              ["drafts", "Drafts", draftCount],
            ] as const
          ).map(([key, label, count]) => {
            const active = status === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setStatus(key)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  active
                    ? "bg-[#302451] text-white shadow-sm"
                    : "bg-[#f6f4fb] text-[#5e586d] hover:bg-[#ece7f6] hover:text-[#302451]"
                }`}
              >
                <span>{label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                    active ? "bg-white/20 text-white" : "bg-white text-[#302451]/70"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:w-64">
            <Search
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8a8499]"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search title, client, tag…"
              className="h-9 w-full rounded-xl border border-[#e4e0ee] bg-[#faf9fc] pl-9 pr-3 text-xs font-medium text-[#1f1b2d] outline-none transition placeholder:text-[#8a8499] focus:border-[#302451]/40 focus:bg-white focus:ring-2 focus:ring-[#302451]/10"
            />
          </div>

          <div
            role="group"
            aria-label="View mode"
            className="flex items-center rounded-xl border border-[#e4e0ee] bg-[#faf9fc] p-0.5"
          >
            <button
              type="button"
              onClick={() => setView("grid")}
              aria-label="Grid view"
              aria-pressed={view === "grid"}
              className={`flex h-8 w-8 items-center justify-center rounded-lg transition ${
                view === "grid"
                  ? "bg-white text-[#302451] shadow-xs"
                  : "text-[#8a8499] hover:text-[#302451]"
              }`}
            >
              <LayoutGrid size={15} />
            </button>
            <button
              type="button"
              onClick={() => setView("list")}
              aria-label="List view"
              aria-pressed={view === "list"}
              className={`flex h-8 w-8 items-center justify-center rounded-lg transition ${
                view === "list"
                  ? "bg-white text-[#302451] shadow-xs"
                  : "text-[#8a8499] hover:text-[#302451]"
              }`}
            >
              <List size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Empty Search Result */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#e4e0ee] bg-white px-6 py-12 text-center">
          <p className="text-sm font-bold text-[#1f1b2d]">No matching projects</p>
          <p className="mt-1 text-xs text-[#6b6578]">
            Try clearing your search or switching the status filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setStatus("all");
            }}
            className="mt-4 rounded-xl bg-[#f3effb] px-4 py-2 text-xs font-bold text-[#302451] hover:bg-[#e8e1f7]"
          >
            Reset filters
          </button>
        </div>
      ) : view === "grid" ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#e4e0ee] bg-white shadow-[0_8px_28px_-14px_rgba(31,27,45,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c9bedf] hover:shadow-[0_16px_38px_-14px_rgba(48,36,81,0.18)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#ede9f5]">
                {project.image && (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                )}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/35 to-transparent" />
                <span
                  className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold shadow-sm backdrop-blur-md ${
                    project.isPublished
                      ? "bg-emerald-500/95 text-white"
                      : "bg-amber-100/95 text-amber-900"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      project.isPublished ? "bg-white" : "bg-amber-600"
                    }`}
                  />
                  {project.isPublished ? "Published" : "Draft"}
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-[#1f1b2d]/80 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-md">
                  #{project.displayOrder}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-[10px] font-bold uppercase tracking-[0.12em] text-[#6d59a3]">
                    {project.category}
                  </span>
                  {project.client && (
                    <span className="truncate text-[11px] font-medium text-[#7c768a]">
                      {project.client}
                    </span>
                  )}
                </div>

                <h2 className="mt-1.5 truncate text-lg font-bold text-[#1f1b2d]">
                  {project.title}
                </h2>
                <p className="mt-1.5 line-clamp-2 min-h-[2.6em] text-xs leading-5 text-[#625b70]">
                  {project.description}
                </p>

                {project.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-[#f5f3fa] px-2 py-0.5 text-[10px] font-semibold text-[#4d4368]"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="rounded-lg bg-[#f5f3fa] px-2 py-0.5 text-[10px] font-semibold text-[#7c768a]">
                        +{project.tags.length - 3}
                      </span>
                    )}
                  </div>
                )}

                <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#f0edf6] pt-4">
                  <span className="text-[11px] font-medium text-[#858094]">
                    {new Date(project.updatedAt).toLocaleDateString()}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} live URL`}
                        title="Open live URL"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e4e0ee] text-[#5e586d] transition hover:bg-[#f5f3fa] hover:text-[#302451]"
                      >
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                    <Link
                      href={`/admin/projects/${project.id}/edit`}
                      className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#302451] px-3.5 text-xs font-bold text-white transition hover:bg-[#41326c]"
                    >
                      <Pencil size={12} /> Edit
                    </Link>
                    <DeleteProjectButton id={project.id} title={project.title} />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#e4e0ee] bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#ece9f4] bg-[#faf9fc] text-[10px] font-bold uppercase tracking-wider text-[#7c768a]">
                  <th className="px-4 py-3">Project</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Order</th>
                  <th className="px-4 py-3">Updated</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f0edf6]">
                {filtered.map((project) => (
                  <tr key={project.id} className="relative transition hover:bg-[#faf8fd]">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative h-10 w-16 shrink-0 overflow-hidden rounded-lg bg-[#ede9f5]">
                          {project.image && (
                            <Image
                              src={project.image}
                              alt={project.title}
                              fill
                              className="object-cover"
                              sizes="64px"
                            />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-bold text-[#1f1b2d]">{project.title}</p>
                          <p className="truncate text-[11px] text-[#7c768a]">
                            /{project.slug}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-medium text-[#4d4368]">{project.category}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          project.isPublished
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-800"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            project.isPublished ? "bg-emerald-500" : "bg-amber-500"
                          }`}
                        />
                        {project.isPublished ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-semibold text-[#5e586d]">
                      #{project.displayOrder}
                    </td>
                    <td className="px-4 py-3 text-[#7c768a]">
                      {new Date(project.updatedAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          href={`/admin/projects/${project.id}/edit`}
                          className="inline-flex h-8 items-center gap-1 rounded-full bg-[#302451] px-3 text-xs font-bold text-white hover:bg-[#41326c]"
                        >
                          <Pencil size={12} /> Edit
                        </Link>
                        <DeleteProjectButton id={project.id} title={project.title} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
