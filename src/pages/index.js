import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";

import styles from "./index.module.css";

const paths = [
  {
    title: "Explorador",
    description:
      "Anotações, slides e tópicos de estudo — um norte pessoal, não um curso pronto.",
    to: "/docs/bem-vindo",
  },
  {
    title: "Startups",
    description:
      "Ideias que viraram produto: saúde, gestão e experimentos de empreendedorismo.",
    to: "/docs/Startups",
  },
  {
    title: "Projetos",
    description:
      "Destaques: pesquisa, assistiva, hardware, aviação e ferramentas.",
    to: "/docs/Projetos",
  },
  {
    title: "Publicações",
    description:
      "Artigos e trabalhos acadêmicos em IA, PLN, LLM e tecnologia assistiva.",
    to: "/publications",
  },
  {
    title: "CV",
    description: "IA, LLM, PLN e backend.",
    to: "/cv",
  },
  {
    title: "Trajetória",
    description:
      "Currículo completo: experiências, formação, ensino e startups.",
    to: "/trajetoria",
  },
];

const social = [
  {
    label: "GitHub",
    href: "https://github.com/rodriguesfas",
    note: "Código e repositórios",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rodriguesfas/",
    note: "Trajetória profissional",
  },
  {
    label: "Lattes",
    href: "http://buscatextual.cnpq.br/buscatextual/visualizacv.do?metodo=apresentar&id=K8165664Z5",
    note: "Currículo acadêmico",
  },
  {
    label: "ORCID",
    href: "https://orcid.org/0000-0003-4258-369X",
    note: "Identidade de pesquisa",
  },
];

function Hero() {
  const portrait = useBaseUrl("/img/profile-pic3.jpg");

  return (
    <header className={styles.hero} aria-label="Cabeçalho do site pessoal">
      <div className={styles.heroGlow} aria-hidden="true" />
      <div className={clsx("container", styles.heroInner)}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Site pessoal</p>
          <h1 className={styles.brand}>Francisco Rodrigues</h1>
          <p className={styles.lede}>
            Cientista da Computação, analista de sistemas e engenheiro de
            software. Doutorando (UFPE/CIn) com foco em IA, LLMs, PLN e
            backend — IA e PLN aplicados à saúde clínica, no meu ritmo.
          </p>
          <div className={styles.ctaRow}>
            <Link
              className={clsx("button button--primary button--lg", styles.ctaPrimary, "fasr-btn")}
              to="/cv"
              aria-label="Ver currículo (CV)"
            >
              Ver CV
            </Link>
            <Link
              className={clsx("button button--outline button--lg", styles.ctaGhost, "fasr-btn")}
              to="/trajetoria"
              aria-label="Ver trajetória profissional"
            >
              Trajetória
            </Link>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <img
            src={portrait}
            alt="Foto de perfil de Francisco Rodrigues"
            className={styles.portrait}
            width={480}
            height={480}
          />
        </div>
      </div>
    </header>
  );
}

function Paths() {
  return (
    <section className={styles.section} aria-label="Por onde começar">
      <div className="container">
        <p className={styles.sectionEyebrow}>Por onde começar</p>
        <h2 className={styles.sectionTitle}>Portas abertas</h2>
        <p className={styles.sectionLead}>
          Escolha o que combina com o que você veio buscar. O resto fica
          organizado no Explorador.
        </p>
        <div className={styles.pathGrid}>
          {paths.map((item) => (
            <Link
              key={item.to}
              className={clsx(styles.pathCard, "fasr-card")}
              to={item.to}
              aria-label={item.title}
            >
              <div className="fasr-card-content">
                <h3 className={styles.pathTitle}>{item.title}</h3>
                <p className={styles.pathDesc}>{item.description}</p>
                <span className={styles.pathGo}>Abrir →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Manifesto() {
  return (
    <section className="fasr-manifesto reveal reveal-delay-3">
      <h2>Como trabalho</h2>
      <p>
        Acredito em tecnologia como ferramenta de inclusão — não como fim, mas
        como meio. Cada linha de código que escrevo tem a intenção de tornar
        algo mais acessível, mais compreensível ou mais humano. Este site é meu
        arquivo vivo: estudos, startups, projetos, pesquisa e eventos, tudo em
        construção constante.
      </p>
    </section>
  );
}

function About() {
  return (
    <section className={clsx(styles.section, styles.sectionAlt)} aria-label="Sobre o que faço">
      <div className={clsx("container", styles.aboutGrid)}>
        <div>
          <p className={styles.sectionEyebrow}>Em duas linhas</p>
          <h2 className={styles.sectionTitle}>O que faço</h2>
        </div>
        <div className={styles.aboutBody}>
          <p>
            Co-fundador e engenheiro na{" "}
            <a
              href="https://octor.com.br/"
              target="_blank"
              rel="noreferrer"
              aria-label="Octor (abre em nova aba)"
            >
              Octor
            </a>
            — onde levo LLM, ASR, NLI e APIs a produção em clínicas — e advisor
            de tecnologia na{" "}
            <a
              href="https://neuroespectro.com.br/"
              target="_blank"
              rel="noreferrer"
              aria-label="NeuroEspectro (abre em nova aba)"
            >
              NeuroEspectro
            </a>
            . Pesquiso na interseção de inteligência artificial e saúde clínica.
          </p>
          <p>
            Publiquei em PLN (DeepNLPF / LREC), formei equipes de robótica e
            construí produtos do zero. Este site é o meu arquivo vivo — estudos,
            startups, projetos e eventos.
          </p>
          <Link className={styles.inlineLink} to="/trajetoria">
            Trajetória →
          </Link>
          {" · "}
          <Link className={styles.inlineLink} to="/cv">CV →</Link>
        </div>
      </div>
    </section>
  );
}

function Follow() {
  return (
    <section className={styles.section} aria-label="Onde me encontrar">
      <div className="container">
        <p className={styles.sectionEyebrow}>Presença</p>
        <h2 className={styles.sectionTitle}>Onde me encontrar</h2>
        <p className={styles.sectionLead}>
          Cada canal mostra um lado diferente. Escolha o que fizer sentido.
        </p>
        <ul className={styles.socialList}>
          {social.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className={styles.socialItem}
                aria-label={`${item.label} — ${item.note} (abre em nova aba)`}
              >
                <span className={styles.socialLabel}>{item.label}</span>
                <span className={styles.socialNote}>{item.note}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}


function MiniDemo() {
  const [question, setQuestion] = React.useState("");
  const [answer, setAnswer] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const faqs = [
    "O que você faz?",
    "Quais tecnologias você usa?",
    "Como entrou em IA?",
    "Onde te encontrar?",
  ];

  const handleAsk = (e) => {
    e.preventDefault();
    if (!question.trim()) return;
    setLoading(true);
    setAnswer("");

    // Respostas simuladas baseadas em palavras-chave (sem backend)
    const q = question.toLowerCase();
    let resp = "";

    if (q.includes("o que você faz") || q.includes("quem é você")) {
      resp =
        "Sou cientista da computação, engenheiro de software e doutorando em IA pela UFPE/CIn. Trabalho com LLMs, PLN e backend — principalmente na Octor e em pesquisa de tecnologia assistiva.";
    } else if (q.includes("tecnologia") || q.includes("usa")) {
      resp =
        "Python, Rust, FastAPI, React, vLLM, Whisper, Transformers, Docker, PostgreSQL e muito café. Foco em microsserviços e IA em produção.";
    } else if (q.includes("ia") || q.includes("entrou")) {
      resp =
        "Comecei com o mestrado em IA (DeepNLPF, LREC 2020) e hoje estudo Learning Analytics aplicado a tecnologia assistiva no doutorado.";
    } else if (q.includes("encontrar") || q.includes("contato")) {
      resp =
        "Você me encontra no GitHub, LinkedIn, ORCID e Lattes — links na seção Presença abaixo. Ou mande um e-mail direto.";
    } else {
      resp =
        "Não tenho certeza sobre isso, mas pode me perguntar diretamente pelos links sociais abaixo. Vou adorar conversar.";
    }

    setTimeout(() => {
      setAnswer(resp);
      setLoading(false);
    }, 600);
  };

  return (
    <section className={clsx(styles.section, styles.sectionAlt)} aria-label="Mini-demo de IA">
      <div className="container">
        <p className={styles.sectionEyebrow}>Bate-papo rápido</p>
        <h2 className={styles.sectionTitle}>Pergunte qualquer coisa</h2>
        <p className={styles.sectionLead}>
          Demo simples (sem backend) baseada no conteúdo deste site. Tente:
          "O que você faz?" ou "Quais tecnologias você usa?".
        </p>
        <form onSubmit={handleAsk} className={styles.chatForm}>
          <input
            type="text"
            placeholder="Digite sua pergunta…"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            disabled={loading}
            className={styles.chatInput}
            aria-label="Pergunta para o mini-demo"
          />
          <button
            type="submit"
            disabled={loading || !question.trim()}
            className={clsx(styles.chatButton, "fasr-btn")}
            aria-label="Enviar pergunta"
          >
            {loading ? "Pensando…" : "Perguntar"}
          </button>
        </form>
        {answer && (
          <div className={styles.chatAnswer} role="status" aria-live="polite">
            <strong>Francisco (demo):</strong> {answer}
          </div>
        )}
        <div className={styles.chatFaqs}>
          {faqs.map((faq) => (
            <button
              key={faq}
              type="button"
              onClick={() => {
                setQuestion(faq);
                handleAsk(new Event("submit"));
              }}
              className={styles.chatFaq}
              disabled={loading}
            >
              {faq}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <Layout title="Início" description={siteConfig.tagline}>
      <a href="#main-content" className={styles.skipLink}>
        Pular para o conteúdo principal
      </a>
      <main id="main-content">
        <Hero />
        <Paths />
        <Manifesto />
        <MiniDemo />
        <About />
        <Follow />
      </main>
    </Layout>
  );
}
