/**
 * Wrap do 404: página criativa com tema de terminal + explica /en/ e /fr/ em desenvolvimento.
 */
import React, { useState, useEffect, useRef } from "react";
import Link from "@docusaurus/Link";
import { useLocation } from "react-router-dom";
import Original from "@theme-original/NotFound/Content";

const COMMANDS = [
  "whoami",
  "cd /docs",
  "ls -la",
  "cat perfil.txt",
  "grep -r 'IA' .",
  "open http://localhost:3000",
];

export default function NotFoundContent(props) {
  const location = useLocation();
  const isDev = process.env.NODE_ENV === "development";
  const isAlternateLocalePath = /^\/(en|fr)(\/|$)/.test(location.pathname);
  const [lineIndex, setLineIndex] = useState(0);
  const [commandIndex, setCommandIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [showPrompt, setShowPrompt] = useState(false);
  const [userInput, setUserInput] = useState("");
  const terminalRef = useRef(null);

  useEffect(() => {
    // Digitação automática dos comandos
    if (commandIndex < COMMANDS.length && lineIndex === 0) {
      const timer = setTimeout(() => {
        const cmd = COMMANDS[commandIndex];
        setCurrentText(cmd);
        setShowPrompt(true);
      }, 800 + commandIndex * 1500);
      return () => clearTimeout(timer);
    }
  }, [commandIndex, lineIndex]);

  useEffect(() => {
    // Avança para o próximo comando após digitar
    if (showPrompt && currentText === COMMANDS[commandIndex]) {
      const timer = setTimeout(() => {
        setCurrentText("");
        setShowPrompt(false);
        setCommandIndex((i) => i + 1);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [showPrompt, currentText, commandIndex]);

  useEffect(() => {
    // Scroll automático do terminal
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [currentText, userInput]);

  const handleInput = (e) => {
    setUserInput(e.target.value);
    if (e.key === "Enter") {
      const input = userInput.trim().toLowerCase();
      setUserInput("");
      setCurrentText(`> ${userInput}`);
      setShowPrompt(true);

      let response = "";
      if (input.includes("cd /docs") || input.includes("docs")) {
        response =
          "Explorador: /docs/bem-vindo · Disciplinas: /disciplinas/ · Projetos: /docs/Projetos · Startups: /docs/Startups";
      } else if (input.includes("whoami")) {
        response = "Francisco Rodrigues · Cientista da Computação · Engenheiro de Software · Doutorando UFPE/CIn";
      } else if (input.includes("ls")) {
        response =
          "docs/  disciplinas/  pesquisa/  blog/  cv  trajetoria  publications";
      } else if (input.includes("open") || input.includes("home")) {
        response = "Redirecionando para a página inicial…";
        setTimeout(() => {
          window.location.href = "/";
        }, 800);
      } else if (input.includes("ajuda") || input.includes("help")) {
        response =
          "Comandos: whoami, ls, cd /docs, open home, ajuda, limpar";
      } else if (input.includes("limpar") || input === "clear") {
        setCurrentText("");
        setCommandIndex(0);
        return;
      } else {
        response = `Comando não reconhecido: "${userInput}". Digite 'ajuda' para ver os comandos disponíveis.`;
      }

      setTimeout(() => {
        setCurrentText(currentText + "\n" + response);
        setShowPrompt(false);
      }, 400);
    }
  };

  return (
    <>
      {isDev && isAlternateLocalePath ? (
        <div className="container margin-vert--md">
          <div className="alert alert--info" role="alert">
            <strong>Desenvolvimento (idiomas):</strong> com{" "}
            <code>npm start</code> o Docusaurus só gera o idioma padrão (
            <strong>pt-BR</strong>). Por isso <code>/en/</code> e{" "}
            <code>/fr/</code> não existem aqui e caem nesta página.
            <br />
            <strong>O que fazer:</strong> para trabalhar em inglês ou francês,
            pare o servidor e rode <code>npm run start:en</code> ou{" "}
            <code>npm run start:fr</code> (o site passa a ser servido em{" "}
            <code>/en/</code> ou <code>/fr/</code>). Para testar os três
            idiomas como no GitHub Pages, use <code>npm run preview</code>.
          </div>
        </div>
      ) : null}

      {/* Terminal criativo */}
      <div className="fasr-404-terminal" role="region" aria-label="Terminal 404">
        <div className="fasr-terminal-header">
          <div className="fasr-terminal-dots">
            <span className="dot red" aria-hidden="true" />
            <span className="dot yellow" aria-hidden="true" />
            <span className="dot green" aria-hidden="true" />
          </div>
          <span className="fasr-terminal-title">
            bash — rodriguesfas.github.io · 404
          </span>
        </div>
        <div className="fasr-terminal-body" ref={terminalRef}>
          <div className="fasr-terminal-line">
            <span className="fasr-prompt">fasr@github:~$</span>{" "}
            <span className="fasr-cmd">{currentText}</span>
            <span className="fasr-cursor">█</span>
          </div>
          <div className="fasr-terminal-line fasr-terminal-output">
            {currentText.includes("not found") || currentText.includes("não reconhecido") ? (
              <>
                <span className="fasr-error">
                  Erro: página <code>{location.pathname}</code> não encontrada.
                </span>
                <br />
                <span>
                  Use os comandos abaixo para navegar, ou clique em um link abaixo.
                </span>
              </>
            ) : null}
          </div>
          {showPrompt && (
            <div className="fasr-terminal-line fasr-terminal-input">
              <span className="fasr-prompt">fasr@github:~$</span>{" "}
              <input
                type="text"
                value={userInput}
                onChange={handleInput}
                autoComplete="off"
                spellCheck={false}
                autoFocus
                className="fasr-terminal-input-field"
              />
            </div>
          )}
        </div>
        <div className="fasr-terminal-footer">
          <p>Não encontrou o que procurava? Tente um dos links abaixo:</p>
          <div className="fasr-links">
            <Link to="/" className="fasr-link">
              ← Página inicial
            </Link>
            <Link to="/cv" className="fasr-link">
              Ver CV
            </Link>
            <Link to="/trajetoria" className="fasr-link">
              Trajetória
            </Link>
            <Link to="/publications" className="fasr-link">
              Publicações
            </Link>
            <Link to="/disciplinas/" className="fasr-link">
              Disciplinas
            </Link>
          </div>
        </div>
      </div>

      <Original {...props} />
    </>
  );
}
