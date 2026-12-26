import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProjectForm from "@/components/admin/ProjectForm";

export default function NewProjectPage() {
  return (
    <>
      <Link
        href="/admin"
        className="inline-flex items-center gap-1.5 rounded-xl border border-[#e4e0ee] bg-white px-3.5 py-1.5 text-xs font-bold text-[#302451] shadow-2xs transition hover:bg-[#f6f4fb]"
      >
        <ArrowLeft size={14} /> Back to projects
      </Link>
      <div className="mt-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6d59a3]">
          Projects / New
        </p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#1f1b2d] sm:text-3xl">
          Create Project
        </h1>
        <p className="mt-1 text-sm text-[#6b6578]">
          Add the content, Arabic copy, and media once; every public project surface updates from Supabase.
        </p>
      </div>
      <ProjectForm />
    </>
  );
}
