"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Check,
  Globe,
  ImagePlus,
  Languages,
  Layers,
  Monitor,
  Plus,
  Save,
  Smartphone,
  Sparkles,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type { Project, ProjectFeature } from "@/lib/projects";
import FeatureIcon, { featureIconOptions } from "@/components/FeatureIcon";
import ImageCropper from "@/components/admin/ImageCropper";

const emptyFeature: ProjectFeature = { icon: "star", title: "", description: "" };

type PendingImage = { id: string; file: File; preview: string };
type CropRequest = {
  kind: "cover" | "desktop" | "mobile" | "gallery";
  file: File;
  remaining?: File[];
};

const cropConfig: Record<
  CropRequest["kind"],
  { aspect: number; outputWidth: number; title: string }
> = {
  cover: { aspect: 16 / 11, outputWidth: 1600, title: "Crop cover image" },
  desktop: { aspect: 1440 / 760, outputWidth: 1600, title: "Crop desktop preview" },
  mobile: { aspect: 440 / 956, outputWidth: 880, title: "Crop mobile preview" },
  gallery: { aspect: 16 / 10, outputWidth: 1600, title: "Crop gallery image" },
};

function TranslateButton({ loading, onClick }: { loading: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      disabled={loading}
      onClick={onClick}
      className="inline-flex items-center gap-1 rounded-full border border-[#302451]/15 bg-[#f3effb] px-2.5 py-1 text-[10px] font-bold text-[#302451] transition hover:bg-[#e7dff7] disabled:opacity-50"
    >
      <Languages size={11} />
      {loading ? "Translating…" : "Auto translate"}
    </button>
  );
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function ProjectForm({ project }: { project?: Project }) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [slug, setSlug] = useState(project?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(project));
  const [tags, setTags] = useState<string[]>(project?.tags ?? ["Next.js"]);
  const [tagInput, setTagInput] = useState("");
  const [features, setFeatures] = useState<ProjectFeature[]>(
    project?.features.length ? project.features : [{ ...emptyFeature }]
  );
  const [featuresAr, setFeaturesAr] = useState<ProjectFeature[]>(
    project?.featuresAr.length ? project.featuresAr : project?.features.length ? project.features : [{ ...emptyFeature }]
  );
  const [descriptionAr, setDescriptionAr] = useState(project?.descriptionAr ?? "");
  const [longDescriptionAr, setLongDescriptionAr] = useState(project?.longDescriptionAr ?? "");
  const [descLen, setDescLen] = useState(project?.description.length ?? 0);
  const [longDescLen, setLongDescLen] = useState(project?.longDescription.length ?? 0);
  const [isPublished, setIsPublished] = useState(project?.isPublished ?? false);
  const [translating, setTranslating] = useState("");
  const [galleryPaths, setGalleryPaths] = useState(project?.galleryPaths ?? []);
  const [coverPreview, setCoverPreview] = useState(project?.image ?? "");
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [desktopPreview, setDesktopPreview] = useState(project?.desktopPreviewImage ?? "");
  const [existingDesktopPath, setExistingDesktopPath] = useState(project?.desktopPreviewPath ?? "");
  const [desktopFile, setDesktopFile] = useState<File | null>(null);
  const [mobilePreview, setMobilePreview] = useState(project?.mobilePreviewImage ?? "");
  const [existingMobilePath, setExistingMobilePath] = useState(project?.mobilePreviewPath ?? "");
  const [mobileFile, setMobileFile] = useState<File | null>(null);
  const [galleryFiles, setGalleryFiles] = useState<PendingImage[]>([]);
  const [cropRequest, setCropRequest] = useState<CropRequest | null>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);
  const desktopInputRef = useRef<HTMLInputElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  const galleryByPath = useMemo(
    () => new Map(project?.galleryPaths.map((path, index) => [path, project.gallery[index]]) ?? []),
    [project]
  );

  function addGalleryFiles(files: File[]) {
    if (!files.length) return;
    const available = Math.max(0, 12 - galleryPaths.length - galleryFiles.length);
    const accepted = files.slice(0, available);
    if (!accepted.length) {
      setError("The gallery can contain up to 12 images.");
      return;
    }
    setGalleryFiles((current) => [
      ...current,
      ...accepted.map((file) => ({
        id: crypto.randomUUID(),
        file,
        preview: URL.createObjectURL(file),
      })),
    ]);
  }

  function acceptCrop(file: File) {
    if (!cropRequest) return;
    const singleSlots = {
      cover: { preview: coverPreview, setPreview: setCoverPreview, setFile: setCoverFile },
      desktop: { preview: desktopPreview, setPreview: setDesktopPreview, setFile: setDesktopFile },
      mobile: { preview: mobilePreview, setPreview: setMobilePreview, setFile: setMobileFile },
    };

    if (cropRequest.kind !== "gallery") {
      const slot = singleSlots[cropRequest.kind];
      if (slot.preview.startsWith("blob:")) URL.revokeObjectURL(slot.preview);
      slot.setFile(file);
      slot.setPreview(URL.createObjectURL(file));
      setCropRequest(null);
      return;
    }

    setGalleryFiles((current) => [
      ...current,
      { id: crypto.randomUUID(), file, preview: URL.createObjectURL(file) },
    ]);
    const remaining = cropRequest.remaining ?? [];
    setCropRequest(remaining.length ? { kind: "gallery", file: remaining[0], remaining: remaining.slice(1) } : null);
  }

  function clearPreviewSlot(kind: "desktop" | "mobile") {
    const slot =
      kind === "desktop"
        ? { preview: desktopPreview, setPreview: setDesktopPreview, setFile: setDesktopFile, setExisting: setExistingDesktopPath }
        : { preview: mobilePreview, setPreview: setMobilePreview, setFile: setMobileFile, setExisting: setExistingMobilePath };
    if (slot.preview.startsWith("blob:")) URL.revokeObjectURL(slot.preview);
    slot.setPreview("");
    slot.setFile(null);
    slot.setExisting("");
  }

  function removeGalleryFile(id: string) {
    setGalleryFiles((current) => {
      const removed = current.find((image) => image.id === id);
      if (removed) URL.revokeObjectURL(removed.preview);
      return current.filter((image) => image.id !== id);
    });
  }

  function updateFeature(index: number, field: keyof ProjectFeature, value: string) {
    setFeatures((current) =>
      current.map((feature, itemIndex) =>
        itemIndex === index ? { ...feature, [field]: value } : feature
      )
    );
  }

  function updateFeatureAr(index: number, field: keyof ProjectFeature, value: string) {
    setFeaturesAr((current) => current.map((feature, itemIndex) => itemIndex === index ? { ...feature, [field]: value } : feature));
  }

  async function translateText(key: string, text: string, apply: (value: string) => void) {
    if (!text.trim()) { setError("Enter the English value before translating it."); return; }
    setTranslating(key);
    setError("");
    try {
      const response = await fetch("/api/admin/translate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Unable to translate this field.");
      apply(result.translation);
    } catch (translationError) {
      setError(translationError instanceof Error ? translationError.message : "Unable to translate this field.");
    } finally { setTranslating(""); }
  }

  function englishValue(name: string) {
    const control = formRef.current?.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | null;
    return control?.value ?? "";
  }

  function addTag() {
    const value = tagInput.trim();
    if (value && !tags.includes(value) && tags.length < 12) {
      setTags([...tags, value]);
    }
    setTagInput("");
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    const formData = new FormData(event.currentTarget);
    formData.set("slug", slug);
    formData.set("tags", JSON.stringify(tags));
    formData.set("features", JSON.stringify(features));
    formData.set("featuresAr", JSON.stringify(featuresAr));
    formData.set("existingGalleryPaths", JSON.stringify(galleryPaths));
    formData.set("existingCoverPath", project?.coverImagePath ?? "");
    formData.set("existingDesktopPreviewPath", existingDesktopPath);
    formData.set("existingMobilePreviewPath", existingMobilePath);
    formData.set("isPublished", formData.get("isPublished") ? "true" : "false");
    formData.delete("coverImage");
    formData.delete("desktopPreviewImage");
    formData.delete("mobilePreviewImage");
    formData.delete("galleryImages");
    if (coverFile) formData.append("coverImage", coverFile);
    if (desktopFile) formData.append("desktopPreviewImage", desktopFile);
    if (mobileFile) formData.append("mobilePreviewImage", mobileFile);
    galleryFiles.forEach((image) => formData.append("galleryImages", image.file));

    const response = await fetch(
      project ? `/api/admin/projects/${project.id}` : "/api/admin/projects",
      { method: project ? "PATCH" : "POST", body: formData }
    );
    const result = await response.json();
    if (!response.ok) {
      setError(result.error ?? "Unable to save the project.");
      setPending(false);
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  const fieldClass =
    "mt-1.5 w-full rounded-xl border border-[#ded9ea] bg-[#faf9fc] px-3.5 py-2.5 text-sm text-[#1f1b2d] outline-none transition placeholder:text-[#9c95ad] focus:border-[#302451]/50 focus:bg-white focus:ring-3 focus:ring-[#302451]/10";
  const cardClass =
    "rounded-2xl border border-[#e4e0ee] bg-white p-5 shadow-[0_6px_24px_-14px_rgba(31,27,45,0.1)] sm:p-6";

  return (
    <form ref={formRef} onSubmit={submit} className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      {/* Sticky Top Action Bar */}
      <div className="lg:col-span-2 sticky top-[68px] z-30 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e4e0ee] bg-white/90 px-4 py-3 shadow-[0_10px_30px_-14px_rgba(31,27,45,0.14)] backdrop-blur-xl sm:px-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${
              isPublished ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isPublished ? "bg-emerald-500" : "bg-amber-500"
              }`}
            />
            {isPublished ? "Published" : "Draft"}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#6b6578]">
            <Globe size={13} className="text-[#8a8499]" />
            <span>/projects/{slug || "…"}</span>
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          {error && (
            <span role="alert" className="text-xs font-semibold text-red-600">
              {error}
            </span>
          )}
          <button
            type="submit"
            disabled={pending}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#302451] px-5 text-xs font-bold text-white shadow-sm transition hover:bg-[#41326c] disabled:opacity-60"
          >
            <Save size={14} />
            {pending ? "Saving…" : project ? "Save changes" : "Create project"}
          </button>
        </div>
      </div>

      <div className="space-y-6 pb-8">
        {/* 01 Project Basics */}
        <section className={cardClass}>
          <div className="flex items-center gap-2.5 border-b border-[#f0edf6] pb-4">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f3effb] text-xs font-extrabold text-[#302451]">
              01
            </span>
            <div>
              <h2 className="text-base font-bold text-[#1f1b2d]">Project Basics</h2>
              <p className="text-xs text-[#6b6578]">Primary metadata displayed on cards and project headers.</p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-bold text-[#302451]">
              Project title *
              <input
                name="title"
                required
                maxLength={120}
                defaultValue={project?.title}
                placeholder="e.g. Evolve Commerce Platform"
                className={fieldClass}
                onChange={(event) => !slugTouched && setSlug(slugify(event.target.value))}
              />
            </label>
            <label className="text-xs font-bold text-[#302451]">
              URL slug *
              <input
                name="slugDisplay"
                required
                value={slug}
                onChange={(event) => {
                  setSlugTouched(true);
                  setSlug(slugify(event.target.value));
                }}
                placeholder="evolve-commerce-platform"
                className={fieldClass}
              />
            </label>
            <label className="text-xs font-bold text-[#302451]">
              Category *
              <input
                name="category"
                required
                maxLength={120}
                defaultValue={project?.category}
                placeholder="Web Application / E-Commerce"
                className={fieldClass}
              />
            </label>
            <label className="text-xs font-bold text-[#302451]">
              Client
              <input
                name="client"
                maxLength={120}
                defaultValue={project?.client ?? ""}
                placeholder="Client or brand name"
                className={fieldClass}
              />
            </label>
            <label className="text-xs font-bold text-[#302451]">
              Completion date
              <input
                name="completionDate"
                maxLength={50}
                defaultValue={project?.completionDate ?? ""}
                placeholder="2026 or July 2026"
                className={fieldClass}
              />
            </label>
            <label className="text-xs font-bold text-[#302451]">
              Display order
              <input
                name="displayOrder"
                type="number"
                min={0}
                max={9999}
                defaultValue={project?.displayOrder ?? 0}
                className={fieldClass}
              />
            </label>
          </div>

          <label className="mt-4 block text-xs font-bold text-[#302451]">
            <span className="flex items-center justify-between">
              <span>Short description *</span>
              <span className="text-[10px] font-medium text-[#8a8499]">{descLen}/500</span>
            </span>
            <textarea
              name="description"
              required
              minLength={10}
              maxLength={500}
              rows={3}
              defaultValue={project?.description}
              onChange={(event) => setDescLen(event.target.value.length)}
              placeholder="Concise summary shown on project cards…"
              className={fieldClass}
            />
          </label>

          <label className="mt-4 block text-xs font-bold text-[#302451]">
            <span className="flex items-center justify-between">
              <span>Full project description *</span>
              <span className="text-[10px] font-medium text-[#8a8499]">{longDescLen}/5000</span>
            </span>
            <textarea
              name="longDescription"
              required
              minLength={20}
              maxLength={5000}
              rows={5}
              defaultValue={project?.longDescription}
              onChange={(event) => setLongDescLen(event.target.value.length)}
              placeholder="Detailed overview, challenge, solution, and impact…"
              className={fieldClass}
            />
          </label>

          <label className="mt-4 block text-xs font-bold text-[#302451]">
            Live project URL *
            <input
              name="liveUrl"
              type="url"
              required
              defaultValue={project?.liveUrl}
              placeholder="https://example.com"
              className={fieldClass}
            />
          </label>
        </section>

        {/* 02 Arabic Content */}
        <section dir="rtl" className="rounded-2xl border border-[#ded6ef] bg-[#f8f6fc] p-5 text-right shadow-[0_6px_24px_-14px_rgba(31,27,45,0.08)] sm:p-6">
          <div className="flex items-center gap-2.5 border-b border-[#e8e2f4] pb-4">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#302451] text-xs font-extrabold text-white">
              02
            </span>
            <div>
              <h2 className="text-base font-bold text-[#1f1b2d]">المحتوى العربي</h2>
              <p className="text-xs text-[#6b6578]">
                يُترجم الوصف فقط. يبقى اسم المشروع والتصنيف والعميل والتاريخ والرابط بالإنجليزية.
              </p>
            </div>
          </div>

          <label className="mt-5 block text-xs font-bold text-[#302451]">
            <span className="flex items-center justify-between gap-2">
              <span>الوصف المختصر *</span>
              <TranslateButton
                loading={translating === "descriptionAr"}
                onClick={() => translateText("descriptionAr", englishValue("description"), setDescriptionAr)}
              />
            </span>
            <textarea
              name="descriptionAr"
              required
              minLength={10}
              maxLength={500}
              rows={3}
              value={descriptionAr}
              onChange={(event) => setDescriptionAr(event.target.value)}
              className={fieldClass}
            />
          </label>

          <label className="mt-4 block text-xs font-bold text-[#302451]">
            <span className="flex items-center justify-between gap-2">
              <span>الوصف الكامل *</span>
              <TranslateButton
                loading={translating === "longDescriptionAr"}
                onClick={() =>
                  translateText("longDescriptionAr", englishValue("longDescription"), setLongDescriptionAr)
                }
              />
            </span>
            <textarea
              name="longDescriptionAr"
              required
              minLength={20}
              maxLength={5000}
              rows={5}
              value={longDescriptionAr}
              onChange={(event) => setLongDescriptionAr(event.target.value)}
              className={fieldClass}
            />
          </label>
        </section>

        {/* 03 Technology Tags */}
        <section className={cardClass}>
          <div className="flex items-center justify-between border-b border-[#f0edf6] pb-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f3effb] text-xs font-extrabold text-[#302451]">
                03
              </span>
              <div>
                <h2 className="text-base font-bold text-[#1f1b2d]">Technology Stack</h2>
                <p className="text-xs text-[#6b6578]">Up to 12 technologies shown on the project detail page.</p>
              </div>
            </div>
            <span className="rounded-lg bg-[#f3effb] px-2.5 py-1 text-[11px] font-bold text-[#302451]">
              {tags.length}/12
            </span>
          </div>

          <div className="mt-4 flex gap-2">
            <input
              value={tagInput}
              onChange={(event) => setTagInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  addTag();
                }
              }}
              placeholder="Add a technology (e.g. Next.js, Supabase, Stripe)"
              className={`${fieldClass} mt-0`}
            />
            <button
              type="button"
              onClick={addTag}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#302451] px-4 text-xs font-bold text-white transition hover:bg-[#41326c]"
            >
              <Plus size={14} /> Add
            </button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setTags(tags.filter((item) => item !== tag))}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#e4e0ee] bg-[#f6f4fb] px-3.5 py-1.5 text-xs font-bold text-[#302451] transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                title="Remove tag"
              >
                <span>{tag}</span>
                <X size={12} />
              </button>
            ))}
          </div>
        </section>

        {/* 04 Project Highlights (Paired EN + AR) */}
        <section className={cardClass}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f0edf6] pb-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f3effb] text-xs font-extrabold text-[#302451]">
                04
              </span>
              <div>
                <h2 className="text-base font-bold text-[#1f1b2d]">Project Highlights (EN &amp; AR)</h2>
                <p className="text-xs text-[#6b6578]">Feature cards paired with their Arabic translations.</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setFeatures([...features, { ...emptyFeature }]);
                setFeaturesAr([...featuresAr, { ...emptyFeature }]);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#302451] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#41326c]"
            >
              <Plus size={14} /> Add feature
            </button>
          </div>

          <div className="mt-5 space-y-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="rounded-2xl border border-[#e4e0ee] bg-[#faf9fc] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece9f4] pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#302451] text-white">
                      <FeatureIcon name={feature.icon} className="h-4 w-4" />
                    </span>
                    <select
                      aria-label="Feature icon"
                      value={feature.icon}
                      onChange={(event) => {
                        updateFeature(index, "icon", event.target.value);
                        updateFeatureAr(index, "icon", event.target.value);
                      }}
                      className="rounded-lg border border-[#ded9ea] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#302451] outline-none"
                    >
                      {featureIconOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <span className="text-[11px] font-bold text-[#7c768a]">
                      Feature #{index + 1}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFeatures(features.filter((_, itemIndex) => itemIndex !== index));
                      setFeaturesAr(featuresAr.filter((_, itemIndex) => itemIndex !== index));
                    }}
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold text-red-600 transition hover:bg-red-50"
                  >
                    <Trash2 size={13} /> Remove
                  </button>
                </div>

                <div className="mt-3 grid gap-4 md:grid-cols-2">
                  {/* English */}
                  <div className="space-y-2.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#6d59a3]">
                      English
                    </p>
                    <input
                      aria-label="Feature title"
                      required
                      value={feature.title}
                      onChange={(event) => updateFeature(index, "title", event.target.value)}
                      placeholder="Feature title"
                      className={`${fieldClass} mt-0 bg-white`}
                    />
                    <textarea
                      aria-label="Feature description"
                      required
                      value={feature.description}
                      onChange={(event) => updateFeature(index, "description", event.target.value)}
                      placeholder="What makes this valuable?"
                      rows={2}
                      className={`${fieldClass} mt-0 bg-white`}
                    />
                  </div>

                  {/* Arabic */}
                  <div dir="rtl" className="space-y-2.5 text-right">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[10px] font-bold text-[#6d59a3]">العربية</p>
                      <TranslateButton
                        loading={
                          translating === `feature-title-${index}` ||
                          translating === `feature-description-${index}`
                        }
                        onClick={() => {
                          translateText(`feature-title-${index}`, feature.title, (value) =>
                            updateFeatureAr(index, "title", value)
                          );
                          if (feature.description.trim()) {
                            translateText(`feature-description-${index}`, feature.description, (value) =>
                              updateFeatureAr(index, "description", value)
                            );
                          }
                        }}
                      />
                    </div>
                    <input
                      required
                      value={featuresAr[index]?.title ?? ""}
                      onChange={(event) => updateFeatureAr(index, "title", event.target.value)}
                      placeholder="عنوان الميزة"
                      className={`${fieldClass} mt-0 bg-white`}
                    />
                    <textarea
                      required
                      rows={2}
                      value={featuresAr[index]?.description ?? ""}
                      onChange={(event) => updateFeatureAr(index, "description", event.target.value)}
                      placeholder="وصف الميزة"
                      className={`${fieldClass} mt-0 bg-white`}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Media & Publishing Sidebar */}
      <aside className="no-scrollbar space-y-5 pb-8 lg:sticky lg:top-[140px] lg:max-h-[calc(100vh-156px)] lg:self-start lg:overflow-y-auto">
        {/* Publish Toggle */}
        <section className={cardClass}>
          <label className="flex cursor-pointer items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                  isPublished ? "bg-emerald-50 text-emerald-600" : "bg-[#f3effb] text-[#302451]"
                }`}
              >
                {isPublished ? <Check size={17} /> : <Sparkles size={17} />}
              </span>
              <div>
                <strong className="block text-sm font-bold text-[#1f1b2d]">Publish project</strong>
                <span className="block text-[11px] text-[#6b6578]">
                  {isPublished ? "Live on the website" : "Saved as private draft"}
                </span>
              </div>
            </div>
            <input
              name="isPublished"
              type="checkbox"
              checked={isPublished}
              onChange={(event) => setIsPublished(event.target.checked)}
              className="h-5 w-5 accent-[#302451]"
            />
          </label>
        </section>

        {/* Cover Image */}
        <section className={cardClass}>
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#1f1b2d]">Cover image</h2>
            <span className="rounded-md bg-[#f3effb] px-2 py-0.5 text-[10px] font-bold text-[#302451]">
              Original ratio
            </span>
          </div>
          <div className="relative mt-3 overflow-hidden rounded-xl border border-[#e4e0ee] bg-[#f5f3fa]">
            {coverPreview ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={coverPreview}
                alt="Cover preview"
                className="block h-auto max-h-[320px] w-full object-contain"
              />
            ) : (
              <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-1 text-xs text-[#8a8499]">
                <ImagePlus size={20} />
                <span>No cover selected</span>
              </div>
            )}
          </div>
          <input
            ref={coverInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) {
                if (coverPreview.startsWith("blob:")) URL.revokeObjectURL(coverPreview);
                setCoverFile(file);
                setCoverPreview(URL.createObjectURL(file));
              }
              event.currentTarget.value = "";
            }}
          />
          <button
            type="button"
            onClick={() => coverInputRef.current?.click()}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#302451] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#41326c]"
          >
            <Upload size={14} />
            {coverPreview ? "Replace cover image" : "Choose cover image"}
          </button>
          <p className="mt-2 text-[10px] leading-4 text-[#7c768a]">
            JPG, PNG, WebP, or AVIF · Max 6 MB · Keeps natural mockup dimensions.
          </p>
        </section>

        {/* Outer Card Previews */}
        <section className={cardClass}>
          <div className="flex items-center gap-2">
            <Layers size={15} className="text-[#6d59a3]" />
            <h2 className="text-sm font-bold text-[#1f1b2d]">Card previews (Showcase)</h2>
          </div>
          <p className="mt-1 text-[11px] leading-4 text-[#6b6578]">
            Displayed inside device frames on homepage &amp; portfolio cards.
          </p>

          <div className="mt-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#302451]">
                <Monitor size={13} /> Desktop preview
              </span>
              <span className="text-[10px] font-semibold text-[#7c768a]">1440×760</span>
            </div>
            <div className="relative mt-2 aspect-[1440/760] overflow-hidden rounded-xl border border-[#e4e0ee] bg-[#f5f3fa]">
              {desktopPreview ? (
                <Image
                  src={desktopPreview}
                  unoptimized={desktopPreview.startsWith("blob:")}
                  alt="Desktop card preview"
                  fill
                  className="object-cover object-top"
                />
              ) : (
                <div className="flex h-full items-center justify-center px-3 text-center text-[11px] text-[#8a8499]">
                  Falls back to cover image if empty
                </div>
              )}
            </div>
            <input
              ref={desktopInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) setCropRequest({ kind: "desktop", file });
                event.currentTarget.value = "";
              }}
            />
            <div className="mt-2.5 flex gap-2">
              <button
                type="button"
                onClick={() => desktopInputRef.current?.click()}
                className="flex-1 rounded-xl bg-[#f3effb] px-3 py-2 text-xs font-bold text-[#302451] transition hover:bg-[#e7dff7]"
              >
                {desktopPreview ? "Replace desktop" : "Upload desktop"}
              </button>
              {desktopPreview && (
                <button
                  type="button"
                  onClick={() => clearPreviewSlot("desktop")}
                  className="rounded-xl bg-red-50 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-100"
                >
                  Remove
                </button>
              )}
            </div>
          </div>

          <div className="mt-5 border-t border-[#f0edf6] pt-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#302451]">
                <Smartphone size={13} /> Mobile preview
              </span>
              <span className="text-[10px] font-semibold text-[#7c768a]">440×956</span>
            </div>
            <div className="relative mx-auto mt-3 aspect-[440/956] w-24 overflow-hidden rounded-xl border border-[#e4e0ee] bg-[#f5f3fa]">
              {mobilePreview ? (
                <Image
                  src={mobilePreview}
                  unoptimized={mobilePreview.startsWith("blob:")}
                  alt="Mobile responsive card preview"
                  fill
                  className="object-contain object-bottom"
                />
              ) : (
                <div className="flex h-full items-center justify-center px-2 text-center text-[10px] text-[#8a8499]">
                  Mobile mockup
                </div>
              )}
            </div>
            <input
              ref={mobileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) setCropRequest({ kind: "mobile", file });
                event.currentTarget.value = "";
              }}
            />
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => mobileInputRef.current?.click()}
                className="flex-1 rounded-xl bg-[#f3effb] px-3 py-2 text-xs font-bold text-[#302451] transition hover:bg-[#e7dff7]"
              >
                {mobilePreview ? "Replace mobile" : "Upload mobile"}
              </button>
              {mobilePreview && (
                <button
                  type="button"
                  onClick={() => clearPreviewSlot("mobile")}
                  className="rounded-xl bg-red-50 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-100"
                >
                  Remove
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className={cardClass}>
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#1f1b2d]">Gallery</h2>
            <span className="rounded-md bg-[#f3effb] px-2 py-0.5 text-[10px] font-bold text-[#302451]">
              {galleryPaths.length + galleryFiles.length}/12
            </span>
          </div>
          {galleryPaths.length > 0 && (
            <div className="mt-3 columns-2 gap-2 space-y-2">
              {galleryPaths.map((path) => (
                <div key={path} className="relative break-inside-avoid overflow-hidden rounded-xl border border-[#e4e0ee] bg-[#f5f3fa]">
                  {galleryByPath.get(path) && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src={galleryByPath.get(path)!} alt="" className="block h-auto w-full object-contain" />
                  )}
                  <button
                    type="button"
                    onClick={() => setGalleryPaths(galleryPaths.filter((item) => item !== path))}
                    className="absolute right-1 top-1 rounded-full bg-red-600 px-2 py-0.5 text-[9px] font-bold text-white shadow-xs"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
          {galleryFiles.length > 0 && (
            <div className="mt-3 columns-2 gap-2 space-y-2">
              {galleryFiles.map((image, index) => (
                <div key={image.id} className="relative break-inside-avoid overflow-hidden rounded-xl border border-[#e4e0ee] bg-[#f5f3fa]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image.preview}
                    alt={`New gallery preview ${index + 1}`}
                    className="block h-auto w-full object-contain"
                  />
                  <span className="absolute bottom-1 left-1 rounded-full bg-black/65 px-2 py-0.5 text-[9px] font-bold text-white">
                    New
                  </span>
                  <button
                    type="button"
                    onClick={() => removeGalleryFile(image.id)}
                    className="absolute right-1 top-1 rounded-full bg-red-600 px-2 py-0.5 text-[9px] font-bold text-white shadow-xs"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
          <input
            ref={galleryInputRef}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,image/avif"
            className="sr-only"
            onChange={(event) => {
              addGalleryFiles(Array.from(event.target.files ?? []));
              event.currentTarget.value = "";
            }}
          />
          <button
            type="button"
            onClick={() => galleryInputRef.current?.click()}
            disabled={galleryPaths.length + galleryFiles.length >= 12}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#f3effb] px-4 py-2.5 text-xs font-bold text-[#302451] transition hover:bg-[#e7dff7] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ImagePlus size={14} /> Add gallery images
          </button>
          <p className="mt-2 text-[10px] leading-4 text-[#7c768a]">
            Up to 12 images · Keeps original dimensions and aspect ratio.
          </p>
        </section>

        {error && (
          <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-semibold text-red-700">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={pending}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#302451] text-sm font-bold text-white shadow-[0_14px_30px_-8px_rgba(48,36,81,0.45)] transition hover:-translate-y-0.5 hover:bg-[#41326c] disabled:opacity-60"
        >
          <Save size={15} />
          {pending ? "Saving…" : project ? "Save changes" : "Create project"}
        </button>
      </aside>
      {cropRequest && (
        <ImageCropper
          key={`${cropRequest.kind}-${cropRequest.file.name}-${cropRequest.file.size}`}
          file={cropRequest.file}
          aspect={cropConfig[cropRequest.kind].aspect}
          outputWidth={cropConfig[cropRequest.kind].outputWidth}
          minZoom={cropRequest.kind === "mobile" ? 0.5 : 1}
          title={cropConfig[cropRequest.kind].title}
          onCancel={() => setCropRequest(null)}
          onSave={acceptCrop}
        />
      )}
    </form>
  );
}
