# Portfólio — Brayan Favarin

Portfólio profissional de Brayan Favarin, Desenvolvedor Full Stack. A aplicação
apresenta trajetória, tecnologias, experiências e estudos de caso em uma
interface dark editorial, responsiva e orientada a dados.

> Uma versão bilíngue está disponível no [portfólio público](https://brayanfavarin.dev/).
> O código e o conteúdo seguem em evolução neste repositório.

## Destaques

- Homepage com Hero, Sobre, Projetos, Experiência, Tecnologias e Contato.
- Estudos de caso gerados dinamicamente a partir dos dicionários em `src/i18n/`.
- Finora como principal estudo de caso, com Laravel, React, PostgreSQL, Redis,
  automações financeiras e capturas reais.
- Professional Management System com frontend Next.js, backend Spring Boot,
  autenticação JWT, PostgreSQL, Docker e capturas reais.
- Estudo de caso do Portfólio Profissional, com localização por chaves estáveis
  e validação automatizada no GitHub Actions.
- Formulário de contato acessível com validação compartilhada, honeypot,
  Cloudflare Turnstile validado no servidor e envio server-side por Resend.
- Foto profissional no Hero e currículos atualizados em PDF para português e inglês.
- SEO com metadata, canonical, Open Graph, Twitter Card, sitemap, robots e
  ícone do App Router.
- Acessibilidade com skip link, foco visível, navegação por teclado e suporte a
  `prefers-reduced-motion`.
- Internacionalização por rotas: português em `/` e inglês em `/en`, com
  componentes compartilhados, conteúdo tipado e SEO por idioma.

## Projeto em destaque

![Dashboard do Finora](public/images/projects/finora/dashboardFinora.png)

As capturas do Finora ficam em
`public/images/projects/finora/` e ilustram o card, a capa e a galeria do estudo de caso.

## Stack

- Next.js 16 com App Router e React 19;
- TypeScript em modo estrito;
- Tailwind CSS 4 e tokens CSS;
- Motion para animações pontuais;
- Lucide React para ícones;
- Geist Sans e Geist Mono;
- Zod para validação;
- Cloudflare Turnstile para proteção adicional contra automação;
- Resend para envio server-side do formulário;
- ESLint com Core Web Vitals.

## Requisitos

- Node.js 20.9 ou superior;
- npm.

## Instalação e execução local

1. Instale exatamente as dependências do lockfile:

   ```bash
   npm ci
   ```

   Para atualizar dependências de forma intencional durante o desenvolvimento,
   use `npm install`.

2. Copie o arquivo de ambiente:

   ```bash
   cp .env.example .env.local
   ```

   No Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env.local
   ```

3. Inicie o ambiente local:

   ```bash
   npm run dev
   ```

4. Abra [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run lint` | Executa o ESLint. |
| `npm run check:i18n` | Verifica a correspondência dos registros e traduções PT-BR e EN. |
| `npx tsc --noEmit` | Verifica os tipos sem gerar JavaScript. |
| `npm run build` | Gera o build otimizado de produção. |
| `npm run start` | Serve localmente um build já gerado. |

O projeto ainda não possui suíte de testes automatizados. O workflow de
qualidade do GitHub executa lint, tipos, validação de internacionalização e
build em pull requests e pushes para `main`.

## Variáveis de ambiente

Copie `.env.example` para `.env.local`. Nunca versione `.env.local` nem
valores reais de segredo.

```env
# URL pública, sem barra final. Em desenvolvimento, localhost é aceitável.
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Formulário de contato: somente server-side.
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=

# Cloudflare Turnstile: somente a site key pode chegar ao navegador.
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
```

### Formulário de contato e Resend

O formulário envia uma requisição para `POST /api/contact`. Nome, e-mail e
mensagem são validados no navegador e novamente no servidor. O token gerado
pelo Cloudflare Turnstile é mantido apenas durante o envio e validado no
Siteverify antes que a rota chame o Resend. A API key e o segredo do Turnstile
não são expostos ao cliente; o e-mail informado pelo visitante é usado apenas
como `replyTo`.

Para testar o envio real:

1. Crie uma API key na [Resend](https://resend.com/api-keys).
2. Preencha as três variáveis do Resend apenas em `.env.local`.
3. Preencha `NEXT_PUBLIC_TURNSTILE_SITE_KEY` e `TURNSTILE_SECRET_KEY` com o par
   do widget Managed, configurado para o hostname local ou de produção.
4. Use em `CONTACT_FROM_EMAIL` um remetente de domínio verificado na Resend.
5. Reinicie `npm run dev`, conclua a verificação de segurança, envie uma
   mensagem e confirme o recebimento.

Sem as variáveis obrigatórias, a rota falha de maneira controlada e o visitante
recebe uma mensagem segura. O honeypot e o Turnstile coexistem; antes de um
deploy público, mantenha também rate limiting na plataforma de hospedagem ou na
borda.

Para testes locais sem usar as chaves de produção, use temporariamente as
[chaves oficiais de teste da Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/troubleshooting/testing/).
Elas funcionam em `localhost` e não devem ser usadas em produção.

## Rotas

| Rota | Descrição |
| --- | --- |
| `/` | Homepage do portfólio. |
| `/en` | Homepage em inglês. |
| `/projetos/professional-management-system` | Estudo de caso do Professional Management System. |
| `/projetos/finora` | Estudo de caso do Finora. |
| `/projetos/portfolio-pessoal` | Estudo de caso do portfólio. |
| `/en/projects/finora` | Estudo de caso do Finora em inglês. |
| `/en/projects/[slug]` | Estudos de caso em inglês. |
| `/sitemap.xml` | Sitemap derivado dos projetos publicados. |
| `/robots.txt` | Regras de indexação. |

O ListaSmart permanece fora das rotas públicas enquanto não houver dados e
conteúdo de estudo de caso aprovados.

## Arquitetura

```text
public/
├── documents/                         # Currículo público
└── images/
    ├── og/                            # Arte Open Graph
    ├── profile/                       # Foto profissional do Hero
    └── projects/                      # Capturas dos projetos
src/
├── app/                               # Rotas, metadata, sitemap e robots
├── components/
│   ├── contact/                       # Formulário
│   ├── experience/                    # Timeline
│   ├── layout/                        # Navbar, Footer e Container
│   ├── projects/                      # Cards e estudos de caso
│   ├── sections/                      # Seções da homepage
│   ├── shared/                        # Elementos reutilizáveis
│   ├── technologies/                  # Grupos e itens de tecnologia
│   └── ui/                            # Botões
├── config/                            # Configuração pública e paths de assets
├── data/                              # Dados públicos sem tradução (links sociais)
├── i18n/                              # Rotas, dicionários e dados localizados
├── lib/                               # Schema, metadata e utilitários
└── types/                             # Contratos TypeScript
docs/                                  # Decisões, especificações e auditorias
```

Server Components são o padrão. Apenas Navbar, formulário e animações que
precisam de APIs do navegador são Client Components.

## Manutenção de conteúdo

### Dados pessoais e SEO

Atualize `src/config/site.ts` para alterar nome, dados sociais, e-mail público,
URL do site, currículos, foto opcional e imagem Open Graph. Segredos nunca
pertencem a esse arquivo.

Os textos localizados, dados de projetos, experiências e tecnologias ficam em
`src/i18n/pt-br.ts` e `src/i18n/en.ts`. A configuração de caminhos e idiomas
fica em `src/i18n/`, preservando os mesmos componentes para ambas as versões.

### Projetos e imagens

1. Adicione ou atualize o objeto tipado nos dois dicionários de `src/i18n/`.
2. Use um `slug` único e preencha título, conteúdo do estudo de caso, stack e
   links somente quando existirem.
3. Adicione imagens em `public/images/projects/<slug>/`.
4. Atualize `image`, `imageAlt` e, se aplicável, a galeria no mesmo objeto.
5. Prefira WebP ou AVIF para novas imagens e mantenha proporções consistentes.

Cards, metadata, navegação entre projetos, rotas estáticas e sitemap derivam do
conteúdo localizado dos projetos. Não duplique slugs entre os idiomas.

A ordem dos estudos de caso é Finora, Professional Management System e
Portfólio Profissional. O próprio portfólio usa capturas reais da interface em
`public/images/projects/portfolio-pessoal/`. A arte Open Graph continua
reservada ao compartilhamento social. As galerias abrem a imagem original
em uma nova aba.

### Currículo

1. Mantenha o PDF em `public/documents/brayan-favarin-cv.pdf`.
2. Confirme `siteConfig.resume["pt-BR"].path` como
   `/documents/brayan-favarin-cv.pdf`.
3. Mantenha `siteConfig.resume["pt-BR"].enabled` como `true` apenas enquanto o
   PDF existir.

O currículo em inglês está disponível em
`public/documents/brayan-favarin-cv-en.pdf`, configurado em
`siteConfig.resume.en.path` e habilitado por `siteConfig.resume.en.enabled`.

O Hero oferece o PDF correspondente ao idioma selecionado. Os dois currículos
atualizados são arquivos estáticos nas URLs acima.

## Preparação para deploy na Vercel

O workflow do repositório valida o build. Para preparar uma publicação na Vercel:

1. Confirme URLs públicas de GitHub, LinkedIn e e-mail em `src/config/site.ts`.
2. Defina `NEXT_PUBLIC_SITE_URL=https://brayanfavarin.dev` no ambiente de produção.
3. Configure `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`,
   `NEXT_PUBLIC_TURNSTILE_SITE_KEY` e `TURNSTILE_SECRET_KEY` nas variáveis de
   ambiente da Vercel.
4. No painel Turnstile, mantenha o widget em modo Managed e autorize o hostname
   de produção.
5. Use remetente ou domínio verificado na Resend.
6. Configure rate limiting para `POST /api/contact`.
7. Execute `npm run lint`, `npx tsc --noEmit` e `npm run build`.
8. Verifique sitemap, robots, metadata e imagem Open Graph após a publicação.

Não há necessidade de `vercel.json` para a configuração atual.

## Documentação

| Documento | Finalidade |
| --- | --- |
| [Project Blueprint](docs/project-blueprint.md) | Referência fundacional e histórica do projeto. |
| [Hero V2](docs/portfolio-v2-hero.md) | Especificação atual do Hero. |
| [Internacionalização V2](docs/portfolio-v2-i18n.md) | Rotas, dicionários, SEO e manutenção dos idiomas. |
| [Projetos V2](docs/portfolio-v2-projects-specification.md) | Especificação canônica de cards e estudos de caso. |
| [Decisões técnicas](docs/decisions.md) | Decisões arquiteturais que orientam a manutenção. |
| [Estado do projeto](docs/tasks.md) | Funcionalidades concluídas e próximos passos. |
| [Auditoria do repositório](docs/repository-audit.md) | Diagnóstico e acompanhamento da limpeza do repositório. |
| [Changelog](CHANGELOG.md) | Histórico oficial de mudanças. |

## Contato

Os canais públicos de contato são centralizados em `src/config/site.ts` e
renderizados no portfólio. Para propor melhorias no código, abra uma issue ou
pull request no repositório correspondente.
