import React, { useCallback, useEffect, useState } from "react";
import { useLocation } from "@docusaurus/router";
import {
  grantPesquisaAccess,
  hasPesquisaAccess,
  isPesquisaPath,
  verifyPesquisaKey,
} from "../pesquisaAccess";
import styles from "./PesquisaAccessGate.module.css";

/**
 * Bloqueia /pesquisa/* até a chave de acesso correcta.
 *
 * Limite (GitHub Pages / site estático): o conteúdo ainda existe no bundle JS
 * gerado pelo Docusaurus. Isto impede abertura casual do link sem chave;
 * não é protecção criptográfica contra quem inspecciona o código.
 */
export default function PesquisaAccessGate({ children }) {
  const { pathname } = useLocation();
  const needsGate = isPesquisaPath(pathname);
  const [ready, setReady] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [key, setKey] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!needsGate) {
      setReady(true);
      setUnlocked(true);
      return;
    }
    setUnlocked(hasPesquisaAccess());
    setReady(true);
  }, [needsGate, pathname]);

  useEffect(() => {
    if (!needsGate || unlocked) return;
    const prev = document.title;
    document.title = "Acesso restrito — Pesquisa";
    let meta = document.querySelector('meta[name="robots"]');
    const created = !meta;
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "robots";
      document.head.appendChild(meta);
    }
    const prevRobots = meta.content;
    meta.content = "noindex, nofollow";
    return () => {
      document.title = prev;
      if (created) meta.remove();
      else meta.content = prevRobots;
    };
  }, [needsGate, unlocked]);

  const onSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      setBusy(true);
      setError("");
      try {
        const ok = await verifyPesquisaKey(key);
        if (!ok) {
          setError("Chave incorrecta.");
          setBusy(false);
          return;
        }
        grantPesquisaAccess();
        setKey("");
        const params = new URLSearchParams(window.location.search);
        const ret = params.get("return");
        if (ret && ret.startsWith("/diario-assets/")) {
          window.location.replace(ret);
          return;
        }
        setUnlocked(true);
      } catch {
        setError("Não foi possível validar a chave neste browser.");
      } finally {
        setBusy(false);
      }
    },
    [key]
  );

  if (!needsGate) {
    return children;
  }

  if (!ready || !unlocked) {
    return (
      <div
        className={styles.shell}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pesquisa-gate-title"
      >
        {!ready ? (
          <div className={styles.card}>
            <p className={styles.lead}>A carregar…</p>
          </div>
        ) : (
          <form className={styles.card} onSubmit={onSubmit}>
            <p className={styles.eyebrow}>Diário de pesquisa</p>
            <h1 id="pesquisa-gate-title" className={styles.title}>
              Acesso com chave
            </h1>
            <p className={styles.lead}>
              Material partilhado só com quem tem a chave. Introduza a chave que
              recebeu para continuar.
            </p>
            <label className={styles.label} htmlFor="pesquisa-access-key">
              Chave de acesso
            </label>
            <input
              id="pesquisa-access-key"
              className={styles.input}
              type="password"
              autoComplete="current-password"
              value={key}
              onChange={(ev) => setKey(ev.target.value)}
              disabled={busy}
              autoFocus
            />
            {error ? (
              <p className={styles.error} role="alert">
                {error}
              </p>
            ) : null}
            <button
              className={styles.button}
              type="submit"
              disabled={busy || !key.trim()}
            >
              {busy ? "A verificar…" : "Entrar"}
            </button>
            <p className={styles.hint}>
              A sessão fica neste browser até fechar o separador.
            </p>
          </form>
        )}
      </div>
    );
  }

  return children;
}
