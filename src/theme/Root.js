import React from "react";
import PesquisaAccessGate from "@site/src/components/PesquisaAccessGate";

export default function Root({ children }) {
  return <PesquisaAccessGate>{children}</PesquisaAccessGate>;
}
