/**
 * Single Source of Truth — Verified Profile, Academic, Venture, Teaching & Publication Data.
 * Zero invented facts, metrics, or citations.
 */

export interface Publication {
  id: string;
  year: number;
  title: string;
  authors: string[];
  venue: string;
  venueShort: string;
  type: "conference" | "preprint" | "workshop" | "book" | "thesis" | "technical";
  areas: string[];
  status: "published" | "preprint" | "in-progress";
  doi?: string;
  url?: string;
  codeUrl?: string;
  abstract: {
    pt: string;
    en: string;
  };
  bibtex: string;
}

export interface Venture {
  slug: string;
  name: string;
  role: { pt: string; en: string };
  period: string;
  status: "active" | "concluded" | "advisory";
  domain: { pt: string; en: string };
  url?: string;
  summary: { pt: string; en: string };
  problem: { pt: string; en: string };
  solution: { pt: string; en: string };
  stack: string[];
  caseStudySlug?: string;
}

export interface TimelineItem {
  period: string;
  yearSort: number;
  category: "academic" | "engineering" | "venture" | "teaching" | "research";
  title: { pt: string; en: string };
  org: string;
  summary: { pt: string; en: string };
  link?: string;
}

export const PROFILE = {
  name: "Francisco de Assis de Souza Rodrigues",
  shortName: "Francisco Rodrigues",
  monogram: "FR",
  location: {
    pt: "Juazeiro do Norte & Recife, Brasil",
    en: "Juazeiro do Norte & Recife, Brazil",
  },
  email: "franciscosouzaacer@gmail.com",
  phoneDisplay: "(88) 98848-0232",
  whatsappUrl: "https://api.whatsapp.com/send/?phone=5588988480232",
  siteUrl: "https://rodriguesfas.github.io",
  portrait: "/img/profile-pic3.jpg",
  links: {
    github: "https://github.com/rodriguesfas",
    gitlab: "https://gitlab.com/rodriguesfas",
    linkedin: "https://www.linkedin.com/in/rodriguesfas/",
    orcid: "https://orcid.org/0000-0003-4258-369X",
    orcidId: "0000-0003-4258-369X",
    scholar: "https://scholar.google.com.br/citations?hl=pt-BR&user=pAVFIWwAAAAJ",
    lattes: "http://lattes.cnpq.br/0017254712870479",
    lattesId: "0017254712870479",
    researchgate: "https://www.researchgate.net/profile/Francisco_Rodrigues18",
    bvFapesp: "https://bv.fapesp.br/pt/pesquisador/719383/francisco-de-assis-de-souza-rodrigues",
    pypi: "https://pypi.org/user/rodriguesfas/",
    medium: "https://medium.com/@franciscosouzaacer",
    instagram: "https://www.instagram.com/rodriguesfas/",
  },
  cvs: {
    techPt: "/cv/Francisco-Rodrigues-CV-pt-BR.pdf",
    techEn: "/cv/Francisco-Rodrigues-CV-en.pdf",
    fullPt: "/cv/Francisco-Rodrigues-Trajetoria-pt-BR.pdf",
    fullEn: "/cv/Francisco-Rodrigues-Trajetoria-en.pdf",
    docentePt: "/cv/Francisco-Rodrigues-CV-Professor-TI.pdf",
  },
};

export const FOCUS_AREAS = [
  {
    idx: "01",
    pt: {
      name: "Inteligência Artificial",
      desc: "Modelos aplicados, inferência eficiente, avaliação empírica e sistemas de apoio à decisão.",
    },
    en: {
      name: "Artificial Intelligence",
      desc: "Applied models, efficient inference, empirical evaluation, and decision-support systems.",
    },
  },
  {
    idx: "02",
    pt: {
      name: "Large Language Models",
      desc: "Serving em GPU (vLLM), agentes clínicos com ferramentas estruturadas e mitigação de alucinação.",
    },
    en: {
      name: "Large Language Models",
      desc: "GPU serving (vLLM), tool-augmented clinical agents, and hallucination mitigation.",
    },
  },
  {
    idx: "03",
    pt: {
      name: "Processamento de Linguagem Natural",
      desc: "Extração de informação clínica em português, NLI, anotação semântica e pipelines (DeepNLPF).",
    },
    en: {
      name: "Natural Language Processing",
      desc: "Portuguese clinical information extraction, NLI, semantic annotation, and pipelines (DeepNLPF).",
    },
  },
  {
    idx: "04",
    pt: {
      name: "Tecnologia em Saúde",
      desc: "Prontuário eletrônico, telemedicina, transcrição clínica (Whisper) e tecnologia assistiva.",
    },
    en: {
      name: "Healthcare Technology",
      desc: "Electronic health records, telemedicine, clinical transcription (Whisper), and assistive tech.",
    },
  },
  {
    idx: "05",
    pt: {
      name: "Engenharia de Software",
      desc: "Arquitetura de sistemas, APIs REST, microsserviços em Rust (Actix) e Python (FastAPI).",
    },
    en: {
      name: "Software Engineering",
      desc: "Systems architecture, REST APIs, and distributed microservices in Rust (Actix) and Python (FastAPI).",
    },
  },
  {
    idx: "06",
    pt: {
      name: "Pesquisa Científica",
      desc: "Doutorado e Mestrado no CIn/UFPE (CAPES), revisões sistemáticas e publicações revisadas por pares.",
    },
    en: {
      name: "Scientific Research",
      desc: "PhD & MSc at CIn/UFPE (CAPES), systematic reviews, and peer-reviewed publications.",
    },
  },
  {
    idx: "07",
    pt: {
      name: "Empreendedorismo",
      desc: "Fundação e engenharia de produtos reais: Octor, CoWatch, Realm, Zafie e CreateLab.",
    },
    en: {
      name: "Entrepreneurship",
      desc: "Founding and engineering real products: Octor, CoWatch, Realm, Zafie, and CreateLab.",
    },
  },
  {
    idx: "08",
    pt: {
      name: "Ensino e Extensão",
      desc: "Docência universitária (UniFAP, UFCA/UAB), coordenação do NExTI e robótica educacional.",
    },
    en: {
      name: "Teaching & Extension",
      desc: "University lecturing (UniFAP, UFCA/UAB), NExTI extension leadership, and educational robotics.",
    },
  },
];

export const RESEARCH_LINES = [
  {
    id: "clinical-llm-pt",
    status: "in-progress" as const,
    period: "2024 – Atual",
    pt: {
      title: "LLMs, SLMs e Extração de Informação Clínica em Português",
      venue: "Doutorado em Ciência da Computação — CIn / UFPE (CAPES)",
      advisors: "Orientação: Prof. Dr. Frederico Freitas · Coorientação: Prof. Dr. Rinaldo Lima",
      summary:
        "Investigação de modelos de linguagem (incluindo modelos compactos/SLMs), extração de entidades e relações clínicas e representação estruturada em textos médicos em português.",
    },
    en: {
      title: "LLMs, SLMs & Clinical Information Extraction in Portuguese",
      venue: "PhD in Computer Science — CIn / UFPE (CAPES Fellow)",
      advisors: "Advisor: Prof. Dr. Frederico Freitas · Co-advisor: Prof. Dr. Rinaldo Lima",
      summary:
        "Investigating language models (including Small Language Models), clinical entity/relation extraction, and structured representation for Portuguese clinical texts.",
    },
    tags: ["Clinical NLP", "LLMs", "SLMs", "Portuguese", "Healthcare AI"],
  },
  {
    id: "nlp-pipelines",
    status: "published" as const,
    period: "2017 – 2020",
    pt: {
      title: "Integração de Ferramentas e Pipelines de PLN (DeepNLPF)",
      venue: "Mestrado em Ciência da Computação — CIn / UFPE (CAPES)",
      advisors: "Orientação: Prof. Dr. Robson Fidalgo · Coorientação: Prof. Dr. Rinaldo Lima",
      summary:
        "Arquitetura extensível para integrar ferramentas heterogêneas de análise lexical, sintática e semântica com execução paralela e persistência unificada. Publicado no LREC 2020.",
    },
    en: {
      title: "NLP Toolkit Integration & Parallel Pipelines (DeepNLPF)",
      venue: "MSc in Computer Science — CIn / UFPE (CAPES Fellow)",
      advisors: "Advisor: Prof. Dr. Robson Fidalgo · Co-advisor: Prof. Dr. Rinaldo Lima",
      summary:
        "Extensible framework integrating heterogeneous lexical, syntactic, and semantic NLP toolkits with transparent multiprocessing and unified persistence. Published at LREC 2020.",
    },
    tags: ["NLP", "Frameworks", "Multiprocessing", "LREC 2020"],
  },
  {
    id: "assistive-tech",
    status: "published" as const,
    period: "2013 – 2024",
    pt: {
      title: "Tecnologia Assistiva, Robótica e Comunicação Aumentativa (CAA)",
      venue: "CIn / UFPE · UniLeão",
      advisors: "Colaboração interdisciplinar em computação, robótica e fonoaudiologia",
      summary:
        "Desenvolvimento de sistemas inclusivos: DAVI (apoio a deficientes visuais), robótica assistiva para reabilitação de afasia (IEEE LARS 2019) e predição de cartões com Colourful Semantics para CAA (arXiv 2024).",
    },
    en: {
      title: "Assistive Technology, Robotics & Augmentative Communication (AAC)",
      venue: "CIn / UFPE · UniLeão",
      advisors: "Interdisciplinary research across computing, robotics, and speech therapy",
      summary:
        "Inclusive computing systems: DAVI (aid for visually impaired users), assistive robotics for aphasia rehabilitation (IEEE LARS 2019), and card prediction with Colourful Semantics for AAC (arXiv 2024).",
    },
    tags: ["Assistive Tech", "AAC", "Robotics", "Inclusion"],
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    id: "pereira-2024-aac",
    year: 2024,
    title: "Enhancing Augmentative and Alternative Communication with Card Prediction and Colourful Semantics",
    authors: ["Jayr Pereira", "Francisco Rodrigues", "Jaylton Pereira", "Cleber Zanchettin", "Robson Fidalgo"],
    venue: "arXiv preprint (cs.CL), arXiv:2405.15896",
    venueShort: "arXiv 2024",
    type: "preprint",
    areas: ["NLP", "Assistive Tech", "AI"],
    status: "preprint",
    url: "https://arxiv.org/abs/2405.15896",
    abstract: {
      pt: "Explora predição de cartões pictográficos combinada à abordagem Colourful Semantics para apoiar a construção sintática em sistemas de Comunicação Aumentativa e Alternativa (CAA).",
      en: "Explores pictographic card prediction combined with Colourful Semantics to support syntactic sentence construction in Augmentative and Alternative Communication (AAC) systems.",
    },
    bibtex: `@misc{pereira2024enhancingaugmentativealternativecommunication,
  title={Enhancing Augmentative and Alternative Communication with Card Prediction and Colourful Semantics},
  author={Jayr Pereira and Francisco Rodrigues and Jaylton Pereira and Cleber Zanchettin and Robson Fidalgo},
  year={2024},
  eprint={2405.15896},
  archivePrefix={arXiv},
  primaryClass={cs.CL},
  url={https://arxiv.org/abs/2405.15896}
}`,
  },
  {
    id: "cabral-2024-pressure-sensor",
    year: 2024,
    title: "Protótipo de Sensor de Identificação de Pressão Deletéria e do Risco de Lesão por Pressão",
    authors: ["Jennifer Ferreira Figueiredo Cabral", "Francisco de Assis de Souza Rodrigues", "Luis Rafael Leite Sampaio"],
    venue: "Produção Técnica — Obra Intelectual (Saúde & Hardware Biomédico), 2024",
    venueShort: "Obra Intelectual 2024",
    type: "technical",
    areas: ["Healthcare", "Hardware", "Assistive Tech"],
    status: "published",
    abstract: {
      pt: "Protótipo de sensor voltado à identificação de pressão deletéria e monitoramento do risco de lesão por pressão em pacientes.",
      en: "Sensor prototype designed to detect deleterious pressure and monitor pressure ulcer risk in clinical care.",
    },
    bibtex: `@misc{cabral2024prototipo,
  title={Prot{\\'o}tipo de Sensor de Identifica{\\c{c}}{\\~a}o de Press{\\~a}o Delet{\\'e}ria e do Risco de Les{\\~a}o por Press{\\~a}o},
  author={Cabral, Jennifer Ferreira Figueiredo and Rodrigues, Francisco de Assis de Souza and Sampaio, Luis Rafael Leite},
  year={2024},
  note={Obra Intelectual}
}`,
  },
  {
    id: "rodrigues-2020-deepnlpf",
    year: 2020,
    title: "DeepNLPF: A Framework for Integrating Third Party NLP Tools",
    authors: [
      "Francisco Rodrigues",
      "Rinaldo Lima",
      "William Domingues",
      "Robson Fidalgo",
      "Adrian Chifu",
      "Bernard Espinasse",
      "Sébastien Fournier",
    ],
    venue: "Proceedings of the Twelfth Language Resources and Evaluation Conference (LREC 2020), Marseille, France, ELRA / ACL Anthology, pp. 7244–7251",
    venueShort: "LREC 2020",
    type: "conference",
    areas: ["NLP", "Software Engineering", "Open Source"],
    status: "published",
    url: "https://aclanthology.org/2020.lrec-1.895/",
    codeUrl: "https://deepnlpf.github.io/site/",
    abstract: {
      pt: "Apresenta o DeepNLPF, um framework para integrar ferramentas de PLN de terceiros em pipelines personalizáveis nos níveis lexical, sintático e semântico, com execução paralela transparente, persistência em banco de dados e interface gráfica.",
      en: "Presents DeepNLPF, a framework for integrating third-party NLP toolkits into customizable lexical, syntactic, and semantic pipelines with transparent multiprocessing, database persistence, and a user-friendly GUI.",
    },
    bibtex: `@inproceedings{rodrigues-etal-2020-deepnlpf,
  title = "{D}eep{NLPF}: A Framework for Integrating Third Party {NLP} Tools",
  author = "Rodrigues, Francisco and Lima, Rinaldo and Domingues, William and Fidalgo, Robson and Chifu, Adrian and Espinasse, Bernard and Fournier, S{\\'e}bastien",
  booktitle = "Proceedings of the Twelfth Language Resources and Evaluation Conference",
  month = may,
  year = "2020",
  address = "Marseille, France",
  publisher = "European Language Resources Association",
  url = "https://aclanthology.org/2020.lrec-1.895/",
  pages = "7244--7251",
  ISBN = "979-10-95546-34-4"
}`,
  },
  {
    id: "rodrigues-2019-msc-thesis",
    year: 2019,
    title: "DeepNLPF: um framework para integrar análise linguística e anotação semântica de documentos de texto",
    authors: ["Francisco de Assis de Souza Rodrigues"],
    venue: "Dissertação de Mestrado em Ciência da Computação — Centro de Informática (CIn), Universidade Federal de Pernambuco (UFPE)",
    venueShort: "MSc UFPE 2019",
    type: "thesis",
    areas: ["NLP", "Software Engineering"],
    status: "published",
    url: "https://repositorio.ufpe.br/handle/123456789/37648",
    codeUrl: "https://deepnlpf.github.io/site/",
    abstract: {
      pt: "Dissertação de mestrado orientada pelo Prof. Dr. Robson Fidalgo e coorientada pelo Prof. Dr. Rinaldo Lima, propondo arquitetura e avaliação de desempenho do framework DeepNLPF.",
      en: "Master's thesis advised by Prof. Dr. Robson Fidalgo and co-advised by Prof. Dr. Rinaldo Lima, proposing the architecture and runtime evaluation of the DeepNLPF framework.",
    },
    bibtex: `@mastersthesis{rodrigues2019deepnlpf,
  title={DeepNLPF: um framework para integrar an{\\'a}lise lingu{\\'i}stica e anota{\\c{c}}{\\~a}o sem{\\^a}ntica de documentos de texto},
  author={Rodrigues, Francisco de Assis de Souza},
  year={2019},
  school={Universidade Federal de Pernambuco (UFPE), Centro de Inform{\\'a}tica (CIn)},
  url={https://repositorio.ufpe.br/handle/123456789/37648}
}`,
  },
  {
    id: "pereira-2019-aphasia-robotics",
    year: 2019,
    title: "Using Assistive Robotics for Aphasia Rehabilitation",
    authors: ["Jayr Pereira", "Mariana de Melo", "Natalia Franco", "Francisco Rodrigues", "Alexsandro Coelho", "Robson Fidalgo"],
    venue: "2019 Latin American Robotics Symposium (LARS), Brazilian Symposium on Robotics (SBR) and Workshop on Robotics in Education (WRE), IEEE, pp. 387–392",
    venueShort: "IEEE LARS 2019",
    type: "conference",
    areas: ["Robotics", "Assistive Tech", "Healthcare"],
    status: "published",
    doi: "10.1109/LARS-SBR-WRE48964.2019.00074",
    url: "https://doi.org/10.1109/LARS-SBR-WRE48964.2019.00074",
    abstract: {
      pt: "Investiga o uso de robótica assistiva como ferramenta complementar em protocolos de reabilitação de pacientes com afasia.",
      en: "Investigates the use of assistive robotics as a complementary tool in rehabilitation protocols for patients with aphasia.",
    },
    bibtex: `@inproceedings{pereira2019using,
  title={Using assistive robotics for aphasia rehabilitation},
  author={Pereira, Jayr and de Melo, Mariana and Franco, Natalia and Rodrigues, Francisco and Coelho, Alexsandro and Fidalgo, Robson},
  booktitle={2019 Latin American Robotics Symposium (LARS), 2019 Brazilian Symposium on Robotics (SBR) and 2019 Workshop on Robotics in Education (WRE)},
  pages={387--392},
  year={2019},
  organization={IEEE},
  doi={10.1109/LARS-SBR-WRE48964.2019.00074}
}`,
  },
  {
    id: "rodrigues-2015-jean",
    year: 2015,
    title: "JEAN — Uma Interface Cérebro-Máquina de Baixo Custo: Ajudando Deficientes a Mover Coisas no Mundo",
    authors: [
      "Francisco de Assis de Souza Rodrigues",
      "Elias Alves de Carvalho Neto",
      "T. A. Souza",
      "F. J. S. Fernandes",
    ],
    venue: "Anais da VII Semana de Iniciação Científica — Faculdade de Juazeiro do Norte (FJN)",
    venueShort: "SIC-FJN 2015",
    type: "workshop",
    areas: ["Assistive Tech", "Hardware", "Neurotech"],
    status: "published",
    abstract: {
      pt: "Protótipo de interface cérebro-máquina (BCI) de baixo custo voltado ao acionamento de dispositivos para pessoas com deficiência motora.",
      en: "Low-cost brain-computer interface (BCI) prototype designed to actuate physical devices for people with motor disabilities.",
    },
    bibtex: `@inproceedings{rodrigues2015jean,
  title={JEAN -- Uma Interface C{\\'e}rebro-M{\\'a}quina de Baixo Custo: Ajudando Deficientes a Mover Coisas no Mundo},
  author={Rodrigues, Francisco de Assis de Souza and Carvalho Neto, Elias Alves de and Souza, T. A. and Fernandes, F. J. S.},
  booktitle={Anais da VII Semana de Inicia{\\c{c}}{\\~a}o Cient{\\'i}fica da FJN},
  year={2015}
}`,
  },
  {
    id: "rodrigues-2014-champs-ebook",
    year: 2014,
    title: "Champs da Galáxia — Introdução ao Desenvolvimento de Jogos com Java",
    authors: ["Francisco A. S. Rodrigues"],
    venue: "E-book didático (Licença Creative Commons), Juazeiro do Norte – CE",
    venueShort: "E-book 2014",
    type: "book",
    areas: ["Teaching", "Software Engineering", "Games"],
    status: "published",
    url: "/knowledge/ebook/champs-da-galaxia",
    codeUrl: "https://github.com/rodriguesfas/Champs_da_Galaxia",
    abstract: {
      pt: "Material didático introdutório de desenvolvimento de jogos 2D em Java, cobrindo game loop, sprites, entrada de teclado, colisões, áudio e empacotamento executável.",
      en: "Introductory educational e-book on 2D game development in Java covering game loops, sprites, input handling, collision detection, audio, and executable packaging.",
    },
    bibtex: `@book{rodrigues2014champs,
  title={Champs da Gal{\\'a}xia: Introdu{\\c{c}}{\\~a}o ao Desenvolvimento de Jogos com Java},
  author={Rodrigues, Francisco A. S.},
  year={2014},
  address={Juazeiro do Norte, CE},
  note={Creative Commons}
}`,
  },
  {
    id: "rodrigues-2013-davi",
    year: 2013,
    title: "Dispositivo de Apoio a Deficientes Visuais — DAVI",
    authors: [
      "Jayr Alencar Pereira",
      "Francisco de Assis de Souza Rodrigues",
      "Elias Alves de Carvalho Neto",
      "Jonatas Levi dos Santos Brito",
      "Paulo Henrique Mauricio",
    ],
    venue: "13º Congresso Nacional de Iniciação Científica (CONIC-SEMESP), Campinas, 2013 & TCC em ADS (UniLeão, 2014)",
    venueShort: "CONIC 2013",
    type: "conference",
    areas: ["Assistive Tech", "Hardware", "Robotics"],
    status: "published",
    abstract: {
      pt: "Dispositivo vestível de tecnologia assistiva baseado em sensores ultrassônicos e retorno tátil/sonoro para auxiliar a locomoção de pessoas com deficiência visual. Orientação no TCC: Prof. Dr. Thiago Bessa Pontes.",
      en: "Wearable assistive device using ultrasonic sensors and tactile/audio feedback to aid mobility for visually impaired users. Capstone advisor: Prof. Dr. Thiago Bessa Pontes.",
    },
    bibtex: `@inproceedings{pereira2013davi,
  title={Dispositivo de Apoio a Deficientes Visuais - DAVI},
  author={Pereira, Jayr Alencar and Rodrigues, Francisco de Assis de Souza and Carvalho Neto, Elias Alves de and Brito, Jonatas Levi dos Santos and Mauricio, Paulo Henrique},
  booktitle={13{\\textordmasculine} Congresso Nacional de Inicia{\\c{c}}{\\~a}o Cient{\\'i}fica (CONIC-SEMESP)},
  address={Campinas},
  year={2013}
}`,
  },
];

export const VENTURES: Venture[] = [
  {
    slug: "octor",
    name: "Octor",
    role: { pt: "Co-fundador, Cientista da Computação e Engenheiro de Software", en: "Co-founder, Computer Scientist & Software Engineer" },
    period: "2023 – Atual",
    status: "active",
    domain: { pt: "Saúde Digital & IA Clínica", en: "Digital Health & Clinical AI" },
    url: "https://octor.com.br/",
    summary: {
      pt: "Plataforma SaaS de gestão para clínicas médicas e consultórios — agenda, prontuário eletrônico, financeiro, telemedicina e camada de IA em produção (agente clínico Sereia, transcrição Whisper, motor determinístico NLI e OCR).",
      en: "SaaS management platform for medical clinics — scheduling, electronic health records, billing, telemedicine, and production AI (Sereia clinical agent, Whisper ASR, deterministic NLI engine, and OCR).",
    },
    problem: {
      pt: "Clínicas lidam com processos fragmentados, faltas de pacientes e sobrecarga administrativa, enquanto LLMs genéricos apresentam risco de alucinação clínica.",
      en: "Clinics face fragmented workflows, no-shows, and administrative overload, while generic LLMs pose clinical hallucination risks.",
    },
    solution: {
      pt: "Arquitetura híbrida combinando microsserviços em Rust/Python, agente clínico com ferramentas verificáveis (CID, TUSS, base de conhecimento) e motor de decisão tipada (NLI) para decisões sem prosa.",
      en: "Hybrid architecture combining Rust/Python microservices, a tool-augmented clinical agent (ICD, TUSS, knowledge base), and a typed NLI decision engine for deterministic routing.",
    },
    stack: ["Rust (Actix)", "Python (FastAPI)", "vLLM", "Whisper", "Redis", "PHP", "MySQL", "SQLite", "Docker"],
    caseStudySlug: "octor-sereia",
  },
  {
    slug: "neuroespectro",
    name: "Clínica NeuroEspectro",
    role: { pt: "Advisor de Tecnologia e Estratégia", en: "Technology & Strategy Advisor" },
    period: "2024 – Atual",
    status: "advisory",
    domain: { pt: "Saúde Cognitiva", en: "Cognitive Healthcare" },
    url: "https://neuroespectro.com.br/",
    summary: {
      pt: "Consultoria em infraestrutura digital, telemedicina, prontuário eletrônico e automação de processos para clínica voltada a transtornos cognitivos e do desenvolvimento.",
      en: "Technology advisory on digital infrastructure, telemedicine, EHR, and process automation for a clinic specializing in cognitive and developmental conditions.",
    },
    problem: {
      pt: "Necessidade de modernizar fluxos clínicos e ampliar o acesso ao cuidado especializado sem perder o acolhimento personalizado.",
      en: "Need to modernize clinical workflows and expand access to specialized care while preserving personalized patient support.",
    },
    solution: {
      pt: "Apoio estratégico na seleção e implantação de telemedicina, prontuário estruturado e rotinas digitais orientadas por dados.",
      en: "Strategic guidance on telemedicine rollout, structured health records, and data-informed digital workflows.",
    },
    stack: ["Digital Health", "Telemedicine", "Process Automation", "Data Analysis"],
  },
  {
    slug: "cowatch",
    name: "CoWatch",
    role: { pt: "Fundador e Engenheiro de Software", en: "Founder & Software Engineer" },
    period: "2024 – 2026",
    status: "concluded",
    domain: { pt: "Agrotecnologia", en: "Agrotech" },
    url: "https://cowatch.com.br/",
    summary: {
      pt: "Plataforma web e mobile para gestão de fazendas e rebanhos leiteiros: painel financeiro, controle de produção de leite, ciclo reprodutivo, secagens e pesagens.",
      en: "Web and mobile platform for dairy farm and herd management: financial dashboard, milk tracking, reproductive cycles, and weighing history.",
    },
    problem: {
      pt: "Produtores rurais controlam rebanho e finanças em planilhas ou cadernos desconectados, dificultando decisões sobre manejo e produtividade.",
      en: "Farmers often track herd and finances across disconnected notebooks or spreadsheets, obscuring productivity and care decisions.",
    },
    solution: {
      pt: "Aplicação ponta a ponta acessível via celular e desktop integrando gestão financeira, colaboradores e histórico individual de cada animal.",
      en: "End-to-end application accessible from mobile and desktop unifying financial management, staff, and individual animal history.",
    },
    stack: ["PHP (CodeIgniter)", "JavaScript", "Framework7", "Python (FastAPI)", "MySQL"],
    caseStudySlug: "cowatch",
  },
  {
    slug: "realm",
    name: "Realm (BagLed)",
    role: { pt: "Co-fundador, CTO e Engenheiro de Software", en: "Co-founder, CTO & Software Engineer" },
    period: "2020 – 2024",
    status: "concluded",
    domain: { pt: "Publicidade Digital Móvel", en: "Mobile Digital Out-of-Home" },
    url: "https://realm.com.br/",
    summary: {
      pt: "Startup de mídia móvel em mochilas com tela de LED para entregadores: rastreamento em rota, monitoramento de hardware em campo e painel de métricas de campanhas.",
      en: "Mobile advertising startup using LED delivery backpacks: route tracking, field hardware monitoring, and campaign analytics dashboards.",
    },
    problem: {
      pt: "Anunciantes locais precisavam de visibilidade mensurável em mídia de rua e operação controlada de dispositivos móveis em campo.",
      en: "Local advertisers lacked measurable street-level visibility and operational telemetry for mobile field hardware.",
    },
    solution: {
      pt: "Camada digital completa cobrindo site institucional, controle de montagem/manutenção das bags, geolocalização em rota e indicadores comerciais.",
      en: "Full software stack covering institutional web, hardware assembly/maintenance tracking, route geolocation, and campaign metrics.",
    },
    stack: ["Python (FastAPI)", "PHP (CodeIgniter)", "JavaScript", "Socket.IO", "MySQL", "Docker", "AWS"],
  },
  {
    slug: "zafie",
    name: "Zafie",
    role: { pt: "Co-fundador e Engenheiro de Software", en: "Co-founder & Software Engineer" },
    period: "2021 – 2022",
    status: "concluded",
    domain: { pt: "Food Tech", en: "Food Tech" },
    url: "https://zafie.com.br/",
    summary: {
      pt: "Plataforma de cardápio digital e pedidos online para restaurantes e varejo, com QR Code de mesa, integração WhatsApp, cupons, cashback e painel operacional.",
      en: "Digital menu and online ordering platform for restaurants and retail featuring table QR codes, WhatsApp integration, coupons, cashback, and order dashboards.",
    },
    problem: {
      pt: "Estabelecimentos locais dependiam de taxas altas de marketplaces e fluxos manuais de pedido pelo WhatsApp.",
      en: "Local restaurants faced high marketplace commissions and error-prone manual WhatsApp ordering.",
    },
    solution: {
      pt: "Sistema próprio de cardápio mobile-first e gestão direta de pedidos sem fricção para clientes e operação.",
      en: "Direct mobile-first ordering platform with frictionless checkout and operational dashboards.",
    },
    stack: ["PHP (CodeIgniter)", "JavaScript", "HTML", "CSS", "Bootstrap", "MySQL"],
  },
  {
    slug: "createlab",
    name: "CreateLab",
    role: { pt: "Fundador e Engenheiro Educacional", en: "Founder & Educational Engineer" },
    period: "2019",
    status: "concluded",
    domain: { pt: "EdTech & Robótica", en: "EdTech & Robotics" },
    summary: {
      pt: "Startup de educação tecnológica para escolas: kits de robótica educacional, elaboração de material didático, formação de professores e portal escola/aluno.",
      en: "Educational technology startup for schools: robotics kits, curriculum authoring, teacher training, and a web portal for schools and students.",
    },
    problem: {
      pt: "Escolas desejavam introduzir programação e robótica, mas faltavam metodologia pronta, kits acessíveis e capacitação docente.",
      en: "Schools wanted to introduce programming and robotics but lacked structured curricula, accessible kits, and teacher training.",
    },
    solution: {
      pt: "Combinação de hardware pedagógico (Arduino/LEGO), apostilas, treinamento presencial de professores e portal web em Laravel/Angular.",
      en: "Combined pedagogical hardware (Arduino/LEGO), didactic material, teacher workshops, and a Laravel/Angular web portal.",
    },
    stack: ["PHP (Laravel)", "Angular", "Node.js", "MySQL", "Arduino", "LEGO", "C/C++"],
  },
];

export const EDUCATION = [
  {
    period: "2024 – Atual",
    degree: { pt: "Doutorado em Ciência da Computação", en: "PhD in Computer Science (In Progress)" },
    institution: "UFPE — Centro de Informática (CIn)",
    badge: "CAPES",
    details: {
      pt: "Pesquisa em IA e PLN aplicados à saúde clínica. Orientação: Prof. Dr. Frederico Freitas · Coorientação: Prof. Dr. Rinaldo Lima.",
      en: "Research on AI and NLP applied to clinical healthcare. Advisor: Prof. Dr. Frederico Freitas · Co-advisor: Prof. Dr. Rinaldo Lima.",
    },
  },
  {
    period: "2017 – 2019",
    degree: { pt: "Mestrado em Ciência da Computação", en: "MSc in Computer Science" },
    institution: "UFPE — Centro de Informática (CIn)",
    badge: "CAPES",
    details: {
      pt: "Dissertação: DeepNLPF — um framework para integrar análise linguística e anotação semântica de documentos de texto (LREC 2020). Orientação: Prof. Dr. Robson Fidalgo · Coorientação: Prof. Dr. Rinaldo Lima.",
      en: "Thesis: DeepNLPF — a framework for integrating linguistic analysis and semantic annotation of text documents (LREC 2020). Advisor: Prof. Dr. Robson Fidalgo · Co-advisor: Prof. Dr. Rinaldo Lima.",
    },
  },
  {
    period: "2015 – 2017",
    degree: { pt: "Especialização — MBA em Docência e Metodologia do Ensino Superior (540h)", en: "MBA in Higher Education Teaching & Methodology (540h)" },
    institution: "Instituto Dom José de Educação e Cultura (IDJ)",
    badge: "540h · Pedagogia",
    details: {
      pt: "TCC: A Importância das Ferramentas Tecnológicas como Metodologia e Avaliação no Ensino Superior. Orientação: Profa. MSc. Cícera Beatriz Baratta Pinheiro (Bia Barata).",
      en: "Capstone: The Importance of Technological Tools as Methodology and Assessment in Higher Education. Advisor: Prof. MSc. Cícera Beatriz Baratta Pinheiro (Bia Barata).",
    },
  },
  {
    period: "2015 – 2017",
    degree: { pt: "Graduação em Tecnologia em Automação Industrial (trancada)", en: "BTech in Industrial Automation (On Hold)" },
    institution: "IFCE — Campus Juazeiro do Norte",
    badge: "PIBIC",
    details: {
      pt: "Bolsista de Iniciação Científica (PIBIC / PEVPI), orientação: Prof. MSc. Alan Kelvin.",
      en: "Undergraduate Research Fellow (PIBIC / PEVPI), advised by Prof. MSc. Alan Kelvin.",
    },
  },
  {
    period: "2011 – 2014",
    degree: { pt: "Graduação em Análise e Desenvolvimento de Sistemas (ADS)", en: "BTech in Systems Analysis & Development" },
    institution: "Centro Universitário Dr. Leão Sampaio (UniLeão)",
    badge: "Monitoria",
    details: {
      pt: "TCC: Dispositivo de Apoio para Deficientes Visuais — DAVI (orientação: Prof. Dr. Thiago Bessa Pontes). Bolsista de Monitoria em Introdução a Algoritmos (2014–2015).",
      en: "Capstone: DAVI — Assistive Device for Visually Impaired Users (advisor: Prof. Dr. Thiago Bessa Pontes). Teaching Assistant for Intro to Algorithms (2014–2015).",
    },
  },
  {
    period: "2016",
    degree: { pt: "Extensão Universitária em Robótica Educacional (120h)", en: "University Extension in Educational Robotics (120h)" },
    institution: "SEDUC-CE / UFC — CED",
    badge: "120h",
    details: {
      pt: "Formação complementar em metodologias e prática de robótica educacional. Inclui também formações em Cultura Surda (20h, SENAC/CE, 2009) e Atendimento à Pessoa com Deficiência (20h, INFRAERO, 2010).",
      en: "Complementary training in educational robotics pedagogy. Also includes Deaf Culture (20h, SENAC/CE, 2009) and Accessibility / Disability Support (20h, INFRAERO, 2010).",
    },
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    period: "2025 – Atual",
    yearSort: 2025,
    category: "teaching",
    title: { pt: "Professor Universitário (ADS e SI) & Coordenador do NExTI — UniFAP", en: "University Lecturer (ADS & IS) & NExTI Coordinator — UniFAP" },
    org: "Centro Universitário Paraíso (UniFAP)",
    summary: {
      pt: "Professor (40h) em 9 disciplinas universitárias (Mobile, PI Web, Engenharia de Software, OAC, Ciência de Dados, Tópicos Especiais), bancas de TCC e coordenação de extensão no NExTI.",
      en: "Lecturer (40h/wk) across 9 university courses (Mobile, Web Capstone, Software Engineering, Computer Architecture, Data Science, Special Topics), thesis committees, and NExTI extension leadership.",
    },
    link: "/disciplinas",
  },
  {
    period: "2024 – Atual",
    yearSort: 2025,
    category: "research",
    title: { pt: "Doutorado em Ciência da Computação", en: "PhD Candidate in Computer Science" },
    org: "UFPE / CIn",
    summary: {
      pt: "Bolsista CAPES em IA e PLN aplicados à saúde clínica (orientação: Frederico Freitas e Rinaldo Lima).",
      en: "CAPES fellow researching AI and NLP for clinical healthcare (advised by Frederico Freitas and Rinaldo Lima).",
    },
    link: "/research",
  },
  {
    period: "2024 – Atual",
    yearSort: 2025,
    category: "venture",
    title: { pt: "Advisor de Tecnologia — Clínica NeuroEspectro", en: "Technology Advisor — NeuroEspectro Clinic" },
    org: "Clínica NeuroEspectro",
    summary: {
      pt: "Consultoria em telemedicina, prontuário eletrônico e modernização digital.",
      en: "Advisory on telemedicine, EHR, and digital clinical workflows.",
    },
    link: "/ventures",
  },
  {
    period: "2024 – 2026",
    yearSort: 2024,
    category: "venture",
    title: { pt: "Fundador e Engenheiro — CoWatch", en: "Founder & Engineer — CoWatch" },
    org: "CoWatch",
    summary: {
      pt: "Plataforma web e mobile de agrotecnologia para gestão de fazendas e rebanhos leiteiros.",
      en: "Web and mobile agrotech platform for dairy farm and herd management.",
    },
    link: "/engineering/cowatch",
  },
  {
    period: "2024",
    yearSort: 2024,
    category: "teaching",
    title: { pt: "Professor Formador (EAD) — UFCA / UAB", en: "University Lecturer (Distance Ed) — UFCA / UAB" },
    org: "Universidade Federal do Cariri",
    summary: {
      pt: "Disciplina de Design Audiovisual no Curso Superior de Tecnologia em Produção Multimídia.",
      en: "Lectured Audiovisual Design in the Multimedia Production undergraduate program.",
    },
    link: "/teaching",
  },
  {
    period: "2023 – Atual",
    yearSort: 2023,
    category: "venture",
    title: { pt: "Co-fundador e Engenheiro de Software — Octor", en: "Co-founder & Software Engineer — Octor" },
    org: "Octor",
    summary: {
      pt: "Plataforma de gestão para clínicas e sistemas de IA em produção (agente clínico Sereia, Whisper, NLI e APIs em Rust/Python).",
      en: "Clinic management platform and production clinical AI (Sereia agent, Whisper ASR, NLI, Rust/Python APIs).",
    },
    link: "/engineering/octor-sereia",
  },
  {
    period: "Jan – Mai 2023",
    yearSort: 2023,
    category: "engineering",
    title: { pt: "Analista de Desenvolvimento Backend Python — NoVerde / Dotz", en: "Python Backend Engineer — NoVerde / Dotz" },
    org: "NoVerde Tecnologia e Pagamentos S/A",
    summary: {
      pt: "Time de TechFin (crédito): APIs de pagamento, testes automatizados, migração Ruby → Python, AWS Lambda/SQS/S3, Airflow e ELK.",
      en: "TechFin credit team: loan payment APIs, automated testing, Ruby → Python migration, AWS Lambda/SQS/S3, Airflow, and ELK.",
    },
  },
  {
    period: "2020 – 2024",
    yearSort: 2022,
    category: "venture",
    title: { pt: "Co-fundador, CTO e Engenheiro — Realm (BagLed)", en: "Co-founder, CTO & Engineer — Realm (BagLed)" },
    org: "Realm",
    summary: {
      pt: "Startup de publicidade digital móvel em mochilas com LED: rastreamento, telemetria, portais e painel de campanhas.",
      en: "Mobile LED backpack advertising startup: route tracking, telemetry, portals, and campaign analytics.",
    },
    link: "/ventures",
  },
  {
    period: "Mai – Nov 2022",
    yearSort: 2022,
    category: "research",
    title: { pt: "Cientista de Dados / Pesquisador em IA — NeuralMind", en: "Data Scientist / AI Researcher — NeuralMind" },
    org: "NeuralMind Inteligência Artificial (Bolsa FACEPE)",
    summary: {
      pt: "P&D no sistema de busca neural NeuralSearchX, datasets de avaliação e modelos de PLN (Transformers, FastAPI, Docker, AWS/Azure).",
      en: "R&D on NeuralSearchX neural search engine, evaluation datasets, and NLP models (Transformers, FastAPI, Docker, AWS/Azure).",
    },
    link: "/engineering/neuralsearchx",
  },
  {
    period: "2021 – 2022",
    yearSort: 2021,
    category: "venture",
    title: { pt: "Co-fundador e Engenheiro — Zafie", en: "Co-founder & Engineer — Zafie" },
    org: "Zafie",
    summary: {
      pt: "Plataforma de cardápio digital e pedidos online para restaurantes e varejo.",
      en: "Digital menu and online ordering platform for food service and retail.",
    },
    link: "/ventures",
  },
  {
    period: "2019 – 2021",
    yearSort: 2020,
    category: "teaching",
    title: { pt: "Professor de Robótica — Colégio N. Sra. de Fátima", en: "Robotics Teacher — Colégio N. Sra. de Fátima" },
    org: "Colégio Nossa Senhora de Fátima",
    summary: {
      pt: "Robótica educacional (Fundamental e Médio) e treinamento de equipes para OBR, OBSat, TJR e TBR.",
      en: "Educational robotics (K–12) and coaching student teams for OBR, OBSat, TJR, and TBR.",
    },
  },
  {
    period: "2019 – 2020",
    yearSort: 2020,
    category: "engineering",
    title: { pt: "Engenheiro de Software — Cronos Cariri", en: "Software Engineer — Cronos Cariri" },
    org: "Cronos Cariri",
    summary: {
      pt: "Coletor de tags RFID Impinj para cronometragem de corridas de rua em Java, Python, Angular e Node.js.",
      en: "Impinj RFID tag collector for road race timing in Java, Python, Angular, and Node.js.",
    },
  },
  {
    period: "2019",
    yearSort: 2019,
    category: "venture",
    title: { pt: "Fundador — CreateLab", en: "Founder — CreateLab" },
    org: "CreateLab",
    summary: {
      pt: "Startup de educação tecnológica: kits de robótica, material didático, formação docente e portal web.",
      en: "EdTech startup: robotics kits, curriculum, teacher training, and web portal.",
    },
  },
  {
    period: "2017 – 2019",
    yearSort: 2019,
    category: "academic",
    title: { pt: "Mestrado em Ciência da Computação — UFPE / CIn", en: "MSc in Computer Science — UFPE / CIn" },
    org: "UFPE / CIn",
    summary: {
      pt: "Bolsista CAPES. Desenvolvimento do framework DeepNLPF, publicado no LREC 2020 (Marseille, França).",
      en: "CAPES fellow. Created the DeepNLPF framework, published at LREC 2020 (Marseille, France).",
    },
    link: "/engineering/deepnlpf",
  },
  {
    period: "2016 – 2021",
    yearSort: 2016,
    category: "teaching",
    title: { pt: "Professor de Informática e Robótica — Colégio Objetivo / Modelo", en: "IT & Robotics Teacher — Colégio Objetivo / Modelo" },
    org: "Colégio Objetivo / Colégio Modelo (Juazeiro do Norte)",
    summary: {
      pt: "Disciplina de Informática (Linguagens e Códigos) e robótica (2016–2017 e 2019–2021); 6 orientações de Iniciação Científica e olimpíadas OBI, OCI e Robots.",
      en: "Programming, IT, and robotics teaching (2016–2017 & 2019–2021); 6 student research supervisions plus OBI, OCI, and Robots contests.",
    },
  },
  {
    period: "2015 – 2017",
    yearSort: 2016,
    category: "academic",
    title: { pt: "MBA em Docência e Metodologia do Ensino Superior (540h)", en: "MBA in Higher Education Teaching & Methodology (540h)" },
    org: "Instituto Dom José de Educação e Cultura (IDJ)",
    summary: {
      pt: "TCC: A Importância das Ferramentas Tecnológicas como Metodologia e Avaliação no Ensino Superior (orientação: Cícera Beatriz Baratta Pinheiro).",
      en: "Capstone on technological tools for methodology and assessment in higher education (advised by Cícera Beatriz Baratta Pinheiro).",
    },
  },
  {
    period: "2014 – 2017",
    yearSort: 2015,
    category: "engineering",
    title: { pt: "Desenvolvedor Web — TAS Consultoria", en: "Web Developer — TAS Consultoria" },
    org: "TAS Consultoria",
    summary: {
      pt: "Desenvolvimento e manutenção de sites institucionais e soluções web.",
      en: "Development and maintenance of web platforms and institutional sites.",
    },
  },
  {
    period: "2014 – 2015",
    yearSort: 2014,
    category: "teaching",
    title: { pt: "Monitor Bolsista de Introdução a Algoritmos — UniLeão", en: "Teaching Assistant — Intro to Algorithms (UniLeão)" },
    org: "Centro Universitário Dr. Leão Sampaio (UniLeão)",
    summary: {
      pt: "Monitoria em Lógica de Programação e Introdução a Algoritmos (Java e C/C++).",
      en: "Undergraduate TA supporting Programming Logic and Intro to Algorithms (Java & C/C++).",
    },
  },
  {
    period: "2011 – 2014",
    yearSort: 2014,
    category: "academic",
    title: { pt: "Graduação em ADS — UniLeão", en: "BTech in Systems Analysis & Development — UniLeão" },
    org: "Centro Universitário Dr. Leão Sampaio (UniLeão)",
    summary: {
      pt: "TCC: DAVI (dispositivo para deficientes visuais), estágio de suporte de TI (Alencar Representações, 2014) e competições ACM ICPC (2013–2014).",
      en: "Capstone: DAVI assistive device, IT support internship (Alencar Representações, 2014), and ACM ICPC contests (2013–2014).",
    },
    link: "/engineering/davi",
  },
];

export const AWARDS = [
  {
    year: "2017",
    title: { pt: "3º Lugar — Campeonato de Robô Line Follower (GERIS UniLeão)", en: "3rd Place — Line Follower Robot Championship (GERIS UniLeão)" },
    detail: { pt: "Competição regional de robótica autônoma.", en: "Regional autonomous robotics competition." },
  },
  {
    year: "2016",
    title: { pt: "4º Lugar — 1ª Mostra de Ciência do Cariri (MOCINN/MOCICA)", en: "4th Place — 1st Cariri Science Exhibition (MOCINN/MOCICA)" },
    detail: { pt: "Projeto Hidropoino — horta hidropônica inteligente e sustentável (credenciamento FENECIT 2017).", en: "Hidropoino project — smart sustainable hydroponic system (FENECIT 2017 credential)." },
  },
  {
    year: "2013 & 2014",
    title: { pt: "Certificate of Achievement — ACM ICPC (IBM)", en: "Certificate of Achievement — ACM ICPC (IBM)" },
    detail: { pt: "Maratona Internacional de Programação — IFCE Campus Crato.", en: "International Collegiate Programming Contest — IFCE Campus Crato." },
  },
  {
    year: "2013",
    title: { pt: "Microsoft Virtual Academy — Windows 8: Sua Primeira App na Windows Store", en: "Microsoft Virtual Academy — Windows 8 First App on Windows Store" },
    detail: { pt: "Reconhecimento em desenvolvimento de aplicativo Windows 8.", en: "Recognition in Windows 8 app development." },
  },
  {
    year: "2011",
    title: { pt: "Certificado de Ouro — Melhor Projeto de Pesquisa (UniLeão)", en: "Gold Certificate — Best Research Project (UniLeão)" },
    detail: { pt: "II Sinfor / IV Mostra de Projetos Integradores — VANT aplicado à segurança patrimonial.", en: "II Sinfor / IV Capstone Showcase — autonomous UAV for perimeter security." },
  },
];

export const SUPERVISIONS = [
  { year: "2018", student: "Paula Lavínia", project: "ZeroCol", institution: "Colégio Objetivo Juazeiro (IC)" },
  { year: "2017", student: "Luiz Henrique Santana", project: "Garduino (FEBIC 2017)", institution: "Colégio Objetivo Juazeiro (IC)" },
  { year: "2017", student: "Luyan Ricardo e Ítalo Thales", project: "VTron", institution: "Colégio Objetivo Juazeiro (IC)" },
  { year: "2017", student: "José Vinícius", project: "NutriOrganic", institution: "Colégio Objetivo Juazeiro (IC)" },
  { year: "2017", student: "Davi Brener", project: "ElecPlants", institution: "Colégio Objetivo Juazeiro (IC)" },
  { year: "2017", student: "Danilo", project: "Smart Semaphore", institution: "Colégio Objetivo Juazeiro (IC)" },
];

export const COMMITTEES = [
  {
    year: "2020",
    candidate: "Alexsandro Ferreira Coelho",
    title: "VTRON: A Placa de Automação Veicular e Residencial",
    level: { pt: "Banca de Monografia de Especialização", en: "Graduate Specialization Thesis Committee" },
  },
];

export const LANGUAGES = [
  { name: { pt: "Português", en: "Portuguese" }, level: { pt: "Nativo", en: "Native" } },
  { name: { pt: "Inglês", en: "English" }, level: { pt: "Leitura, compreensão e escrita razoáveis", en: "Working reading, listening & writing" } },
  { name: { pt: "Espanhol", en: "Spanish" }, level: { pt: "Compreensão razoável", en: "Basic / reading comprehension" } },
];

export const NOW_ITEMS = {
  updated: { pt: "Dezembro de 2026", en: "December 2026" },
  items: [
    {
      area: { pt: "Doutorado (CIn/UFPE)", en: "PhD Research (CIn/UFPE)" },
      text: {
        pt: "Pesquisa em LLMs, modelos compactos (SLMs) e extração de informação clínica em português, sob orientação de Frederico Freitas e Rinaldo Lima.",
        en: "Researching LLMs, Small Language Models (SLMs), and clinical information extraction in Portuguese, advised by Frederico Freitas and Rinaldo Lima.",
      },
    },
    {
      area: { pt: "Octor (Produção)", en: "Octor (Production)" },
      text: {
        pt: "Evolução do agente clínico Sereia (Rust, Redis, vLLM, Whisper) e motores determinísticos de decisão tipada (NLI) para clínicas médicas.",
        en: "Advancing the Sereia clinical agent (Rust, Redis, vLLM, Whisper) and deterministic typed decision engines (NLI) for medical clinics.",
      },
    },
    {
      area: { pt: "Docência & Conteúdo Aberto", en: "Teaching & Open Material" },
      text: {
        pt: "Organização aberta das disciplinas universitárias, currículo docente e evolução deste jardim digital em ciência e engenharia.",
        en: "Publishing university course materials, teaching CV, and evolving this digital garden across science and engineering.",
      },
    },
  ],
};
