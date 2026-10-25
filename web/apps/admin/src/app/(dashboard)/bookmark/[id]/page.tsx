import { getBookmark } from "@/actions/bookmark";
import { ResourcesCard } from "@/app/(dashboard)/components/ResourcesCard";
import { requireSession } from "@/infra/auth";
import { notFound } from "next/navigation";
import { use } from "react";
import { BookmarkDetailsCard } from "./components/BookmarkDetailsCard";

export default function BookmarkDetailPage({
  params,
}: PageProps<"/bookmark/[id]">) {
  use(requireSession());
  const { id } = use(params);

  const result = use(getBookmark(id));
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
      <BookmarkDetailsCard item={item} />
      <ResourcesCard resources={resources} />
    </div>
  );
}
