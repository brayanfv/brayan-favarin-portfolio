import type { LocaleContent } from "@/i18n/types";

export const ptBrContent = {
  locale: "pt-BR",
  metadata: {
    title: "Brayan Miguel Favarin | Desenvolvedor Full Stack",
    description:
      "Brayan Miguel Favarin, Desenvolvedor Full Stack e estudante de Ciência da Computação na UNESC, com experiência em sistemas corporativos e integração de APIs.",
    keywords: [
      "Brayan Favarin",
      "Desenvolvedor Full Stack",
      "Java",
      "Spring Boot",
      "Angular",
      "TypeScript",
      "Next.js",
    ],
    openGraphAlt: "Brayan Favarin — Desenvolvedor Full Stack",
  },
  sections: {
    home: "início",
    about: "sobre",
    projects: "projetos",
    experience: "experiência",
    technologies: "tecnologias",
    contact: "contato",
  },
  personal: {
    name: "Brayan Miguel Favarin",
    brand: "BF.",
    role: "Desenvolvedor Full Stack",
    location: "Criciúma, Santa Catarina",
    education: "Ciência da Computação — UNESC (em andamento)",
    area: "Desenvolvimento Full Stack",
    focus: "Java, Spring Boot, PHP, Laravel, Angular, React, TypeScript e Docker",
    availability: "Disponível para oportunidades",
    hero: {
      proposal:
        "Estudante de Ciência da Computação na UNESC, com experiência prática no desenvolvimento de sistemas corporativos e na integração de APIs.",
      dynamicMessages: [
        "Planejando soluções.",
        "Projetando arquitetura.",
        "Desenvolvendo aplicações.",
        "Preparando para produção.",
      ],
      technicalFlow: [
        { detail: "requisitos e escopo", label: "planejamento" },
        { detail: "sistemas sustentáveis", label: "arquitetura" },
        { detail: "frontend e backend", label: "desenvolvimento" },
        { detail: "testes e entrega", label: "qualidade" },
      ],
    },
    about: {
      eyebrow: "01 / Sobre",
      title: "Desenvolvimento além do código.",
      paragraphs: [
        "Sou desenvolvedor Full Stack e estudante de Ciência da Computação na Universidade do Extremo Sul Catarinense (UNESC). Tenho experiência prática no desenvolvimento de sistemas corporativos em projetos do UNESC Labs.",
        "Minha trajetória inclui desenvolvimento frontend e backend, implementação de regras de negócio, integração de APIs, bancos de dados e infraestrutura de aplicações.",
        "Atualmente, atuo no projeto Cooperja, com desenvolvimento e manutenção de sistemas web, participação em atividades de arquitetura de aplicações e resolução de problemas em ambientes containerizados.",
        "Trabalho com Java, Spring Boot, PHP, Laravel, Angular, React, TypeScript e Docker para desenvolver sistemas organizados, seguros e de fácil manutenção.",
      ],
    },
  },
  quickFacts: [
    { label: "Localização", value: "Criciúma, Santa Catarina" },
    { label: "Formação", value: "Ciência da Computação — UNESC (em andamento)" },
    { label: "Área de atuação", value: "Desenvolvimento Full Stack" },
    { label: "Stack principal", value: "Java, Spring Boot, PHP, Laravel, Angular, React, TypeScript e Docker" },
  ],
  projects: {
    section: {
      eyebrow: "02 / Projetos",
      title: "Projetos que transformam conhecimento em soluções reais.",
      description:
        "Uma seleção de aplicações desenvolvidas para praticar arquitetura, regras de negócio, interfaces modernas, integração de sistemas e boas práticas de desenvolvimento.",
    },
    items: [
      {
        slug: "finora",
        title: "Finora",
        subtitle: "Gestão financeira com automação de rotinas",
        description:
          "Aplicação full stack para gerir contas a pagar e receber, acompanhar vencimentos e liquidar lançamentos. Consolida indicadores por período e usa filas para processar lembretes e fechamentos, com envio de relatórios CSV por e-mail.",
        shortDescription:
          "Gestão de contas a pagar e receber, contatos e indicadores, com lembretes e fechamento financeiro processados em filas.",
        mainTechnologies: ["Laravel", "React", "PostgreSQL", "Redis"],
        status: "completed",
        repositoryUrl: "https://github.com/brayanfv/finora",
        image: "/images/projects/finora/dashboardFinora.png",
        imageAlt:
          "Dashboard do Finora com indicadores financeiros, pendências e próximos lançamentos",
        year: "2026",
        category: "Sistema full stack",
        roleSummary: "Arquitetura e desenvolvimento full stack",
        overview: {
          description:
            "O Finora é uma aplicação full stack de gestão financeira desenvolvida para organizar contas a pagar e receber, contatos, vencimentos, liquidações e fechamentos financeiros em uma experiência integrada entre frontend, backend, banco de dados e processamento assíncrono.",
          objective:
            "Construir uma solução financeira organizada e confiável para registrar movimentações, acompanhar vencimentos, consolidar indicadores e automatizar tarefas que não devem bloquear as requisições da aplicação.",
          context:
            "O projeto foi estruturado como uma aplicação completa, com frontend em React, API em Laravel, persistência PostgreSQL, Redis para filas e locks, autenticação com Sanctum e ambiente Docker reproduzível.",
        },
        demonstrates: [
          {
            title: "Arquitetura full stack",
            description:
              "Separação clara entre frontend, API, banco de dados e infraestrutura para manter responsabilidades bem definidas.",
          },
          {
            title: "Processamento assíncrono",
            description:
              "Uso de Jobs e filas para executar tarefas como lembretes e fechamentos financeiros sem bloquear as requisições HTTP.",
          },
          {
            title: "Automação de tarefas",
            description:
              "Scheduler responsável por identificar lançamentos elegíveis, disparar lembretes e reconciliar processos financeiros interrompidos.",
          },
          {
            title: "Consistência e idempotência",
            description:
              "Proteções para reduzir duplicidade em lembretes, fechamentos, retries e execuções concorrentes.",
          },
          {
            title: "Persistência e infraestrutura",
            description:
              "PostgreSQL como fonte principal de dados e Redis apoiando filas, cache e mecanismos de sincronização.",
          },
          {
            title: "Qualidade automatizada",
            description:
              "Cobertura dos fluxos principais com testes automatizados, lint e validações de build.",
          },
        ],
        roles: [
          {
            title: "Arquitetura da solução",
            description:
              "Definição da integração entre React, Laravel, PostgreSQL, Redis e os serviços auxiliares.",
          },
          {
            title: "Frontend",
            description:
              "Construção das telas de autenticação, dashboard, contatos, lançamentos e visão financeira por período.",
          },
          {
            title: "Backend e regras de negócio",
            description:
              "Implementação das APIs, autenticação, validações, liquidações, filtros, Jobs, Scheduler e fluxos financeiros.",
          },
          {
            title: "Infraestrutura e qualidade",
            description:
              "Configuração de Docker Compose, filas, Redis, Mailpit, testes automatizados e validação dos principais fluxos.",
          },
        ],
        features: [
          {
            title: "Autenticação de usuários",
            description:
              "Acesso protegido à SPA utilizando Laravel Sanctum, sessão e proteção CSRF.",
          },
          {
            title: "Gestão de contatos",
            description:
              "Cadastro, edição e exclusão de contatos utilizados nas movimentações financeiras.",
          },
          {
            title: "Contas a pagar e receber",
            description:
              "Criação e acompanhamento de lançamentos com valores, vencimentos, tipo, contato e situação.",
          },
          {
            title: "Liquidação de lançamentos",
            description:
              "Fluxo para registrar pagamentos e recebimentos preservando o histórico financeiro.",
          },
          {
            title: "Dashboard e visão por período",
            description:
              "Indicadores, próximos vencimentos e consolidação financeira por intervalo de datas.",
          },
          {
            title: "Lembretes e fechamento financeiro",
            description:
              "Processamento assíncrono de alertas e fechamentos, com geração de CSV e envio por e-mail.",
          },
        ],
        gallery: [
          {
            id: "dashboard",
            src: "/images/projects/finora/dashboardFinora.png",
            alt: "Dashboard do Finora com valores a receber, valores a pagar, pendências e próximos lançamentos",
            title: "Dashboard financeiro",
            description:
              "Visão consolidada com valores a receber, valores a pagar, pendências e próximos lançamentos.",
            objective:
              "Demonstrar como o sistema organiza indicadores financeiros e vencimentos em uma visão operacional única.",
          },
          {
            id: "transactions",
            src: "/images/projects/finora/transactionsFinora.png",
            alt: "Tela de lançamentos do Finora com contas a pagar e receber, status, vencimentos e contatos vinculados",
            title: "Gestão de lançamentos",
            description:
              "Tela para cadastrar, consultar, editar, liquidar e excluir contas a pagar e receber.",
            objective:
              "Demonstrar o fluxo principal de gestão financeira, incluindo status, valores, vencimentos e vínculos com contatos.",
          },
          {
            id: "period-overview",
            src: "/images/projects/finora/period-overviewFinora.png",
            alt: "Visão financeira por período do Finora com filtros de data e totais consolidados",
            title: "Visão do período",
            description:
              "Consulta financeira por intervalo de datas, com totais de contas abertas, liquidadas e vencidas.",
            objective:
              "Demonstrar filtros temporais, consolidação de valores e o fluxo de fechamento financeiro do período.",
          },
          {
            id: "contacts",
            src: "/images/projects/finora/contactsFinora.png",
            alt: "Tela de contatos do Finora com cadastro de clientes e fornecedores",
            title: "Gestão de contatos",
            description:
              "Cadastro e manutenção dos contatos utilizados nos lançamentos financeiros.",
            objective:
              "Demonstrar a organização de clientes e fornecedores relacionados às movimentações do sistema.",
          },
          {
            id: "login",
            src: "/images/projects/finora/loginFinora.png",
            alt: "Tela de autenticação do Finora com campos de e-mail e senha",
            title: "Autenticação",
            description:
              "Fluxo de acesso à aplicação utilizando autenticação protegida.",
            objective:
              "Demonstrar a entrada segura na SPA antes do acesso aos recursos financeiros.",
          },
        ],
        architecture: {
          layers: [
            {
              name: "React",
              description:
                "Interface, navegação e experiência de uso do sistema.",
            },
            {
              name: "Laravel",
              description:
                "API REST, autenticação, regras de negócio, Jobs, Scheduler e integração com dados.",
            },
            {
              name: "PostgreSQL",
              description:
                "Persistência relacional de usuários, contatos, lançamentos e fechamentos.",
            },
          ],
          supportingItems: [
            "Redis",
            "Laravel Sanctum",
            "Queues",
            "Scheduler",
            "Mailpit",
            "Docker",
          ],
        },
        stack: [
          {
            category: "frontend",
            technologies: ["React", "TypeScript", "Vite", "Axios"],
          },
          {
            category: "backend",
            technologies: ["PHP", "Laravel", "Laravel Sanctum", "API REST"],
          },
          {
            category: "database",
            technologies: ["PostgreSQL", "SQLite para testes"],
          },
          {
            category: "infrastructure",
            technologies: [
              "Docker",
              "Docker Compose",
              "Redis",
              "Laravel Queues",
              "Laravel Scheduler",
              "Mailpit",
            ],
          },
          {
            category: "quality",
            technologies: [
              "PHPUnit",
              "Laravel Pint",
              "Oxlint",
              "TypeScript",
              "Testes de integração",
            ],
          },
        ],
        decisions: [
          {
            title: "Processamento assíncrono com filas",
            description:
              "Operações potencialmente demoradas são enviadas para filas para não bloquear as requisições HTTP.",
          },
          {
            title: "PostgreSQL como fonte de verdade",
            description:
              "Os estados dos processos financeiros permanecem persistidos no banco, enquanto Redis atua como infraestrutura auxiliar.",
          },
          {
            title: "Atraso como estado derivado",
            description:
              "Uma conta é considerada vencida a partir do status pendente e da data de vencimento, evitando duplicação desnecessária de estado.",
          },
          {
            title: "Idempotência e retries",
            description:
              "Jobs e registros persistentes ajudam a evitar reprocessamentos duplicados e permitem recuperação de falhas temporárias.",
          },
          {
            title: "Docker como ambiente oficial",
            description:
              "Os serviços da aplicação são executados de forma reproduzível por Docker Compose.",
          },
        ],
        learnings: [
          "Construção de uma aplicação financeira full stack com frontend e backend desacoplados.",
          "Uso de filas, Jobs, Scheduler e Redis em fluxos reais de processamento assíncrono.",
          "Aplicação de idempotência, retries e reconciliação em processos financeiros.",
          "Integração entre autenticação SPA, PostgreSQL, Redis, e-mail e infraestrutura Docker.",
          "Criação de testes automatizados para fluxos críticos de negócio.",
        ],
        result: {
          description:
            "O resultado é uma aplicação financeira full stack funcional e testada, com autenticação, gestão de contatos, contas a pagar e receber, liquidação, indicadores, automações e processamento assíncrono em um ambiente Docker reproduzível.",
          highlights: [
            "Frontend React integrado à API Laravel",
            "Persistência relacional com PostgreSQL",
            "Redis, filas e Scheduler para automações",
            "Fechamentos com CSV e envio por e-mail",
            "Resultado declarado de 66 testes automatizados e 232 asserções",
            "Ambiente Docker reproduzível",
          ],
        },
      },
      {
        slug: "professional-management-system",
        title: "Professional Management System",
        subtitle: "Sistema full stack para gestão de profissionais e contatos",
        description:
          "Sistema full stack para gestão de profissionais e seus contatos, com interface em Next.js, API REST em Spring Boot e PostgreSQL. Inclui autenticação JWT, dashboard e configuração Docker para execução local.",
        shortDescription:
          "Gestão de profissionais e contatos com dashboard e autenticação JWT, usando Next.js, Spring Boot e PostgreSQL em ambiente Docker.",
        mainTechnologies: ["Next.js", "Spring Boot", "PostgreSQL", "Docker"],
        status: "completed",
        repositoryUrl: "https://github.com/brayanfv/Professional-Management-System",
        image: "/images/projects/professional-management-system/dashboard.png",
        imageAlt:
          "Dashboard do Professional Management System com visão geral do sistema",
        heroImageEmphasis: true,
        year: "2026",
        category: "Sistema full stack",
        roleSummary: "Arquitetura e desenvolvimento full stack",
        overview: {
          description:
            "O Professional Management System é um sistema full stack que organiza o cadastro e a consulta de profissionais e contatos em uma experiência integrada entre frontend, backend e banco de dados.",
          objective:
            "Construir um fluxo confiável para operações de cadastro, consulta, atualização e exclusão, sem duplicação ou inconsistência de dados.",
          context:
            "O projeto evoluiu de uma API de gestão para um sistema full stack. O repositório inclui configurações Docker para execução local, testes e uma topologia de referência para produção.",
        },
        demonstrates: [
          {
            title: "Arquitetura full stack",
            description:
              "Separação clara entre interface, regras de negócio e persistência para manter a solução coesa e fácil de evoluir.",
          },
          {
            title: "Autenticação protegida",
            description:
              "Fluxo de acesso baseado em JWT para restringir a área administrativa a usuários autorizados.",
          },
          {
            title: "Modelagem de domínio",
            description:
              "Organização de profissionais e contatos com relacionamentos, validações e regras de negócio bem definidos.",
          },
          {
            title: "Ambiente com Docker",
            description:
              "Configuração containerizada para tornar a execução do sistema mais reproduzível entre os ambientes.",
          },
          {
            title: "Testes e integração contínua",
            description:
              "O workflow do GitHub Actions executa testes de backend e frontend, build e uma verificação ponta a ponta com Playwright.",
          },
          {
            title: "Preparação para produção",
            description:
              "Configurações separadas para desenvolvimento, testes e um ambiente de produção de referência.",
          },
        ],
        roles: [
          {
            title: "Arquitetura da solução",
            description:
              "Definição da integração entre frontend, backend, banco de dados e os limites de responsabilidade de cada camada.",
          },
          {
            title: "Desenvolvimento de interface",
            description:
              "Construção das telas de autenticação, dashboard, listagem e cadastro com atenção à clareza dos fluxos.",
          },
          {
            title: "Backend e regras de negócio",
            description:
              "Implementação dos endpoints, validações, DTOs e tratamento consistente das respostas da aplicação.",
          },
          {
            title: "Persistência e documentação",
            description:
              "Modelagem relacional no PostgreSQL e organização da API para documentação e manutenção contínua.",
          },
        ],
        features: [
          { title: "Autenticação de usuários", description: "Acesso protegido por credenciais e token JWT para os fluxos internos do sistema." },
          { title: "Dashboard operacional", description: "Visão inicial para orientar a navegação e concentrar informações importantes do sistema." },
          { title: "Gestão de profissionais", description: "Listagem, busca, cadastro, atualização e exclusão de dados de profissionais." },
          { title: "Gestão de contatos", description: "Relacionamento entre profissionais e contatos para manter as informações organizadas." },
          { title: "Validações e respostas consistentes", description: "Regras aplicadas na API para reduzir dados inválidos e tornar o consumo mais previsível." },
          { title: "Documentação de endpoints", description: "Base preparada para consulta e teste dos recursos expostos pela API REST." },
        ],
        gallery: [
          { id: "login", src: "/images/projects/professional-management-system/login.png", alt: "Tela de login do Professional Management System", title: "Login", description: "Fluxo de acesso com credenciais para entrada na área administrativa do sistema.", objective: "Demonstrar a autenticação e o acesso protegido antes da navegação pelos recursos internos." },
          { id: "dashboard", src: "/images/projects/professional-management-system/dashboard.png", alt: "Dashboard do Professional Management System", title: "Dashboard", description: "Visão consolidada com totais, status de profissionais, departamentos, cargos e registros recentes.", objective: "Demonstrar como indicadores organizacionais são agrupados para apoiar a leitura inicial da operação." },
          { id: "professionals", src: "/images/projects/professional-management-system/professionals.png", alt: "Lista de profissionais do Professional Management System", title: "Lista de profissionais", description: "Tabela com pesquisa, filtros por status, departamento e cargo, ordenação e paginação dos registros.", objective: "Demonstrar uma gestão escalável dos profissionais, facilitando consulta, localização e acompanhamento de status." },
          { id: "create-professional", src: "/images/projects/professional-management-system/create-professional.png", alt: "Tela de cadastro de profissional do Professional Management System", title: "Cadastro de profissional", description: "Formulário organizado por dados pessoais e vínculo organizacional para registrar um novo profissional.", objective: "Demonstrar um fluxo de criação claro, estruturado para orientar o preenchimento e aplicar as regras de validação do domínio." },
        ],
        architecture: {
          layers: [
            { name: "Next.js", description: "Interface, navegação e experiência de uso do sistema." },
            { name: "Spring Boot", description: "API REST, regras de negócio, autenticação e acesso aos dados." },
            { name: "PostgreSQL", description: "Persistência relacional de profissionais, contatos e dados da aplicação." },
          ],
          supportingItems: ["JWT", "Docker", "GitHub Actions", "Testes", "Configuração de produção"],
        },
        stack: [
          { category: "frontend", technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
          { category: "backend", technologies: ["Java", "Spring Boot", "Spring Data JPA", "API REST"] },
          { category: "database", technologies: ["PostgreSQL"] },
          { category: "infrastructure", technologies: ["Docker", "Docker Compose", "JWT", "Preparação para deploy"] },
          { category: "quality", technologies: ["Swagger / OpenAPI", "Testes de backend", "Vitest", "Playwright", "GitHub Actions"] },
        ],
        decisions: [
          { title: "Camadas bem definidas", description: "Separação entre controller, service, repository, entidades e DTOs para manter as responsabilidades claras." },
          { title: "DTOs nas fronteiras da API", description: "Uso de objetos de transferência para evitar o acoplamento entre o modelo de persistência e os contratos públicos." },
          { title: "Autenticação baseada em JWT", description: "Escolha de tokens para proteger os fluxos internos sem expor dados sensíveis na interface." },
          { title: "Ambiente reproduzível", description: "Uso de Docker como base para tornar a configuração local mais previsível e facilitar a evolução do deploy." },
        ],
        learnings: [
          "Integração entre frontend, backend e banco de dados em uma aplicação única.",
          "Modelagem de relacionamentos entre entidades e organização de regras de negócio.",
          "Construção de APIs REST com contratos mais claros, validações e tratamento de erros.",
          "Planejamento de uma solução preparada para documentação, testes e entrega contínua.",
        ],
        result: {
          description: "O sistema reúne interface, API e persistência para gerenciar profissionais e contatos, com autenticação, dashboard e verificações automatizadas. O repositório documenta a execução local com Docker Compose.",
          highlights: ["Frontend integrado ao backend", "Persistência relacional com PostgreSQL", "Fluxos de autenticação e gestão de dados", "Testes e integração contínua no repositório"],
        },
      },
      {
        slug: "portfolio-pessoal",
        title: "Portfólio Profissional",
        subtitle: "Apresentação profissional bilíngue com estudos de caso",
        description: "Portfólio construído com Next.js, React, TypeScript e Tailwind CSS para apresentar trajetória e projetos em português e inglês. Reúne estudos de caso individuais, currículos em PDF nos dois idiomas e formulário de contato em uma interface responsiva.",
        shortDescription: "Portfólio responsivo em português e inglês, com estudos de caso, currículos em PDF, formulário de contato e validação automatizada no GitHub Actions.",
        mainTechnologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        status: "published",
        repositoryUrl: "https://github.com/brayanfv/brayan-favarin-portfolio",
        image: "/images/projects/portfolio-pessoal/hero.webp",
        imageAlt: "Página inicial do portfólio em português com apresentação profissional e retrato no Hero",
        openGraphImage: { alt: "Arte de compartilhamento do portfólio de Brayan Favarin", url: "/images/og/portfolio-brayan-favarin.png" },
        year: "2026",
        category: "Portfólio profissional",
        roleSummary: "Design e desenvolvimento full stack",
        overview: {
          description: "A aplicação apresenta experiências, competências e projetos em português e inglês, com os mesmos componentes responsivos e conteúdo próprio de cada idioma.",
          objective: "Oferecer a recrutadores e profissionais de tecnologia acesso direto à trajetória, aos projetos e aos currículos em PDF.",
          context: "As páginas de projeto usam dados tipados. Slugs e IDs estáveis mantêm o vínculo entre traduções, enquanto o GitHub Actions verifica lint, tipos, consistência entre idiomas e build.",
        },
        demonstrates: [
          { title: "Arquitetura orientada a dados", description: "Conteúdo separado dos componentes para que a inclusão de novos projetos não exija alterações estruturais na interface." },
          { title: "Experiência responsiva", description: "Layouts e componentes pensados para manter a leitura confortável em diferentes tamanhos de tela." },
          { title: "Acessibilidade integrada", description: "Navegação por teclado, foco visível, semântica e redução de movimento considerados desde a construção." },
          { title: "Validação automatizada", description: "O GitHub Actions verifica lint, TypeScript, consistência entre idiomas e build nos pull requests e nos pushes para main." },
        ],
        roles: [
          { title: "Direção de produto", description: "Definição da narrativa, da hierarquia de conteúdo e dos objetivos de cada área do portfólio." },
          { title: "Identidade visual", description: "Criação de um sistema dark editorial tecnológico com tokens reutilizáveis e uso moderado da cor de destaque." },
          { title: "Desenvolvimento frontend", description: "Implementação com Next.js App Router, React, TypeScript, Tailwind CSS e componentes reutilizáveis." },
          { title: "Qualidade e descoberta", description: "Organização de metadata, páginas de projeto, navegação e conteúdo para facilitar manutenção e evolução futura." },
        ],
        features: [
          { title: "Navegação por âncoras", description: "Acesso direto às principais áreas da homepage com suporte a teclado e menu responsivo." },
          { title: "Estudos de caso individuais", description: "Páginas de projeto geradas a partir de dados tipados, com galeria e navegação entre estudos de caso." },
          { title: "Versões em português e inglês", description: "Rotas e conteúdo localizados, com seletor de idioma para acessar a página equivalente." },
          { title: "Contato integrado", description: "Formulário com validação compartilhada, verificação Cloudflare Turnstile e envio pelo Resend." },
          { title: "SEO e metadata", description: "Títulos e descrições por página, URLs canônicas, hreflang, Open Graph e sitemap." },
          { title: "Currículos em PDF nos dois idiomas", description: "Download direto do currículo em português ou inglês a partir da homepage correspondente." },
        ],
        gallery: [
          {
            id: "projects",
            src: "/images/projects/portfolio-pessoal/projetos.webp",
            dimensions: { width: 1440, height: 1343 },
            alt: "Carrossel de projetos com o Finora em destaque e uma prévia do Professional Management System",
            title: "Projetos em destaque",
            description: "Carrossel da página inicial com o Finora no primeiro slide, suas tecnologias e acesso ao estudo de caso.",
            objective: "Mostrar como a interface apresenta e prioriza os projetos.",
          },
          {
            id: "skills",
            src: "/images/projects/portfolio-pessoal/tecnologias.webp",
            dimensions: { width: 1440, height: 1636 },
            alt: "Catálogo de competências do portfólio com cinco grupos e tecnologias em destaque",
            title: "Competências técnicas",
            description: "Catálogo dividido em backend, frontend, bancos de dados, ferramentas e DevOps e práticas de desenvolvimento.",
            objective: "Mostrar a organização da stack principal e das competências complementares.",
          },
          {
            id: "experience",
            src: "/images/projects/portfolio-pessoal/experiencias.webp",
            dimensions: { width: 1440, height: 2354 },
            alt: "Linha do tempo profissional com Cooperja, Mohawk Brasil e Simples Dental",
            title: "Linha do tempo profissional",
            description: "Experiências ordenadas da mais recente para a mais antiga, com períodos, atividades e tecnologias.",
            objective: "Mostrar como o portfólio reúne o histórico profissional e o contexto de cada experiência.",
          },
          {
            id: "finora-mobile",
            src: "/images/projects/portfolio-pessoal/finora-mobile.webp",
            dimensions: { width: 390, height: 844 },
            alt: "Início do estudo de caso do Finora no portfólio em uma tela de celular",
            title: "Estudo de caso em tela móvel",
            description: "Abertura da página do Finora com navegação, status, descrição e link para o repositório.",
            objective: "Mostrar a hierarquia do estudo de caso em uma tela estreita.",
          },
        ],
        architecture: {
          layers: [
            { name: "Next.js App Router", description: "Rotas por idioma, páginas de projeto pré-renderizadas e endpoint de contato." },
            { name: "React e conteúdo tipado", description: "Componentes responsivos reutilizados nos dois idiomas e conteúdo associado por chaves estáveis." },
            { name: "GitHub Actions", description: "Validação de lint, tipos, correspondência dos registros localizados e build." },
          ],
          supportingItems: ["SEO", "Acessibilidade", "Cloudflare Turnstile", "PDFs por idioma", "Vercel"],
        },
        stack: [
          { category: "frontend", technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion"] },
          { category: "backend", technologies: ["Route Handlers", "Zod", "Cloudflare Turnstile", "Resend"] },
          { category: "database", technologies: ["Sem banco de dados nesta versão"] },
          { category: "infrastructure", technologies: ["Vercel", "GitHub Actions", "Variáveis de ambiente"] },
          { category: "quality", technologies: ["ESLint", "TypeScript", "Validação PT-BR e EN", "Build do Next.js"] },
        ],
        decisions: [
          { title: "Sem template pronto", description: "A interface foi desenhada para refletir a identidade profissional e as necessidades do conteúdo, sem herdar limitações de um tema genérico." },
          { title: "Traduções por identificadores estáveis", description: "Slugs e IDs vinculam as traduções de projetos, galerias, experiências e competências mesmo quando os registros são reordenados." },
          { title: "Server Components por padrão", description: "A interatividade fica restrita aos pontos necessários para preservar simplicidade e desempenho." },
          { title: "Acessibilidade como requisito", description: "Semântica, foco visível e respeito a preferências de movimento fazem parte da implementação, não de um ajuste posterior." },
        ],
        learnings: ["Estruturação de um design system pequeno e coerente para uma aplicação real.", "Uso do App Router, rotas dinâmicas e metadata do Next.js em um projeto de portfólio.", "Equilíbrio entre presença visual, performance, SEO e acessibilidade.", "Criação de uma base modular que facilita a publicação de novos estudos de caso."],
        result: {
          description: "Uma versão bilíngue do portfólio está disponível ao público. O código segue em evolução no repositório, com validação automatizada das mudanças pelo GitHub Actions.",
          highlights: ["Apresentação profissional em português e inglês", "Estudos de caso individuais com navegação entre projetos", "Formulário de contato e currículos em PDF por idioma", "Traduções associadas por chaves estáveis e verificadas na integração contínua"],
        },
      },
    ],
  },
  experiences: {
    labels: { current: "Atual", context: "Contexto", competencies: "Competências demonstradas", technologies: "Tecnologias", technologyList: "Tecnologias utilizadas em {company}", timeline: "Linha do tempo profissional" },
    section: {
      eyebrow: "03 / Experiência",
      title: "Experiências que ajudaram a construir minha forma de trabalhar.",
      description: "Experiência prática no desenvolvimento de aplicações web, atuando em projetos reais com tecnologias modernas de frontend, backend e banco de dados.",
    },
    items: [
      {
        id: "cooperja",
        company: "Cooperja",
        role: "Estagiário em Desenvolvimento de Software",
        context: "UNESC Labs",
        period: "Ago 2026 — Atual",
        description: [
          "Desenvolvimento e manutenção de sistemas web corporativos com PHP, Laravel, Blade e Livewire, incluindo integração entre frontend e backend por meio de APIs REST.",
          "Desenvolvimento de uma versão web de acesso externo para consulta de documentos em um sistema corporativo, com autenticação e controle de acesso.",
          "Configuração, manutenção e replicação de ambientes de desenvolvimento com Docker e Docker Compose, configuração de proxy reverso com Nginx e integração entre serviços. Diagnóstico de problemas de infraestrutura e comunicação entre aplicações, com participação em atividades de arquitetura e testes de recuperação de ambientes.",
        ],
        competencies: ["Desenvolvimento web corporativo", "Integração de APIs", "Containerização", "Diagnóstico de infraestrutura", "Testes de recuperação"],
        technologies: ["PHP", "Laravel", "Blade", "Livewire", "JavaScript", "MySQL", "Redis", "Docker", "Docker Compose", "Nginx", "Linux", "REST APIs", "Git"],
        current: true,
        order: 1,
      },
      {
        id: "mohawk-brasil",
        company: "Mohawk Brasil",
        role: "Estagiário em Desenvolvimento de Software",
        context: "UNESC Labs",
        period: "Ago 2025 — Jan 2026",
        description: [
          "Desenvolvimento e manutenção de interfaces e componentes reutilizáveis com Angular e TypeScript para um sistema corporativo. Organização de fluxos da aplicação e integração do frontend com serviços backend em Python. Colaboração em melhorias de usabilidade e experiência do usuário, com participação em reuniões técnicas e versionamento com Git.",
        ],
        competencies: ["Desenvolvimento frontend", "Componentes reutilizáveis", "Integração frontend e backend", "Usabilidade", "Versionamento com Git"],
        technologies: ["Angular", "TypeScript", "Python", "PostgreSQL", "CSS", "Docker", "Git"],
        order: 2,
      },
      {
        id: "simples-dental",
        company: "Simples Dental",
        role: "Estagiário em Desenvolvimento de Software",
        context: "UNESC Labs",
        period: "Jan 2025 — Ago 2025",
        description: [
          "Desenvolvimento e manutenção de funcionalidades em aplicações web, com regras de negócio em Java e Spring Boot e interfaces em Angular e TypeScript. Integração entre frontend e backend por meio de APIs REST, correção de bugs e evolução de funcionalidades em colaboração com a equipe, com participação em reuniões Scrum.",
        ],
        competencies: ["Desenvolvimento full stack", "Regras de negócio", "APIs REST", "Manutenção de aplicações", "Scrum"],
        technologies: ["Java", "Spring Boot", "Angular", "TypeScript", "REST APIs", "Git"],
        order: 3,
      },
    ],
  },
  technologies: {
    section: { eyebrow: "04 / Tecnologias", title: "Ferramentas que utilizo para transformar ideias em aplicações.", description: "Tecnologias, ferramentas e boas práticas utilizadas no desenvolvimento de aplicações completas, da arquitetura e backend ao frontend, banco de dados e preparação para produção." },
    focusDescription: "As tecnologias marcadas como Foco representam minha stack principal de desenvolvimento.",
    practicesDescription: "Princípios presentes na forma como organizo e desenvolvo soluções.",
    groups: [
      {
        category: "backend",
        label: "Backend",
        items: [
          { id: "java", name: "Java", category: "backend", highlighted: true, description: "Backend principal para o desenvolvimento de APIs REST.", order: 1 },
          { id: "spring-boot", name: "Spring Boot", category: "backend", highlighted: true, description: "Framework para construir aplicações Java escaláveis.", order: 2 },
          { id: "php", name: "PHP", category: "backend", highlighted: true, description: "Linguagem usada no desenvolvimento e na manutenção de sistemas web.", order: 3 },
          { id: "laravel", name: "Laravel", category: "backend", highlighted: true, description: "Framework usado no desenvolvimento de aplicações web e APIs REST.", order: 4 },
          { id: "nodejs", name: "Node.js", category: "backend", order: 5 },
          { id: "rest-apis", name: "REST APIs", category: "backend", order: 6 },
        ],
      },
      {
        category: "frontend",
        label: "Frontend",
        items: [
          { id: "angular", name: "Angular", category: "frontend", highlighted: true, description: "Framework principal para interfaces web modernas.", order: 1 },
          { id: "react", name: "React", category: "frontend", highlighted: true, description: "Biblioteca para desenvolver interfaces com componentes reutilizáveis.", order: 2 },
          { id: "nextjs", name: "Next.js", category: "frontend", order: 3 },
          { id: "typescript", name: "TypeScript", category: "frontend", highlighted: true, description: "Linguagem para aplicações frontend robustas e organizadas.", order: 4 },
          { id: "javascript", name: "JavaScript", category: "frontend", order: 5 },
          { id: "html", name: "HTML", category: "frontend", order: 6 },
          { id: "css", name: "CSS", category: "frontend", order: 7 },
          { id: "livewire", name: "Livewire", category: "frontend", order: 8 },
        ],
      },
      {
        category: "database",
        label: "Bancos de dados",
        items: [
          { id: "postgresql", name: "PostgreSQL", category: "database", description: "Banco de dados relacional usado em aplicações e projetos full stack.", order: 1 },
          { id: "mysql", name: "MySQL", category: "database", description: "Banco de dados relacional usado em sistemas web corporativos.", order: 2 },
          { id: "mongodb", name: "MongoDB", category: "database", order: 3 },
          { id: "redis", name: "Redis", category: "database", order: 4 },
        ],
      },
      {
        category: "tools",
        label: "Ferramentas e DevOps",
        items: [
          { id: "git", name: "Git", category: "tools", description: "Versionamento de código e colaboração em equipe.", order: 1 },
          { id: "docker", name: "Docker", category: "tools", highlighted: true, description: "Containerização e preparação consistente para produção.", order: 2 },
          { id: "docker-compose", name: "Docker Compose", category: "tools", order: 3 },
          { id: "linux", name: "Linux", category: "tools", order: 4 },
          { id: "nginx", name: "Nginx", category: "tools", order: 5 },
        ],
      },
      {
        category: "practices",
        label: "Práticas de desenvolvimento",
        items: [
          { id: "layered-architecture", name: "Arquitetura de Software", category: "practices", order: 1 },
          { id: "component-organization", name: "Componentização", category: "practices", order: 2 },
          { id: "automated-testing", name: "Testes Automatizados", category: "practices", order: 3 },
          { id: "agile-methodologies", name: "Scrum", category: "practices", order: 4 },
        ],
      },
    ],
  },
  contact: {
    eyebrow: "05 / Contato",
    title: "Vamos construir algo juntos?",
    description: ["Estou disponível para oportunidades profissionais, projetos e conversas sobre desenvolvimento de software.", "Caso queira conhecer melhor meu trabalho ou conversar sobre alguma oportunidade, entre em contato comigo."],
    channelsLabel: "Canais profissionais",
    highlights: [
      { icon: "clock", title: "Resposta rápida", description: "Costumo responder em até 24 horas úteis." },
      { icon: "briefcase", title: "Novas oportunidades", description: "Estou disponível para oportunidades profissionais, freelances e projetos." },
      { icon: "sparkles", title: "Projetos e parcerias", description: "Vamos transformar ideias em soluções modernas e escaláveis." },
    ],
    form: {
      fields: { name: "Nome", email: "E-mail", message: "Mensagem", website: "Website" },
      send: "Enviar mensagem",
      sending: "Enviando...",
      turnstile: { label: "Verificação de segurança", loading: "Carregando verificação de segurança...", pending: "Conclua a verificação de segurança para enviar sua mensagem.", failed: "A verificação de segurança falhou. Tente novamente.", unavailable: "A verificação de segurança está indisponível agora. Tente novamente ou use um dos canais de contato abaixo." },
      feedback: { genericError: "Não foi possível enviar sua mensagem agora. Tente novamente ou entre em contato pelos links disponíveis.", invalidFields: "Confira os campos destacados e tente novamente.", processingError: "Não foi possível processar sua mensagem.", success: "Mensagem enviada com sucesso. Obrigado pelo contato!" },
      validation: { nameMin: "Informe um nome com pelo menos 2 caracteres.", nameMax: "O nome deve ter no máximo 80 caracteres.", emailInvalid: "Informe um endereço de e-mail válido.", emailMax: "O e-mail deve ter no máximo 254 caracteres.", messageMin: "A mensagem deve ter pelo menos 10 caracteres.", messageMax: "A mensagem deve ter no máximo 2000 caracteres." },
      email: { heading: "Nova mensagem recebida pelo portfólio", nameLabel: "Nome", emailLabel: "E-mail", messageLabel: "Mensagem", originLabel: "Origem", originValue: "Portfólio profissional", subjectPrefix: "Nova mensagem pelo portfólio" },
    },
  },
  ui: {
    skipToContent: "Pular para o conteúdo",
    aboutAsideLabel: "Informações rápidas sobre {name}",
    navigation: { mainLabel: "Navegação principal", mobileLabel: "Menu de navegação mobile", openMenu: "Abrir menu de navegação", closeMenu: "Fechar menu de navegação", contact: "Contato", mobileContact: "Entrar em contato", items: { about: "Sobre", projects: "Projetos", experience: "Experiência", technologies: "Tecnologias", contact: "Contato" } },
    languageSwitcher: { label: "Selecionar idioma", localeLabels: { "pt-BR": "PT", en: "EN" } },
    hero: { projects: "Ver projetos", resume: "Baixar currículo", panelFile: "delivery.flow", panelActive: "em foco", panelFrom: "ideia", panelTo: "software com qualidade" },
    footer: { builtWith: "Desenvolvido com Next.js, TypeScript e Tailwind CSS.", copyright: "© 2026 {name}.", backToTop: "Voltar ao topo" },
    project: { statusPrefix: "Status: ", statusLabels: { completed: "Concluído", published: "Publicado", "in-development": "Em desenvolvimento", "in-evolution": "Em evolução", planned: "Planejado" }, stackCategories: { frontend: "Frontend", backend: "Backend", database: "Banco de dados", infrastructure: "Infraestrutura", quality: "Qualidade" }, breadcrumb: { label: "Navegação estrutural", home: "Início", projects: "Projetos" }, card: { caseStudy: "Estudo de caso", code: "GitHub", deploy: "Deploy" }, overview: { title: "Visão geral", heading: "O projeto em perspectiva.", objective: "Objetivo", context: "Contexto", projectType: "Tipo de projeto", role: "Papel", status: "Status", year: "Ano" }, sections: ["O que este projeto demonstra", "Meu papel", "Funcionalidades", "Galeria", "Arquitetura", "Stack técnica", "Decisões técnicas", "Aprendizados", "Resultado", "Links"], gallery: { title: "Galeria", description: "Interfaces e registros visuais que ajudam a entender a experiência e os fluxos principais do projeto.", objective: "Objetivo:", openImage: "Abrir imagem em tamanho original (nova aba)" }, architectureFlowLabel: "Fluxo principal da arquitetura", architectureSupportingItems: "Elementos complementares", links: { availableDescription: "Acesse os recursos públicos disponíveis para conhecer melhor o projeto.", unavailableDescription: "Os links públicos deste projeto serão adicionados assim que estiverem disponíveis.", deploy: "Ver deploy", code: "GitHub", documentation: "Documentação" }, navigation: { returnToProjects: "Voltar para projetos", previous: "Projeto anterior", next: "Próximo projeto", previousProject: "Projeto anterior", nextProject: "Próximo projeto" }, contact: { eyebrow: "Próximo passo", button: "Entrar em contato" } },
    socialLinksLabel: "Links sociais",
    technology: { focus: "Foco", primary: "Stack principal", complementary: "Tecnologias complementares", primaryPrefix: "Tecnologia principal:", practices: "Práticas de desenvolvimento" },
    notFound: { eyebrow: "404 / Página não encontrada", title: "Página não encontrada.", description: "O conteúdo que você tentou acessar não existe ou foi movido.", home: "Voltar ao início", projects: "Ver projetos" },
  },
} as const satisfies LocaleContent;
