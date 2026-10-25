import { getLibrary } from "@/actions/library";
import { ResourcesCard } from "@/app/(dashboard)/components/ResourcesCard";
import { requireSession } from "@/infra/auth";
import { notFound } from "next/navigation";
import { use } from "react";
import { LibraryCard } from "./components/LibraryCard";

export default function LibraryDetailPage({
  params,
}: PageProps<"/library/[id]">) {
  use(requireSession());
  const { id } = use(params);

  const result = use(getLibrary(id));
  if (!result.ok) {
    console.log(result.error);
    notFound();
  }

  const item = result.data;
  if (!item) {
    notFound();
  }

  const { resources } = item;
  return (
    <div className="flex h-full min-h-0 flex-col gap-3">
      <LibraryCard item={item} />
      <ResourcesCard resources={resources} />
    </div>
  );
}
