import { requireAdmin } from "@/lib/auth";
import { revalidatePath, revalidateTag } from "next/cache";
import { AlertTriangle, Check, CreditCard, Eye, LayoutTemplate } from "lucide-react";

async function save(form: FormData) {
  "use server";
  const { supabase } = await requireAdmin();
  const page = String(form.get("page"));
  if (page !== "plans" && page !== "templates") throw new Error("Invalid page");
  const { data, error } = await supabase
    .from("page_visibility")
    .update({ enabled: form.get("enabled") === "on" })
    .eq("page", page)
    .select("page")
    .single();
  if (error || !data) {
    throw new Error("Unable to save page visibility. Check database setup.");
  }
  revalidateTag("page-visibility");
  revalidatePath("/", "layout");
}

const pageMeta: Record<string, { title: string; desc: string }> = {
  plans: {
    title: "Subscription Plans",
    desc: "Controls /plans & /ar/plans visibility in the navbar and public routes.",
  },
  templates: {
    title: "Ready-Made Templates",
    desc: "Controls /templates & /ar/templates visibility in the navbar and public routes.",
  },
};

export default async function Page() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("page_visibility").select("page,enabled");

  return (
    <div className="max-w-3xl">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6d59a3]">
          Site Controls
        </p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#1f1b2d] sm:text-3xl">
          Page Visibility
        </h1>
        <p className="mt-1 text-sm text-[#6b6578]">
          Hidden pages are removed from navigation and cannot be opened directly. Their content stays saved.
        </p>
      </div>

      {error ? (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-white p-5 shadow-xs"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <AlertTriangle size={18} />
          </span>
          <p className="text-sm font-medium text-[#4d4368]">
            Apply <code className="rounded bg-[#f3effb] px-1.5 py-0.5 text-xs">supabase/page-visibility.sql</code> in Supabase to activate these controls.
          </p>
        </div>
      ) : (
        <div className="mt-7 space-y-4">
          {data?.map((row) => {
            const meta = pageMeta[row.page] ?? {
              title: row.page,
              desc: "Toggle public visibility for this page.",
            };
            const Icon = row.page === "plans" ? CreditCard : LayoutTemplate;

            return (
              <form
                key={row.page}
                action={save}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e4e0ee] bg-white p-5 shadow-[0_6px_22px_-12px_rgba(31,27,45,0.1)]"
              >
                <input type="hidden" name="page" value={row.page} />
                <div className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f3effb] text-[#302451]">
                    <Icon size={20} />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-base font-bold text-[#1f1b2d]">{meta.title}</h2>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          row.enabled
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-[#f3effb] text-[#6b6578]"
                        }`}
                      >
                        <Eye size={10} />
                        {row.enabled ? "Visible" : "Hidden"}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#6b6578]">{meta.desc}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-[#e4e0ee] bg-[#faf9fc] px-3.5 py-2 text-xs font-bold text-[#302451]">
                    <input
                      type="checkbox"
                      name="enabled"
                      defaultChecked={row.enabled}
                      className="h-4 w-4 accent-[#302451]"
                    />
                    <span>Show page</span>
                  </label>
                  <button className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#302451] px-4 text-xs font-bold text-white shadow-xs transition hover:bg-[#41326c]">
                    <Check size={14} /> Save
                  </button>
                </div>
              </form>
            );
          })}
        </div>
      )}
    </div>
  );
}
