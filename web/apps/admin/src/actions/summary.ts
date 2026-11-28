"use server";

import { readListQuery, type ListQuery } from "@/common/filter";
import { requireSession } from "@/infra/auth";
import { Summary } from "api";
import { SummaryService } from "@/services/summary";
import type { ActionResult, ServiceValue } from "./utils";
import { prettifyError } from "zod";

export async function removeSummary(id: string): Promise<ActionResult<null>> {
  await requireSession();
  const { success, data, error } = Summary.delete.input.safeParse([id]);
  if (!success) {
    return {
      ok: false,
      error: new Error(prettifyError(error)),
    };
  }
  const result = await SummaryService.remove(data);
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

export async function listSummary(
  params: ListQuery,
): Promise<ActionResult<ServiceValue<ReturnType<typeof SummaryService.list>>>> {
  await requireSession();
  const { success, data, error } = Summary.list.input.safeParse(
    readListQuery(params),
  );
  if (!success) {
    return {
      ok: false,
      error: new Error(prettifyError(error)),
    };
  }
  const result = await SummaryService.list(data);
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

export async function getSummary(
  id: string,
): Promise<ActionResult<ServiceValue<ReturnType<typeof SummaryService.get>>>> {
  await requireSession();
  const { success, data, error } = Summary.get.input.safeParse({ id });
  if (!success) {
    return {
      ok: false,
      error: new Error(prettifyError(error)),
    };
  }
  const result = await SummaryService.get(data);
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
