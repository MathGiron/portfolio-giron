// Todo o conteúdo do site mora aqui, nos três idiomas.
// Para mudar um texto, mude nos três blocos (pt, en, es).

export type Lang = "pt" | "en" | "es";
export const LANGS: { code: Lang; label: string; name: string }[] = [
  { code: "pt", label: "PT", name: "Português" },
  { code: "en", label: "EN", name: "English" },
  { code: "es", label: "ES", name: "Español" },
];

/** Dados que não mudam com o idioma */
export const profile = {
  name: "Matheus Giron",
  fullName: "Matheus Gabriel Giron",
  email: "matheussnw13@gmail.com",
  phone: "+55 41 99669-8959",
  whatsapp: "5541996698959",
  // Coloque seus links reais aqui (deixe "" para esconder o botão)
  github: "",
  linkedin: "",
  available: true,
  photo: "/matheus-giron.jpg",
  // Currículo em /public. Para ter um PDF por idioma, troque o caminho de cada um.
  cv: {
    pt: "/Matheus_Giron_CV.pdf",
    en: "/Matheus_Giron_CV.pdf",
    es: "/Matheus_Giron_CV.pdf",
  } as Record<Lang, string>,
};

export type Job = {
  company: string;
  role: string;
  start: string;
  end: string;
  summary: string;
  highlights: string[];
  tags: string[];
};

export type Project = {
  name: string;
  status?: string;
  text: string;
  tags: string[];
  links: { label: string; href: string }[];
};

type Content = {
  meta: { skip: string; langLabel: string; external: string; sections: string };
  nav: {
    inicio: string;
    sobre: string;
    projetos: string;
    experiencia: string;
    skills: string;
    formacao: string;
    contato: string;
  };
  hero: {
    available: string;
    role: string;
    location: string;
    move: string;
    intro: string;
    cv: string;
    copy: string;
    copied: string;
  };
  about: { title: string; photoAlt: string; paragraphs: string[]; principles: { title: string; text: string }[] };
  projects: { title: string; intro: string; featured: Project; others: Project[]; gauge: string };
  experience: { title: string; order: string; techLabel: string; jobs: Job[] };
  skills: { title: string; intro: string; groups: { group: string; items: string[] }[] };
  education: {
    title: string;
    degreeLabel: string;
    degree: { title: string; detail: string };
    languagesLabel: string;
    languages: { name: string; level: string }[];
    coursesLabel: string;
    total: (h: number) => string;
    in: string;
    certs: { title: string; org: string; hours: number; year: number }[];
  };
  contact: {
    title: string;
    intro: string;
    copyHint: string;
    copied: string;
    copyAria: (email: string) => string;
    email: string;
    footer: string;
  };
};

// Links reais dos projetos
const L = {
  subDealers: { label: "sub-dealers.vercel.app", href: "https://sub-dealers.vercel.app" },
  timber: { label: "timbercollection.com.br", href: "https://timbercollection.com.br" },
  ecoflow: { label: "ecoflow-timber.com.br", href: "https://ecoflow-timber.com.br" },
};

const certs = [
  { org: "Udemy", hours: 22, year: 2024 },
  { org: "Udemy", hours: 40, year: 2023 },
  { org: "Alura", hours: 20, year: 2022 },
];
const certTitles = {
  pt: ["Next.js", "Adobe XD", "HTML e CSS"],
  en: ["Next.js", "Adobe XD", "HTML and CSS"],
  es: ["Next.js", "Adobe XD", "HTML y CSS"],
};
const withTitles = (l: Lang) => certs.map((c, i) => ({ ...c, title: certTitles[l][i] }));

const RODO_TAGS = ["Next.js", "React", "TypeScript", "Tailwind CSS", "Shopify", "Liquid", "Go", "Clerk", "SEO"];

export const content: Record<Lang, Content> = {
  pt: {
    meta: { skip: "Pular para o conteúdo", langLabel: "Idioma", external: "abre em nova aba", sections: "Seções" },
    nav: {
      inicio: "Início",
      sobre: "Sobre",
      projetos: "Projetos",
      experiencia: "Experiência",
      skills: "Skills",
      formacao: "Formação",
      contato: "Contato",
    },
    hero: {
      available: "Disponível para novas vagas",
      role: "Desenvolvedor front-end",
      location: "Curitiba, Brasil",
      move: "Na Espanha a partir de janeiro de 2027",
      intro:
        "Engenheiro de software formado, focado em React, Next.js e TypeScript. Coloquei no ar uma calculadora de geradores e mais de quatro lojas Shopify.",
      cv: "Baixar currículo",
      copy: "Copiar e-mail",
      copied: "E-mail copiado",
    },
    about: {
      title: "Sobre",
      photoAlt: "Foto de Matheus Giron",
      paragraphs: [
        "Sou desenvolvedor front-end e me formei em Engenharia de Software pela UniSenai em 2025. Na Rodoparaná/Timber fui o principal responsável pela implementação dos projetos web: de uma calculadora que recomenda geradores a lojas Shopify, apps internos e um portal com autenticação.",
        "Gosto do trabalho que fica entre o design e o código. Prototipo no Figma, implemento em React e Next.js e cuido de SEO e performance, porque a interface só é boa se o cliente encontra e usa.",
        "Em janeiro de 2027 me mudo para a Espanha. Estou aberto a vagas presenciais lá, híbridas ou remotas.",
      ],
      principles: [
        { title: "Design antes do código", text: "Protótipo, teste e só então implemento. Menos retrabalho, decisões mais claras." },
        { title: "Performance é UX", text: "SEO e página leve fazem o cliente chegar. Interface clara faz ele ficar." },
        { title: "Entrega de ponta a ponta", text: "Do questionário à integração com a Shopify, levo o projeto até produção." },
      ],
    },
    projects: {
      title: "Projetos",
      intro: "Trabalho real, em produção ou em uso interno.",
      gauge: "Potência recomendada",
      featured: {
        name: "Calculadora de geradores",
        status: "Em produção",
        text:
          "Questionário em Next.js e Tailwind que guia o cliente pelas suas necessidades de energia e recomenda o gerador certo. Integrado à loja Shopify com Liquid, recebeu elogios de um fornecedor estrangeiro pela implementação.",
        tags: ["Next.js", "Tailwind CSS", "Shopify", "Liquid"],
        links: [],
      },
      others: [
        {
          name: "Sub Dealers",
          text: "Portal para revendedores com login e gestão de conta via Clerk, consumindo dados da Shopify.",
          tags: ["React", "Tailwind CSS", "Clerk"],
          links: [L.subDealers],
        },
        {
          name: "Lojas Shopify",
          text: "Mais de quatro lojas com tema customizado em Liquid e melhorias de SEO.",
          tags: ["Shopify", "Liquid", "SEO"],
          links: [L.timber, L.ecoflow],
        },
        {
          name: "Gestão de pneus",
          text: "Aplicação interna para o setor de pneus, com front em Next.js e back-end em Go.",
          tags: ["Next.js", "Go"],
          links: [],
        },
      ],
    },
    experience: {
      title: "Experiência",
      order: "Do mais recente ao primeiro",
      techLabel: "Tecnologias",
      jobs: [
        {
          company: "Rodoparaná / Timber",
          role: "Desenvolvedor front-end / web",
          start: "jun 2024",
          end: "out 2025",
          summary: "Principal responsável pela implementação dos projetos web da empresa.",
          highlights: [
            "Desenvolvi e publiquei uma calculadora que recomenda geradores conforme a necessidade de energia do cliente, em Next.js e Tailwind",
            "Criei mais de quatro lojas Shopify, customizando temas em Liquid, melhorando o SEO e integrando a calculadora",
            "Desenvolvi um sistema de gestão para o setor de pneus em Next.js e Go",
            "Construí o Sub Dealers em React, com autenticação e contas via Clerk e dados da Shopify",
          ],
          tags: RODO_TAGS,
        },
        {
          company: "Exército Brasileiro",
          role: "Assistente de comunicação",
          start: "ago 2022",
          end: "jul 2023",
          summary: "Apoiei a manutenção de um site interno e produzi materiais digitais para eventos.",
          highlights: [],
          tags: ["Site interno", "Conteúdo digital"],
        },
        {
          company: "Selettra Automação e Robótica",
          role: "Front-end e UX/UI",
          start: "fev 2022",
          end: "jul 2022",
          summary: "Desenhei protótipos e desenvolvi interfaces web com foco em usabilidade.",
          highlights: [],
          tags: ["UX/UI", "Prototipação"],
        },
        {
          company: "America Food",
          role: "Front-end e UX/UI",
          start: "fev 2022",
          end: "jul 2022",
          summary: "Criei protótipos de interface e designs de UI web com foco em usabilidade.",
          highlights: [],
          tags: ["UX/UI", "Prototipação"],
        },
      ],
    },
    skills: {
      title: "Skills",
      intro: "Sem barrinha de porcentagem. Aqui está o que uso de verdade, separado por área.",
      groups: [
        { group: "Front-end", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML", "CSS"] },
        { group: "E-commerce e integrações", items: ["Shopify", "Liquid", "Shopify dev tools", "Clerk", "REST APIs", "GraphQL"] },
        { group: "Também trabalho com", items: ["Go", "SEO", "Performance web"] },
        { group: "Design", items: ["UX/UI", "Figma", "Prototipação"] },
      ],
    },
    education: {
      title: "Formação",
      degreeLabel: "Graduação",
      degree: { title: "Engenharia de Software", detail: "Bacharelado, UniSenai, concluído em 2025" },
      languagesLabel: "Idiomas",
      languages: [
        { name: "Português", level: "nativo" },
        { name: "Inglês", level: "B2 (autoavaliado)" },
      ],
      coursesLabel: "Cursos",
      total: (h) => `${h}h no total`,
      in: "em",
      certs: withTitles("pt"),
    },
    contact: {
      title: "Vamos construir algo juntos?",
      intro: "Aberto a vagas na Espanha e remotas. Clique no e-mail para copiar.",
      copyHint: "Clique para copiar",
      copied: "E-mail copiado",
      copyAria: (e) => `Copiar e-mail ${e}`,
      email: "Enviar e-mail",
      footer: "Feito com Next.js, Tailwind e Framer Motion",
    },
  },

  en: {
    meta: { skip: "Skip to content", langLabel: "Language", external: "opens in a new tab", sections: "Sections" },
    nav: {
      inicio: "Home",
      sobre: "About",
      projetos: "Projects",
      experiencia: "Experience",
      skills: "Skills",
      formacao: "Education",
      contato: "Contact",
    },
    hero: {
      available: "Open to new roles",
      role: "Front-end developer",
      location: "Curitiba, Brazil",
      move: "Relocating to Spain in January 2027",
      intro:
        "Software Engineering graduate focused on React, Next.js and TypeScript. I've shipped a generator recommendation tool and more than four Shopify storefronts.",
      cv: "Download résumé",
      copy: "Copy email",
      copied: "Email copied",
    },
    about: {
      title: "About",
      photoAlt: "Photo of Matheus Giron",
      paragraphs: [
        "I'm a front-end developer with a BSc in Software Engineering from UniSenai (2025). At Rodoparaná/Timber I was primarily responsible for implementing the company's web projects: a generator recommendation tool, Shopify storefronts, internal apps and an authenticated dealer portal.",
        "I like the work that sits between design and code. I prototype in Figma, build in React and Next.js, and care about SEO and performance, because an interface only works if customers can find it and use it.",
        "I'm relocating to Spain in January 2027 and I'm open to on-site, hybrid or remote roles.",
      ],
      principles: [
        { title: "Design before code", text: "Prototype, test, then build. Less rework, clearer decisions." },
        { title: "Performance is UX", text: "SEO and a light page bring customers in. A clear interface makes them stay." },
        { title: "End-to-end delivery", text: "From the questionnaire to the Shopify integration, I take projects all the way to production." },
      ],
    },
    projects: {
      title: "Projects",
      intro: "Real work, in production or in internal use.",
      gauge: "Recommended power",
      featured: {
        name: "Generator Product Advisor",
        status: "In production",
        text:
          "A Next.js and Tailwind questionnaire that walks customers through their power requirements and recommends the right generator. Integrated into the Shopify store with Liquid, it earned positive feedback from an overseas supplier.",
        tags: ["Next.js", "Tailwind CSS", "Shopify", "Liquid"],
        links: [],
      },
      others: [
        {
          name: "Sub Dealers",
          text: "Dealer portal with sign-in and account management via Clerk, using data from Shopify.",
          tags: ["React", "Tailwind CSS", "Clerk"],
          links: [L.subDealers],
        },
        {
          name: "Shopify storefronts",
          text: "More than four stores with custom Liquid themes and SEO improvements.",
          tags: ["Shopify", "Liquid", "SEO"],
          links: [L.timber, L.ecoflow],
        },
        {
          name: "Tyre management system",
          text: "Internal business app for the tyre sector, with a Next.js front end and a Go back end.",
          tags: ["Next.js", "Go"],
          links: [],
        },
      ],
    },
    experience: {
      title: "Experience",
      order: "Most recent first",
      techLabel: "Technologies",
      jobs: [
        {
          company: "Rodoparaná / Timber",
          role: "Front-end / web developer",
          start: "Jun 2024",
          end: "Oct 2025",
          summary: "Primarily responsible for implementing the company's web projects.",
          highlights: [
            "Built and deployed a generator recommendation calculator in Next.js and Tailwind, guiding customers by their power requirements",
            "Built more than four Shopify sites, customizing themes in Liquid, improving SEO and integrating the calculator",
            "Developed a tyre-sector management application in Next.js and Go",
            "Built Sub Dealers in React, with Clerk authentication and account management and data from Shopify",
          ],
          tags: RODO_TAGS,
        },
        {
          company: "Brazilian Army",
          role: "Communications assistant",
          start: "Aug 2022",
          end: "Jul 2023",
          summary: "Supported maintenance of an internal website and produced digital materials for events.",
          highlights: [],
          tags: ["Internal website", "Digital content"],
        },
        {
          company: "Selettra Automação e Robótica",
          role: "Front-end and UX/UI",
          start: "Feb 2022",
          end: "Jul 2022",
          summary: "Designed prototypes and developed web interfaces with a focus on usability.",
          highlights: [],
          tags: ["UX/UI", "Prototyping"],
        },
        {
          company: "America Food",
          role: "Front-end and UX/UI",
          start: "Feb 2022",
          end: "Jul 2022",
          summary: "Created interface prototypes and web UI designs focused on usability.",
          highlights: [],
          tags: ["UX/UI", "Prototyping"],
        },
      ],
    },
    skills: {
      title: "Skills",
      intro: "No percentage bars. This is what I actually use, grouped by area.",
      groups: [
        { group: "Front-end", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML", "CSS"] },
        { group: "E-commerce and integrations", items: ["Shopify", "Liquid", "Shopify dev tools", "Clerk", "REST APIs", "GraphQL"] },
        { group: "Also work with", items: ["Go", "SEO", "Web performance"] },
        { group: "Design", items: ["UX/UI", "Figma", "Prototyping"] },
      ],
    },
    education: {
      title: "Education",
      degreeLabel: "Degree",
      degree: { title: "Software Engineering", detail: "BSc, UniSenai, completed in 2025" },
      languagesLabel: "Languages",
      languages: [
        { name: "Portuguese", level: "native" },
        { name: "English", level: "B2 (self-assessed)" },
      ],
      coursesLabel: "Courses",
      total: (h) => `${h}h total`,
      in: "in",
      certs: withTitles("en"),
    },
    contact: {
      title: "Let's build something together?",
      intro: "Open to roles in Spain and remote. Click the email to copy it.",
      copyHint: "Click to copy",
      copied: "Email copied",
      copyAria: (e) => `Copy email ${e}`,
      email: "Send email",
      footer: "Built with Next.js, Tailwind and Framer Motion",
    },
  },

  es: {
    meta: { skip: "Saltar al contenido", langLabel: "Idioma", external: "se abre en una pestaña nueva", sections: "Secciones" },
    nav: {
      inicio: "Inicio",
      sobre: "Sobre mí",
      projetos: "Proyectos",
      experiencia: "Experiencia",
      skills: "Skills",
      formacao: "Formación",
      contato: "Contacto",
    },
    hero: {
      available: "Disponible para nuevos puestos",
      role: "Desarrollador front-end",
      location: "Curitiba, Brasil",
      move: "En España a partir de enero de 2027",
      intro:
        "Ingeniero de software titulado, enfocado en React, Next.js y TypeScript. He puesto en producción un recomendador de generadores y más de cuatro tiendas Shopify.",
      cv: "Descargar CV",
      copy: "Copiar correo",
      copied: "Correo copiado",
    },
    about: {
      title: "Sobre mí",
      photoAlt: "Foto de Matheus Giron",
      paragraphs: [
        "Soy desarrollador front-end y me titulé en Ingeniería de Software por UniSenai en 2025. En Rodoparaná/Timber fui el principal responsable de implementar los proyectos web: un recomendador de generadores, tiendas Shopify, apps internas y un portal con autenticación.",
        "Me gusta el trabajo que queda entre el diseño y el código. Prototipo en Figma, desarrollo en React y Next.js y cuido el SEO y el rendimiento, porque una interfaz solo funciona si el cliente la encuentra y la usa.",
        "En enero de 2027 me mudo a España y estoy abierto a puestos presenciales, híbridos o remotos.",
      ],
      principles: [
        { title: "Diseño antes del código", text: "Prototipo, pruebo y recién entonces implemento. Menos retrabajo, decisiones más claras." },
        { title: "El rendimiento es UX", text: "El SEO y una página liviana traen al cliente. Una interfaz clara hace que se quede." },
        { title: "Entrega de principio a fin", text: "Del cuestionario a la integración con Shopify, llevo el proyecto hasta producción." },
      ],
    },
    projects: {
      title: "Proyectos",
      intro: "Trabajo real, en producción o en uso interno.",
      gauge: "Potencia recomendada",
      featured: {
        name: "Recomendador de generadores",
        status: "En producción",
        text:
          "Cuestionario en Next.js y Tailwind que guía al cliente según sus necesidades de energía y le recomienda el generador adecuado. Integrado en la tienda Shopify con Liquid, recibió elogios de un proveedor extranjero por la implementación.",
        tags: ["Next.js", "Tailwind CSS", "Shopify", "Liquid"],
        links: [],
      },
      others: [
        {
          name: "Sub Dealers",
          text: "Portal para distribuidores con inicio de sesión y gestión de cuentas con Clerk, usando datos de Shopify.",
          tags: ["React", "Tailwind CSS", "Clerk"],
          links: [L.subDealers],
        },
        {
          name: "Tiendas Shopify",
          text: "Más de cuatro tiendas con temas personalizados en Liquid y mejoras de SEO.",
          tags: ["Shopify", "Liquid", "SEO"],
          links: [L.timber, L.ecoflow],
        },
        {
          name: "Gestión de neumáticos",
          text: "Aplicación interna para el sector de neumáticos, con front-end en Next.js y back-end en Go.",
          tags: ["Next.js", "Go"],
          links: [],
        },
      ],
    },
    experience: {
      title: "Experiencia",
      order: "De la más reciente a la primera",
      techLabel: "Tecnologías",
      jobs: [
        {
          company: "Rodoparaná / Timber",
          role: "Desarrollador front-end / web",
          start: "jun. 2024",
          end: "oct. 2025",
          summary: "Principal responsable de la implementación de los proyectos web de la empresa.",
          highlights: [
            "Desarrollé y publiqué un recomendador de generadores según las necesidades de energía del cliente, en Next.js y Tailwind",
            "Creé más de cuatro tiendas Shopify, personalizando temas en Liquid, mejorando el SEO e integrando el recomendador",
            "Desarrollé una aplicación de gestión para el sector de neumáticos en Next.js y Go",
            "Construí Sub Dealers en React, con autenticación y cuentas mediante Clerk y datos de Shopify",
          ],
          tags: RODO_TAGS,
        },
        {
          company: "Ejército Brasileño",
          role: "Asistente de comunicación",
          start: "ago. 2022",
          end: "jul. 2023",
          summary: "Apoyé el mantenimiento de un sitio web interno y produje materiales digitales para eventos.",
          highlights: [],
          tags: ["Sitio interno", "Contenido digital"],
        },
        {
          company: "Selettra Automação e Robótica",
          role: "Front-end y UX/UI",
          start: "feb. 2022",
          end: "jul. 2022",
          summary: "Diseñé prototipos y desarrollé interfaces web centradas en la usabilidad.",
          highlights: [],
          tags: ["UX/UI", "Prototipado"],
        },
        {
          company: "America Food",
          role: "Front-end y UX/UI",
          start: "feb. 2022",
          end: "jul. 2022",
          summary: "Creé prototipos de interfaz y diseños de UI web centrados en la usabilidad.",
          highlights: [],
          tags: ["UX/UI", "Prototipado"],
        },
      ],
    },
    skills: {
      title: "Skills",
      intro: "Sin barras de porcentaje. Esto es lo que uso de verdad, agrupado por área.",
      groups: [
        { group: "Front-end", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML", "CSS"] },
        { group: "E-commerce e integraciones", items: ["Shopify", "Liquid", "Shopify dev tools", "Clerk", "APIs REST", "GraphQL"] },
        { group: "También trabajo con", items: ["Go", "SEO", "Rendimiento web"] },
        { group: "Diseño", items: ["UX/UI", "Figma", "Prototipado"] },
      ],
    },
    education: {
      title: "Formación",
      degreeLabel: "Grado",
      degree: { title: "Ingeniería de Software", detail: "Grado, UniSenai, finalizado en 2025" },
      languagesLabel: "Idiomas",
      languages: [
        { name: "Portugués", level: "nativo" },
        { name: "Inglés", level: "B2 (autoevaluado)" },
      ],
      coursesLabel: "Cursos",
      total: (h) => `${h} h en total`,
      in: "en",
      certs: withTitles("es"),
    },
    contact: {
      title: "¿Construimos algo juntos?",
      intro: "Abierto a puestos en España y remotos. Haz clic en el correo para copiarlo.",
      copyHint: "Haz clic para copiar",
      copied: "Correo copiado",
      copyAria: (e) => `Copiar correo ${e}`,
      email: "Enviar correo",
      footer: "Hecho con Next.js, Tailwind y Framer Motion",
    },
  },
};
