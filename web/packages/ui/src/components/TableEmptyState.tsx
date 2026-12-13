import type { PropsWithChildren } from "react";

export function TableEmptyState({
  overlay,
  headerClassName = "",
  children,
}: PropsWithChildren<{ overlay?: boolean; headerClassName?: string }>) {
  const body = (
    <div className="h-full flex flex-col items-center justify-center gap-3">
      <span className="text-lg">No Data</span>
      {children}
    </div>
  );

  return overlay ? (
    <div className="absolute inset-0 bg-background-tertiary dark:bg-surface-secondary flex flex-col">
      {headerClassName ? (
        <div className={`${headerClassName} shrink-0`} aria-hidden="true" />
      ) : null}
      {body}
    </div>
  ) : (
    body
  );
}
