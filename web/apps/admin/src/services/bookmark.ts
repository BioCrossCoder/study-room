import "server-only";

import { db } from "@/infra/db";
import { bookmark, resource } from "@/models/orm";
import { Bookmark } from "api";
import { wrapError } from "common";
import { eq, inArray, operators } from "drizzle-orm";
import type { Operators, SQL } from "drizzle-orm";
import { err, ok, Result, ResultAsync } from "neverthrow";
import { v7 as uuidV7 } from "uuid";
import z from "zod";
import { buildOrder, buildTimeFilter, pager } from "./utils";

export const BookmarkService = { create, update, remove, get, list };

async function create(
  data: z.infer<typeof Bookmark.create.input>,
): Promise<Result<z.infer<typeof Bookmark.create.output>, Error>> {
  const createAt = new Date();
  const ids = new Array<string>();
  const values = data.map((item) => {
    const id = uuidV7();
    ids.push(id);
    return {
      id,
      ...item,
      createAt,
      updateAt: createAt,
    };
  });
  const result = await ResultAsync.fromPromise(
    db.insert(bookmark).values(values),
    wrapError,
  );
  return result.isOk() ? ok(ids) : err(result.error);
}

async function update(
  data: z.infer<typeof Bookmark.update.input>,
): Promise<Result<z.infer<typeof Bookmark.update.output>, Error>> {
  const { id, xpath, offset } = data;
  const values = {
    xpath,
    offset,
    updateAt: new Date(),
  };
  const result = await ResultAsync.fromPromise(
    db.update(bookmark).set(values).where(eq(bookmark.id, id)),
    wrapError,
  );
  return result.isOk() ? ok(null) : err(result.error);
}

async function remove(
  ids: z.infer<typeof Bookmark.delete.input>,
): Promise<Result<z.infer<typeof Bookmark.delete.output>, Error>> {
  const result = await ResultAsync.fromPromise(
    db.transaction(async (tx) => {
      await tx
        .update(resource)
        .set({ bookmarkId: null })
        .where(inArray(resource.bookmarkId, ids));
      await tx.delete(bookmark).where(inArray(bookmark.id, ids));
    }),
    wrapError,
  );
  return result.isOk() ? ok(null) : err(result.error);
}

async function get(where: z.infer<typeof Bookmark.get.input>): Promise<
  Result<z.infer<typeof Bookmark.get.output> | null, Error>
> {
  const result = await ResultAsync.fromPromise(
    db.query.bookmark.findFirst({
      where,
      with: {
        resources: true,
      },
    }),
    wrapError,
  );
  return result.isOk() ? ok(result.value ?? null) : err(result.error);
}

async function list(
  params: z.infer<typeof Bookmark.list.input>,
): Promise<Result<z.infer<typeof Bookmark.list.output>, Error>> {
  const { filter, sort, pagination } = params;
  const RAW = buildWhere(filter);
  const result = await ResultAsync.fromPromise(
    db.transaction(async (tx) => {
      const list = await tx.query.bookmark.findMany({
        where: { RAW },
        orderBy: (fields) => buildOrder(sort, fields),
        ...pager(pagination),
      });
      const count = await tx.$count(bookmark, RAW(bookmark, operators));
      return { list, count };
    }),
    wrapError,
  );
  return result.isOk() ? ok(result.value) : err(result.error);
}

function buildWhere(filter: z.infer<typeof Bookmark.list.input>["filter"]) {
  return (table: typeof bookmark, { and, or, like }: Operators) => {
    const conditions = new Array<SQL | undefined>();
    for (const param of filter ?? []) {
      const subConditions = new Array<SQL | undefined>();
      if (param.url) {
        subConditions.push(like(table.url, `%${param.url}%`));
      }
      if (param.createAt) {
        subConditions.push(buildTimeFilter(param.createAt, table.createAt));
      }
      if (param.updateAt) {
        subConditions.push(buildTimeFilter(param.updateAt, table.updateAt));
      }
      if (subConditions.length > 0) {
        conditions.push(and(...subConditions));
      }
    }
    return or(...conditions)!;
  };
}
