import { Client } from "@gradio/client";

/** Public Spaces do not need cookies. HF's OPTIONS proxy rejects credentialed
 * preflight requests even when the application itself permits the origin. */
export class PublicSpaceClient extends Client {
  override fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
    return super.fetch(input, { ...init, credentials: "omit" });
  }
}
