"use client";

import { annotationTypes, type AnnotationType } from "api";
import { EnumMultiFilter, TypeIcon } from "ui";

export function TypeFilter({
  value,
  onApply,
}: {
  value: readonly string[];
  onApply: (types: readonly string[]) => void;
}) {
  return (
    <EnumMultiFilter
      label="Type"
      options={annotationTypes}
      value={value}
      renderOption={(type) => <TypeIcon type={type as AnnotationType} />}
      onApply={onApply}
    />
  );
}
