import "server-only";

import type { WebMetadata } from "api";
import { fetchWebsiteMetadata } from "@/infra/metadata";
import type { Result } from "neverthrow";

export const MetadataService = { get };

async function get(url: string): Promise<Result<WebMetadata, Error>> {
  return await fetchWebsiteMetadata(url);
}
