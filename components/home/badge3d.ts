import * as THREE from "three";
import charge from "@/lib/images";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type Porteur = { nom: string; role: string; lieu?: string; photo?: string; numero: string; dos?: string };

/** Carte au format 54 × 86 mm, comme un vrai badge. */
const L = 2.16, H = 3.44, EP = 0.05, RAYON = 0.13, FENTE_Y = H / 2 - 0.19;
const PX = 400, TW = Math.round(L * PX), TH = Math.round(H * PX);
const NOEUDS = 9;

const image = (src: string) => new Promise<HTMLImageElement | null>((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
const police = (el: Element, v: string) => getComputedStyle(el).getPropertyValue(v).trim() || "sans-serif";

function toile(w: number, h: number) { const c = document.createElement("canvas"); c.width = w; c.height = h; return { c, x: c.getContext("2d")! }; }

/** Image recadrée pour remplir un cadre, sans déformation. */
function couvre(x: CanvasRenderingContext2D, i: HTMLImageElement, a: number, b: number, w: number, h: number, vy = 0.5) {
  const k = Math.max(w / i.naturalWidth, h / i.naturalHeight), sw = w / k, sh = h / k;
  x.drawImage(i, (i.naturalWidth - sw) / 2, (i.naturalHeight - sh) * vy, sw, sh, a, b, w, h);
}
/** Trame de carreaux, la signature du site. */
function carreaux(x: CanvasRenderingContext2D, a: number, b: number, w: number, h: number, q: number, coul: string, dens: (u: number, v: number) => number) {
  x.fillStyle = coul;
  for (let j = 0; j * q < h; j++) for (let i = 0; i * q < w; i++) {
    const n = Math.abs(Math.sin(i * 127.1 + j * 311.7) * 43758.5) % 1;
    if (n < dens((i * q) / w, (j * q) / h)) x.fillRect(a + i * q + q * 0.1, b + j * q + q * 0.1, q * 0.8, q * 0.8);
  }
}
function ajuste(x: CanvasRenderingContext2D, t: string, max: number, taille: number, style: (n: number) => string) {
  let n = taille;
  do { x.font = style(n); n -= 2; } while (x.measureText(t).width > max && n > 20);
}

async function recto(p: Porteur, titre: string, corps: string) {
  const { c, x } = toile(TW, TH), [logo, photo] = await Promise.all([image("/brand/logo-horizontal-clair.svg"), p.photo ? image(charge({ src: p.photo, width: 640 })) : null]);
  x.fillStyle = "#fff"; x.fillRect(0, 0, TW, TH);
  const h1 = TH * 0.22, g = x.createLinearGradient(0, 0, TW, h1);
  g.addColorStop(0, "#00805F"); g.addColorStop(1, "#004434"); x.fillStyle = g; x.fillRect(0, 0, TW, h1);
  carreaux(x, 0, 0, TW, h1, 24, "rgba(125,240,210,.3)", (u, v) => Math.max(0, u - 0.45) * 0.75 * (0.4 + v));
  if (logo) { const w = TW * 0.66, h = (w * logo.naturalHeight) / logo.naturalWidth; x.drawImage(logo, (TW - w) / 2, h1 * 0.52, w, h); }
  // Photo d’identité
  const pw = TW * 0.58, ph = pw * 1.22, px = (TW - pw) / 2, py = h1 + TH * 0.035;
  x.save(); x.beginPath(); x.roundRect(px, py, pw, ph, 26); x.clip();
  x.fillStyle = "#DDEFE8"; x.fillRect(px, py, pw, ph);
  if (photo) couvre(x, photo, px, py, pw, ph, 0.12);
  else { // Silhouette : la place est libre.
    x.fillStyle = "#00805F"; x.beginPath(); x.arc(px + pw / 2, py + ph * 0.4, pw * 0.19, 0, 7); x.fill();
    x.beginPath(); x.ellipse(px + pw / 2, py + ph * 1.02, pw * 0.37, ph * 0.36, 0, 0, 7); x.fill();
  }
  x.restore();
  x.lineWidth = 3; x.strokeStyle = "rgba(0,68,52,.22)"; x.beginPath(); x.roundRect(px, py, pw, ph, 26); x.stroke();
  // Identité
  x.textAlign = "center"; x.textBaseline = "alphabetic"; x.fillStyle = "#06231B";
  let y = py + ph + TH * 0.066;
  ajuste(x, p.nom, TW * 0.88, 92, (n) => `700 ${n}px ${titre}`); x.fillText(p.nom, TW / 2, y);
  y += TH * 0.024;
  ajuste(x, p.role, TW * 0.6, 54, (n) => `700 ${n}px ${corps}`);
  const rw = x.measureText(p.role).width + 64; x.fillStyle = "#F6CD12"; x.beginPath(); x.roundRect((TW - rw) / 2, y, rw, 82, 16); x.fill();
  x.fillStyle = "#1E1900"; x.fillText(p.role, TW / 2, y + 59);
  if (p.lieu) { x.fillStyle = "#3F5B52"; x.font = `500 40px ${corps}`; x.fillText(p.lieu, TW / 2, y + 134); }
  // Pied : numéro et code-barres
  x.fillStyle = "#C81127"; x.fillRect(0, TH - 26, TW, 26); x.fillStyle = "#00755D"; x.fillRect(0, TH - 26, TW * 0.5, 26); x.fillStyle = "#F6CD12"; x.fillRect(TW * 0.8, TH - 26, TW * 0.2, 26);
  x.fillStyle = "#16332A"; let bx = 58; for (let i = 0; bx < 330; i++) { const w = 3 + ((i * 7 + p.numero.charCodeAt(i % p.numero.length)) % 4) * 2.4; if (i % 2 === 0) x.fillRect(bx, TH - 92, w, 44); bx += w; }
  x.textAlign = "right"; x.font = `500 32px ${corps}`; x.fillText(p.numero, TW - 58, TH - 58);
  return c;
}

async function verso(p: Porteur, titre: string, corps: string) {
  const { c, x } = toile(TW, TH), [symbole, dos] = await Promise.all([image("/brand/logo-vertical-clair.svg"), p.dos ? image(p.dos) : null]);
  const g = x.createLinearGradient(0, 0, TW, TH); g.addColorStop(0, "#00805F"); g.addColorStop(1, "#003A2D"); x.fillStyle = g; x.fillRect(0, 0, TW, TH);
  carreaux(x, 0, 0, TW, TH, 24, "rgba(125,240,210,.2)", (u, v) => Math.abs(v - 0.5) * 0.7);
  x.textAlign = "center"; x.fillStyle = "#fff";
  if (symbole) { const w = TW * 0.54, h = (w * symbole.naturalHeight) / symbole.naturalWidth; x.drawImage(symbole, (TW - w) / 2, TH * 0.15, w, h); }
  if (dos) { const s = TW * 0.6, a = (TW - s) / 2, b = TH * 0.42; x.fillStyle = "#fff"; x.beginPath(); x.roundRect(a - 22, b - 22, s + 44, s + 44, 28); x.fill(); x.drawImage(dos, a, b, s, s); x.fillStyle = "#fff"; x.font = `700 50px ${titre}`; x.fillText("Rejoignez l’équipe", TW / 2, b + s + 108); }
  x.fillStyle = "#CFEDE2"; x.font = `500 34px ${corps}`; x.fillText("www.camertecheurope.org", TW / 2, TH - 74);
  return c;
}

function ruban(corps: string) {
  const { c, x } = toile(1024, 128);
  x.fillStyle = "#00755D"; x.fillRect(0, 0, 1024, 128);
  // Tissage : fils fins en diagonale
  for (let i = -128; i < 1024; i += 5) { x.strokeStyle = i % 10 ? "rgba(255,255,255,.07)" : "rgba(0,30,22,.13)"; x.beginPath(); x.moveTo(i, 128); x.lineTo(i + 128, 0); x.stroke(); }
  x.fillStyle = "#F6CD12"; x.fillRect(0, 7, 1024, 6); x.fillRect(0, 115, 1024, 6);
  x.fillStyle = "#fff"; x.font = `700 58px ${corps}`; x.textBaseline = "middle"; x.fillText("Camer’Tech Europe", 40, 67);
  x.fillStyle = "#C81127"; x.fillRect(640, 48, 34, 34); x.fillStyle = "#F6CD12"; x.fillRect(684, 48, 34, 34); x.fillStyle = "#7DF0D2"; x.fillRect(728, 48, 34, 34);
  return c;
}

function formeCarte() {
  const s = new THREE.Shape(), a = -L / 2, b = -H / 2, r = RAYON;
  s.moveTo(a + r, b); s.lineTo(a + L - r, b); s.quadraticCurveTo(a + L, b, a + L, b + r); s.lineTo(a + L, b + H - r); s.quadraticCurveTo(a + L, b + H, a + L - r, b + H); s.lineTo(a + r, b + H); s.quadraticCurveTo(a, b + H, a, b + H - r); s.lineTo(a, b + r); s.quadraticCurveTo(a, b, a + r, b);
  const f = new THREE.Path(), w = 0.27, h = 0.06;
  f.moveTo(-w + h, FENTE_Y - h); f.lineTo(w - h, FENTE_Y - h); f.absarc(w - h, FENTE_Y, h, -Math.PI / 2, Math.PI / 2, false); f.lineTo(-w + h, FENTE_Y + h); f.absarc(-w + h, FENTE_Y, h, Math.PI / 2, Math.PI * 1.5, false);
  s.holes.push(f);
  return s;
}
/** Coordonnées de texture d’une face plane : la carte entière remplit l’image. */
function plaque(g: THREE.BufferGeometry, miroir: boolean) {
  const p = g.attributes.position, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { const u = p.getX(i) / L + 0.5; uv[i * 2] = miroir ? 1 - u : u; uv[i * 2 + 1] = p.getY(i) / H + 0.5; }
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
}

class Badge {
  groupe = new THREE.Group(); carte = new THREE.Group(); attache = new THREE.Group();
  pts: THREE.Vector3[] = []; avant: THREE.Vector3[] = [];
  sangles: THREE.BufferGeometry[] = [];
  lacet = 0; vLacet = 0; roulis = 0; vRoulis = 0; tangage = 0; vTangage = 0; face = 0; ordre = false;
  prise: { cible: THREE.Vector3; dx: number; dy: number } | null = null;
  constructor(public ancre: THREE.Vector3, public longueur: number, public phase: number) {
    for (let i = 0; i < NOEUDS; i++) { const v = ancre.clone(); v.y -= (i * longueur) / (NOEUDS - 1); v.x += Math.sin(phase) * 0.9 * (i / NOEUDS); this.pts.push(v); this.avant.push(v.clone()); }
    this.vLacet = 2.5 * (phase % 2 ? 1 : -1);
  }
  async monte(p: Porteur, titre: string, corps: string, tissu: THREE.Texture, aniso: number, reflet: THREE.Texture) {
    const [r, v] = await Promise.all([recto(p, titre, corps), verso(p, titre, corps)]);
    const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t; };
    const vernis = { roughness: 0.42, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.2 };
    const forme = formeCarte(), tranche = new THREE.ExtrudeGeometry(forme, { depth: EP, bevelEnabled: false, curveSegments: 14 }); tranche.translate(0, 0, -EP / 2);
    this.carte.add(new THREE.Mesh(tranche, new THREE.MeshStandardMaterial({ color: "#EAF3EF", roughness: 0.5 })));
    const f = new THREE.ShapeGeometry(forme, 14); plaque(f, false); const mf = new THREE.Mesh(f, new THREE.MeshPhysicalMaterial({ map: tex(r), ...vernis })); mf.position.z = EP / 2 + 0.002; this.carte.add(mf);
    const d = new THREE.ShapeGeometry(forme, 14); plaque(d, true); const md = new THREE.Mesh(d, new THREE.MeshPhysicalMaterial({ map: tex(v), side: THREE.BackSide, ...vernis })); md.position.z = -EP / 2 - 0.002; this.carte.add(md);
    // La carte pend sous la fente.
    this.carte.children.forEach((m) => { m.position.y -= FENTE_Y; });
    // Mousqueton : sertissage, émerillon, crochet et languette souple
    const acier = new THREE.MeshStandardMaterial({ color: "#D5DBDF", metalness: 1, roughness: 0.22, envMap: reflet, envMapIntensity: 0.72 }), sombre = new THREE.MeshStandardMaterial({ color: "#8D979C", metalness: 1, roughness: 0.32, envMap: reflet, envMapIntensity: 0.6 });
    const pose = (g: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); this.attache.add(o); return o; };
    pose(new THREE.BoxGeometry(0.42, 0.2, 0.1), acier, 0, 0.74); pose(new THREE.BoxGeometry(0.44, 0.03, 0.11), sombre, 0, 0.68);
    pose(new THREE.CylinderGeometry(0.055, 0.055, 0.1, 20), acier, 0, 0.6); pose(new THREE.SphereGeometry(0.075, 20, 16), acier, 0, 0.54);
    const crochet = new THREE.TorusGeometry(0.15, 0.036, 14, 40, Math.PI * 1.72); const o = pose(crochet, acier, 0, 0.33); o.scale.y = 1.25; o.rotation.z = Math.PI * 0.62;
    const lev = pose(new THREE.CapsuleGeometry(0.026, 0.2, 6, 12), sombre, 0.14, 0.33); lev.rotation.z = -0.12;
    const lang = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.03, 12, 32), new THREE.MeshPhysicalMaterial({ color: "#EFF7F4", roughness: 0.12, transmission: 0, transparent: true, opacity: 0.82, clearcoat: 1 })); lang.scale.set(1.25, 1.15, 1); lang.rotation.y = Math.PI / 2; lang.position.set(0, 0.07, 0); this.attache.add(lang);
    // Deux brins de sangle qui se rejoignent dans le sertissage
    const mat = new THREE.MeshStandardMaterial({ map: tissu, roughness: 0.82, side: THREE.DoubleSide });
    for (let k = 0; k < 2; k++) {
      const n = 28, g = new THREE.BufferGeometry(), id: number[] = [];
      for (let i = 0; i < n - 1; i++) id.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
      g.setIndex(id); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 6), 3)); g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(n * 4), 2));
      const m = new THREE.Mesh(g, mat); m.frustumCulled = false; this.sangles.push(g); this.groupe.add(m);
    }
    this.groupe.add(this.carte, this.attache);
  }
  pas(dt: number, t: number) {
    const n = NOEUDS, bout = this.pts[n - 1], seg = this.longueur / (n - 1), xa = bout.x;
    for (let i = 1; i < n; i++) {
      const p = this.pts[i], a = this.avant[i], vx = (p.x - a.x) * 0.992, vy = (p.y - a.y) * 0.992, vz = (p.z - a.z) * 0.97;
      a.copy(p); p.x += vx + Math.sin(t * 0.7 + this.phase) * 0.12 * dt * dt * (i / n); p.y += vy - 26 * dt * dt * (i === n - 1 ? 1.5 : 1); p.z += vz;
    }
    if (this.prise) { bout.lerp(this.prise.cible, 0.42); }
    for (let k = 0; k < 14; k++) for (let i = 0; i < n - 1; i++) {
      const a = this.pts[i], b = this.pts[i + 1], d = b.clone().sub(a), l = d.length() || 1e-6, e = (l - seg) / l, wa = i === 0 ? 0 : i === n - 2 ? 0.92 : 0.5; d.multiplyScalar(e);
      a.addScaledVector(d, wa); b.addScaledVector(d, -(i === 0 ? 1 : 1 - wa));
    }
    // La carte : pendule sous l’attache, plus une rotation libre sur elle-même qui revient vers une face.
    const u = bout.clone().sub(this.pts[n - 3]), pente = Math.atan2(u.x, -u.y), v = (bout.x - xa) / Math.max(dt, 0.004);
    this.vRoulis += ((pente * 0.85 - this.roulis) * 70 - this.vRoulis * 3.2) * dt; this.roulis += this.vRoulis * dt;
    if (this.prise) this.vLacet += (v * 0.9 * (0.35 + Math.abs(this.prise.dx)) + this.prise.dx * v * 0.8) * dt * 3;
    else this.vLacet += v * 0.35 * dt;
    if (this.ordre) this.ordre = Math.abs(this.face * Math.PI - this.lacet) > 0.6; else if (Math.abs(this.vLacet) > 5) this.face = Math.round(this.lacet / Math.PI);
    this.vLacet += ((this.face * Math.PI + Math.sin(t * 0.55 + this.phase) * 0.2 - this.lacet) * 9 - this.vLacet * 1.5) * dt; this.lacet += this.vLacet * dt;
    const vz = this.prise ? this.prise.dy * 0.18 : 0; this.vTangage += ((vz - this.tangage) * 60 - this.vTangage * 6) * dt; this.tangage += this.vTangage * dt;
  }
  retourne() { this.face = Math.round(this.lacet / Math.PI) + 1; this.ordre = true; this.vLacet += 5; }
  /** Nouvelle place : le cordon repart tendu depuis son point d’attache. */
  pose(x: number, y: number, l: number) { this.ancre.x = x; this.ancre.y = y; this.longueur = l; this.pts.forEach((p, i) => { p.set(x + Math.sin(this.phase) * 0.5 * (i / NOEUDS), y - (i * l) / (NOEUDS - 1), 0); this.avant[i].copy(p); }); }
  place() {
    const b = this.pts[NOEUDS - 1];
    this.carte.position.copy(b); this.carte.rotation.set(this.tangage, this.lacet, this.roulis, "ZYX");
    this.attache.position.copy(b); this.attache.rotation.set(0, this.lacet * 0.25 - Math.round((this.lacet * 0.25) / Math.PI) * Math.PI, this.roulis * 0.7, "ZYX");
    const haut = new THREE.Vector3(0, 0.8, 0).applyEuler(this.attache.rotation).add(b);
    this.sangles.forEach((g, k) => {
      const s = k ? 1 : -1, po = this.pts.map((p, i) => { const u = i / (NOEUDS - 1), e = 0.42 * (1 - u) ** 0.8; return new THREE.Vector3(p.x + s * e, p.y + 0.8 * u, p.z + s * 0.03 * (1 - u) + (k ? 0.012 : 0)); });
      po[NOEUDS - 1].copy(haut); po[NOEUDS - 1].z += k ? 0.02 : -0.02;
      const c = new THREE.CatmullRomCurve3(po, false, "centripetal"), pos = g.attributes.position as THREE.BufferAttribute, uv = g.attributes.uv as THREE.BufferAttribute, n = pos.count / 2, lg = c.getLength();
      for (let i = 0; i < n; i++) {
        const u = i / (n - 1), p = c.getPoint(u), t = c.getTangent(u), tw = s * 0.5 * (1 - u) , nx = -t.y, ny = t.x, q = 0.165;
        pos.setXYZ(i * 2, p.x - nx * q * Math.cos(tw), p.y - ny * q, p.z - Math.sin(tw) * q); pos.setXYZ(i * 2 + 1, p.x + nx * q * Math.cos(tw), p.y + ny * q, p.z + Math.sin(tw) * q);
        uv.setXY(i * 2, (u * lg) / 2.64, 0); uv.setXY(i * 2 + 1, (u * lg) / 2.64, 1);
      }
      pos.needsUpdate = uv.needsUpdate = true; g.computeVertexNormals();
    });
  }
}

/** Monte la scène dans `box`. Renvoie de quoi la démonter. Sans puce graphique, échoue et laisse le badge simple, sauf si la personne l’a touché (`voulu`). */
export async function scene(box: HTMLElement, porteurs: Porteur[], fixe: boolean, voulu = false) {
  const gl = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance", failIfMajorPerformanceCaveat: !voulu });
  const net = Math.min(devicePixelRatio || 1, matchMedia("(pointer: coarse)").matches ? 1.75 : 2); gl.setPixelRatio(net); gl.toneMapping = THREE.NoToneMapping;
  const c = gl.domElement; c.setAttribute("aria-hidden", "true"); box.append(c);
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, 0.1, 100), pm = new THREE.PMREMGenerator(gl);
  sc.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture; sc.environmentIntensity = 0.34;
  const cle = new THREE.DirectionalLight("#fff", 1.35); cle.position.set(3, 5, 8); sc.add(cle, new THREE.AmbientLight("#fff", 0.62));
  const titre = police(box, "--font-bricolage"), corps = police(box, "--font-dm"); await document.fonts?.ready;
  const tissu = new THREE.CanvasTexture(ruban(corps)); tissu.colorSpace = THREE.SRGBColorSpace; tissu.wrapS = THREE.RepeatWrapping; tissu.anisotropy = 8;
  const badges: Badge[] = []; let dispo = "", mort = false;
  let vh = 6.9; // hauteur visible, en unités de la scène
  const regle = () => {
    const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return;
    // « autour » : deux grands badges de part et d’autre du titre, le troisième pend au bouton. « cote » : un seul, sur la droite.
    const mode = box.dataset.mode, large = mode === "autour" && w > 900; vh = large ? 8.6 : 6.9;
    gl.setSize(w, h, false); cam.aspect = w / h; cam.position.z = vh / 2 / Math.tan((12 * Math.PI) / 180); cam.updateProjectionMatrix();
    const vw = vh * cam.aspect, haut = vh / 2 + 0.35, cle2 = `${w}|${h}`; if (cle2 === dispo) return; dispo = cle2;
    const n = Math.max(1, Math.min(porteurs.length, Math.floor(vw / 2.45))), pas = Math.min(vw / n, 4.6);
    badges.forEach((b, i) => {
      b.groupe.visible = large || i < n;
      if (large) { const bt = box.parentElement!.querySelector(".b")!.getBoundingClientRect(), r = box.getBoundingClientRect(); if (i === 2) b.pose(0, vh / 2 - ((bt.bottom - 6 - r.top) / h) * vh, 1.05); else b.pose((i ? 1 : -1) * Math.min(vw * 0.36, 6.2), haut, 3.3 + i * 0.35); }
      else b.pose(mode === "cote" ? vw * (w < 700 ? 0.235 : 0.27) : (i - (n - 1) / 2) * pas, haut, 2.75 + (i % 2) * 0.3);
    });
  };
  for (const [i, p] of porteurs.entries()) { const b = new Badge(new THREE.Vector3(0, vh / 2 + 0.35, i * 0.04), 2.75 + (i % 2) * 0.3, i * 2 + 1); await b.monte(p, titre, corps, tissu, gl.capabilities.getMaxAnisotropy(), sc.environment!); badges.push(b); sc.add(b.groupe); }
  if (mort) return () => {};
  regle();
  // Main : attraper, tirer, lancer ; un appui bref retourne la carte.
  const ray = new THREE.Raycaster(), sou = new THREE.Vector2(), plan = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), pt = new THREE.Vector3(), fin = new AbortController(), o = { signal: fin.signal };
  let survol = false, tenu: Badge | null = null, chemin = 0, debut = 0; const dec = new THREE.Vector3();
  const vise = (x: number, y: number) => { const r = c.getBoundingClientRect(); sou.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1); ray.setFromCamera(sou, cam); ray.ray.intersectPlane(plan, pt); return badges.find((b) => b.groupe.visible && ray.intersectObject(b.carte, true).length > 0) ?? null; };
  const dedans = (x: number, y: number) => { const r = c.getBoundingClientRect(); return x > r.left && x < r.right && y > r.top && y < r.bottom; }, main = (v: string) => { document.documentElement.style.cursor = v; };
  // Au doigt, la page ne défile pas tant que l’on tient une carte ; ailleurs, elle défile normalement.
  window.addEventListener("touchstart", (e) => { const t = e.touches[0]; if (dedans(t.clientX, t.clientY) && vise(t.clientX, t.clientY)) e.preventDefault(); }, { passive: false, signal: fin.signal });
  window.addEventListener("pointerdown", (e) => { const b = dedans(e.clientX, e.clientY) ? vise(e.clientX, e.clientY) : null; if (!b) return; e.preventDefault(); tenu = b; chemin = 0; debut = performance.now(); const k = b.pts[NOEUDS - 1]; dec.copy(k).sub(pt); b.prise = { cible: k.clone(), dx: pt.x - k.x, dy: pt.y - k.y + H / 2 }; main("grabbing"); }, o);
  window.addEventListener("pointermove", (e) => { if (!tenu && !dedans(e.clientX, e.clientY)) { if (survol) main(""); survol = false; return; } const b = vise(e.clientX, e.clientY); if (tenu?.prise) { chemin += Math.abs(e.movementX) + Math.abs(e.movementY); tenu.prise.cible.set(pt.x + dec.x, pt.y + dec.y, 0); } else if (!!b !== survol) { survol = !!b; main(b ? "grab" : ""); } }, o);
  const lache = () => { if (!tenu) return; if (chemin < 8 && performance.now() - debut < 350) tenu.retourne(); tenu.prise = null; tenu = null; survol = false; main(""); };
  window.addEventListener("pointerup", lache, o); window.addEventListener("pointercancel", lache, o);
  const ro = new ResizeObserver(() => { regle(); if (fixe) dessine(); }); ro.observe(box);
  const dessine = () => { badges.forEach((b) => b.place()); gl.render(sc, cam); };
  let raf = 0, av = 0, vue = false, images = 0, retard = 0;
  // Petit appareil : si l’animation peine, on baisse la finesse de l’image plutôt que la fluidité.
  const boucle = (t: number) => { if (++images > 8 && images <= 48) { retard += t - av; if (images === 48 && retard / 40 > 30 && net > 1) { gl.setPixelRatio(1); dispo = ""; const w = box.clientWidth, h = box.clientHeight; gl.setSize(w, h, false); dispo = `${w}|${h}`; } } const dt = Math.min((t - av) / 1000, 1 / 30); av = t; for (let k = 0; k < 2; k++) badges.forEach((b) => b.pas(dt / 2, t / 1000)); dessine(); raf = requestAnimationFrame(boucle); };
  const io = new IntersectionObserver(([e]) => { vue = e.isIntersecting; cancelAnimationFrame(raf); if (vue && !fixe) { av = performance.now(); raf = requestAnimationFrame(boucle); } }); io.observe(box);
  // Au repos avant la première image : la sangle est déjà tendue.
  for (let k = 0; k < (fixe ? 900 : 40); k++) badges.forEach((b) => b.pas(1 / 90, k / 90));
  dessine();
  return () => { mort = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); fin.abort(); main(""); sc.traverse((q) => { const m = q as THREE.Mesh; m.geometry?.dispose(); const a = m.material as THREE.MeshStandardMaterial | undefined; a?.map?.dispose(); a?.dispose?.(); }); pm.dispose(); gl.dispose(); c.remove(); };
}
