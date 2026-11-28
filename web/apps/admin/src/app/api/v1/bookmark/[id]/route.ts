import { requireToken } from "@/app/api/utils/auth";
import { isUniqueViolation } from "@/app/api/utils/db-error";
import { readJsonBody } from "@/app/api/utils/request";
import { Bookmark } from "api";
import { BookmarkService } from "@/services/bookmark";
import { getReasonPhrase, StatusCodes } from "http-status-codes";
import { serializeError } from "serialize-error";
import { treeifyError } from "zod";

export async function GET(
  req: Request,
  ctx: RouteContext<"/api/v1/bookmark/[id]">,
) {
  const auth = await requireToken(req);
  if (!auth.isOk()) {
    const { error, status } = auth.error;
    return Response.json({ error }, { status });
  }

  const { id } = await ctx.params;
  const { success, data, error } = Bookmark.get.input.safeParse({ id });
  if (!success) {
    return Response.json(
      { error: treeifyError(error) },
      { status: StatusCodes.BAD_REQUEST },
    );
  }

  const result = await BookmarkService.get(data);
  if (result.isErr()) {
    return Response.json(
      { error: serializeError(result.error) },
      { status: StatusCodes.INTERNAL_SERVER_ERROR },
    );
  }

  if (result.value === null) {
    const status = StatusCodes.NOT_FOUND;
    return Response.json({ error: getReasonPhrase(status) }, { status });
  }

  return Response.json({ data: result.value }, { status: StatusCodes.OK });
}

export async function DELETE(
  req: Request,
  ctx: RouteContext<"/api/v1/bookmark/[id]">,
) {
  const auth = await requireToken(req);
  if (!auth.isOk()) {
    const { error, status } = auth.error;
    return Response.json({ error }, { status });
  }

  const { id } = await ctx.params;
  const { success, data, error } = Bookmark.delete.input.safeParse([id]);
  if (!success) {
    return Response.json(
      { error: treeifyError(error) },
      { status: StatusCodes.BAD_REQUEST },
    );
  }

  const result = await BookmarkService.remove(data);
  if (result.isErr()) {
    return Response.json(
      { error: serializeError(result.error) },
      { status: StatusCodes.INTERNAL_SERVER_ERROR },
    );
  }

  return new Response(null, { status: StatusCodes.NO_CONTENT });
}

export async function PUT(
  req: Request,
  ctx: RouteContext<"/api/v1/bookmark/[id]">,
) {
  const auth = await requireToken(req);
  if (!auth.isOk()) {
    const { error, status } = auth.error;
    return Response.json({ error }, { status });
  }

  const { id } = await ctx.params;
  const body = await readJsonBody(req);
  if (body.isErr()) {
    const { error, status } = body.error;
    return Response.json({ error }, { status });
  }

  const { success, data, error } = Bookmark.update.input.safeParse({
    ...body.value,
    id,
  });
  if (!success) {
    return Response.json(
      { error: treeifyError(error) },
      { status: StatusCodes.BAD_REQUEST },
    );
  }

  const result = await BookmarkService.update(data);
  if (result.isErr()) {
    if (isUniqueViolation(result.error)) {
      const status = StatusCodes.CONFLICT;
      return Response.json({ error: getReasonPhrase(status) }, { status });
    }

    return Response.json(
      { error: serializeError(result.error) },
      { status: StatusCodes.INTERNAL_SERVER_ERROR },
    );
  }

  return new Response(null, { status: StatusCodes.NO_CONTENT });
}
