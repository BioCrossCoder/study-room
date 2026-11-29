import z from "zod";
import { Summary } from "../../schemas";
import { err, Result } from "neverthrow";
import { Client } from "./utils";

export class SummaryClient extends Client {
  async get(
    params: z.infer<typeof Summary.list.input>,
  ): Promise<Result<z.infer<typeof Summary.list.output>, Error>> {
    const { success, data, error } = Summary.list.input.safeParse(params);
    if (!success) {
      return err(error);
    }
    const query = new URLSearchParams({
      filter: JSON.stringify(data.filter),
      sort: JSON.stringify(data.sort),
      page: String(data.pagination.page),
      size: String(data.pagination.size),
    });
    const request = new Request(this.endpoint(`/summary?${query}`), {
      method: "GET",
    });
    return await this.execute(request, Summary.list.output, "data");
  }

  async create(
    items: z.infer<typeof Summary.create.input>,
  ): Promise<Result<z.infer<typeof Summary.create.output>, Error>> {
    const { success, data, error } = Summary.create.input.safeParse(items);
    if (!success) {
      return err(error);
    }
    const request = new Request(this.endpoint(`/summary`), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: data }),
    });
    return await this.execute(request, Summary.create.output, "ids");
  }

  async remove(
    ids: z.infer<typeof Summary.delete.input>,
  ): Promise<Result<null, Error>> {
    const { success, data, error } = Summary.delete.input.safeParse(ids);
    if (!success) {
      return err(error);
    }
    const query = new URLSearchParams();
    for (const id of data) {
      query.append("ids", id);
    }
    const request = new Request(this.endpoint(`/summary?${query}`), {
      method: "DELETE",
    });
    return await this.executeNoContent(request);
  }

  async getById(
    id: string,
  ): Promise<Result<z.infer<typeof Summary.get.output> | null, Error>> {
    const { success, error } = Summary.get.input.safeParse({ id });
    if (!success) {
      return err(error);
    }
    const request = new Request(this.endpoint(`/summary/${id}`), {
      method: "GET",
    });
    return await this.execute(request, Summary.get.output, "data");
  }

  async updateById(
    id: string,
    input: Omit<z.infer<typeof Summary.update.input>, "id">,
  ): Promise<Result<null, Error>> {
    const { success, data, error } = Summary.update.input.safeParse({
      ...input,
      id,
    });
    if (!success) {
      return err(error);
    }
    const { id: summaryId, content } = data;
    const request = new Request(this.endpoint(`/summary/${summaryId}`), {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });
    return await this.executeNoContent(request);
  }
}
