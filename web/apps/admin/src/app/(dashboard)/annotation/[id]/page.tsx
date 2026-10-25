import { getAnnotation } from "@/actions/annotation";
import { requireSession } from "@/infra/auth";
import { notFound } from "next/navigation";
import { use } from "react";
import { AnnotationDetailsCard } from "./components/AnnotationDetailsCard";

export default function AnnotationDetailPage({
  params,
}: PageProps<"/annotation/[id]">) {
  use(requireSession());
  const { id } = use(params);

  const result = use(getAnnotation(id));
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
      <AnnotationDetailsCard item={item} />
    </div>
  );
}
