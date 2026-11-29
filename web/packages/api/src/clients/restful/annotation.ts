import z from "zod";
import { Annotation } from "../../schemas";
import { err, Result } from "neverthrow";
import { Client } from "./utils";

export class AnnotationClient extends Client {
  async get(
    params: z.infer<typeof Annotation.list.input>,
  ): Promise<Result<z.infer<typeof Annotation.list.output>, Error>> {
    const { success, data, error } = Annotation.list.input.safeParse(params);
    if (!success) {
      return err(error);
    }
    const query = new URLSearchParams({
      filter: JSON.stringify(data.filter),
      sort: JSON.stringify(data.sort),
      page: String(data.pagination.page),
      size: String(data.pagination.size),
    });
    const request = new Request(this.endpoint(`/annotation?${query}`), {
      method: "GET",
    });
    return await this.execute(request, Annotation.list.output, "data");
  }

  async create(
    items: z.infer<typeof Annotation.create.input>,
  ): Promise<Result<z.infer<typeof Annotation.create.output>, Error>> {
    const { success, data, error } = Annotation.create.input.safeParse(items);
    if (!success) {
      return err(error);
    }
    const request = new Request(this.endpoint(`/annotation`), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: data }),
    });
    return await this.execute(request, Annotation.create.output, "ids");
  }

  async remove(
    ids: z.infer<typeof Annotation.delete.input>,
  ): Promise<Result<null, Error>> {
    const { success, data, error } = Annotation.delete.input.safeParse(ids);
    if (!success) {
      return err(error);
    }
    const query = new URLSearchParams();
    for (const id of data) {
      query.append("ids", id);
    }
    const request = new Request(this.endpoint(`/annotation?${query}`), {
      method: "DELETE",
    });
    return await this.executeNoContent(request);
  }

  async getById(
    id: string,
  ): Promise<Result<z.infer<typeof Annotation.get.output> | null, Error>> {
    const { success, data, error } = Annotation.get.input.safeParse({ id });
    if (!success) {
      return err(error);
    }
    const request = new Request(this.endpoint(`/annotation/${data.id}`), {
      method: "GET",
    });
    return await this.execute(request, Annotation.get.output, "data");
  }

  async updateById(
    id: string,
    input: Omit<z.infer<typeof Annotation.update.input>, "id">,
  ): Promise<Result<null, Error>> {
    const { success, data, error } = Annotation.update.input.safeParse({
      ...input,
      id,
    });
    if (!success) {
      return err(error);
    }
    const { id: annotationId, content, type, timestamp } = data;
    const request = new Request(this.endpoint(`/annotation/${annotationId}`), {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content, type, timestamp }),
    });
    return await this.executeNoContent(request);
  }
}
