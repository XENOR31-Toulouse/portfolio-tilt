"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { profile } from "@/lib/profile";

const email = profile.contact.email;

/** Copie l'email au clic : fiable même sans client mail configuré (contrairement à mailto). */
export default function CopyEmail({
  className = "button",
  label = "Copier l’email",
  onCopied,
}: {
  className?: string;
  label?: string;
  onCopied?: () => void;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 3000);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      onCopied?.();
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <>
      <button
        type="button"
        className={`${className} copy-email${copied ? " is-copied" : ""}`}
        onClick={copy}
      >
        <span aria-hidden="true">{copied ? "✓" : "⧉"}</span>
        {copied ? "Email copié" : label}
      </button>
      {copied &&
        // Portail : le toast reste visible même si le menu mobile se ferme,
        // et n'hérite pas du backdrop-filter du header.
        createPortal(
        <div className="toast" role="status">
          <span aria-hidden="true">✓</span>
          {email} copié
          <a href={`mailto:${email}`}>Ouvrir ma messagerie ↗</a>
        </div>,
          document.body,
        )}
    </>
  );
}
