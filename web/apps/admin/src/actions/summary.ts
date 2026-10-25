"use server";

import { readListQuery, type ListQuery } from "@/common/filter";
import { Summary } from "@/models/api";
import { SummaryService } from "@/services/summary";
import type { ActionResult, ServiceValue } from "./utils";
import { prettifyError } from "zod";

export async function removeSummary(id: string): Promise<ActionResult<null>> {
  const { success, data, error } = Summary.delete.safeParse([id]);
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
  const { success, data, error } = Summary.list.safeParse(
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
  const { success, data, error } = Summary.get.safeParse({ id });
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
