import z from "zod";
import { annotationTypes } from "./enums";

const id = z.uuid();
export const idList = z.array(id);
const name = z.string().min(1).max(100);
export const url = z.url();
const description = z.string().nonempty();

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

// multiple fields combine with order in array
const field = z.enum(["createAt", "updateAt", "id"]);
const direction = z.enum(["asc", "desc"]);
export const sort = z.array(
  z.object({
    field,
    direction,
  }),
);

export const pagination = z.object({
  page: z.int().positive(),
  size: z.int().positive(),
});

const stored = {
  id,
  createAt: z.date().nullable(),
  updateAt: z.date().nullable(),
};

const nullableId = z.uuid().nullable();
const xpath = z.string().nonempty();
const offset = z.int().nonnegative();
const start = z.string().nonempty();
const end = z.string().nonempty();
const content = z.string().nonempty();
const annotationType = z.enum(annotationTypes);

const listOutput = <T extends z.ZodType>(row: T) =>
  z.object({ list: z.array(row), count: z.number().int().nonnegative() });

const resourceFields = {
  name,
  url,
  description,
  libraryId: nullableId,
  bookmarkId: nullableId,
  lastVisit: z.date().nullable(),
};

const libraryRow = z.object({ ...stored, name, url, description });
const bookmarkRow = z.object({ ...stored, url, xpath, offset });
const annotationRow = z.object({
  ...stored,
  url,
  start,
  startOffset: offset,
  end,
  endOffset: offset,
  content,
  type: annotationType,
});
const summaryRow = z.object({ ...stored, url, content });
const resourceRow = z.object({ ...stored, ...resourceFields });

export const Library = {
  create: {
    input: z.array(z.object({ name, url, description })).min(1),
    output: idList,
  },
  update: {
    input: z.object({ id, name, description }),
    output: z.null(),
  },
  delete: {
    input: z.array(id).min(1),
    output: z.null(),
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

export const Bookmark = {
  create: {
    input: z.array(z.object({ url, xpath, offset })).min(1),
    output: idList,
  },
  update: {
    input: z.object({ id, xpath, offset }),
    output: z.null(),
  },
  delete: {
    input: z.array(id).min(1),
    output: z.null(),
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
    }),
    output: z.null(),
  },
  delete: {
    input: z.array(id).min(1),
    output: z.null(),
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

export const Summary = {
  create: {
    input: z.array(z.object({ url, content })).min(1),
    output: idList,
  },
  update: {
    input: z.object({ id, content }),
    output: z.null(),
  },
  delete: {
    input: z.array(id).min(1),
    output: z.null(),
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
    output: z.null(),
  },
  delete: {
    input: z.array(id).min(1),
    output: z.null(),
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
      sort: z.array(
        z.object({
          field: field.or(z.literal("lastVisit")),
          direction,
        }),
      ),
      pagination,
    }),
    output: listOutput(resourceRow.extend({ library: libraryRow.nullable() })),
  },
};
