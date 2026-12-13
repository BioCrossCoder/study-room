import z from "zod";
import { annotationTypes } from "../enums";

export const id = z.uuid();
export const idList = z.array(id);
export const name = z.string().min(1).max(100);
export const url = z.url();
export const description = z.string().nonempty();
export const nullableId = z.uuid().nullable();
export const xpath = z.string().nonempty();
export const offset = z.int().nonnegative();
export const timestamp = z.int().nonnegative();
export const start = z.string().nonempty();
export const end = z.string().nonempty();
export const content = z.string().nonempty();
export const annotationType = z.enum(annotationTypes);

// multiple conditions combine as `or` in array, `and` in object
export const time = z.array(
  z.object({
    gt: z.coerce.date().optional(),
    lt: z.coerce.date().optional(),
    eq: z.coerce.date().optional(),
    ne: z.coerce.date().optional(),
    lte: z.coerce.date().optional(),
    gte: z.coerce.date().optional(),
  }),
);

export type TimeFilter = z.infer<typeof time>;

export type TimestampFilter<T> = {
  [K in keyof T as NonNullable<T[K]> extends TimeFilter ? K : never]: T[K];
};

// multiple fields combine with order in array
const field = z.enum(["createAt", "updateAt", "id"]);
const direction = z.enum(["asc", "desc"]);
export const sort = z.array(z.object({ field, direction }));
export const resourceSort = z.array(
  z.object({ field: field.or(z.literal("lastVisit")), direction }),
);

export type Sort = z.infer<typeof sort>[number];

export type ResourceSort = z.infer<typeof resourceSort>[number];

export type TimestampFields<T> = readonly {
  id: keyof TimestampFilter<T> & string;
  label: string;
}[];

export const pagination = z.object({
  page: z.int().positive(),
  size: z.int().positive(),
});

export const stored = {
  id,
  createAt: z.coerce.date().nullable(),
  updateAt: z.coerce.date().nullable(),
};

export const listOutput = <T extends z.ZodType>(row: T) =>
  z.object({ list: z.array(row), count: z.number().int().nonnegative() });

export const libraryFields = z.object({ name, url, description });
export const bookmarkFields = z.object({
  url,
  xpath,
  offset,
  timestamp: timestamp.nullable(),
});
export const annotationFields = z.object({
  url,
  start,
  startOffset: offset,
  end,
  endOffset: offset,
  content,
  type: annotationType,
  timestamp: timestamp.nullable(),
});
export const summaryFields = z.object({ url, content });
export const resourceFields = z.object({
  name,
  url,
  description,
  libraryId: nullableId,
  bookmarkId: nullableId,
  lastVisit: z.coerce.date().nullable(),
});

export const libraryRow = z.object({ ...stored, ...libraryFields.shape });
export const bookmarkRow = z.object({ ...stored, ...bookmarkFields.shape });
export const annotationRow = z.object({ ...stored, ...annotationFields.shape });
export const summaryRow = z.object({ ...stored, ...summaryFields.shape });
export const resourceRow = z.object({ ...stored, ...resourceFields.shape });
