import { getLibraryNames } from "@/actions/library";
import { listResource } from "@/actions/resource";
import type { ListQuery } from "@/common/filter";
import { applyListDefaults } from "@/common/list";
import { autoRedirectOnDemand } from "@/common/utils";
import { requireSession } from "@/infra/auth";
import { Resource } from "@/models/api";
import type { TimestampFields } from "@/models/types";
import { notFound } from "next/navigation";
import { use } from "react";
import { type z } from "zod";
import { TableDateFilter } from "../../../components/TableDateFilter";
import { TableSearch } from "../../../components/TableSearch";
import { CreateButton } from "../components/CreateButton";
import { ResourceTable } from "./components/ResourceTable";

const FIELDS = [{ id: "name", label: "Name" }] as const;

type ResourceFilter = z.infer<typeof Resource.list>["filter"][number];

const DATE_FIELDS = [
  { id: "createAt", label: "Created" },
  { id: "updateAt", label: "Updated" },
  { id: "lastVisit", label: "Last Visit" },
] as const satisfies TimestampFields<ResourceFilter>;

export default function ResourcePage({
  searchParams,
}: PageProps<"/resource"> & {
  searchParams: Promise<ListQuery>;
}) {
  use(requireSession());
  const params = use(searchParams);
  autoRedirectOnDemand("/resource", params, applyListDefaults);

  const result = use(listResource(params));
  if (!result.ok) {
    console.log(result.error);
    notFound();
  }

  const { list, count } = result.data;
  const libraryIds = [
    ...new Set(
      list.flatMap((item) => (item.libraryId ? [item.libraryId] : [])),
    ),
  ];
  const names = use(getLibraryNames(libraryIds));
  if (!names.ok) {
    console.log(names.error);
  }
  const libraries = names.ok ? names.data : [];
  return (
    <div className="flex h-full min-h-0 flex-col gap-3">
      <div className="min-h-0 h-full flex flex-col gap-3">
        <div className="flex flex-wrap gap-3 justify-between @toolbar-md:flex-nowrap">
          <TableDateFilter fields={DATE_FIELDS} />
          <div className="flex w-full gap-3 @toolbar-md:w-auto">
            <TableSearch fields={FIELDS} />
            <CreateButton resource="resource" />
          </div>
        </div>
        <ResourceTable items={list} count={count} libraries={libraries} />
      </div>
    </div>
  );
}
