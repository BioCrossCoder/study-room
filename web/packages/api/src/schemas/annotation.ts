import { annotationTypes } from "../enums";
import z from "zod";
import {
  annotationRow,
  content,
  end,
  id,
  idList,
  listOutput,
  offset,
  pagination,
  sort,
  start,
  time,
  timestamp,
  url,
} from "./common";

const annotationType = z.enum(annotationTypes);

export const Annotation = {
  create: {
    input: z
      .array(
        z.object({
          url,
          start,
          startOffset: offset,
          end,
          endOffset: offset,
          content,
          type: annotationType,
          timestamp: timestamp.nullable(),
        }),
      )
      .min(1),
    output: idList,
  },
  update: {
    input: z.object({
      id,
      content,
      type: annotationType,
      timestamp: timestamp.nullable(),
    }),
  },
  delete: {
    input: z.array(id).min(1),
  },
  get: {
    input: z.object({ id }),
    output: annotationRow,
  },
  list: {
    input: z.object({
      filter: z.array(
        z.object({
          url: url.optional(),
          type: annotationType.optional(),
          createAt: time.optional(),
          updateAt: time.optional(),
        }),
      ),
      sort,
      pagination,
    }),
    output: listOutput(annotationRow),
  },
};
