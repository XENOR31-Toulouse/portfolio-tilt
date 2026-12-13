import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import nodemailer from "nodemailer";

/**
 * Réglages SMTP : variables d'environnement, sinon le fichier
 * ~/.config/portfolio/contact.env du serveur (hors du dépôt, conservé entre
 * deux déploiements). Le mot de passe n'est jamais dans le code.
 */
type SmtpConfig = { host: string; port: number; user: string; pass: string; to: string };

function readEnvFile(): Record<string, string> {
  const file = process.env.CONTACT_ENV_FILE ?? join(homedir(), ".config", "portfolio", "contact.env");
  try {
    const out: Record<string, string> = {};
    for (const line of readFileSync(/*turbopackIgnore: true*/ file, "utf8").split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
      if (m) out[m[1]] = m[2].replace(/^(['"])(.*)\1$/, "$2");
    }
    return out;
  } catch {
    return {};
  }
}

function config(): SmtpConfig | null {
  const f = readEnvFile();
  const get = (k: string) => process.env[k] || f[k] || "";
  const user = get("SMTP_USER");
  const pass = get("SMTP_PASS");
  if (!user || !pass) return null;
  return {
    host: get("SMTP_HOST") || "ssl0.ovh.net",
    port: Number(get("SMTP_PORT") || 465),
    user,
    pass,
    to: get("CONTACT_TO") || user,
  };
}

export function mailerReady() {
  return config() !== null;
}

export async function sendContactMail(m: { subject: string; text: string; replyTo: string; replyName: string }) {
  const c = config();
  if (!c) throw new Error("SMTP non configuré");
  const transport = nodemailer.createTransport({
    host: c.host,
    port: c.port,
    secure: c.port === 465,
    auth: { user: c.user, pass: c.pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
  await transport.sendMail({
    from: { name: "Formulaire axelibanez.dev", address: c.user },
    to: c.to,
    replyTo: { name: m.replyName, address: m.replyTo },
    subject: m.subject,
    text: m.text,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
}
