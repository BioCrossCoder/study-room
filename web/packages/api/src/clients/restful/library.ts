import z from "zod";
import { Library } from "../../schemas";
import { err, Result } from "neverthrow";
import { Client } from "./utils";

export class LibraryClient extends Client {
  async get(
    params: z.infer<typeof Library.list.input>,
  ): Promise<Result<z.infer<typeof Library.list.output>, Error>> {
    const { success, data, error } = Library.list.input.safeParse(params);
    if (!success) {
      return err(error);
    }
    const query = new URLSearchParams({
      filter: JSON.stringify(data.filter),
      sort: JSON.stringify(data.sort),
      page: String(data.pagination.page),
      size: String(data.pagination.size),
    });
    const request = new Request(this.endpoint(`/library?${query}`), {
      method: "GET",
    });
    return await this.execute(request, Library.list.output, "data");
  }

  async create(
    items: z.infer<typeof Library.create.input>,
  ): Promise<Result<z.infer<typeof Library.create.output>, Error>> {
    const { success, data, error } = Library.create.input.safeParse(items);
    if (!success) {
      return err(error);
    }
    const request = new Request(this.endpoint(`/library`), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: data }),
    });
    return await this.execute(request, Library.create.output, "ids");
  }

  async remove(
    ids: z.infer<typeof Library.delete.input>,
  ): Promise<Result<null, Error>> {
    const { success, data, error } = Library.delete.input.safeParse(ids);
    if (!success) {
      return err(error);
    }
    const query = new URLSearchParams();
    for (const id of data) {
      query.append("ids", id);
    }
    const request = new Request(this.endpoint(`/library?${query}`), {
      method: "DELETE",
    });
    return await this.executeNoContent(request);
  }

  async getById(
    id: string,
  ): Promise<Result<z.infer<typeof Library.get.output> | null, Error>> {
    const { success, error } = Library.get.input.safeParse({ id });
    if (!success) {
      return err(error);
    }
    const request = new Request(this.endpoint(`/library/${id}`), {
      method: "GET",
    });
    return await this.execute(request, Library.get.output, "data");
  }

  async updateById(
    id: string,
    input: Omit<z.infer<typeof Library.update.input>, "id">,
  ): Promise<Result<null, Error>> {
    const { success, data, error } = Library.update.input.safeParse({
      ...input,
      id,
    });
    if (!success) {
      return err(error);
    }
    const { id: libraryId, name, description } = data;
    const request = new Request(this.endpoint(`/library/${libraryId}`), {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, description }),
    });
    return await this.executeNoContent(request);
  }
}
