// Prépare les photos avant la construction du site : plusieurs tailles en WebP, et un aperçu flou de quelques octets.
// Le navigateur reçoit des fichiers prêts, servis au plus près de lui, sans calcul à chaque visite.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import sharp from "sharp";

const TAILLES = [256, 384, 640, 960, 1600], SORTIE = "public/opt", garde = new Set(), carte = {};
const liste = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? liste(join(d, e.name)) : [join(d, e.name)]));
const fichiers = [...liste("public/images"), ...liste("public/brand")].filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort();

const traite = async (f) => {
  const src = readFileSync(f), h = createHash("sha1").update(src).digest("hex").slice(0, 6), cle = "/" + relative("public", f).replaceAll("\\", "/"), { width: l } = await sharp(src).rotate().metadata();
  const base = join(SORTIE, cle.replace(/\.\w+$/, "") + "-" + h);
  mkdirSync(dirname(base), { recursive: true });
  for (const w of TAILLES) {
    const o = `${base}-${w}.webp`; garde.add(o);
    if (!existsSync(o)) await sharp(src).rotate().resize({ width: Math.min(w, l) }).webp({ quality: w > 960 ? 78 : 82, effort: 5, smartSubsample: true }).toFile(o);
  }
  // Pas d'aperçu flou pour les logos : ils sont transparents.
  const flou = /\.png$/i.test(f) ? "" : (await sharp(src).rotate().resize(8, 8, { fit: "inside" }).webp({ quality: 30, effort: 6 }).toBuffer()).toString("base64");
  carte[cle] = [h, flou];
};
for (let i = 0; i < fichiers.length; i += 6) await Promise.all(fichiers.slice(i, i + 6).map(traite));
if (existsSync(SORTIE)) for (const f of liste(SORTIE)) if (!garde.has(f)) rmSync(f);
writeFileSync("lib/images.json", JSON.stringify(Object.fromEntries(Object.entries(carte).sort())) + "\n");
// Taille exacte des vidéos : le serveur en a besoin pour les envoyer par morceaux (obligatoire sur iPhone).
writeFileSync("lib/videos.json", JSON.stringify(Object.fromEntries(readdirSync("public/video").filter((f) => f.endsWith(".mp4")).sort().map((f) => ["/video/" + f, statSync(join("public/video", f)).size]))) + "\n");
console.log(`${fichiers.length} images prêtes`);
