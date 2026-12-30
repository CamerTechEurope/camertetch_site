// Entrée du site chez Cloudflare. Ajoute deux choses à la version produite par OpenNext :
// l'envoi des vidéos par morceaux, exigé par Safari sur iPhone, et une adresse unique sans « www » pour Google.
import site from "./.open-next/worker.js";
import tailles from "./lib/videos.json";

export * from "./.open-next/worker.js";

/** Ne garde du flux que les octets demandés, puis coupe le téléchargement. */
function morceau(flux, debut, fin) {
  const l = flux.getReader();
  let pos = 0;
  return new ReadableStream({
    async pull(c) {
      for (;;) {
        const { done, value } = await l.read();
        if (done) return c.close();
        const a = Math.max(0, debut - pos), b = Math.min(value.length, fin + 1 - pos);
        pos += value.length;
        if (b > a) c.enqueue(value.subarray(a, b));
        if (pos > fin) { c.close(); await l.cancel().catch(() => {}); return; }
        if (b > a) return;
      }
    },
    cancel: () => l.cancel(),
  });
}

async function video(request, env, taille) {
  const h = new Headers({ "content-type": "video/mp4", "accept-ranges": "bytes", "cache-control": "public, max-age=604800" });
  const d = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("range") ?? "");
  let debut = 0, fin = taille - 1, statut = 200;
  if (d && (d[1] || d[2])) {
    debut = d[1] ? +d[1] : Math.max(0, taille - +d[2]);
    fin = d[1] && d[2] ? Math.min(+d[2], fin) : fin;
    if (debut >= taille || debut > fin) return new Response(null, { status: 416, headers: { "content-range": `bytes */${taille}` } });
    h.set("content-range", `bytes ${debut}-${fin}/${taille}`); statut = 206;
  }
  h.set("content-length", String(fin - debut + 1));
  if (request.method === "HEAD") return new Response(null, { status: statut, headers: h });
  const r = await env.ASSETS.fetch(new Request(new URL(request.url).href));
  if (!r.ok || !r.body) return r;
  const { readable, writable } = new FixedLengthStream(fin - debut + 1);
  (statut === 206 ? morceau(r.body, debut, fin) : r.body).pipeTo(writable).catch(() => {});
  return new Response(readable, { status: statut, headers: h });
}

export default {
  async fetch(request, env, ctx) {
    const u = new URL(request.url);
    if (u.hostname.startsWith("www.")) { u.hostname = u.hostname.slice(4); return Response.redirect(u.href, 301); }
    const t = tailles[u.pathname];
    if (t && (request.method === "GET" || request.method === "HEAD")) return video(request, env, t);
    return site.fetch(request, env, ctx);
  },
};
