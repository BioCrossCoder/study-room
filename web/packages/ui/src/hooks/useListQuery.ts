"use client";

import {
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
  DEFAULT_SORT,
  safeParseJsonArray,
} from "api";
import type { SortItem } from "common";
import { use, useTransition } from "react";
import { UiRouterContext } from "../contexts";

export function useListQuery<T extends SortItem = SortItem>() {
  const router = use(UiRouterContext)!;
  const [isPending, startTransition] = useTransition();

  const searchParams = router.search;
  const filters = safeParseJsonArray(searchParams.get("filter"));
  const base = filters[0] ?? {};
  const sort = safeParseJsonArray(searchParams.get("sort")) as T[];
  const primary = sort[0] ?? (DEFAULT_SORT as T);
  const page = Number.parseInt(searchParams.get("page") ?? DEFAULT_PAGE, 10);
  const size = Number.parseInt(
    searchParams.get("size") ?? DEFAULT_PAGE_SIZE,
    10,
  );

  const navigate = (
    mutate: (query: URLSearchParams) => void,
    resetPage: boolean,
  ) => {
    const query = new URLSearchParams(searchParams);
    mutate(query);
    if (resetPage) {
      query.set("page", DEFAULT_PAGE);
    }
    const href = `${router.pathname}?${query.toString()}`;
    startTransition(() => {
      router.navigate(href);
    });
  };

  const applyFilter = (next: Record<string, unknown>[]) => {
    navigate((query) => query.set("filter", JSON.stringify(next)), true);
  };

  const toggleSort = (field: T["field"]) => {
    navigate(
      (query) =>
        query.set(
          "sort",
          JSON.stringify([
            {
              field,
              direction:
                primary.field === field && primary.direction === "desc"
                  ? "asc"
                  : "desc",
            },
            { field: "id", direction: "desc" },
          ]),
        ),
      true,
    );
  };

  const goToPage = (nextPage: number, nextSize: number = size) => {
    navigate((query) => {
      query.set("page", String(nextPage));
      query.set("size", String(nextSize));
    }, false);
  };

  return {
    filters,
    base,
    primary,
    isPending,
    page,
    size,
    applyFilter,
    toggleSort,
    goToPage,
  };
}
