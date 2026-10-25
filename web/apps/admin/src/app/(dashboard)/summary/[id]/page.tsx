import { getSummary } from "@/actions/summary";
import { requireSession } from "@/infra/auth";
import { notFound } from "next/navigation";
import { use } from "react";
import { SummaryDetailsCard } from "./components/SummaryDetailsCard";

export default function SummaryDetailPage({
  params,
}: PageProps<"/summary/[id]">) {
  use(requireSession());
  const { id } = use(params);

  const result = use(getSummary(id));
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
      <SummaryDetailsCard item={item} />
    </div>
  );
}
