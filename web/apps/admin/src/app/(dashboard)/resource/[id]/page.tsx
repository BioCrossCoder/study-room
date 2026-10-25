import { getResource } from "@/actions/resource";
import { requireSession } from "@/infra/auth";
import { notFound } from "next/navigation";
import { use } from "react";
import { ResourceCard } from "./components/ResourceCard";

export default function ResourceDetailPage({
  params,
}: PageProps<"/resource/[id]">) {
  use(requireSession());
  const { id } = use(params);

  const result = use(getResource(id));
  if (!result.ok) {
    console.log(result.error);
    notFound();
  }

  const item = result.data;
  if (!item) {
    notFound();
  }

  return (
    <div className="flex h-full min-h-0 flex-col gap-3">
      <ResourceCard item={item} />
    </div>
  );
}
