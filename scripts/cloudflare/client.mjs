// Tiny Cloudflare API client shared by the audit and the security script.
// The token is read from the environment and never printed.
const API = "https://api.cloudflare.com/client/v4";

export function createClient(token, { allowWrites = false } = {}) {
  /** Returns { ok, status, result, message }. Never throws on API errors, so one 403 does not stop the audit. */
  async function request(method, path, body) {
    if (method !== "GET" && !allowWrites) throw new Error(`Refusing ${method} ${path}: read-only run`);
    try {
      const res = await fetch(API + path, {
        method,
        headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: AbortSignal.timeout(20_000),
      });
      const json = await res.json().catch(() => null);
      const ok = res.ok && json?.success !== false;
      return { ok, status: res.status, result: json?.result, message: ok ? "" : `${res.status} ${json?.errors?.[0]?.message ?? "request failed"}` };
    } catch (error) {
      return { ok: false, status: 0, result: undefined, message: error instanceof Error ? error.message : String(error) };
    }
  }
  return {
    get: (path) => request("GET", path),
    put: (path, body) => request("PUT", path, body),
    patch: (path, body) => request("PATCH", path, body),
    /** Analytics are a POST but read-only. */
    async graphql(query, variables) {
      try {
        const res = await fetch(`${API}/graphql`, {
          method: "POST",
          headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
          body: JSON.stringify({ query, variables }),
          signal: AbortSignal.timeout(20_000),
        });
        const json = await res.json().catch(() => null);
        if (!res.ok || json?.errors?.length) return { ok: false, status: res.status, result: undefined, message: `${res.status} ${json?.errors?.[0]?.message ?? "graphql failed"}` };
        return { ok: true, status: res.status, result: json.data, message: "" };
      } catch (error) {
        return { ok: false, status: 0, result: undefined, message: error instanceof Error ? error.message : String(error) };
      }
    },
  };
}

export function requireEnv(...names) {
  const missing = names.filter((n) => !process.env[n]);
  if (missing.length) {
    console.error(`Missing environment: ${missing.join(", ")}`);
    process.exit(2);
  }
  return Object.fromEntries(names.map((n) => [n, process.env[n]]));
}
