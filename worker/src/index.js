const SLUG_RE = /^[a-z0-9/_-]{1,200}$/i;

function isAllowedOrigin(origin, allowedOrigin) {
  if (!origin) return false;
  if (origin === allowedOrigin) return true;
  return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
}

function corsHeaders(origin, allowedOrigin) {
  const allow = isAllowedOrigin(origin, allowedOrigin) ? origin : allowedOrigin;
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}

function json(data, status, headers) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...headers,
    },
  });
}

function normalizeSlug(raw) {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim().replace(/^\/+|\/+$/g, "");
  if (!SLUG_RE.test(trimmed)) return null;
  return trimmed;
}

export default {
  async fetch(request, env) {
    const allowedOrigin = env.ALLOWED_ORIGIN || "https://notesbysmhd.ir";
    const origin = request.headers.get("Origin");
    const headers = corsHeaders(origin, allowedOrigin);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }

    const url = new URL(request.url);
    if (url.pathname !== "/likes" && url.pathname !== "/api/likes") {
      return json({ error: "Not found" }, 404, headers);
    }

    if (request.method === "GET") {
      const slug = normalizeSlug(url.searchParams.get("slug"));
      if (!slug) {
        return json({ error: "Invalid slug" }, 400, headers);
      }

      const row = await env.DB.prepare("SELECT count FROM likes WHERE slug = ?")
        .bind(slug)
        .first();

      return json({ slug, count: row ? Number(row.count) : 0 }, 200, headers);
    }

    if (request.method === "POST") {
      if (origin && !isAllowedOrigin(origin, allowedOrigin)) {
        return json({ error: "Forbidden origin" }, 403, headers);
      }

      let body;
      try {
        body = await request.json();
      } catch {
        return json({ error: "Invalid JSON" }, 400, headers);
      }

      const slug = normalizeSlug(body?.slug);
      const delta = body?.delta === -1 ? -1 : body?.delta === 1 ? 1 : null;
      if (!slug || delta === null) {
        return json({ error: "Invalid slug or delta" }, 400, headers);
      }

      const initial = delta > 0 ? 1 : 0;
      const row = await env.DB.prepare(
        `INSERT INTO likes (slug, count, updated_at)
         VALUES (?, ?, datetime('now'))
         ON CONFLICT(slug) DO UPDATE SET
           count = MAX(0, count + ?),
           updated_at = datetime('now')
         RETURNING count`
      )
        .bind(slug, initial, delta)
        .first();

      return json({ slug, count: row ? Number(row.count) : 0 }, 200, headers);
    }

    return json({ error: "Method not allowed" }, 405, headers);
  },
};
