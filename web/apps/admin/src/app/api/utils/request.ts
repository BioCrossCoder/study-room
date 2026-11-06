import { wrapError } from "common";
import { StatusCodes } from "http-status-codes";
import { err, ok, Result, ResultAsync } from "neverthrow";
import { ApiError } from "./types";

export async function readJsonBody(
  req: Request,
): Promise<Result<Record<string, unknown>, ApiError>> {
  const body = await ResultAsync.fromPromise(req.json(), wrapError);
  if (body.isErr()) {
    return err({
      error: body.error,
      status: StatusCodes.BAD_REQUEST,
    });
  }

  if (
    typeof body.value !== "object" ||
    body.value === null ||
    Array.isArray(body.value)
  ) {
    return err({
      error: "Request body must be a JSON object",
      status: StatusCodes.BAD_REQUEST,
    });
  }

  return ok(body.value as Record<string, unknown>);
}
