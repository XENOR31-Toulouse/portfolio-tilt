"use client";
import { useSyncExternalStore } from "react";
import { profile } from "@/lib/profile";

const subscribe = () => () => {};
const getPath = () => window.location.pathname;
const getServerPath = () => "";
const usePath = () => useSyncExternalStore(subscribe, getPath, getServerPath);

/** Page 404 : l'adresse demandée. */
export default function RequestedPath() {
  const path = usePath();
  if (!path) return null;
  return (
    <p className="nf-path">
      <span>Adresse demandée</span>
      <code>{decodeURI(path)}</code>
    </p>
  );
}

/** Page 404 : signaler un lien cassé, avec l'adresse dans l'objet du mail. */
export function ReportLink() {
  const path = usePath();
  const subject = encodeURIComponent(`Lien cassé : ${path || "page introuvable"}`);
  return (
    <p className="nf-report">
      Un lien cassé sur le site ?{" "}
      <a href={`mailto:${profile.contact.email}?subject=${subject}`}>Me le signaler ↗</a>
    </p>
  );
}
