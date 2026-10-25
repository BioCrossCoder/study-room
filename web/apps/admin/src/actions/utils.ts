import type { Result } from "neverthrow";

export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: Error };

export type ServiceValue<T> =
  T extends Promise<Result<infer V, Error>> ? V : never;
