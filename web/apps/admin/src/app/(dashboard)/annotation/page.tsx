import { listAnnotation } from "@/actions/annotation";
import type { ListQuery } from "@/common/filter";
import { applyListDefaults } from "@/common/list";
import { autoRedirectOnDemand } from "@/common/utils";
import { requireSession } from "@/infra/auth";
import { Annotation } from "@/models/api";
import type { TimestampFields } from "@/models/types";
import { notFound } from "next/navigation";
import { use } from "react";
import { type z } from "zod";
import { TableDateFilter } from "../../../components/TableDateFilter";
import { AnnotationTable } from "./components/AnnotationTable";

type AnnotationFilter = z.infer<typeof Annotation.list>["filter"][number];

const DATE_FIELDS = [
  { id: "createAt", label: "Created" },
  { id: "updateAt", label: "Updated" },
] as const satisfies TimestampFields<AnnotationFilter>;

export default function AnnotationPage({
  searchParams,
}: PageProps<"/annotation"> & {
  searchParams: Promise<ListQuery>;
}) {
  use(requireSession());
  const params = use(searchParams);
  autoRedirectOnDemand("/annotation", params, applyListDefaults);

  const result = use(listAnnotation(params));
  if (!result.ok) {
    console.log(result.error);
    notFound();
  }

  const { list, count } = result.data;
  return (
    <div className="flex h-full min-h-0 flex-col gap-3">
      <div className="min-h-0 h-full flex flex-col gap-3">
        <TableDateFilter fields={DATE_FIELDS} />
        <AnnotationTable items={list} count={count} />
      </div>
    </div>
  );
}
