import z from "zod";
import {
  bookmarkRow,
  description,
  id,
  idList,
  libraryRow,
  listOutput,
  name,
  nullableId,
  pagination,
  resourceRow,
  resourceSort,
  time,
  url,
} from "./common";

export const Resource = {
  create: {
    input: z
      .array(
        z.object({
          name,
          url,
          description,
          libraryId: nullableId,
          bookmarkId: nullableId,
        }),
      )
      .min(1),
    output: idList,
  },
  update: {
    input: z.object({
      id,
      name,
      description,
      libraryId: nullableId,
      bookmarkId: nullableId,
    }),
  },
  delete: {
    input: z.array(id).min(1),
  },
  get: {
    input: z.union([z.object({ id }), z.object({ name }), z.object({ url })]),
    output: resourceRow.extend({
      library: libraryRow.nullable(),
      bookmark: bookmarkRow.nullable(),
    }),
  },
  list: {
    input: z.object({
      filter: z.array(
        z.object({
          name: name.optional(),
          libraryId: id.optional(),
          createAt: time.optional(),
          updateAt: time.optional(),
          lastVisit: time.optional(),
        }),
      ),
      sort: resourceSort,
      pagination,
    }),
    output: listOutput(resourceRow.extend({ library: libraryRow.nullable() })),
  },
};
