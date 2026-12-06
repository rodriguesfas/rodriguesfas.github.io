import React, { useEffect } from "react";
import PesquisaAccessGate from "@site/src/components/PesquisaAccessGate";
import useBaseUrl from "@docusaurus/useBaseUrl";

/**
 * Injeta o script de interatividade personalizada (cursor, reveal, timeline, mini-demo).
 */
export default function Root({ children }) {
  const baseUrl = useBaseUrl("/");

  useEffect(() => {
    const script = document.createElement("script");
    script.src = `${baseUrl}js/fasr-interactions.js`;
    script.defer = true;
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, [baseUrl]);

  return <PesquisaAccessGate>{children}</PesquisaAccessGate>;
}
