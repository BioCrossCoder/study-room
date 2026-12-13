import type { SortItem } from "common";
import { err, ok, Result } from "neverthrow";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "./list";

export type ListQuery = {
  filter?: string;
  sort?: string;
  page?: string;
  size?: string;
};

type ListQueryParams = {
  filter: Record<string, unknown>[];
  sort: SortItem[];
  pagination: { page: number; size: number };
};

function parseListParam(
  raw: string | null | undefined,
  name = "value",
): Result<Record<string, unknown>[], Error> {
  if (!raw) {
    return ok([]);
  }
  const message = `"${name}" must be a JSON array`;
  return Result.fromThrowable(
    (value: string) => JSON.parse(value) as unknown,
    () => new Error(message),
  )(raw).andThen((value) =>
    Array.isArray(value)
      ? ok(value as Record<string, unknown>[])
      : err(new Error(message)),
  );
}

export function safeParseJsonArray(
  raw: string | null | undefined,
): Record<string, unknown>[] {
  return parseListParam(raw).unwrapOr([]);
}

export function readListQuery(params: ListQuery): ListQueryParams {
  return {
    filter: safeParseJsonArray(params.filter),
    sort: safeParseJsonArray(params.sort) as SortItem[],
    pagination: {
      page: Number.parseInt(params.page ?? DEFAULT_PAGE, 10),
      size: Number.parseInt(params.size ?? DEFAULT_PAGE_SIZE, 10),
    },
  };
}

export function readListQueryStrict(
  params: ListQuery,
): Result<ListQueryParams, Error> {
  const filter = parseListParam(params.filter, "filter");
  if (filter.isErr()) {
    return err(filter.error);
  }
  const sort = parseListParam(params.sort, "sort");
  if (sort.isErr()) {
    return err(sort.error);
  }
  if (!params.page || !params.size) {
    return err(new Error('"page" and "size" are required'));
  }
  return ok({
    filter: filter.value,
    sort: sort.value as SortItem[],
    pagination: {
      page: Number(params.page),
      size: Number(params.size),
    },
  });
}
