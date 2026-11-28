import { requireToken } from "@/app/api/utils/auth";
import { isUniqueViolation } from "@/app/api/utils/db-error";
import { readJsonBody } from "@/app/api/utils/request";
import { readListQueryStrict } from "@/common/filter";
import { Annotation } from "api";
import { AnnotationService } from "@/services/annotation";
import { getReasonPhrase, StatusCodes } from "http-status-codes";
import { NextRequest } from "next/server";
import { serializeError } from "serialize-error";
import z from "zod";
import { treeifyError } from "zod";

export async function GET(req: NextRequest) {
  const auth = await requireToken(req);
  if (!auth.isOk()) {
    const { error, status } = auth.error;
    return Response.json({ error }, { status });
  }

  const { searchParams } = req.nextUrl;
  const query = readListQueryStrict({
    filter: searchParams.get("filter") ?? undefined,
    sort: searchParams.get("sort") ?? undefined,
    page: searchParams.get("page") ?? undefined,
    size: searchParams.get("size") ?? undefined,
  });
  if (query.isErr()) {
    return Response.json(
      { error: query.error.message },
      { status: StatusCodes.BAD_REQUEST },
    );
  }
  const { success, data, error } = Annotation.list.input.safeParse(query.value);
  if (!success) {
    return Response.json(
      { error: treeifyError(error) },
      { status: StatusCodes.BAD_REQUEST },
    );
  }

  const result = await AnnotationService.list(data);
  if (result.isErr()) {
    return Response.json(
      { error: serializeError(result.error) },
      { status: StatusCodes.INTERNAL_SERVER_ERROR },
    );
  }

  return Response.json({ data: result.value }, { status: StatusCodes.OK });
}

const createRequest = z.object({
  items: Annotation.create.input,
});

export async function POST(req: Request) {
  const auth = await requireToken(req);
  if (!auth.isOk()) {
    const { error, status } = auth.error;
    return Response.json({ error }, { status });
  }

  const body = await readJsonBody(req);
  if (body.isErr()) {
    const { error, status } = body.error;
    return Response.json({ error }, { status });
  }

  const { success, data, error } = createRequest.safeParse(body.value);
  if (!success) {
    return Response.json(
      { error: treeifyError(error) },
      { status: StatusCodes.BAD_REQUEST },
    );
  }

  const result = await AnnotationService.create(data.items);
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

  return Response.json({ ids: result.value }, { status: StatusCodes.CREATED });
}

export async function DELETE(req: NextRequest) {
  const auth = await requireToken(req);
  if (!auth.isOk()) {
    const { error, status } = auth.error;
    return Response.json({ error }, { status });
  }

  const ids = [
    ...new Set(
      req.nextUrl.searchParams
        .getAll("ids")
        .flatMap((value) => value.split(","))
        .map((value) => value.trim())
        .filter(Boolean),
    ),
  ];
  const { success, data, error } = Annotation.delete.input.safeParse(ids);
  if (!success) {
    return Response.json(
      { error: treeifyError(error) },
      { status: StatusCodes.BAD_REQUEST },
    );
  }

  const result = await AnnotationService.remove(data);
  if (result.isErr()) {
    return Response.json(
      { error: serializeError(result.error) },
      { status: StatusCodes.INTERNAL_SERVER_ERROR },
    );
  }

  return new Response(null, { status: StatusCodes.NO_CONTENT });
}
