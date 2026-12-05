/* Conteudo do portfolio. Fonte unica de verdade para PT e EN. */

/*
  REGRAS DESTE ARQUIVO
  - Nenhum dado aqui pode ser inventado: tudo veio de repositorios, README e
    informacoes confirmadas pelo dono do site.
  - Contatos permitidos: apenas GitHub e LinkedIn.
  - Toda string visivel na pagina mora em ui.pt / ui.en com as MESMAS chaves.
  - O campo "icone" e sempre uma chave curta; os SVGs ficam no main.js.
  - Placeholders usados em algumas strings: {projeto} e {ano}.
*/

const SITE_DATA = {

  /* ---------------------------------------------------------------------
     META — identidade e links canonicos (valores nao traduzidos)
     Os rotulos traduzidos de cidade, curso e universidade ficam em ui.
  --------------------------------------------------------------------- */
  meta: {
    nome: 'Leonardo Rodrigues',
    nomeCompleto: 'Leonardo Rodrigues Amorim Filho',
    primeiroNome: 'Leonardo',
    github: 'https://github.com/Leonardolraf',
    githubUsuario: 'Leonardolraf',
    linkedin: 'https://www.linkedin.com/in/leonardo-lraf/',
    linkedinUsuario: 'leonardo-lraf',
    cidade: 'Brasília, DF — Brasil',
    universidade: 'Universidade Católica de Brasília',
    universidadeSigla: 'UCB',
    // Ancoras reais do HTML. O DOM e unico, entao os ids nao mudam com o idioma.
    ancoras: {
      home: '#home',
      sobre: '#sobre',
      trajetoria: '#trajetoria',
      skills: '#skills',
      projetos: '#projetos',
      contato: '#contato'
    }
  },

  /* ---------------------------------------------------------------------
     UI — todos os rotulos visiveis. pt e en tem exatamente as mesmas chaves.
  --------------------------------------------------------------------- */
  ui: {
    pt: {
      /* documento */
      htmlLang: 'pt-BR',
      metaTitulo: 'Leonardo Rodrigues — Desenvolvedor Full-Stack',
      metaDescricao: 'Portfolio de Leonardo Rodrigues, desenvolvedor full-stack em Brasília, com Engenharia de Software concluída na UCB. Projetos em TypeScript, React, Node, NestJS, Java e Python.',

      /* navegacao */
      navHome: 'Início',
      navSobre: 'Sobre',
      navTrajetoria: 'Trajetória',
      navSkills: 'Skills',
      navProjetos: 'Projetos',
      navContato: 'Contato',
      ariaNavPrincipal: 'Navegação principal',
      menuAbrir: 'Abrir menu',
      menuFechar: 'Fechar menu',
      pularParaConteudo: 'Pular para o conteúdo',
      voltarAoTopo: 'Voltar ao topo',
      idiomaLabel: 'Idioma',
      idiomaAlternar: 'Switch to English',
      idiomaCodigoAtual: 'PT',
      idiomaCodigoAlternativo: 'EN',

      /* hero */
      heroEyebrow: 'DESENVOLVEDOR FULL-STACK',
      heroTitulo1: 'Olá, eu sou o',
      heroNome: 'Leonardo',
      heroTitulo2: 'Eu construo software que resolve problemas reais.',
      heroSub: 'Desenvolvedor full-stack em Brasília, com Engenharia de Software concluída na UCB (formatura em março de 2027). Trabalho com TypeScript, React, Node e Java — do banco de dados à interface.',
      ctaProjetos: 'Ver meus projetos',
      ctaGithub: 'GitHub',
      heroCodeArquivo: 'perfil.ts',
      heroCode: [
        'const leonardo = {',
        "  formacao: 'Engenharia de Software',",
        "  formatura: '03/2027',",
        "  base: 'Brasília, DF',",
        "  foco: ['full-stack', 'IA', 'cibersegurança'],",
        '  emProducao: 2',
        '};'
      ],

      /* stats */
      statsTitulo: 'Em números',
      statsAria: 'Números do meu percurso',

      /* sobre */
      sobreEyebrow: 'SOBRE MIM',
      sobreTitulo: 'Quem está por trás do código',
      sobreSub: 'Um pouco do meu percurso, da minha formação e do que me move como desenvolvedor.',
      sobreLocalLabel: 'Localização',
      sobreLocalValor: 'Brasília, DF — Brasil',
      sobreFormacaoLabel: 'Formação',
      sobreFormacaoValor: 'Engenharia de Software — concluída (formatura em 03/2027)',
      sobreUniversidadeLabel: 'Instituição',
      sobreUniversidadeValor: 'Universidade Católica de Brasília (UCB)',
      sobreFocoLabel: 'Áreas de interesse',
      sobreFocoValor: 'Desenvolvimento de software, inteligência artificial e cibersegurança',
      certificacoesTitulo: 'Certificações',
      certificacoesSub: 'Cursos e certificados concluídos.',

      /* trajetoria */
      trajetoriaRotulo: 'TRAJETÓRIA',
      trajetoriaTitulo: 'Onde eu já atuei',
      trajetoriaSub: 'Experiência profissional e formação, do mais recente ao mais antigo.',
      trajetoriaAtual: 'Atual',
      trajetoriaAria: 'Linha do tempo de experiência profissional e formação',
      trajetoriaTipoExperiencia: 'Experiência',
      trajetoriaTipoFormacao: 'Formação',

      /* skills */
      skillsEyebrow: 'STACK',
      skillsTitulo: 'Tecnologias que eu uso',
      skillsSub: 'Separadas por área. As quatro principais de cada bloco vêm com o nível que eu realmente considero ter.',
      skillsNivelLegenda: 'Nível de domínio',
      skillsChipsLabel: 'Também trabalho com',
      skillsNota: 'As barras representam minha própria avaliação de domínio, não uma nota oficial.',

      /* projetos */
      projetosEyebrow: 'PROJETOS',
      projetosTitulo: 'O que eu construí',
      projetosSub: 'Os projetos que representam bem o que sei fazer — do TCC em cibersegurança a sistemas no ar e ao que estou construindo agora.',
      fundamentosEyebrow: 'FUNDAMENTOS',
      fundamentosTitulo: 'Exercícios de base',
      fundamentosSub: 'Projetos menores de algoritmos, orientação a objetos, persistência e apps mobile.',

      /* cards de projeto */
      projetoDestaquesTitulo: 'Destaques',
      projetoStackTitulo: 'Tecnologias',
      projetoVerRepo: 'Ver repositório',
      projetoVerSite: 'Ver site',
      projetoDemoEmBreve: 'Em breve',
      projetoCapaAlt: 'Captura da tela inicial do projeto',
      projetoAbrirEmNovaAba: 'abre em nova aba',
      projetoAriaRepo: 'Ver o repositório de {projeto} no GitHub',
      projetoAriaDemo: 'Abrir o site de {projeto}',
      projetoAriaDemoIndisponivel: 'O site de {projeto} está em reconstrução e ainda não pode ser acessado',
      projetoStatusLive: 'No ar',
      projetoStatusWip: 'Em construção',
      projetoStatusRepo: 'Código disponível',
      projetoStatusDev: 'Em desenvolvimento',
      projetoEmConstrucaoTitulo: 'Site em reconstrução',
      projetoEmConstrucaoTexto: 'O deploy saiu do ar e está sendo refeito. O código continua disponível no repositório.',
      projetoEmConstrucaoAria: 'Espaço reservado: o site deste projeto está em reconstrução',

      /* contato */
      contatoEyebrow: 'CONTATO',
      contatoTitulo: 'Vamos conversar',
      contatoSub: 'Estou aberto a oportunidades, projetos e conversas sobre software. O caminho mais rápido é o LinkedIn.',
      contatoGithubTitulo: 'GitHub',
      contatoGithubDesc: 'Código, projetos e o que estou construindo agora.',
      contatoGithubAcao: 'Ver perfil',
      contatoLinkedinTitulo: 'LinkedIn',
      contatoLinkedinDesc: 'Formação, experiência e o melhor canal para falar comigo.',
      contatoLinkedinAcao: 'Conectar',

      /* rodape */
      rodapeNome: 'Leonardo Rodrigues',
      rodapeTexto: 'Feito à mão com HTML, CSS e JavaScript.',
      rodapeDireitos: '© {ano} Leonardo Rodrigues. Todos os direitos reservados.',
      rodapeAria: 'Rodapé'
    },

    en: {
      /* documento */
      htmlLang: 'en',
      metaTitulo: 'Leonardo Rodrigues — Full-Stack Developer',
      metaDescricao: 'Portfolio of Leonardo Rodrigues, full-stack developer based in Brasília, Brazil, with a completed Software Engineering degree from UCB. Projects in TypeScript, React, Node, NestJS, Java and Python.',

      /* navegacao */
      navHome: 'Home',
      navSobre: 'About',
      navTrajetoria: 'Experience',
      navSkills: 'Skills',
      navProjetos: 'Projects',
      navContato: 'Contact',
      ariaNavPrincipal: 'Main navigation',
      menuAbrir: 'Open menu',
      menuFechar: 'Close menu',
      pularParaConteudo: 'Skip to content',
      voltarAoTopo: 'Back to top',
      idiomaLabel: 'Language',
      idiomaAlternar: 'Mudar para português',
      idiomaCodigoAtual: 'EN',
      idiomaCodigoAlternativo: 'PT',

      /* hero */
      heroEyebrow: 'FULL-STACK DEVELOPER',
      heroTitulo1: "Hi, I'm",
      heroNome: 'Leonardo',
      heroTitulo2: 'I build software that solves real problems.',
      heroSub: 'Full-stack developer based in Brasília, Brazil, with a completed Software Engineering degree from UCB (graduation ceremony in March 2027). I work with TypeScript, React, Node and Java — from the database to the interface.',
      ctaProjetos: 'View my work',
      ctaGithub: 'GitHub',
      heroCodeArquivo: 'profile.ts',
      heroCode: [
        'const leonardo = {',
        "  degree: 'Software Engineering',",
        "  graduation: '03/2027',",
        "  based: 'Brasília, Brazil',",
        "  focus: ['full-stack', 'AI', 'cybersecurity'],",
        '  inProduction: 2',
        '};'
      ],

      /* stats */
      statsTitulo: 'By the numbers',
      statsAria: 'Numbers from my journey',

      /* sobre */
      sobreEyebrow: 'ABOUT ME',
      sobreTitulo: 'Who is behind the code',
      sobreSub: 'A bit about my path, my education and what drives me as a developer.',
      sobreLocalLabel: 'Location',
      sobreLocalValor: 'Brasília, Brazil',
      sobreFormacaoLabel: 'Education',
      sobreFormacaoValor: 'Software Engineering — completed (graduation ceremony 03/2027)',
      sobreUniversidadeLabel: 'Institution',
      sobreUniversidadeValor: 'Universidade Católica de Brasília (UCB)',
      sobreFocoLabel: 'Areas of interest',
      sobreFocoValor: 'Software development, artificial intelligence and cybersecurity',
      certificacoesTitulo: 'Certifications',
      certificacoesSub: 'Completed courses and certificates.',

      /* trajetoria */
      trajetoriaRotulo: 'EXPERIENCE',
      trajetoriaTitulo: 'Where I have worked',
      trajetoriaSub: 'Professional experience and education, from the most recent to the earliest.',
      trajetoriaAtual: 'Current',
      trajetoriaAria: 'Timeline of professional experience and education',
      trajetoriaTipoExperiencia: 'Experience',
      trajetoriaTipoFormacao: 'Education',

      /* skills */
      skillsEyebrow: 'STACK',
      skillsTitulo: 'Technologies I use',
      skillsSub: 'Grouped by area. The top four in each block come with the level I honestly consider myself to have.',
      skillsNivelLegenda: 'Proficiency level',
      skillsChipsLabel: 'I also work with',
      skillsNota: 'The bars are my own assessment of proficiency, not an official score.',

      /* projetos */
      projetosEyebrow: 'PROJECTS',
      projetosTitulo: 'What I have built',
      projetosSub: 'The projects that represent what I can do — from my cybersecurity capstone to systems in production and what I am building right now.',
      fundamentosEyebrow: 'FOUNDATIONS',
      fundamentosTitulo: 'Fundamentals practice',
      fundamentosSub: 'Smaller projects on algorithms, object-oriented design, persistence and mobile apps.',

      /* cards de projeto */
      projetoDestaquesTitulo: 'Highlights',
      projetoStackTitulo: 'Tech stack',
      projetoVerRepo: 'View repository',
      projetoVerSite: 'Visit site',
      projetoDemoEmBreve: 'Coming soon',
      projetoCapaAlt: 'Screenshot of the project home screen',
      projetoAbrirEmNovaAba: 'opens in a new tab',
      projetoAriaRepo: 'View the {projeto} repository on GitHub',
      projetoAriaDemo: 'Open the {projeto} website',
      projetoAriaDemoIndisponivel: 'The {projeto} website is being rebuilt and cannot be opened yet',
      projetoStatusLive: 'Live',
      projetoStatusWip: 'Under construction',
      projetoStatusRepo: 'Code available',
      projetoStatusDev: 'In development',
      projetoEmConstrucaoTitulo: 'Site being rebuilt',
      projetoEmConstrucaoTexto: 'The deployment went offline and is being rebuilt. The code is still available in the repository.',
      projetoEmConstrucaoAria: 'Placeholder: this project website is being rebuilt',

      /* contato */
      contatoEyebrow: 'CONTACT',
      contatoTitulo: "Let's talk",
      contatoSub: 'I am open to opportunities, projects and conversations about software. LinkedIn is the fastest way to reach me.',
      contatoGithubTitulo: 'GitHub',
      contatoGithubDesc: 'Code, projects and what I am building right now.',
      contatoGithubAcao: 'View profile',
      contatoLinkedinTitulo: 'LinkedIn',
      contatoLinkedinDesc: 'Education, experience and the best channel to reach me.',
      contatoLinkedinAcao: 'Connect',

      /* rodape */
      rodapeNome: 'Leonardo Rodrigues',
      rodapeTexto: 'Hand-built with HTML, CSS and JavaScript.',
      rodapeDireitos: '© {ano} Leonardo Rodrigues. All rights reserved.',
      rodapeAria: 'Footer'
    }
  },

  /* ---------------------------------------------------------------------
     STATS — numeros verificados. "valorEn" so existe quando a grafia muda.

     "naoAnimar: true" marca o stat cujo valor NAO e um numero para contar.
     O main.js quebra o valor com /^(\d+)(.*)$/ e anima a primeira parte; sem
     essa marcacao "2026.2" viraria contador de 0 a 2026 com sufixo ".2".
     O main.js precisa checar este campo ANTES de tentar a regex e, quando ele
     for true, apenas escrever o texto inteiro (sem contador, sem sufixo).
  --------------------------------------------------------------------- */
  stats: [
    { valor: '39', pt: 'Repositórios públicos', en: 'Public repositories', icone: 'repo' },
    { valor: '2', pt: 'Aplicações em produção', en: 'Applications in production', icone: 'rocket' },
    { valor: '03/2027', naoAnimar: true, pt: 'Formatura em Eng. de Software', en: 'Software Engineering graduation', icone: 'graduation' },
    { valor: '8', pt: 'Certificações', en: 'Certifications', icone: 'certificate' }
  ],

  /* ---------------------------------------------------------------------
     SKILLS — 4 categorias. As 4 primeiras de cada uma tem barra de nivel;
     o resto vira chip, para nao sugerir dominio de tudo.
  --------------------------------------------------------------------- */
  skills: [
    {
      id: 'frontend',
      pt: 'Frontend',
      en: 'Frontend',
      icone: 'layout',
      comBarra: [
        { nome: 'TypeScript', nivel: 85, icone: 'typescript' },
        { nome: 'React', nivel: 80, icone: 'react' },
        { nome: 'HTML5 & CSS3', nivel: 75, icone: 'html-css' },
        { nome: 'Tailwind CSS', nivel: 75, icone: 'tailwind' }
      ],
      chips: ['JavaScript', 'Vite', 'shadcn/ui', 'Zod', 'Angular']
    },
    {
      id: 'backend',
      pt: 'Backend',
      en: 'Backend',
      icone: 'server',
      comBarra: [
        { nome: 'Node.js', nivel: 70, icone: 'node' },
        { nome: 'NestJS', nivel: 70, icone: 'nest' },
        { nome: 'Java', nivel: 75, icone: 'java' },
        { nome: 'Python', nivel: 55, icone: 'python' }
      ],
      chips: ['Express', 'Prisma', 'TypeORM', 'Spring', 'C# / .NET']
    },
    {
      id: 'dados',
      pt: 'Dados',
      en: 'Data',
      icone: 'database',
      comBarra: [
        { nome: 'PostgreSQL', nivel: 70, icone: 'postgres' },
        { nome: 'SQL', nivel: 70, icone: 'sql' },
        { nome: 'Supabase', nivel: 75, icone: 'supabase' },
        { nome: 'MySQL', nivel: 60, icone: 'mysql' }
      ],
      chips: ['SQLite', 'MongoDB', 'Firebase', 'SQL Server']
    },
    {
      id: 'ferramentas',
      pt: 'Ferramentas & DevOps',
      en: 'Tools & DevOps',
      icone: 'tools',
      comBarra: [
        { nome: 'Git & GitHub', nivel: 80, icone: 'git' },
        { nome: 'Docker', nivel: 55, icone: 'docker' },
        { nome: 'Vercel', nivel: 70, icone: 'vercel' },
        { nome: 'Postman/Newman', nivel: 65, icone: 'postman' }
      ],
      chips: ['Robot Framework', 'Selenium', 'Figma', 'Linux', 'GitHub Actions']
    }
  ],

  /* ---------------------------------------------------------------------
     PROJETOS
     status: 'live' (no ar) | 'wip' (em construcao) | 'repo' (so codigo)
     destaque: true  -> card grande, com destaques e stack completa
     destaque: false -> card compacto (nome, 1 linha, 3 primeiras tags, repo)
     demoEmBreve: true -> renderiza o botao de demo DESABILITADO
  --------------------------------------------------------------------- */
  projetos: [
    {
      id: 'baluarte',
      nome: 'Baluarte',
      status: 'live',
      destaque: true,
      pt: {
        desc: 'Plataforma de cibersegurança desenvolvida como TCC de Engenharia de Software. Unifica as vulnerabilidades das estações de trabalho, a varredura OWASP Top 10, campanhas de phishing simulado e um dashboard que consolida risco técnico e humano — pensada para empresas de médio porte sem orçamento para Nessus ou KnowBe4.',
        destaques: [
          'Vulnerabilidades reais nas estações: um agente osquery envia o inventário de programas e o backend cruza com as bases NVD e OSV (CVE e CVSS 3.1)',
          'Campanhas de phishing simulado com envio real de e-mail, registro de clique e reporte, e análise de anexos com ClamAV, regras YARA e VirusTotal',
          'Mais de mil testes de backend (integração e pentest) e CI no GitHub Actions; 70/70 asserções no Newman e 29/29 casos no Robot Framework',
          'Autenticação JWT com RBAC de 3 perfis (Administrador, Analista, Colaborador)',
          'A varredura web do OWASP Top 10 ainda é simulada: sorteia achados de um catálogo',
          '27 diagramas UML e DAS no modelo 4+1 de Kruchten',
          'App mobile complementar em React Native + Expo com o módulo de phishing simulado'
        ]
      },
      en: {
        desc: 'Cybersecurity platform built as my Software Engineering capstone project. It unifies workstation vulnerabilities, OWASP Top 10 scanning, simulated phishing campaigns and a dashboard consolidating technical and human risk — aimed at mid-sized companies without budget for Nessus or KnowBe4.',
        destaques: [
          'Real workstation vulnerabilities: an osquery agent sends the installed software inventory and the backend matches it against the NVD and OSV databases (CVE and CVSS 3.1)',
          'Simulated phishing campaigns with real e-mail delivery, click and report tracking, plus attachment analysis with ClamAV, YARA rules and VirusTotal',
          'Over a thousand backend tests (integration and pentest) and GitHub Actions CI; 70/70 assertions in Newman and 29/29 cases in Robot Framework',
          'JWT authentication with 3-role RBAC (Admin, Analyst, Collaborator)',
          'The OWASP Top 10 web scan is still simulated: it draws findings from a catalog',
          '27 UML diagrams and a 4+1 Kruchten architecture document',
          'Companion mobile app in React Native + Expo with the simulated phishing module'
        ]
      },
      stack: ['React 18', 'TypeScript', 'TailwindCSS', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'JWT', 'osquery', 'ClamAV', 'Docker', 'Postman/Newman', 'Robot Framework', 'Playwright', 'GitHub Actions'],
      repo: 'https://github.com/Leonardolraf/Baluarte',
      demo: 'https://baluarte-security.vercel.app'
    },

    {
      id: 'moria-cursos',
      imagem: 'assets/img/moria.webp',
      imagemTipo: 'print',
      nome: 'Moriá Cursos',
      status: 'live',
      destaque: true,
      pt: {
        desc: 'Projeto para cliente real: plataforma web da Moriá Service, empresa de brigada de incêndio com mais de 20 anos de atuação. Reúne o site institucional com serviços e turmas, a área do aluno com videoaulas e acompanhamento de progresso, chat interno e painéis separados para administrador, funcionário e professor.',
        destaques: [
          'Controle de acesso com quatro papéis (administrador, funcionário, professor e aluno), cada um com seu próprio painel',
          '43 políticas de Row Level Security em 11 tabelas, com funções SECURITY DEFINER para evitar recursão nas regras',
          'Liberação de videoaula por usuário e registro de progresso aula a aula',
          'Chat interno com conversas e participantes, protegido pelas mesmas regras de RLS',
          'Em produção, atendendo a operação real da empresa'
        ]
      },
      en: {
        desc: 'Built for a real client: the web platform of Moriá Service, a fire brigade company with over 20 years in the market. It brings together the institutional site with services and class schedules, a student area with video lessons and progress tracking, internal chat, and separate dashboards for admin, staff and instructors.',
        destaques: [
          'Access control with four roles (admin, staff, instructor and student), each with its own dashboard',
          '43 Row Level Security policies across 11 tables, using SECURITY DEFINER functions to avoid recursion in the rules',
          'Per-user video lesson access and lesson-by-lesson progress tracking',
          'Internal chat with conversations and participants, protected by the same RLS rules',
          'In production, serving the company\'s real operation'
        ]
      },
      stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'React Hook Form', 'Zod', 'Supabase', 'PostgreSQL'],
      repo: null,
      demo: 'https://moriacursos.lovable.app'
    },

    {
      id: 'substractum',
      imagem: 'assets/img/substractum.webp',
      imagemTipo: 'print',
      nome: 'Substractum',
      status: 'live',
      destaque: true,
      pt: {
        desc: 'Plataforma web de gestão para farmácias de manipulação: catálogo de manipulados e suplementos, carrinho e pedidos, upload e controle de receitas médicas, painel para vendedores e área administrativa.',
        destaques: [
          'Bucket dedicado no Supabase Storage para upload e controle de receitas médicas',
          '8 tabelas modeladas com papéis de usuário (cliente, vendedor, admin)',
          'Formulários validados com React Hook Form + Zod e cache de dados com TanStack Query'
        ]
      },
      en: {
        desc: 'Web management platform for compounding pharmacies: catalog of compounded products and supplements, cart and orders, medical prescription upload and control, seller panel and admin area.',
        destaques: [
          'Dedicated Supabase Storage bucket for medical prescription upload and control',
          '8 modeled tables with user roles (customer, seller, admin)',
          'Forms validated with React Hook Form + Zod and data caching via TanStack Query'
        ]
      },
      stack: ['React 18', 'TypeScript', 'Vite', 'TanStack Query', 'Tailwind CSS', 'shadcn/ui', 'React Hook Form', 'Zod', 'Supabase'],
      repo: 'https://github.com/Leonardolraf/substractum',
      demo: 'https://substractum.vercel.app'
    },

    {
      id: 'pousada-sol-e-lua',
      imagem: 'assets/img/pousada.webp',
      imagemTipo: 'print',
      nome: 'Pousada Sol e Lua',
      status: 'live',
      destaque: true,
      pt: {
        desc: 'Sistema de reservas online para uma pousada em Ilhéus (BA): site institucional, fluxo de reserva com seleção de datas e acomodações, autenticação de hóspedes, área de perfil e painel administrativo. Substitui o controle manual em planilhas.',
        destaques: [
          'Cálculo de diárias e bloqueio de datas já reservadas com date-fns',
          'Autenticação de hóspedes e painel administrativo separados por papel',
          'SEO configurado para busca local de hospedagem em Ilhéus'
        ]
      },
      en: {
        desc: 'Online booking system for a guesthouse in Ilhéus, Brazil: institutional website, booking flow with date and room selection, guest authentication, profile area and admin panel. Replaces manual spreadsheet control.',
        destaques: [
          'Nightly rate calculation and blocking of already-booked dates with date-fns',
          'Guest authentication and admin panel separated by role',
          'SEO configured for local lodging search in Ilhéus'
        ]
      },
      stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'date-fns', 'React Hook Form', 'Zod', 'Supabase'],
      repo: 'https://github.com/Leonardolraf/PousadaSolELua',
      demo: 'https://pousada-sol-e-lua.vercel.app'
    },

    {
      /* Pedido explicito do dono do site: card com aparencia deliberada de
         espaco reservado ate o deploy voltar ao ar. Botao de demo desabilitado. */
      id: 'hortibox',
      imagem: 'assets/img/hortibox.webp',
      imagemTipo: 'print',
      nome: 'HortiBox',
      status: 'wip',
      destaque: true,
      demoEmBreve: true,
      pt: {
        desc: 'Ecossistema para gestão de vendas e estoque de hortifruti, com API REST modularizada e painel administrativo web. Projeto em equipe de três desenvolvedores.',
        destaques: [
          'API NestJS com 13 módulos de domínio (produto, pedido, estoque, entrega, fornecedor...)',
          'CRUD completo com relacionamentos entre entidades via TypeORM',
          'Site sendo reconstruído — voltará ao ar em breve'
        ]
      },
      en: {
        desc: 'Ecosystem for produce sales and inventory management, with a modular REST API and a web admin panel. Built by a three-developer team.',
        destaques: [
          'NestJS API with 13 domain modules (product, order, inventory, delivery, supplier...)',
          'Full CRUD with entity relationships via TypeORM',
          'Site being rebuilt — coming back online soon'
        ]
      },
      stack: ['NestJS', 'TypeScript', 'TypeORM', 'PostgreSQL', 'React', 'Vite', 'Tailwind CSS'],
      repo: 'https://github.com/Leonardolraf/Horti-Box',
      demo: null
    },

    /* --- Em desenvolvimento: repositorios privados, sem link de repo nem demo.
           Conteudo tirado do README de cada repositorio. --- */
    {
      id: 'voltedge',
      nome: 'VoltEdge',
      status: 'dev',
      destaque: true,
      pt: {
        desc: 'Suíte portátil de telemetria, benchmark, teste de estresse e otimização para Windows 10/11, com interface em C# (WPF, .NET 10) e núcleo em Rust.',
        destaques: [
          'Workspace Cargo com o núcleo em Rust exposto à interface C# por P/Invoke, trocando dados em JSON',
          'Benchmark de disco que emite eventos em JSON Lines com esquema versionado, lidos pela interface linha a linha',
          'Testes de estabilidade de CPU, memória e GPU com watchdog para erro, travamento e temperatura'
        ]
      },
      en: {
        desc: 'Portable telemetry, benchmark, stress-testing and optimization suite for Windows 10/11, with a C# (WPF, .NET 10) interface and a Rust core.',
        destaques: [
          'Cargo workspace with the Rust core exposed to the C# interface via P/Invoke, exchanging JSON',
          'Disk benchmark emitting JSON Lines events with a versioned schema, read by the interface line by line',
          'CPU, memory and GPU stability tests with a watchdog for errors, hangs and temperature'
        ]
      },
      stack: ['Rust', 'C#', '.NET 10', 'WPF', 'P/Invoke'],
      repo: null,
      demo: null
    },

    {
      id: 'manutencao-veiculos',
      nome: 'Controle de Manutenção de Veículos',
      nomeEn: 'Vehicle Maintenance Tracker',
      status: 'dev',
      destaque: true,
      pt: {
        desc: 'Registra revisões, trocas de óleo e pneus; calcula quando cada serviço vence cruzando quilometragem, ritmo de uso e severidade; e consolida o histórico num dossiê verificável para a revenda. API, site e app mobile.',
        destaques: [
          'Histórico de manutenção encadeado por hash, com detecção de adulteração provada por teste',
          'Guarda de odômetro e aplicação de severidade cobertas por testes automatizados',
          'PostgreSQL com Row Level Security e ambiente completo em Docker Compose'
        ]
      },
      en: {
        desc: 'Records services, oil and tire changes; works out when each service is due by combining mileage, usage pace and severity; and consolidates the history into a verifiable dossier for resale. API, web app and mobile app.',
        destaques: [
          'Hash-chained maintenance history, with tamper detection proven by tests',
          'Odometer guard and severity rules covered by automated tests',
          'PostgreSQL with Row Level Security and a full Docker Compose environment'
        ]
      },
      stack: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'Vite', 'Expo', 'Docker'],
      repo: null,
      demo: null
    },

    {
      id: 'promptforge',
      nome: 'PromptForge',
      status: 'dev',
      destaque: true,
      pt: {
        desc: 'Transforma uma ideia solta em um único prompt otimizado para geração de texto, imagem, código ou vídeo. Sem login: o histórico fica no próprio navegador.',
        destaques: [
          'Backend numa única Netlify Function que alterna entre provedores de LLM com fallback automático',
          'Chaves dos provedores ficam só no servidor, com limite de requisições por IP',
          'Frontend em HTML, CSS e JavaScript puro, sem framework e sem etapa de build'
        ]
      },
      en: {
        desc: 'Turns a rough idea into a single optimized prompt for text, image, code or video generation. No login: the history stays in the browser.',
        destaques: [
          'Backend in a single Netlify Function that switches between LLM providers with automatic fallback',
          'Provider keys stay on the server only, with per-IP rate limiting',
          'Plain HTML, CSS and JavaScript frontend, no framework and no build step'
        ]
      },
      stack: ['JavaScript', 'Node.js', 'Netlify Functions', 'LLM APIs'],
      repo: null,
      demo: null
    },

    {
      id: 'analise-risco-credito',
      imagem: 'assets/img/ia-credito.webp',
      imagemTipo: 'figura',
      nome: 'Análise de Risco de Crédito (IA)',
      status: 'repo',
      destaque: true,
      pt: {
        desc: 'Sistema inteligente que classifica risco de crédito em baixo, médio ou alto combinando Machine Learning e Lógica Fuzzy: a probabilidade de inadimplência prevista por uma Árvore de Decisão alimenta um sistema de inferência fuzzy com 9 regras.',
        destaques: [
          'Pipeline híbrido: Árvore de Decisão gera a probabilidade, a lógica fuzzy interpreta o risco',
          'Base German Credit Data (UCI) com 1.000 registros',
          'Base de 9 regras SE-ENTÃO e defuzzificação por centroide'
        ]
      },
      en: {
        desc: 'Intelligent system that classifies credit risk as low, medium or high by combining Machine Learning and Fuzzy Logic: the default probability predicted by a Decision Tree feeds a fuzzy inference system with 9 rules.',
        destaques: [
          'Hybrid pipeline: a Decision Tree outputs the probability, fuzzy logic interprets the risk',
          'German Credit Data (UCI) dataset with 1,000 records',
          '9 IF-THEN rule base with centroid defuzzification'
        ]
      },
      stack: ['Python', 'Jupyter', 'scikit-learn', 'scikit-fuzzy', 'pandas', 'Matplotlib'],
      repo: 'https://github.com/Leonardolraf/IA---Malvezi',
      demo: null
    },

    {
      id: 'banco-malvader',
      imagem: 'assets/img/banco-malvader.webp',
      imagemTipo: 'print',
      nome: 'Banco Malvader',
      status: 'repo',
      destaque: true,
      pt: {
        desc: 'Sistema bancário desktop em Java para gestão de contas, clientes e transações financeiras, com interface gráfica Swing e persistência em MySQL. Arquitetura MVC com camada DAO dedicada ao acesso a dados.',
        destaques: [
          'Separação clara em controllers, dao, models, views e utils',
          'ConnectionFactory centralizando o acesso ao MySQL',
          'Diagramas de classe e sequência versionados junto do código'
        ]
      },
      en: {
        desc: 'Java desktop banking system for managing accounts, customers and financial transactions, with a Swing GUI and MySQL persistence. MVC architecture with a dedicated DAO data layer.',
        destaques: [
          'Clear separation into controllers, dao, models, views and utils',
          'ConnectionFactory centralizing MySQL access',
          'Class and sequence diagrams versioned alongside the code'
        ]
      },
      stack: ['Java 22', 'Swing', 'MySQL', 'JDBC', 'MVC', 'DAO'],
      repo: 'https://github.com/Leonardolraf/BancoMalvader',
      demo: null
    },

    /* --- Secundarios: cards compactos, sem preview e sem lista de destaques --- */
    {
      id: 'gestao-empresarial',
      nome: 'Sistema de Gestão Empresarial',
      status: 'repo',
      destaque: false,
      pt: {
        desc: 'Gestão de funcionários com três regimes de contratação (CLT, PJ e Gerente), cada um com regra própria de cálculo de salário, usando classes abstratas e interfaces.',
        destaques: []
      },
      en: {
        desc: 'Employee management with three contract types (CLT, contractor and manager), each with its own salary calculation rule, using abstract classes and interfaces.',
        destaques: []
      },
      /* "POO" e "Arquitetura em camadas" sao os unicos itens de stack que nao
         sao nomes proprios de tecnologia: precisam da versao em ingles para
         nao sobrar texto em portugues na pagina em EN. */
      stack: ['Java', 'POO', 'Arquitetura em camadas'],
      stackEn: ['Java', 'OOP', 'Layered architecture'],
      repo: 'https://github.com/Leonardolraf/Sistema-de-Gestao-Empresarial',
      demo: null
    },

    {
      id: 'biblioteca-java',
      nome: 'Sistema de Biblioteca',
      status: 'repo',
      destaque: false,
      pt: {
        desc: 'Biblioteca universitária com controle de empréstimos e limites por tipo de usuário, persistindo em SQLite via JDBC com conexão Singleton e PreparedStatement.',
        destaques: []
      },
      en: {
        desc: 'University library with loan control and per-user-type limits, persisting to SQLite via JDBC with a Singleton connection and PreparedStatement.',
        destaques: []
      },
      stack: ['Java', 'SQLite', 'JDBC', 'Singleton'],
      repo: 'https://github.com/Leonardolraf/Sistema-de-Biblioteca-em-Java',
      demo: null
    },

    {
      id: 'rato-no-labirinto',
      nome: 'Rato no Labirinto',
      status: 'repo',
      destaque: false,
      pt: {
        desc: 'Implementação do algoritmo de backtracking (busca em profundidade com retrocesso) aplicado ao problema clássico do rato no labirinto.',
        destaques: []
      },
      en: {
        desc: 'Implementation of the backtracking algorithm (depth-first search with retreat) applied to the classic rat-in-a-maze problem.',
        destaques: []
      },
      stack: ['C++17', 'Backtracking', 'DFS'],
      repo: 'https://github.com/Leonardolraf/backtracking',
      demo: null
    },

    {
      id: 'baluarte-mobile',
      nome: 'Baluarte Mobile',
      status: 'repo',
      destaque: false,
      pt: {
        desc: 'App do Baluarte com o módulo de phishing simulado: campanhas, nova campanha com modelo e grupo-alvo, detalhes e treinamentos. Roda em modo demo ou contra a API real, com JWT em armazenamento seguro.',
        destaques: []
      },
      en: {
        desc: 'Baluarte app with the simulated phishing module: campaigns, new campaign with template and target group, details and training. Runs in demo mode or against the real API, with the JWT in secure storage.',
        destaques: []
      },
      stack: ['React Native', 'Expo', 'TypeScript'],
      repo: 'https://github.com/Leonardolraf/Baluarte-Mobile',
      demo: null
    },

    {
      id: 'gameplay-app',
      nome: 'GamePlay',
      status: 'repo',
      destaque: false,
      pt: {
        desc: 'App mobile a partir do protótipo GamePlay (NLW Together): login, home com filtro por categoria, detalhes do servidor e agendamento de partidas. Roda no Expo Go e no navegador.',
        destaques: []
      },
      en: {
        desc: 'Mobile app built from the GamePlay (NLW Together) prototype: login, home with category filter, server details and match scheduling. Runs on Expo Go and in the browser.',
        destaques: []
      },
      stack: ['React Native', 'Expo', 'TypeScript'],
      repo: 'https://github.com/Leonardolraf/GamePlay-App',
      demo: null
    },

    {
      id: 'mylist',
      nome: 'MyList',
      status: 'repo',
      destaque: false,
      pt: {
        desc: 'Primeira etapa de um app de lista de tarefas: cabeçalho, campo de texto, botão de adicionar e contadores, componentizados a partir do protótipo no Figma.',
        destaques: []
      },
      en: {
        desc: 'First stage of a to-do list app: header, text input, add button and counters, split into components from the Figma prototype.',
        destaques: []
      },
      stack: ['React Native', 'Expo', 'TypeScript'],
      repo: 'https://github.com/Leonardolraf/mylist',
      demo: null
    }
  ],

  /* ---------------------------------------------------------------------
     CERTIFICACOES — 8, na ordem exata informada.
     "nomeEn" so e usado quando o idioma ativo for EN.
  --------------------------------------------------------------------- */
  certificacoes: [
    { nome: 'Inglês Avançado', nomeEn: 'Advanced English', org: 'Yes Idiomas' },
    { nome: 'Operador de Computador', nomeEn: 'Computer Operator', org: 'SENAC' },
    { nome: 'Python', nomeEn: 'Python', org: 'Hashtag Treinamentos' },
    { nome: 'Python', nomeEn: 'Python', org: 'Udemy' },
    { nome: 'Oracle APEX', nomeEn: 'Oracle APEX', org: 'Udemy' },
    { nome: 'Jornada Tech: Programe a sua própria IA', nomeEn: 'Jornada Tech: Build Your Own AI', org: 'EBAC' },
    { nome: 'Power BI', nomeEn: 'Power BI', org: 'Udemy' },
    { nome: 'Gestão Profissional', nomeEn: 'Professional Management', org: 'IFP' }
  ],

  /* ---------------------------------------------------------------------
     SOBRE — texto corrido da secao "Sobre mim".
  --------------------------------------------------------------------- */
  sobre: {
    pt: 'Concluí o curso de Engenharia de Software na Universidade Católica de Brasília, com formatura marcada para março de 2027, e já atuo profissionalmente na área: sou Auxiliar de Tecnologia na Biomessenger, onde faço troubleshooting, manutenção e testagem de código, além de QA em maquinários de controle de fluxo de acessos em escolas. Antes disso, passei um ano e quatro meses como estagiário na Superintendência Regional da Polícia Federal no DF. Trabalho principalmente com TypeScript e React no front, Node/NestJS e Java no back, e tenho interesse forte em inteligência artificial e cibersegurança — áreas que orientaram meu TCC. Gosto de resolver problemas reais: dos meus projetos, os que mais me ensinaram foram os que alguém de fato usou.',
    en: "I've completed my Software Engineering degree at Universidade Católica de Brasília, with the graduation ceremony set for March 2027, and I already work in the field: I'm a Technology Assistant at Biomessenger, doing troubleshooting, maintenance and code testing, plus QA on access-control machinery deployed in schools. Before that, I spent one year and four months as an intern at the Brazilian Federal Police's Federal District Regional Office. I work mainly with TypeScript and React on the front end, Node/NestJS and Java on the back end, and I have a strong interest in artificial intelligence and cybersecurity — the areas that shaped my capstone project. I like solving real problems: the projects that taught me the most were the ones someone actually used."
  },

  /* ---------------------------------------------------------------------
     TRAJETORIA — experiencia profissional e formacao, do mais recente para
     o mais antigo. Mesmo padrao bilingue do resto do arquivo: todo campo de
     texto e um objeto { pt, en }, entao o render usa sempre campo[idioma].

     Contrato dos campos:
       id      string        chave estavel, usada em key/anchor
       tipo    'experiencia' | 'formacao'  -> escolhe icone e rotulo do tipo
                             (ui.trajetoriaTipoExperiencia / ...TipoFormacao)
       atual   boolean       true renderiza o badge ui.trajetoriaAtual
       periodo { pt, en }    texto JA formatado, nunca montar data no main.js
       cargo   { pt, en }
       org     { pt, en }
       desc    { pt, en } | null   -> null significa SEM descricao; o card tem
                             de ficar bonito assim (nada de espaco vazio nem
                             de texto de recheio inventado)
       tags    { pt: [], en: [] }  -> listas podem vir vazias
  --------------------------------------------------------------------- */
  trajetoria: [
    {
      id: 'biomessenger',
      tipo: 'experiencia',
      atual: true,
      periodo: { pt: '03/2026 — atual', en: '03/2026 — present' },
      cargo: { pt: 'Auxiliar de Tecnologia', en: 'Technology Assistant' },
      org: { pt: 'Biomessenger', en: 'Biomessenger' },
      desc: {
        pt: 'Suporte tecnológico com troubleshooting, manutenção e testagem de código, e QA (Quality Assurance) em maquinários de controle de fluxo de acessos em escolas.',
        en: 'Technical support with troubleshooting, maintenance and code testing, plus QA (Quality Assurance) on access-control machinery deployed in schools.'
      },
      tags: {
        pt: ['Troubleshooting', 'QA', 'Suporte técnico', 'Testes'],
        en: ['Troubleshooting', 'QA', 'Technical support', 'Testing']
      }
    },

    {
      id: 'policia-federal',
      tipo: 'experiencia',
      atual: false,
      periodo: {
        pt: '09/2024 — 01/2026 · 1 ano e 4 meses',
        en: '09/2024 — 01/2026 · 1 year and 4 months'
      },
      cargo: { pt: 'Estágio', en: 'Internship' },
      org: {
        pt: 'Superintendência Regional da Polícia Federal no DF (SR/PF)',
        en: 'Brazilian Federal Police — Federal District Regional Office (SR/PF)'
      },
      desc: {
        pt: 'Suporte tecnológico aos servidores internos, apoio à gestão do portal CINTEPOL e sistemas conexos, e atuação em inovação e programação em TI.',
        en: 'Technical support for internal servers, assistance with the management of the CINTEPOL portal and related systems, and work on IT innovation and development.'
      },
      tags: {
        pt: ['Servidores', 'Suporte', 'Programação'],
        en: ['Servers', 'Support', 'Development']
      }
    },

    {
      id: 'ucb-engenharia-software',
      tipo: 'formacao',
      atual: false,
      periodo: { pt: '2023.1 — 2026.2', en: '2023.1 — 2026.2' },
      cargo: {
        pt: 'Bacharelado em Engenharia de Software',
        en: 'Bachelor of Software Engineering'
      },
      org: {
        pt: 'Universidade Católica de Brasília (UCB)',
        en: 'Universidade Católica de Brasília (UCB)'
      },
      desc: {
        pt: 'Curso concluído. Formatura em março de 2027.',
        en: 'Degree completed. Graduation ceremony in March 2027.'
      },
      tags: { pt: [], en: [] }
    }
  ]
};

if (typeof window !== 'undefined') window.SITE_DATA = SITE_DATA;
