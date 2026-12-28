// Shows which car types fit the gap rule for two dates. Never names or numbers of clients.
import { gapReport } from "./wa/[[path]].js";
export async function onRequestGet({ request, env }) {
  const q = new URL(request.url).searchParams, a = q.get("from") || "", b = q.get("to") || "", ok = x => /^20\d\d-\d\d-\d\d$/.test(x) && !isNaN(Date.parse(x));
  if (!ok(a) || !ok(b) || b <= a) return new Response("dates?", { status: 400 });
  return new Response(JSON.stringify(await gapReport(env, a, b, q.has("near"))), { headers: { "content-type": "application/json", "cache-control": "public, max-age=60" } });
}
