import endpoints from "../endpoints.json" with { type: "json" };

// Only forward guestbook traffic. Neon still enforces the origin allowlist,
// validation, duplicate checks and rate limits for both routes.
export default {
  async fetch(request) {
    const { pathname, search } = new URL(request.url);
    const { method } = request;
    const error = status => new Response(null, { status, headers: { "Cache-Control": "no-store", Vary: "Origin" } });
    if (pathname !== "/notes" || search) return error(404);
    if (!["GET", "POST", "OPTIONS"].includes(method)) return error(405);
    if (method !== "GET" && !request.headers.has("Origin")) return error(403);
    if (Number(request.headers.get("Content-Length")) > 4096) return error(413);

    const headers = new Headers();
    for (const key of ["Origin", "Content-Type", "Access-Control-Request-Method", "Access-Control-Request-Headers"]) {
      const value = request.headers.get(key);
      if (value !== null) headers.set(key, value);
    }
    try {
      const response = await fetch(endpoints.direct, {
        method, headers, redirect: "manual", cache: "no-store",
        body: method === "POST" ? request.body : null,
      });
      if (response.status >= 300 && response.status < 400) return error(502);
      return response;
    } catch {
      return error(502);
    }
  }
};
