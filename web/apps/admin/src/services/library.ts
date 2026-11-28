import "server-only";

import { db } from "@/infra/db";
import { library, resource } from "@/models/orm";
import { Library } from "api";
import { wrapError } from "common";
import { eq, inArray, operators } from "drizzle-orm";
import type { Operators, SQL } from "drizzle-orm";
import { err, ok, Result, ResultAsync } from "neverthrow";
import { v7 as uuidV7 } from "uuid";
import z from "zod";
import { buildOrder, buildTimeFilter, pager } from "./utils";

export const LibraryService = { create, update, remove, get, getByIds, list };

async function create(
  data: z.infer<typeof Library.create.input>,
): Promise<Result<z.infer<typeof Library.create.output>, Error>> {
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
    db.insert(library).values(values),
    wrapError,
  );
  return result.isOk() ? ok(ids) : err(result.error);
}

async function update(
  data: z.infer<typeof Library.update.input>,
): Promise<Result<z.infer<typeof Library.update.output>, Error>> {
  const { id, name, description } = data;
  const values = {
    name,
    description,
    updateAt: new Date(),
  };
  const result = await ResultAsync.fromPromise(
    db.update(library).set(values).where(eq(library.id, id)),
    wrapError,
  );
  return result.isOk() ? ok(null) : err(result.error);
}

async function remove(
  ids: z.infer<typeof Library.delete.input>,
): Promise<Result<z.infer<typeof Library.delete.output>, Error>> {
  const result = await ResultAsync.fromPromise(
    db.delete(library).where(inArray(library.id, ids)),
    wrapError,
  );
  return result.isOk() ? ok(null) : err(result.error);
}

async function get(where: z.infer<typeof Library.get.input>): Promise<
  Result<z.infer<typeof Library.get.output> | null, Error>
> {
  const result = await ResultAsync.fromPromise(
    db.query.library.findFirst({
      where,
      with: {
        resources: true,
      },
    }),
    wrapError,
  );
  return result.isOk() ? ok(result.value ?? null) : err(result.error);
}

async function getByIds(
  ids: string[],
): Promise<Result<{ id: string; name: string }[], Error>> {
  if (ids.length === 0) {
    return ok([]);
  }
  const result = await ResultAsync.fromPromise(
    db
      .select({ id: library.id, name: library.name })
      .from(library)
      .where(inArray(library.id, ids)),
    wrapError,
  );
  return result.isOk() ? ok(result.value) : err(result.error);
}

async function list(
  params: z.infer<typeof Library.list.input>,
): Promise<Result<z.infer<typeof Library.list.output>, Error>> {
  const { filter, sort, pagination } = params;
  const RAW = buildWhere(filter);
  const result = await ResultAsync.fromPromise(
    db.transaction(async (tx) => {
      const list = await tx.query.library.findMany({
        where: { RAW },
        orderBy: (fields) => buildOrder(sort, fields),
        ...pager(pagination),
      });
      const count = await tx.$count(library, RAW(library, operators));
      return { list, count };
    }),
    wrapError,
  );
  return result.isOk() ? ok(result.value) : err(result.error);
}

function buildWhere(filter: z.infer<typeof Library.list.input>["filter"]) {
  return (table: typeof library, { and, or, like }: Operators) => {
    const conditions = new Array<SQL | undefined>();
    for (const param of filter ?? []) {
      const subConditions = new Array<SQL | undefined>();
      if (param.name) {
        subConditions.push(like(table.name, `%${param.name}%`));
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
