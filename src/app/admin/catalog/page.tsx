import { requireAdmin } from "@/lib/auth";
import CatalogManager from "@/components/admin/CatalogManager";
import type { CatalogItem } from "@/lib/catalog";
import { AlertTriangle } from "lucide-react";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase
    .from("catalog_items")
    .select("*")
    .order("display_order");

  if (error) {
    const isSetup = ["42P01", "PGRST205"].includes(error.code);
    return (
      <div
        role="alert"
        className="mx-auto max-w-2xl rounded-2xl border border-amber-200 bg-white p-7 shadow-xs"
      >
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <AlertTriangle size={20} />
          </span>
          <div>
            <h1 className="text-lg font-bold text-[#1f1b2d]">
              {isSetup ? "Catalog setup required" : "Unable to load catalog"}
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-[#6b6578]">
              {isSetup
                ? "Apply supabase/catalog.sql in the Supabase SQL editor to enable plans and templates."
                : "Check the database connection and access permissions, then reload this page."}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <CatalogManager
      key={type}
      initialKind={type === "templates" ? "templates" : "plans"}
      items={(data ?? []) as CatalogItem[]}
    />
  );
}
