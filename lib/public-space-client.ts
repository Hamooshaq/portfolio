import { Client } from "@gradio/client";

/** Public Spaces require neither cookies nor credentials. Both HTTP uploads and
 * the queue event stream must be anonymous: HF rejects credentialed CORS. */
export class PublicSpaceClient extends Client {
  override fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
    return super.fetch(input, { ...init, credentials: "omit" });
  }

  override stream(url: URL): EventSource {
    if (typeof window === "undefined") return super.stream(url);
    this.abort_controller?.abort();
    const controller = new AbortController();
    const source = new EventSource(url, { withCredentials: false });
    controller.signal.addEventListener("abort", () => source.close(), { once: true });
    this.abort_controller = controller;
    this.stream_instance = source;
    return source;
  }
}
