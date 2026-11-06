import "server-only";

import { auth } from "@/infra/auth";
import { wrapError } from "common";
import { getReasonPhrase, StatusCodes } from "http-status-codes";
import { err, ok, Result, ResultAsync } from "neverthrow";
import { serializeError } from "serialize-error";
import { ApiError } from "./types";

export async function requireToken(
  req: Request,
): Promise<Result<null, ApiError>> {
  const result = await ResultAsync.fromPromise(
    auth.api.getSession({ headers: req.headers }),
    wrapError,
  );

  if (result.isErr()) {
    return err({
      error: serializeError(result.error),
      status: StatusCodes.INTERNAL_SERVER_ERROR,
    });
  }

  if (result.value === null) {
    const status = StatusCodes.UNAUTHORIZED;
    return err({ error: getReasonPhrase(status), status });
  }

  return ok(null);
}
