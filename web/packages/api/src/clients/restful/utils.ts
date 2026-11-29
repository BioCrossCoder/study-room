import z from "zod";
import { err, ok, Result, ResultAsync } from "neverthrow";
import { wrapError } from "common";
import type { createAuthClient } from "better-auth/react";

type Config = {
  baseUrl: string;
};

type Dependency = {
  authClient: ReturnType<typeof createAuthClient>;
};

export abstract class Client {
  constructor(
    protected readonly dependency: Dependency,
    protected readonly config: Config,
  ) {}

  public abstract get(params: unknown): Promise<Result<unknown, Error>>;

  public abstract create(items: unknown[]): Promise<Result<string[], Error>>;

  public abstract remove(ids: string[]): Promise<Result<null, Error>>;

  public abstract getById(id: string): Promise<Result<unknown, Error>>;

  public async removeById(id: string): Promise<Result<null, Error>> {
    return await this.remove([id]);
  }

  abstract updateById(id: string, data: unknown): Promise<Result<null, Error>>;

  protected endpoint(relativePath: string) {
    const { baseUrl } = this.config;
    return `${baseUrl}/api/v1${relativePath}`;
  }

  protected async token(): Promise<Result<string, Error>> {
    const { data, error } = await this.dependency.authClient.getSession();
    if (error) {
      return err(new Error(String(error.status), { cause: error }));
    }
    const token = data?.session?.token;
    if (!token) {
      return err(new Error("Not authenticated"));
    }
    return ok(token);
  }

  protected async execute<T extends z.ZodType>(
    request: Request,
    schema: T,
    key: string,
  ): Promise<Result<z.output<T>, Error>> {
    const token = await this.token();
    if (token.isErr()) {
      return err(token.error);
    }
    const headers = new Headers(request.headers);
    headers.set("Authorization", `Bearer ${token.value}`);
    const response = await ResultAsync.fromPromise(
      fetch(new Request(request, { headers })),
      wrapError,
    );
    if (response.isErr()) {
      return err(response.error);
    }
    return await this.parse(response.value, schema, key);
  }

  private async parse<T extends z.ZodType>(
    response: Response,
    schema: T,
    key: string,
  ): Promise<Result<z.output<T>, Error>> {
    const json = await ResultAsync.fromPromise(response.json(), wrapError);
    if (json.isErr()) {
      return err(json.error);
    }
    const body = json.value as Record<string, unknown> | null;
    const payload =
      typeof body === "object" && body !== null ? body[key] : undefined;
    const { success, data, error } = schema.safeParse(payload);
    return success ? ok(data) : err(error);
  }

  protected async executeNoContent(
    request: Request,
  ): Promise<Result<null, Error>> {
    const token = await this.token();
    if (token.isErr()) {
      return err(token.error);
    }
    const headers = new Headers(request.headers);
    headers.set("Authorization", `Bearer ${token.value}`);
    const response = await ResultAsync.fromPromise(
      fetch(new Request(request, { headers })),
      wrapError,
    );
    return response.map(() => null);
  }
}
