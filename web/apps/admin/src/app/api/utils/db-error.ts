import { PostgresError } from "pg-error-enum";

export function isUniqueViolation(error: unknown): boolean {
  const seen = new Set<unknown>();
  let current: unknown = error;

  while (current instanceof Error && !seen.has(current)) {
    seen.add(current);
    if (
      (current as { code?: string }).code === PostgresError.UNIQUE_VIOLATION
    ) {
      return true;
    }
    current = current.cause;
  }

  return false;
}
