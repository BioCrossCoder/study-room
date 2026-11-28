import z from "zod";
import {
  content,
  id,
  idList,
  listOutput,
  pagination,
  sort,
  summaryRow,
  time,
  url,
} from "./common";

export const Summary = {
  create: {
    input: z.array(z.object({ url, content })).min(1),
    output: idList,
  },
  update: {
    input: z.object({ id, content }),
  },
  delete: {
    input: z.array(id).min(1),
  },
  get: {
    input: z.union([z.object({ id }), z.object({ url })]),
    output: summaryRow,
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
    output: listOutput(summaryRow),
  },
};
