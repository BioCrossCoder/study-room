import {
  index,
  integer,
  PgColumn,
  pgEnum,
  pgTable,
  PgTimestampConfig,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { defineRelations } from "drizzle-orm";
import { annotationTypes } from "api";

const id = uuid("id").primaryKey();
const name = varchar({ length: 100 }).notNull().unique();
const url = text().notNull();
const description = text().notNull();

function timestamptz(config?: PgTimestampConfig) {
  return timestamp({ ...config, withTimezone: true });
}

function refId(col: PgColumn) {
  return uuid().references(() => col);
}

const enum TableName {
  Resource = "resource",
  Library = "library",
  Bookmark = "bookmark",
  Annotation = "annotation",
  Summary = "summary",
}

export const library = pgTable(
  TableName.Library,
  {
    id,
    name,
    url,
    description,
    createAt: timestamptz(),
    updateAt: timestamptz(),
  },
  (table) => [
    uniqueIndex().on(table.name),
    uniqueIndex().on(table.url),
    index().on(table.createAt),
    index().on(table.updateAt),
  ],
);

export const bookmark = pgTable(
  TableName.Bookmark,
  {
    id,
    url,
    xpath: text().notNull(),
    offset: integer().notNull(),
    timestamp: integer(),
    createAt: timestamptz(),
    updateAt: timestamptz(),
  },
  (table) => [
    uniqueIndex().on(table.url),
    index().on(table.createAt),
    index().on(table.updateAt),
  ],
);

export const annotationTypeEnum = pgEnum("annotationType", annotationTypes);

export const annotation = pgTable(
  TableName.Annotation,
  {
    id,
    url,
    start: text().notNull(),
    startOffset: integer().notNull(),
    end: text().notNull(),
    endOffset: integer().notNull(),
    content: text().notNull(),
    type: annotationTypeEnum("type").notNull(),
    timestamp: integer(),
    createAt: timestamptz(),
    updateAt: timestamptz(),
  },
  (table) => [
    uniqueIndex().on(
      table.url,
      table.start,
      table.startOffset,
      table.end,
      table.endOffset,
    ),
    index().on(table.createAt),
    index().on(table.updateAt),
  ],
);

export const summary = pgTable(
  TableName.Summary,
  {
    id,
    url,
    content: text().notNull(),
    createAt: timestamptz(),
    updateAt: timestamptz(),
  },
  (table) => [
    uniqueIndex().on(table.url),
    index().on(table.createAt),
    index().on(table.updateAt),
  ],
);

export const resource = pgTable(
  TableName.Resource,
  {
    id,
    name,
    url,
    description,
    libraryId: refId(library.id),
    bookmarkId: refId(bookmark.id),
    createAt: timestamptz(),
    updateAt: timestamptz(),
    lastVisit: timestamptz(),
  },
  (table) => [
    uniqueIndex().on(table.name),
    uniqueIndex().on(table.url),
    index().on(table.createAt),
    index().on(table.updateAt),
    index().on(table.lastVisit),
  ],
);

export const relations = defineRelations(
  {
    library,
    bookmark,
    annotation,
    summary,
    resource,
  },
  (r) => ({
    resource: {
      library: r.one.library({
        from: r.resource.libraryId,
        to: r.library.id,
        optional: true,
      }),
      bookmark: r.one.bookmark({
        from: r.resource.bookmarkId,
        to: r.bookmark.id,
        optional: true,
      }),
    },
    library: {
      resources: r.many.resource({
        from: r.library.id,
        to: r.resource.libraryId,
      }),
    },
    bookmark: {
      resources: r.many.resource({
        from: r.bookmark.id,
        to: r.resource.bookmarkId,
      }),
    },
  }),
);
