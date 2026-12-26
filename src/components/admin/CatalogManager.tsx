"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  CreditCard,
  FileEdit,
  LayoutTemplate,
  Pencil,
  Plus,
  Save,
  Search,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import type { CatalogItem } from "@/lib/catalog";
import TemplateImageUpload from "./TemplateImageUpload";

const empty = {
  kind: "plans" as "plans" | "templates",
  title: "",
  title_ar: "",
  description: "",
  description_ar: "",
  price: 0,
  currency: "EGP",
  period: "monthly",
  features: [] as string[],
  features_ar: [] as string[],
  image_url: "",
  preview_url: "",
  category: "",
  is_published: false,
  is_featured: false,
  display_order: 0,
};

export default function CatalogManager({
  items,
  initialKind = "plans",
}: {
  items: CatalogItem[];
  initialKind?: "plans" | "templates";
}) {
  const router = useRouter();
  const [kind, setKind] = useState<"plans" | "templates">(initialKind);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [notice, setNotice] = useState("");
  const [draft, setDraft] = useState<(typeof empty & { id?: string }) | null>(null);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function send(body: object) {
    if (uploading) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/catalog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      setDraft(null);
      setNotice("Changes saved successfully.");
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to save.");
    } finally {
      setBusy(false);
    }
  }

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-[#ded9ea] bg-[#faf9fc] px-3.5 py-2.5 text-sm text-[#1f1b2d] outline-none transition focus:border-[#302451]/50 focus:bg-white focus:ring-3 focus:ring-[#302451]/10";
  const kindItems = items.filter((item) => item.kind === kind);
  const publishedCount = kindItems.filter((i) => i.is_published).length;
  const draftCount = kindItems.length - publishedCount;
  const filtered = kindItems.filter(
    (item) =>
      `${item.title} ${item.title_ar} ${item.category}`
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      (status === "all" || item.is_published === (status === "published"))
  );

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6d59a3]">
            Catalog Management
          </p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#1f1b2d] sm:text-3xl">
            Plans &amp; Templates
          </h1>
          <p className="mt-1 text-sm text-[#6b6578]">
            Manage subscription plans, pricing, Arabic copy, and ready-made website templates.
          </p>
        </div>
        <button
          type="button"
          disabled={busy}
          onClick={() => {
            setError("");
            setDraft({
              ...empty,
              kind,
              period: kind === "templates" ? "once" : "monthly",
            });
          }}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#302451] px-5 text-sm font-bold text-white shadow-[0_12px_28px_-8px_rgba(48,36,81,0.45)] transition hover:-translate-y-0.5 hover:bg-[#41326c] disabled:opacity-50"
        >
          <Plus size={16} /> Add {kind === "plans" ? "plan" : "template"}
        </button>
      </div>

      {/* KPI Summary */}
      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#e4e0ee] bg-white p-5 shadow-[0_6px_22px_-12px_rgba(31,27,45,0.1)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#6b6578]">
              Total {kind === "plans" ? "Plans" : "Templates"}
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f3effb] text-[#302451]">
              {kind === "plans" ? <CreditCard size={16} /> : <LayoutTemplate size={16} />}
            </span>
          </div>
          <p className="mt-2.5 text-3xl font-extrabold text-[#1f1b2d]">{kindItems.length}</p>
        </div>
        <div className="rounded-2xl border border-[#e4e0ee] bg-white p-5 shadow-[0_6px_22px_-12px_rgba(31,27,45,0.1)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#6b6578]">Published</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 size={16} />
            </span>
          </div>
          <p className="mt-2.5 text-3xl font-extrabold text-[#1f1b2d]">{publishedCount}</p>
        </div>
        <div className="rounded-2xl border border-[#e4e0ee] bg-white p-5 shadow-[0_6px_22px_-12px_rgba(31,27,45,0.1)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#6b6578]">Drafts</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <FileEdit size={16} />
            </span>
          </div>
          <p className="mt-2.5 text-3xl font-extrabold text-[#1f1b2d]">{draftCount}</p>
        </div>
      </div>

      {/* Type Tabs + Search Toolbar */}
      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-[#e4e0ee] bg-white p-3.5 shadow-[0_6px_24px_-12px_rgba(31,27,45,0.08)] sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Catalog type" className="flex gap-1.5">
          {(["plans", "templates"] as const).map((tab) => {
            const count = items.filter((i) => i.kind === tab).length;
            const active = kind === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setKind(tab);
                  setDraft(null);
                }}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold capitalize transition ${
                  active
                    ? "bg-[#302451] text-white shadow-sm"
                    : "bg-[#f6f4fb] text-[#5e586d] hover:bg-[#ece7f6] hover:text-[#302451]"
                }`}
              >
                <span>{tab}</span>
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

        <div className="flex flex-1 flex-wrap items-center gap-2 sm:justify-end">
          <div className="relative min-w-[200px] flex-1 sm:max-w-xs">
            <Search
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8a8499]"
            />
            <input
              type="search"
              aria-label="Search catalog"
              placeholder="Search name or category…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-9 w-full rounded-xl border border-[#e4e0ee] bg-[#faf9fc] pl-9 pr-3 text-xs font-medium text-[#1f1b2d] outline-none transition placeholder:text-[#8a8499] focus:border-[#302451]/40 focus:bg-white focus:ring-2 focus:ring-[#302451]/10"
            />
          </div>
          <select
            aria-label="Publication status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="h-9 rounded-xl border border-[#e4e0ee] bg-[#faf9fc] px-3 text-xs font-semibold text-[#302451] outline-none"
          >
            <option value="all">All statuses</option>
            <option value="published">Published</option>
            <option value="draft">Drafts</option>
          </select>
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-xs font-semibold text-red-700">
          {error}
        </p>
      )}
      {notice && (
        <p role="status" className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-semibold text-emerald-800">
          {notice}
        </p>
      )}

      {/* Editor Drawer / Card */}
      {draft && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void send(draft);
          }}
          className="mt-6 rounded-2xl border border-[#d6cde8] bg-white p-5 shadow-[0_14px_36px_-14px_rgba(48,36,81,0.16)] sm:p-7"
        >
          <div className="mb-5 flex items-center justify-between border-b border-[#f0edf6] pb-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#6d59a3]">
                {draft.kind === "plans" ? "Subscription Plan" : "Website Template"}
              </p>
              <h2 className="mt-0.5 text-lg font-bold text-[#1f1b2d]">
                {draft.id ? "Edit" : "New"} {draft.kind === "plans" ? "plan" : "template"}
              </h2>
            </div>
            <button
              type="button"
              title="Close editor"
              onClick={() => setDraft(null)}
              className="flex h-8 w-8 items-center justify-center rounded-xl text-[#6b6578] hover:bg-[#f3effb] hover:text-[#302451]"
            >
              <X size={18} />
            </button>
          </div>

          {draft.kind === "templates" && (
            <div className="mb-5">
              <TemplateImageUpload
                value={draft.image_url}
                onBusy={setUploading}
                onChange={(url) =>
                  setDraft((current) => (current ? { ...current, image_url: url } : current))
                }
              />
            </div>
          )}

          <fieldset disabled={busy || uploading}>
            <div className="grid gap-4 sm:grid-cols-2">
              {(
                [
                  "title",
                  "title_ar",
                  "description",
                  "description_ar",
                  "category",
                  "image_url",
                  "preview_url",
                ] as const
              ).map((field) => (
                <label key={field} className="text-xs font-bold text-[#302451]">
                  {
                    {
                      title: "English name *",
                      title_ar: "Arabic name",
                      description: "English description",
                      description_ar: "Arabic description",
                      category: "Category",
                      image_url: "Preview image URL (HTTPS)",
                      preview_url: "Live preview URL (HTTPS)",
                    }[field]
                  }
                  {field.includes("description") ? (
                    <textarea
                      maxLength={1500}
                      dir={field.endsWith("_ar") ? "rtl" : "ltr"}
                      value={draft[field]}
                      onChange={(e) => setDraft({ ...draft, [field]: e.target.value })}
                      className={inputClass}
                      rows={3}
                    />
                  ) : (
                    <input
                      required={
                        field === "title" ||
                        (field === "image_url" && draft.kind === "templates")
                      }
                      type={field.endsWith("_url") ? "url" : "text"}
                      dir={field.endsWith("_ar") ? "rtl" : "ltr"}
                      value={draft[field]}
                      onChange={(e) => setDraft({ ...draft, [field]: e.target.value })}
                      className={inputClass}
                    />
                  )}
                </label>
              ))}

              <label className="text-xs font-bold text-[#302451]">
                Price *
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  required
                  value={draft.price}
                  onChange={(e) => setDraft({ ...draft, price: Number(e.target.value) })}
                  className={inputClass}
                />
              </label>
              <label className="text-xs font-bold text-[#302451]">
                Currency
                <select
                  value={draft.currency}
                  onChange={(e) => setDraft({ ...draft, currency: e.target.value })}
                  className={inputClass}
                >
                  {["EGP", "AED", "USD", "SAR"].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-bold text-[#302451]">
                Billing period
                <select
                  value={draft.period}
                  onChange={(e) => setDraft({ ...draft, period: e.target.value })}
                  className={inputClass}
                >
                  <option value="monthly">Monthly</option>
                  <option value="yearly">Yearly</option>
                  <option value="once">One-time</option>
                </select>
              </label>
              <label className="text-xs font-bold text-[#302451]">
                Display order
                <input
                  type="number"
                  min="0"
                  max="10000"
                  value={draft.display_order}
                  onChange={(e) =>
                    setDraft({ ...draft, display_order: Number(e.target.value) })
                  }
                  className={inputClass}
                />
              </label>
              {(["features", "features_ar"] as const).map((field) => (
                <label key={field} className="text-xs font-bold text-[#302451]">
                  {field === "features"
                    ? "English features (one per line)"
                    : "Arabic features (one per line)"}
                  <textarea
                    dir={field === "features_ar" ? "rtl" : "ltr"}
                    rows={5}
                    value={draft[field].join("\n")}
                    onChange={(e) =>
                      setDraft({ ...draft, [field]: e.target.value.split("\n") })
                    }
                    className={inputClass}
                  />
                </label>
              ))}
            </div>

            <div className="my-5 flex flex-wrap gap-4 border-t border-[#f0edf6] pt-5">
              {(["is_published", "is_featured"] as const).map((field) => (
                <label
                  key={field}
                  className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#e4e0ee] bg-[#faf9fc] px-3.5 py-2 text-xs font-bold text-[#302451]"
                >
                  <input
                    type="checkbox"
                    checked={draft[field]}
                    onChange={(e) => setDraft({ ...draft, [field]: e.target.checked })}
                    className="h-4 w-4 accent-[#302451]"
                  />
                  {field === "is_published" ? "Published" : "Featured"}
                </label>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                disabled={busy}
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#302451] px-5 text-xs font-bold text-white shadow-xs transition hover:bg-[#41326c] disabled:opacity-50"
              >
                <Save size={15} />
                {busy ? "Saving…" : "Save changes"}
              </button>
              <button
                type="button"
                onClick={() => setDraft(null)}
                className="inline-flex h-10 items-center rounded-xl border border-[#e4e0ee] px-4 text-xs font-bold text-[#5e586d] hover:bg-[#f6f4fb]"
              >
                Cancel
              </button>
            </div>
          </fieldset>
        </form>
      )}

      {/* Items List */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-[#e4e0ee] bg-white shadow-[0_6px_24px_-14px_rgba(31,27,45,0.1)]">
        <div className="divide-y divide-[#f0edf6]">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-4 p-4 transition hover:bg-[#faf8fd] sm:px-6"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-sm font-bold text-[#1f1b2d] sm:text-base">{item.title}</h2>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      item.is_published
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-800"
                    }`}
                  >
                    {item.is_published ? "Published" : "Draft"}
                  </span>
                  {item.is_featured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#f3effb] px-2.5 py-0.5 text-[10px] font-bold text-[#6d59a3]">
                      <Sparkles size={10} /> Featured
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-[#6b6578]">
                  <strong className="font-bold text-[#302451]">
                    {item.price} {item.currency}
                  </strong>{" "}
                  · {item.period} · Order #{item.display_order}
                  {item.category ? ` · ${item.category}` : ""}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={busy}
                  title={`Edit ${item.title}`}
                  onClick={() => setDraft(item)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#302451] px-3.5 text-xs font-bold text-white transition hover:bg-[#41326c]"
                >
                  <Pencil size={13} /> Edit
                </button>
                <button
                  type="button"
                  disabled={busy}
                  title={`Delete ${item.title}`}
                  onClick={() => {
                    if (window.confirm(`Delete ${item.title}?`)) {
                      void send({ id: item.id, action: "delete" });
                    }
                  }}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-700 transition hover:bg-red-100"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
        {!filtered.length && (
          <p className="p-10 text-center text-sm font-medium text-[#6b6578]">
            {kindItems.length
              ? "No matching results. Change your search or filter."
              : "No items yet. Add your first item above."}
          </p>
        )}
      </div>
    </div>
  );
}
