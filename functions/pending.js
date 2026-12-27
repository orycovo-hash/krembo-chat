// Gives the chat page the dates and car types of the Pending bookings in HQ, so it does not offer those cars. Never names or numbers.
const HQ = "https://krembo-hq-proxy.orycovo.workers.dev";
export async function onRequestGet({ env }) {
  const get = u => env.HQ ? env.HQ.fetch(u) : fetch(u);
  const headers = { "content-type": "application/json", "cache-control": "public, max-age=60" };
  try {
    const y = new Date(Date.now() + 7 * 3600000 - 86400000).toISOString().slice(0, 10);
    const filters = encodeURIComponent(JSON.stringify([{ type: "string", column: "status", operator: "equals", value: "pending" }, { type: "date", column: "return_date", operator: "after", value: y }]));
    const out = [];
    for (let page = 1; page <= 5; page++) {
      const r = await get(`${HQ}/car-rental/reservations?limit=100&page=${page}&filters=${filters}`);
      if (!r.ok) throw new Error("status " + r.status);
      const j = await r.json(); if (!Array.isArray(j.data)) throw new Error("no list");
      for (const x of j.data) if (/^pending/i.test(x.status || "") && x.pick_up_date && x.return_date) out.push({ c: +x.vehicle_class_id, a: x.pick_up_date.slice(0, 16), b: x.return_date.slice(0, 16) });
      if (!j.next_page_url) break;
    }
    return new Response(JSON.stringify(out), { headers });
  } catch { return new Response("[]", { status: 502 }); }
}
