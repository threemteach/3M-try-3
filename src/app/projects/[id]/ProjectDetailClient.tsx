"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import FeatureIcon from "@/components/FeatureIcon";
import type { Project } from "@/lib/projects";
import styles from "./hero.module.css";

export default function ProjectDetailClient({ project, locale = "en" }: { project: Project; locale?: "ar" | "en" }) {
  const ar = locale === "ar";
  const listing = ar ? "/ar/projects" : "/projects";
  const titleDir = /[\u0600-\u06ff]/.test(project.title) ? "rtl" : "ltr";
  const images = Array.from(new Set([project.image, ...project.gallery].filter(Boolean)));
  const [selected, setSelected] = useState(0);
  const index = selected < images.length ? selected : 0;
  const overview = project.longDescription.trim();

  return <div dir={ar ? "rtl" : "ltr"} className="bg-[#f8f6f9] text-[#302451]">
    <Navbar />
    <header className="relative isolate overflow-hidden bg-[#302451] px-5 pt-20 text-white sm:px-8 sm:pt-32">
      <Image src="/project-logo-outline.svg" alt="" fill className="pointer-events-none -z-10 object-cover opacity-[.08] sm:opacity-15" />
      <div className={`${styles.layout} mx-auto grid max-w-[1120px] items-end gap-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] sm:gap-10`}>
        <div className="contents sm:block sm:min-w-0 sm:self-center sm:pb-12">
          <Link href={listing} className="inline-flex items-center gap-2 text-sm font-bold text-[#e1d5ef] hover:underline"><ArrowLeft size={16} className="rtl:rotate-180" />{ar ? "مشاريعنا" : "Our projects"}</Link>
          <div dir={titleDir} className="project-title-row mt-6">
            <h1 data-preserve-font={titleDir === "ltr" ? "true" : undefined} className="break-words text-[48px] leading-tight [font-family:MedulaOne] sm:text-[72px]">{project.title}</h1>
          </div>
          <div dir={ar ? "rtl" : "ltr"} className={styles.description}>
          <p className="max-w-[62ch] text-base leading-7 text-white/90 sm:mt-4 sm:text-lg">{project.description}</p>
          {project.tags.length > 0 && <ul className="mt-4 flex flex-wrap gap-2">{project.tags.map(tag => <li key={tag} dir="auto" className="max-w-full break-words rounded-full border border-white/30 px-3 py-1 text-xs">{tag}</li>)}</ul>}
          {/^https?:\/\//i.test(project.liveUrl) && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-[#302451]">{ar ? "زيارة الموقع" : "Visit live site"}<ArrowUpRight size={16}/></a>}
          </div>
        </div>
        <Image src="/projects-hero-character.png" alt="" width={566} height={918} priority sizes="(max-width: 639px) 114px, 300px" className={`${styles.portrait} mx-auto h-auto w-full object-contain object-bottom sm:h-80 sm:w-auto lg:h-96`} />
      </div>
    </header>

    <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-10 px-5 pt-8 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:gap-16 sm:px-8 sm:py-14">
      {images.length > 0 && <section aria-labelledby="gallery-label">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 id="gallery-label" className="text-2xl font-bold">{ar ? "صور المشروع" : "Project gallery"}</h2>
          <span dir="ltr" aria-live="polite" className="text-sm tabular-nums text-[#655675]">{index + 1} / {images.length}</span>
        </div>
        <div className="flex items-center justify-center overflow-hidden rounded-2xl border border-[#302451]/10 bg-white/70 p-3 sm:p-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[index]}
            alt={`${project.title} · ${index + 1}`}
            className="block h-auto max-h-[72vh] w-auto max-w-full rounded-xl object-contain"
          />
        </div>
        {images.length > 1 && <div className="mt-3 flex gap-3 overflow-x-auto p-1">
          {images.map((src, i) => <button key={src} type="button" onClick={() => setSelected(i)} aria-label={`${ar ? "عرض الصورة" : "View image"} ${i + 1}`} aria-pressed={index === i} className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 bg-[#efeaf6] sm:h-16 sm:w-24 ${i === index ? "border-[#634585]" : "border-transparent opacity-75 hover:opacity-100"}`}>
            <Image alt="" src={src} unoptimized={src.startsWith("https://")} fill sizes="96px" className="object-contain p-0.5" />
          </button>)}
        </div>}
      </section>}

      {overview && overview !== project.description.trim() && <section className="grid gap-4 border-t border-[#302451]/15 pt-8 sm:grid-cols-[1fr_2fr]">
        <h2 className="text-2xl font-bold">{ar ? "عن المشروع" : "Project overview"}</h2>
        <p className="whitespace-pre-line leading-8 text-[#51475e]">{overview}</p>
      </section>}
      {project.features.length > 0 && <section>
        <h2 className="mb-5 text-2xl font-bold">{ar ? "مميزات المشروع" : "Project highlights"}</h2>
        <ul className="grid gap-x-10 sm:grid-cols-2">{project.features.map((feature, i) => <li key={i} className="flex items-start gap-4 border-t border-[#302451]/15 py-5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#302451] text-white"><FeatureIcon name={feature.icon} className="h-5 w-5" /></span>
          <div className="min-w-0 break-words"><h3 className="font-bold leading-7">{feature.title}</h3><p className="mt-1 text-sm leading-7 text-[#5c5266]">{feature.description}</p></div>
        </li>)}</ul>
      </section>}
      <Link href={listing} className="inline-flex min-h-11 w-fit justify-self-center items-center gap-2 rounded-full bg-[#302451] px-5 text-sm font-bold text-white"><ArrowLeft size={16} className="rtl:rotate-180" />{ar ? "كل المشاريع" : "All projects"}</Link>
    </div>
  </div>;
}
