import { listSummary } from "@/actions/summary";
import type { ListQuery } from "@/common/filter";
import { applyListDefaults } from "@/common/list";
import { autoRedirectOnDemand } from "@/common/utils";
import { requireSession } from "@/infra/auth";
import { Summary } from "@/models/api";
import type { TimestampFields } from "@/models/types";
import { notFound } from "next/navigation";
import { use } from "react";
import { type z } from "zod";
import { TableDateFilter } from "../../../components/TableDateFilter";
import { TableSearch } from "../../../components/TableSearch";
import { SummaryTable } from "./components/SummaryTable";

const FIELDS = [{ id: "url", label: "URL" }] as const;

type SummaryFilter = z.infer<typeof Summary.list>["filter"][number];

const DATE_FIELDS = [
  { id: "createAt", label: "Created" },
  { id: "updateAt", label: "Updated" },
] as const satisfies TimestampFields<SummaryFilter>;

export default function SummaryPage({
  searchParams,
}: PageProps<"/summary"> & {
  searchParams: Promise<ListQuery>;
}) {
  use(requireSession());
  const params = use(searchParams);
  autoRedirectOnDemand("/summary", params, applyListDefaults);

  const result = use(listSummary(params));
  if (!result.ok) {
    console.log(result.error);
    notFound();
  }

  const { list, count } = result.data;
  return (
    <div className="flex h-full min-h-0 flex-col gap-3">
      <div className="min-h-0 h-full flex flex-col gap-3">
        <div className="flex flex-wrap gap-3 justify-between @toolbar-md:flex-nowrap">
          <TableDateFilter fields={DATE_FIELDS} />
          <TableSearch fields={FIELDS} />
        </div>
        <SummaryTable items={list} count={count} />
      </div>
    </div>
  );
}
