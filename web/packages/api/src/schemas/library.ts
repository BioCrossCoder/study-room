import z from "zod";
import {
  description,
  id,
  idList,
  libraryRow,
  listOutput,
  name,
  pagination,
  resourceRow,
  sort,
  time,
  url,
} from "./common";

export const Library = {
  create: {
    input: z.array(z.object({ name, url, description })).min(1),
    output: idList,
  },
  update: {
    input: z.object({ id, name, description }),
  },
  delete: {
    input: z.array(id).min(1),
  },
  get: {
    input: z.union([z.object({ id }), z.object({ name }), z.object({ url })]),
    output: libraryRow.extend({ resources: z.array(resourceRow) }),
  },
  list: {
    input: z.object({
      filter: z.array(
        z.object({
          name: name.optional(),
          createAt: time.optional(),
          updateAt: time.optional(),
        }),
      ),
      sort,
      pagination,
    }),
    output: listOutput(libraryRow),
  },
};
