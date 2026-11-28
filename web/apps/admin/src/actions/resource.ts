"use server";

import { readListQuery, type ListQuery } from "@/common/filter";
import { requireSession } from "@/infra/auth";
import { Resource, url as urlSchema } from "api";
import type { WebMetadata } from "@/models/infra";
import { MetadataService } from "@/services/metadata";
import { ResourceService } from "@/services/resource";
import type { ActionResult, ServiceValue } from "./utils";
import { prettifyError } from "zod";

export async function createResource(
  _prevState: unknown,
  form: FormData,
): Promise<ActionResult<string[]>> {
  await requireSession();
  const param = {
    ...Object.fromEntries(form.entries()),
    libraryId: form.get("libraryId") || null,
    bookmarkId: form.get("bookmarkId") || null,
  };
  const { success, data, error } = Resource.create.input.safeParse([param]);
  if (!success) {
    return {
      ok: false,
      error: new Error(prettifyError(error)),
    };
  }
  const result = await ResourceService.create(data);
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

export async function getResourceMetadata(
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

export async function updateResource(
  _prevState: unknown,
  form: FormData,
): Promise<ActionResult<null>> {
  await requireSession();
  const param = {
    ...Object.fromEntries(form.entries()),
    libraryId: form.get("libraryId") || null,
    bookmarkId: form.get("bookmarkId") || null,
  };
  const { success, data, error } = Resource.update.input.safeParse(param);
  if (!success) {
    return {
      ok: false,
      error: new Error(prettifyError(error)),
    };
  }
  const result = await ResourceService.update(data);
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

export async function removeResource(id: string): Promise<ActionResult<null>> {
  await requireSession();
  const { success, data, error } = Resource.delete.input.safeParse([id]);
  if (!success) {
    return {
      ok: false,
      error: new Error(prettifyError(error)),
    };
  }
  const result = await ResourceService.remove(data);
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

export async function listResource(
  params: ListQuery,
): Promise<
  ActionResult<ServiceValue<ReturnType<typeof ResourceService.list>>>
> {
  await requireSession();
  const { success, data, error } = Resource.list.input.safeParse(
    readListQuery(params),
  );
  if (!success) {
    return {
      ok: false,
      error: new Error(prettifyError(error)),
    };
  }
  const result = await ResourceService.list(data);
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

export async function getResource(
  id: string,
): Promise<ActionResult<ServiceValue<ReturnType<typeof ResourceService.get>>>> {
  await requireSession();
  const { success, data, error } = Resource.get.input.safeParse({ id });
  if (!success) {
    return {
      ok: false,
      error: new Error(prettifyError(error)),
    };
  }
  const result = await ResourceService.get(data);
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
