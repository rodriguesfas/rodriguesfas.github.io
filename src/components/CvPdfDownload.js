import React from "react";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import useBaseUrl from "@docusaurus/useBaseUrl";

const LABELS = {
  short: {
    "pt-BR": "Baixar CV (PDF)",
    en: "Download CV (PDF)",
    fr: "Télécharger le CV (PDF)",
  },
  full: {
    "pt-BR": "Baixar trajetória (PDF)",
    en: "Download full CV (PDF)",
    fr: "Télécharger le parcours (PDF)",
  },
  docente: {
    "pt-BR": "Baixar CV Docente (PDF)",
    en: "Download Teaching CV (PDF)",
    fr: "Télécharger le CV enseignant (PDF)",
  },
};

const FILES = {
  short: {
    "pt-BR": "Francisco-Rodrigues-CV-pt-BR.pdf",
    en: "Francisco-Rodrigues-CV-en.pdf",
    fr: "Francisco-Rodrigues-CV-fr.pdf",
  },
  full: {
    "pt-BR": "Francisco-Rodrigues-Trajetoria-pt-BR.pdf",
    en: "Francisco-Rodrigues-Trajetoria-en.pdf",
    fr: "Francisco-Rodrigues-Trajetoria-fr.pdf",
  },
  docente: {
    "pt-BR": "Francisco-Rodrigues-CV-Professor-TI.pdf",
    en: "Francisco-Rodrigues-CV-Professor-TI.pdf",
    fr: "Francisco-Rodrigues-CV-Professor-TI.pdf",
  },
};

export default function CvPdfDownload({ variant = "short" }) {
  const { i18n } = useDocusaurusContext();
  const locale = i18n.currentLocale;
  const kind = FILES[variant] ? variant : "short";
  const file = FILES[kind][locale] || FILES[kind]["pt-BR"];
  const label = LABELS[kind][locale] || LABELS[kind]["pt-BR"];
  const href = useBaseUrl(`/cv/${file}`);

  return (
    <p className="cv-pdf-download" style={{ marginTop: "1.5rem", marginBottom: "1rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
      <a
        className="button button--primary button--lg"
        href={href}
        download={file}
        target="_blank"
        rel="noopener noreferrer"
      >
        {label}
      </a>
      {kind === "docente" && (
        <a
          className="button button--secondary button--outline button--lg"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          Abrir PDF no navegador
        </a>
      )}
    </p>
  );
}
