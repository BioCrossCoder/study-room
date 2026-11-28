"use server";

import { readListQuery, type ListQuery } from "@/common/filter";
import { requireSession } from "@/infra/auth";
import { Bookmark } from "api";
import { BookmarkService } from "@/services/bookmark";
import type { ActionResult, ServiceValue } from "./utils";
import { prettifyError } from "zod";

export async function removeBookmark(id: string): Promise<ActionResult<null>> {
  await requireSession();
  const { success, data, error } = Bookmark.delete.input.safeParse([id]);
  if (!success) {
    return {
      ok: false,
      error: new Error(prettifyError(error)),
    };
  }
  const result = await BookmarkService.remove(data);
  const ok = result.isOk();
  return ok
    ? {
        ok,
        data: result.value,
      }
    : {
        ok,
        error: result.error,
      };
}

export async function listBookmark(
  params: ListQuery,
): Promise<
  ActionResult<ServiceValue<ReturnType<typeof BookmarkService.list>>>
> {
  await requireSession();
  const { success, data, error } = Bookmark.list.input.safeParse(
    readListQuery(params),
  );
  if (!success) {
    return {
      ok: false,
      error: new Error(prettifyError(error)),
    };
  }
  const result = await BookmarkService.list(data);
  if (result.isErr()) {
    return {
      ok: false,
      error: result.error,
    };
  }
  return {
    ok: true,
    data: result.value,
  };
}

export async function getBookmark(
  id: string,
): Promise<ActionResult<ServiceValue<ReturnType<typeof BookmarkService.get>>>> {
  await requireSession();
  const { success, data, error } = Bookmark.get.input.safeParse({ id });
  if (!success) {
    return {
      ok: false,
      error: new Error(prettifyError(error)),
    };
  }
  const result = await BookmarkService.get(data);
  if (result.isErr()) {
    return {
      ok: false,
      error: result.error,
    };
  }
  return {
    ok: true,
    data: result.value,
  };
}
