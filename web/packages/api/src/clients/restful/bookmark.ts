import z from "zod";
import { Bookmark } from "../../schemas";
import { err, Result } from "neverthrow";
import { Client } from "./utils";

export class BookmarkClient extends Client {
  async get(
    params: z.infer<typeof Bookmark.list.input>,
  ): Promise<Result<z.infer<typeof Bookmark.list.output>, Error>> {
    const { success, data, error } = Bookmark.list.input.safeParse(params);
    if (!success) {
      return err(error);
    }
    const query = new URLSearchParams({
      filter: JSON.stringify(data.filter),
      sort: JSON.stringify(data.sort),
      page: String(data.pagination.page),
      size: String(data.pagination.size),
    });
    const request = new Request(this.endpoint(`/bookmark?${query}`), {
      method: "GET",
    });
    return await this.execute(request, Bookmark.list.output, "data");
  }

  async create(
    items: z.infer<typeof Bookmark.create.input>,
  ): Promise<Result<z.infer<typeof Bookmark.create.output>, Error>> {
    const { success, data, error } = Bookmark.create.input.safeParse(items);
    if (!success) {
      return err(error);
    }
    const request = new Request(this.endpoint(`/bookmark`), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: data }),
    });
    return await this.execute(request, Bookmark.create.output, "ids");
  }

  async remove(
    ids: z.infer<typeof Bookmark.delete.input>,
  ): Promise<Result<null, Error>> {
    const { success, data, error } = Bookmark.delete.input.safeParse(ids);
    if (!success) {
      return err(error);
    }
    const query = new URLSearchParams();
    for (const id of data) {
      query.append("ids", id);
    }
    const request = new Request(this.endpoint(`/bookmark?${query}`), {
      method: "DELETE",
    });
    return await this.executeNoContent(request);
  }

  async getById(
    id: string,
  ): Promise<Result<z.infer<typeof Bookmark.get.output> | null, Error>> {
    const { success, error } = Bookmark.get.input.safeParse({ id });
    if (!success) {
      return err(error);
    }
    const request = new Request(this.endpoint(`/bookmark/${id}`), {
      method: "GET",
    });
    return await this.execute(request, Bookmark.get.output, "data");
  }

  async updateById(
    id: string,
    input: Omit<z.infer<typeof Bookmark.update.input>, "id">,
  ): Promise<Result<null, Error>> {
    const { success, data, error } = Bookmark.update.input.safeParse({
      ...input,
      id,
    });
    if (!success) {
      return err(error);
    }
    const { id: bookmarkId, xpath, offset, timestamp } = data;
    const request = new Request(this.endpoint(`/bookmark/${bookmarkId}`), {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ xpath, offset, timestamp }),
    });
    return await this.executeNoContent(request);
  }
}
