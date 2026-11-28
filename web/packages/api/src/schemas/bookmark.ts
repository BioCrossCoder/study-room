import z from "zod";
import {
  bookmarkRow,
  id,
  idList,
  listOutput,
  offset,
  pagination,
  resourceRow,
  sort,
  time,
  url,
  xpath,
} from "./common";

export const Bookmark = {
  create: {
    input: z.array(z.object({ url, xpath, offset })).min(1),
    output: idList,
  },
  update: {
    input: z.object({ id, xpath, offset }),
  },
  delete: {
    input: z.array(id).min(1),
  },
  get: {
    input: z.union([z.object({ id }), z.object({ url })]),
    output: bookmarkRow.extend({ resources: z.array(resourceRow) }),
  },
  list: {
    input: z.object({
      filter: z.array(
        z.object({
          url: z.string().optional(),
          createAt: time.optional(),
          updateAt: time.optional(),
        }),
      ),
      sort,
      pagination,
    }),
    output: listOutput(bookmarkRow),
  },
};
