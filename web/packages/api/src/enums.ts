export const annotationTypes = [
  "replace",
  "append",
  "insert",
  "remove",
  "explain",
  "video",
] as const;

export type AnnotationType = (typeof annotationTypes)[number];
