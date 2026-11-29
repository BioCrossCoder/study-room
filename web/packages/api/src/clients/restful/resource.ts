import z from "zod";
import { Resource } from "../../schemas";
import { err, Result } from "neverthrow";
import { Client } from "./utils";

export class ResourceClient extends Client {
  async get(
    params: z.infer<typeof Resource.list.input>,
  ): Promise<Result<z.infer<typeof Resource.list.output>, Error>> {
    const { success, data, error } = Resource.list.input.safeParse(params);
    if (!success) {
      return err(error);
    }
    const query = new URLSearchParams({
      filter: JSON.stringify(data.filter),
      sort: JSON.stringify(data.sort),
      page: String(data.pagination.page),
      size: String(data.pagination.size),
    });
    const request = new Request(this.endpoint(`/resource?${query}`), {
      method: "GET",
    });
    return await this.execute(request, Resource.list.output, "data");
  }

  async create(
    items: z.infer<typeof Resource.create.input>,
  ): Promise<Result<z.infer<typeof Resource.create.output>, Error>> {
    const { success, data, error } = Resource.create.input.safeParse(items);
    if (!success) {
      return err(error);
    }
    const request = new Request(this.endpoint(`/resource`), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: data }),
    });
    return await this.execute(request, Resource.create.output, "ids");
  }

  async remove(
    ids: z.infer<typeof Resource.delete.input>,
  ): Promise<Result<null, Error>> {
    const { success, data, error } = Resource.delete.input.safeParse(ids);
    if (!success) {
      return err(error);
    }
    const query = new URLSearchParams();
    for (const id of data) {
      query.append("ids", id);
    }
    const request = new Request(this.endpoint(`/resource?${query}`), {
      method: "DELETE",
    });
    return await this.executeNoContent(request);
  }

  async getById(
    id: string,
  ): Promise<Result<z.infer<typeof Resource.get.output> | null, Error>> {
    const { success, error } = Resource.get.input.safeParse({ id });
    if (!success) {
      return err(error);
    }
    const request = new Request(this.endpoint(`/resource/${id}`), {
      method: "GET",
    });
    return await this.execute(request, Resource.get.output, "data");
  }

  async updateById(
    id: string,
    input: Omit<z.infer<typeof Resource.update.input>, "id">,
  ): Promise<Result<null, Error>> {
    const { success, data, error } = Resource.update.input.safeParse({
      ...input,
      id,
    });
    if (!success) {
      return err(error);
    }
    const request = new Request(this.endpoint(`/resource/${data.id}`), {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: data.name,
        description: data.description,
        libraryId: data.libraryId,
        bookmarkId: data.bookmarkId,
      }),
    });
    return await this.executeNoContent(request);
  }
}
