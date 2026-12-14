"use client";
import Link from "next/link";
import { type ReactNode, useEffect, useRef, useState } from "react";
import CopyEmail from "./CopyEmail";
import {
  type ContactData,
  type Errors,
  type Kind,
  MESSAGE_MIN,
  emailError,
  kindFields,
  kinds,
  limits,
  options,
  validate,
} from "@/lib/contact";

type Status = "idle" | "sending" | "sent" | "error" | "limit";
type Key = keyof Errors;

/** Champs affichés en pastilles plutôt qu'en liste déroulante. */
const PILLS = new Set(["projet", "budget"]);

const empty = (kind: Kind): ContactData => ({
  kind,
  nom: "",
  email: "",
  entreprise: "",
  telephone: "",
  objet: "",
  message: "",
  consent: false,
  details: Object.fromEntries(
    kindFields[kind].map((f) => [f.key, f.required && f.key !== "lien" ? options[f.key][0] : ""]),
  ),
});

const placeholders: Record<Kind, string> = {
  poste: "Ex. : Développeur full stack Java / React, CDI Toulouse",
  mission: "Ex. : Renfort Spring Boot pour 3 mois",
  site: "Ex. : Refonte du site de notre entreprise",
  autre: "Ex. : Une question sur un projet du portfolio",
};

/** Une ligne sous chaque type de demande, dans les tuiles du premier écran. */
const kindHint: Record<Kind, string> = {
  poste: "CDI, CDD ou alternance",
  mission: "Régie ou forfait, durée et stack",
  site: "Vitrine, application ou refonte",
  autre: "Une question, un retour, un échange",
};

const stepTitle: Record<Kind, string> = {
  poste: "Le poste",
  mission: "La mission",
  site: "Le projet",
  autre: "",
};

/**
 * La page Contact entière autour d'un seul état : le premier écran (titre, actions, choix du type de
 * demande) et la section du formulaire, avec les autres canaux à côté.
 */
export default function ContactForm({ hero, aside }: { hero: ReactNode; aside: ReactNode }) {
  const [data, setData] = useState<ContactData>(() => empty("poste"));
  const [touched, setTouched] = useState<Set<Key>>(new Set());
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [serverErrors, setServerErrors] = useState<Errors>({});
  const startedAt = useRef(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const banner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  useEffect(() => {
    if (status === "sent") {
      done.current?.focus({ preventScroll: true });
      done.current?.scrollIntoView({ block: "center" });
    }
    if (status === "error" || status === "limit") banner.current?.focus();
  }, [status]);

  const all = validate(data);
  // Les erreurs n'apparaissent qu'une fois le champ quitté, ou après un essai d'envoi.
  const shown = (k: Key) => serverErrors[k] ?? (submitted || touched.has(k) ? all[k] : undefined);
  const touch = (k: Key) => setTouched((t) => new Set(t).add(k));
  const set = <K extends keyof ContactData>(k: K, v: ContactData[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    setServerErrors((e) => ({ ...e, [k]: undefined }));
  };
  const setDetail = (k: string, v: string) => {
    setData((d) => ({ ...d, details: { ...d.details, [k]: v } }));
    setServerErrors((e) => ({ ...e, [k]: undefined }));
  };
  const chooseKind = (kind: Kind) => {
    if (kind === data.kind) return;
    const next = empty(kind);
    setData((d) => ({ ...d, kind, details: next.details }));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(all).length) {
      // Le premier champ en erreur, dans l'ordre de la page
      const order = ["kind", "nom", "email", "entreprise", "telephone", ...kindFields[data.kind].map((f) => f.key), "objet", "message", "consent"];
      const first = order.find((k) => all[k as Key]);
      if (first) document.getElementById(`c-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, website: honeypot.current?.value ?? "", startedAt: startedAt.current }),
      });
      if (res.ok) return setStatus("sent");
      if (res.status === 429) return setStatus("limit");
      if (res.status === 422) {
        const body = await res.json().catch(() => ({}));
        setServerErrors(body.errors ?? {});
        return setStatus("idle");
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  const sent = status === "sent";
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Un clic sur une tuile règle le formulaire et y descend ; les flèches du clavier changent juste le choix.
  const pick = (e: React.MouseEvent) => {
    if (e.detail === 0) return;
    document.getElementById("formulaire")?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
  };

  return (
    <>
      <section className="shell contact-hero hero-stage" aria-labelledby="contact-heading">
        <div className="contact-hero-text">{hero}</div>
        <fieldset className="contact-kinds enter" disabled={sent}>
          <legend>
            <span className="step-num" aria-hidden="true">1</span> Commencez par le type de demande
          </legend>
          <div className="kind-grid">
            {kinds.map((k) => (
              <label key={k.id} className="kind-tile" onClick={pick}>
                <input
                  type="radio"
                  name="kind"
                  id={k.id === "poste" ? "c-kind" : undefined}
                  value={k.id}
                  checked={data.kind === k.id}
                  onChange={() => chooseKind(k.id)}
                />
                <span>
                  <strong>{k.label}</strong>
                  <span>{kindHint[k.id]}</span>
                </span>
              </label>
            ))}
          </div>
          <p>Le formulaire juste en dessous suit votre choix.</p>
        </fieldset>
      </section>

      <section className="shell contact-write" id="formulaire" aria-labelledby="contact-form-title">
        <h2 id="contact-form-title">Votre message</h2>
        <p className="contact-write-lede">Quelques lignes suffisent : les questions s’adaptent à votre demande.</p>
        <div className="contact-write-body">
          <div className="contact-panel">{renderPanel()}</div>
          <aside className="contact-aside" aria-label="Autres moyens de me joindre">
            {aside}
          </aside>
        </div>
      </section>
    </>
  );

  function renderPanel() {
  if (status === "sent") {
    const kind = kinds.find((k) => k.id === data.kind)!;
    const firstName = data.nom.trim().split(/\s+/)[0];
    return (
      <div className="contact-done" ref={done} tabIndex={-1} role="status">
        <span className="contact-done-check" aria-hidden="true">✓</span>
        <h2>Message envoyé, merci {firstName} !</h2>
        <p>
          Il est bien arrivé dans ma boîte. Je vous réponds sur <strong>{data.email}</strong>, en
          général sous 48 h ouvrées.
        </p>
        <ul className="contact-recap" aria-label="Récapitulatif">
          <li className="is-kind">{kind.label}</li>
          {Object.values(data.details)
            .filter((v) => v && !v.startsWith("http"))
            .slice(0, 2)
            .map((v) => (
              <li key={v}>{v}</li>
            ))}
          <li>Objet : {data.objet.length > 40 ? `${data.objet.slice(0, 40)}…` : data.objet}</li>
        </ul>
        <div className="actions">
          <Link className="button primary" href="/projects">
            Voir les projets
          </Link>
          <a className="button" href="/cv/Axel_Ibanez_CV.pdf" download>
            Télécharger le CV
          </a>
        </div>
      </div>
    );
  }

  const err = (k: Key) => shown(k);
  const described = (k: Key) => (err(k) ? `err-${k}` : undefined);
  const errorText = (k: Key) =>
    err(k) ? (
      <p className="field-error" id={`err-${k}`}>
        {err(k)}
      </p>
    ) : null;

  const input = (
    k: "nom" | "email" | "entreprise" | "telephone" | "objet",
    label: string,
    opts: { required?: boolean; type?: string; autoComplete?: string; placeholder?: string; inputMode?: "tel" | "email" },
  ) => {
    const valid = k === "email" && data.email && !emailError(data.email) && touched.has("email");
    return (
      <div className={`field${valid ? " is-valid" : ""}`}>
        <label htmlFor={`c-${k}`}>
          {label}
          {opts.required ? <span className="req" aria-hidden="true">*</span> : <span className="opt">facultatif</span>}
        </label>
        <input
          id={`c-${k}`}
          name={k}
          type={opts.type ?? "text"}
          value={data[k]}
          maxLength={limits[k]}
          required={opts.required}
          autoComplete={opts.autoComplete}
          inputMode={opts.inputMode}
          placeholder={opts.placeholder}
          aria-invalid={!!err(k)}
          aria-describedby={described(k)}
          onChange={(e) => set(k, e.target.value)}
          onBlur={() => touch(k)}
        />
        {errorText(k)}
      </div>
    );
  };

  const fields = kindFields[data.kind];
  const selects = fields.filter((f) => f.key !== "lien" && !PILLS.has(f.key));
  const pills = fields.filter((f) => PILLS.has(f.key));
  const lien = fields.find((f) => f.key === "lien");
  const sending = status === "sending";
  const count = data.message.length;

  return (
    <form className="contact-form" noValidate onSubmit={onSubmit} aria-labelledby="contact-form-title">
      <p className="contact-form-kind">
        Demande : <strong>{kinds.find((k) => k.id === data.kind)!.label}</strong>{" "}
        <a href="#contact-heading">changer</a>
      </p>

      <fieldset className="contact-step">
        <legend>
          <span className="step-num" aria-hidden="true">2</span> Vous
        </legend>
        <div className="field-row">
          {input("nom", "Nom et prénom", { required: true, autoComplete: "name" })}
          {input("email", "Email", { required: true, type: "email", autoComplete: "email", inputMode: "email", placeholder: "vous@entreprise.fr" })}
        </div>
        <div className="field-row">
          {input("entreprise", "Entreprise", { autoComplete: "organization" })}
          {input("telephone", "Téléphone", { type: "tel", autoComplete: "tel", inputMode: "tel" })}
        </div>
      </fieldset>

      {fields.length > 0 && (
        <fieldset className="contact-step" key={data.kind}>
          <legend>
            <span className="step-num" aria-hidden="true">3</span> {stepTitle[data.kind]}
          </legend>
          {pills.map((f) => (
            <div className="field" key={f.key} role="radiogroup" aria-labelledby={`lbl-${f.key}`}>
              <p className="field-label" id={`lbl-${f.key}`}>
                {f.label}
                {f.required ? <span className="req" aria-hidden="true">*</span> : <span className="opt">facultatif</span>}
              </p>
              <div className="pill-group is-small">
                {options[f.key as keyof typeof options].map((o) => (
                  <label key={o} className="pill">
                    <input
                      type="radio"
                      name={f.key}
                      value={o}
                      checked={data.details[f.key] === o}
                      onChange={() => setDetail(f.key, o)}
                    />
                    <span>{o}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
          {selects.length > 0 && (
            <div className={`field-row cols-${selects.length}`}>
              {selects.map((f) => (
                <div className="field" key={f.key}>
                  <label htmlFor={`c-${f.key}`}>
                    {f.label}
                    {f.required ? <span className="req" aria-hidden="true">*</span> : <span className="opt">facultatif</span>}
                  </label>
                  <div className="select">
                    <select
                      id={`c-${f.key}`}
                      name={f.key}
                      value={data.details[f.key] ?? ""}
                      onChange={(e) => setDetail(f.key, e.target.value)}
                    >
                      {!f.required && <option value="">Choisir…</option>}
                      {options[f.key as keyof typeof options].map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
          {lien && (
            <div className="field">
              <label htmlFor="c-lien">
                {lien.label}
                <span className="opt">facultatif</span>
              </label>
              <input
                id="c-lien"
                name="lien"
                type="url"
                inputMode="url"
                placeholder="https://…"
                maxLength={limits.lien}
                value={data.details.lien ?? ""}
                aria-invalid={!!err("lien")}
                aria-describedby={described("lien")}
                onChange={(e) => setDetail("lien", e.target.value)}
                onBlur={() => touch("lien")}
              />
              {errorText("lien")}
            </div>
          )}
        </fieldset>
      )}

      <fieldset className="contact-step">
        <legend>
          <span className="step-num" aria-hidden="true">{fields.length ? 4 : 3}</span> Votre message
        </legend>
        {input("objet", "Objet", { required: true, placeholder: placeholders[data.kind] })}
        <div className="field">
          <label htmlFor="c-message">
            Message<span className="req" aria-hidden="true">*</span>
          </label>
          <div className="textarea">
            <textarea
              id="c-message"
              name="message"
              rows={7}
              required
              maxLength={limits.message}
              value={data.message}
              placeholder="Le contexte, l’équipe, la stack, ce que vous attendez… Quelques lignes suffisent."
              aria-invalid={!!err("message")}
              aria-describedby={["count-message", described("message")].filter(Boolean).join(" ")}
              onChange={(e) => set("message", e.target.value)}
              onBlur={() => touch("message")}
            />
            <span className="char-count" id="count-message">
              {count < MESSAGE_MIN && count > 0 ? `${MESSAGE_MIN - count} caractères de plus · ` : ""}
              {count} / {limits.message}
            </span>
          </div>
          {errorText("message")}
        </div>
      </fieldset>

      {/* Champ piège : invisible pour les humains, rempli par les robots */}
      <div className="contact-trap" aria-hidden="true">
        <label htmlFor="c-website">Site web</label>
        <input id="c-website" ref={honeypot} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="field">
        <label className="consent">
          <input
            id="c-consent"
            type="checkbox"
            checked={data.consent}
            aria-invalid={!!err("consent")}
            aria-describedby={described("consent")}
            onChange={(e) => set("consent", e.target.checked)}
          />
          <span>
            J’accepte que ces informations servent uniquement à me répondre. Elles ne sont ni
            revendues, ni utilisées pour de la prospection.{" "}
            <Link href="/mentions-legales#donnees">Données personnelles</Link>
          </span>
        </label>
        {errorText("consent")}
      </div>

      {(status === "error" || status === "limit") && (
        <div className={`contact-banner${status === "limit" ? " is-limit" : ""}`} ref={banner} tabIndex={-1} role="alert">
          {status === "limit" ? (
            <p>
              <strong>Trop d’envois en peu de temps.</strong> Réessayez dans quelques minutes, ou
              écrivez-moi directement.
            </p>
          ) : (
            <p>
              <strong>L’envoi n’a pas abouti.</strong> Votre texte est conservé : réessayez, ou
              écrivez-moi directement.
            </p>
          )}
          <CopyEmail />
        </div>
      )}

      <div className="contact-submit">
        <button className="button primary" type="submit" disabled={sending} aria-busy={sending}>
          {sending ? (
            <>
              <span className="spinner" aria-hidden="true" /> Envoi en cours…
            </>
          ) : (
            <>
              Envoyer le message
            </>
          )}
        </button>
        <p>
          Réponse sur votre email, en général sous 48 h ouvrées.
          <span>* champs obligatoires</span>
        </p>
      </div>
    </form>
  );
  }
}
