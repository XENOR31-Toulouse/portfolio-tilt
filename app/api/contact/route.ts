import { kindFields, kinds, parse, validate } from "@/lib/contact";
import { sendContactMail } from "@/lib/mailer";

/**
 * POST /api/contact : vérifie le message puis l'envoie dans la boîte contact@.
 * Anti-robots sans cookie ni captcha : champ piège, délai minimal de saisie
 * et limite d'envois par adresse IP (en mémoire du processus).
 */

const MIN_FILL_MS = 3_000;
const WINDOW_MS = 10 * 60_000;
const PER_IP = 3;
const GLOBAL_PER_HOUR = 30;

const hits = new Map<string, number[]>();
let globalHits: number[] = [];

function limited(ip: string, now: number) {
  globalHits = globalHits.filter((t) => now - t < 60 * 60_000);
  const mine = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (hits.size > 5_000) hits.clear();
  if (mine.length >= PER_IP || globalHits.length >= GLOBAL_PER_HOUR) return true;
  mine.push(now);
  hits.set(ip, mine);
  globalHits.push(now);
  return false;
}

const json = (status: number, body: object) => Response.json(body, { status });
const clean = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

export async function POST(request: Request) {
  const now = Date.now();
  if (!request.headers.get("content-type")?.includes("application/json")) return json(415, { error: "format" });
  const raw = await request.text();
  if (raw.length > 20_000) return json(413, { error: "taille" });

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, { error: "format" });
  }

  // Champ piège rempli ou formulaire envoyé trop vite : on fait comme si tout allait bien.
  const startedAt = typeof body.startedAt === "number" ? body.startedAt : 0;
  if ((typeof body.website === "string" && body.website !== "") || now - startedAt < MIN_FILL_MS) {
    return json(200, { ok: true });
  }

  const data = parse(body);
  const errors = validate(data);
  if (Object.keys(errors).length) return json(422, { error: "champs", errors });

  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limited(ip, now)) return json(429, { error: "limite" });

  const kind = kinds.find((k) => k.id === data.kind)!;
  const info = [
    `Type : ${kind.label}`,
    `Nom : ${clean(data.nom)}`,
    `Email : ${data.email}`,
    data.entreprise.trim() ? `Entreprise : ${clean(data.entreprise)}` : "",
    data.telephone.trim() ? `Téléphone : ${clean(data.telephone)}` : "",
    ...kindFields[data.kind].map((f) => {
      const v = data.details[f.key]?.trim();
      return v ? `${f.label} : ${clean(v)}` : "";
    }),
  ].filter(Boolean);
  const text = [
    info.join("\n"),
    `Objet : ${clean(data.objet)}`,
    data.message.trim(),
    "—\nEnvoyé depuis le formulaire de https://axelibanez.dev/contact",
  ].join("\n\n");

  try {
    await sendContactMail({
      subject: `[Portfolio · ${kind.label}] ${clean(data.objet)}`.slice(0, 180),
      text,
      replyTo: data.email,
      replyName: clean(data.nom),
    });
  } catch (e) {
    console.error("contact: envoi impossible", e instanceof Error ? e.message : e);
    return json(502, { error: "envoi" });
  }
  return json(200, { ok: true });
}
