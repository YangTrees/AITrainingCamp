import handler from "vinext/server/fetch-handler";
import { runWithConnectorBinding } from "../lib/connector-context";
import type { ConnectorBinding } from "../lib/connector-contract.mjs";

import { createAIHandler } from "../../server/bailian-api.mjs";
import { databaseStore } from "../../server/bailian-storage.mjs";

const worker = {
  async fetch(request: Request, env: Cloudflare.Env, ctx: ExecutionContext<{ CONNECTORS?: ConnectorBinding }>) {
    if (new URL(request.url).pathname.startsWith("/api/ai/")) {
      const runtime = env as any;
      return createAIHandler({
        getEnvironment: async () => runtime,
        getStore: async () => {
          if (!runtime.CAMP_AI_DB || !runtime.CAMP_AI_MEDIA) throw new Error("AI storage binding unavailable");
          return databaseStore(runtime.CAMP_AI_DB, runtime.CAMP_AI_MEDIA);
        },
        identity: async (req: Request) => req.headers.get("oai-authenticated-user-id"),
      })(request);
    }
    if ((env as any).ASSETS) {
      const response = await (env as any).ASSETS.fetch(request);
      const headers = new Headers(response.headers);
      if (headers.get('content-type')?.includes('text/html')) {
        headers.set('Content-Security-Policy', "frame-src 'self' blob: data:; object-src 'none'");
      }
      return new Response(response.body, {status:response.status,headers});
    }
    let binding = ctx.props?.CONNECTORS;
    // Local preview emulates the same request-scoped capability. This branch and
    // the auxiliary service binding are absent from production builds.
    if (import.meta.env.DEV && !binding && env.CONNECTORS) {
      const preview = env.CONNECTORS;
      const expiresAt = Date.now() + 60_000;
      binding = {
        async getContext() {
          if (Date.now() >= expiresAt) return { status: "request_context_expired" };
          return preview.getContext?.() ?? { status: "binding_unavailable" };
        },
        async invoke(connectorId, actionName, args) {
          if (Date.now() >= expiresAt) {
            return { status: "request_context_expired", message: "This request has expired. Please try again." };
          }
          return preview.invoke(connectorId, actionName, args);
        },
      };
    }
    return runWithConnectorBinding(binding, () => handler.fetch(request, env, ctx));
  },
};

export default worker;
