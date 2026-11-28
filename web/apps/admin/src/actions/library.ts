"use server";

import { readListQuery, type ListQuery } from "@/common/filter";
import { requireSession } from "@/infra/auth";
import { idList, Library, url as urlSchema } from "api";
import type { WebMetadata } from "@/models/infra";
import { LibraryService } from "@/services/library";
import { MetadataService } from "@/services/metadata";
import type { ActionResult, ServiceValue } from "./utils";
import { prettifyError } from "zod";

export async function createLibrary(
  _prevState: unknown,
  form: FormData,
): Promise<ActionResult<string[]>> {
  await requireSession();
  const param = Object.fromEntries(form.entries());
  const { success, data, error } = Library.create.input.safeParse([param]);
  if (!success) {
    return {
      ok: false,
      error: new Error(prettifyError(error)),
    };
  }
  const result = await LibraryService.create(data);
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

export async function getLibraryMetadata(
  url: string,
): Promise<ActionResult<WebMetadata>> {
  await requireSession();
  const { success, data, error } = urlSchema.safeParse(url);
  if (!success) {
    return {
      ok: false,
      error: new Error(prettifyError(error)),
    };
  }
  const result = await MetadataService.get(data);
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

export async function updateLibrary(
  _prevState: unknown,
  form: FormData,
): Promise<ActionResult<null>> {
  await requireSession();
  const param = Object.fromEntries(form.entries());
  const { success, data, error } = Library.update.input.safeParse(param);
  if (!success) {
    return {
      ok: false,
      error: new Error(prettifyError(error)),
    };
  }
  const result = await LibraryService.update(data);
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

export async function removeLibrary(id: string): Promise<ActionResult<null>> {
  await requireSession();
  const { success, data, error } = Library.delete.input.safeParse([id]);
  if (!success) {
    return {
      ok: false,
      error: new Error(prettifyError(error)),
    };
  }
  const result = await LibraryService.remove(data);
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

export async function listLibraryOptions(
  keyword: string,
  page: number,
  size: number,
): Promise<
  ActionResult<{ list: { id: string; name: string }[]; count: number }>
> {
  await requireSession();
  const { success, data, error } = Library.list.input.safeParse({
    filter: [{ name: keyword || undefined }],
    sort: [
      { field: "createAt", direction: "asc" },
      { field: "id", direction: "asc" },
    ],
    pagination: { page, size },
  });
  if (!success) {
    return {
      ok: false,
      error: new Error(prettifyError(error)),
    };
  }
  const result = await LibraryService.list(data);
  if (result.isErr()) {
    return {
      ok: false,
      error: result.error,
    };
  }
  const { list, count } = result.value;
  return {
    ok: true,
    data: {
      list: list.map(({ id, name }) => ({ id, name })),
      count,
    },
  };
}

export async function getLibraryNames(
  ids: string[],
): Promise<ActionResult<{ id: string; name: string }[]>> {
  await requireSession();
  const { success, data, error } = idList.safeParse(ids);
  if (!success) {
    return {
      ok: false,
      error: new Error(prettifyError(error)),
    };
  }
  const result = await LibraryService.getByIds(data);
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

export async function listLibrary(
  params: ListQuery,
): Promise<ActionResult<ServiceValue<ReturnType<typeof LibraryService.list>>>> {
  await requireSession();
  const { success, data, error } = Library.list.input.safeParse(
    readListQuery(params),
  );
  if (!success) {
    return {
      ok: false,
      error: new Error(prettifyError(error)),
    };
  }
  const result = await LibraryService.list(data);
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

export async function getLibrary(
  id: string,
): Promise<ActionResult<ServiceValue<ReturnType<typeof LibraryService.get>>>> {
  await requireSession();
  const { success, data, error } = Library.get.input.safeParse({ id });
  if (!success) {
    return {
      ok: false,
      error: new Error(prettifyError(error)),
    };
  }
  const result = await LibraryService.get(data);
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
