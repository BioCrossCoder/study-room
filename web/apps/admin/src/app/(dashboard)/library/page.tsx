import { listLibrary } from "@/actions/library";
import type { ListQuery } from "@/common/filter";
import { applyListDefaults } from "@/common/list";
import { autoRedirectOnDemand } from "@/common/utils";
import { requireSession } from "@/infra/auth";
import { Library } from "@/models/api";
import type { TimestampFields } from "@/models/types";
import { notFound } from "next/navigation";
import { use } from "react";
import { type z } from "zod";
import { TableDateFilter } from "../../../components/TableDateFilter";
import { TableSearch } from "../../../components/TableSearch";
import { CreateButton } from "../components/CreateButton";
import { LibraryTable } from "./components/LibraryTable";

const FIELDS = [{ id: "name", label: "Name" }] as const;

type LibraryFilter = z.infer<typeof Library.list>["filter"][number];

const DATE_FIELDS = [
  { id: "createAt", label: "Created" },
  { id: "updateAt", label: "Updated" },
] as const satisfies TimestampFields<LibraryFilter>;

export default function LibraryPage({
  searchParams,
}: PageProps<"/library"> & {
  searchParams: Promise<ListQuery>;
}) {
  use(requireSession());
  const params = use(searchParams);
  autoRedirectOnDemand("/library", params, applyListDefaults);

  const result = use(listLibrary(params));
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
          <div className="flex w-full gap-3 @toolbar-md:w-auto">
            <TableSearch fields={FIELDS} />
            <CreateButton resource="library" />
          </div>
        </div>
        <LibraryTable items={list} count={count} />
      </div>
    </div>
  );
}
