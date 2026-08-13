/**
 * Cloudflare Worker entrypoint (`apps/web/src/server.ts`).
 * Assembles the 4-plugin Workers edge plane (`http`, `session-host`, `wire-rpc`,
 * `assets`) on Cordis and exports `SessionHostObject` for Durable Object SQLite.
 */
import { Context } from "@deepseek-ai/cordis";
import * as WorkerAssetsPlugin from "@codefast/cloudflare-worker-assets";
import * as WorkerHttpPlugin from "@codefast/cloudflare-worker-http";
import * as WorkerSessionHostPlugin from "@codefast/cloudflare-worker-session-host";
import { SessionHostObject } from "@codefast/cloudflare-worker-session-host";
import * as WorkerWireRpcPlugin from "@codefast/cloudflare-worker-wire-rpc";
import { bootStaticPlugins } from "@codefast/plugin-loader-static";
import { bootGraph } from "virtual:dsh-worker-boot-graph";

export { SessionHostObject };

let edgeReady: Promise<Context> | undefined;

function getEdgeContext(): Promise<Context> {
  if (!edgeReady) {
    edgeReady = (async () => {
      const ctx = new Context();
      await bootStaticPlugins(ctx, {
        entries: [
          { id: "http", name: "@codefast/cloudflare-worker-http" },
          { id: "session-host", name: "@codefast/cloudflare-worker-session-host" },
          { id: "wire-rpc", name: "@codefast/cloudflare-worker-wire-rpc" },
          { id: "assets", name: "@codefast/cloudflare-worker-assets", config: { bootGraph } },
        ],
        modules: {
          "@codefast/cloudflare-worker-http": { load: () => WorkerHttpPlugin },
          "@codefast/cloudflare-worker-session-host": { load: () => WorkerSessionHostPlugin },
          "@codefast/cloudflare-worker-wire-rpc": { load: () => WorkerWireRpcPlugin },
          "@codefast/cloudflare-worker-assets": { load: () => WorkerAssetsPlugin },
        },
      });
      return ctx;
    })();
  }
  return edgeReady;
}

export default {
  async fetch(request: Request, env: Record<string, unknown>): Promise<Response> {
    const ctx = await getEdgeContext();
    const http = ctx.get("http");
    if (!http) throw new Error("worker-http service not active");
    return http.dispatch(request, env);
  },
};
