import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import ProjectForm from "@/components/admin/ProjectForm";
import { getProjectForAdmin } from "@/lib/projects";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await getProjectForAdmin(id);
  if (!project) notFound();

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/admin"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#e4e0ee] bg-white px-3.5 py-1.5 text-xs font-bold text-[#302451] shadow-2xs transition hover:bg-[#f6f4fb]"
        >
          <ArrowLeft size={14} /> Back to projects
        </Link>
        {project.isPublished && (
          <Link
            href={`/projects/${project.slug}`}
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#e4e0ee] bg-white px-3.5 py-1.5 text-xs font-bold text-[#302451] shadow-2xs transition hover:bg-[#f6f4fb]"
          >
            View live page <ArrowUpRight size={14} />
          </Link>
        )}
      </div>
      <div className="mt-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6d59a3]">
          Projects / Edit
        </p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#1f1b2d] sm:text-3xl">
          {project.title}
        </h1>
        <p className="mt-1 text-sm text-[#6b6578]">
          Update English &amp; Arabic content, media previews, visibility, and display order.
        </p>
      </div>
      <ProjectForm project={project} />
    </>
  );
}
