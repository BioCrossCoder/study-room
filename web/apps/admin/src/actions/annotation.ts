"use server";

import { readListQuery, type ListQuery } from "@/common/filter";
import { requireSession } from "@/infra/auth";
import { Annotation } from "api";
import { AnnotationService } from "@/services/annotation";
import type { ActionResult, ServiceValue } from "./utils";
import { prettifyError } from "zod";

export async function removeAnnotation(
  id: string,
): Promise<ActionResult<null>> {
  await requireSession();
  const { success, data, error } = Annotation.delete.input.safeParse([id]);
  if (!success) {
    return {
      ok: false,
      error: new Error(prettifyError(error)),
    };
  }
  const result = await AnnotationService.remove(data);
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

export async function listAnnotation(
  params: ListQuery,
): Promise<
  ActionResult<ServiceValue<ReturnType<typeof AnnotationService.list>>>
> {
  await requireSession();
  const { success, data, error } = Annotation.list.input.safeParse(
    readListQuery(params),
  );
  if (!success) {
    return {
      ok: false,
      error: new Error(prettifyError(error)),
    };
  }
  const result = await AnnotationService.list(data);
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

export async function getAnnotation(
  id: string,
): Promise<
  ActionResult<ServiceValue<ReturnType<typeof AnnotationService.get>>>
> {
  await requireSession();
  const { success, data, error } = Annotation.get.input.safeParse({ id });
  if (!success) {
    return {
      ok: false,
      error: new Error(prettifyError(error)),
    };
  }
  const result = await AnnotationService.get(data);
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
