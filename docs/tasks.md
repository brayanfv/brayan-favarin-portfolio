# Estado do projeto

**Atualizado em:** 2026-12-07.

## Concluído

- [x] Fundação com Next.js, TypeScript, Tailwind CSS, App Router e fontes Geist.
- [x] Homepage com Hero, Sobre, Projetos, Experiência, Tecnologias, Contato,
  Navbar e Footer.
- [x] Hero V2 com mensagem dinâmica acessível, foto profissional habilitada e
  acesso aos currículos aprovados em português e inglês.
- [x] Projetos V2 com carrossel na homepage, Finora como slide inicial, cards
  padronizados, estudos de caso dinâmicos e galeria.
- [x] Professional Management System atualizado como case full stack com
  capturas reais.
- [x] O proprietário confirmou que os nomes e as datas de nascimento nas
  capturas do Professional Management System são fictícios e foram usados
  para testar o sistema.
- [x] Estudos de caso do Professional Management System, Finora e Portfólio
  Profissional em português e inglês.
- [x] Capa e galeria do Portfólio Profissional com capturas reais. A arte Open
  Graph permanece disponível para compartilhamento social.
- [x] Finora publicado como case full stack de gestão financeira, com galeria de
  capturas reais, arquitetura, stack, decisões e conteúdo em português e inglês.
- [x] Experiência, Tecnologias, Sobre e Contato revisados com foco profissional.
- [x] Implementação do formulário com validação Zod, integração com Resend,
  honeypot, verificação server-side do Turnstile e canais alternativos.
- [x] Currículos atualizados e integrados em `/documents/brayan-favarin-cv.pdf` e
  `/documents/brayan-favarin-cv-en.pdf`.
- [x] Metadata global e por projeto, sitemap, robots, ícone e imagem Open Graph.
- [x] Auditoria e consolidação de documentação, changelog e referências
  internas.
- [x] Workflow de qualidade para lint, checagem de tipos, consistência entre
  idiomas e build.
- [x] Validação local das duas homepages, dos seis estudos de caso e dos
  downloads de currículo.

## Próximos passos antes do deploy

- [ ] Conferir se NEXT_PUBLIC_SITE_URL usa o domínio oficial na hospedagem.
- [ ] Configurar RESEND_API_KEY, CONTACT_TO_EMAIL e CONTACT_FROM_EMAIL na
  plataforma de hospedagem.
- [ ] Configurar NEXT_PUBLIC_TURNSTILE_SITE_KEY e TURNSTILE_SECRET_KEY na
  plataforma de hospedagem e autorizar o hostname de produção no Turnstile.
- [ ] Verificar remetente ou domínio na Resend.
- [ ] Adicionar rate limiting para POST /api/contact na borda ou na plataforma.
- [ ] Validar o funcionamento do formulário ponta a ponta no ambiente de
  hospedagem.
- [ ] Publicar esta atualização após aprovação e conferir metadata, sitemap e
  links em produção.

## Melhorias futuras

- [ ] Criar testes automatizados para o schema e a Route Handler de contato.
- [ ] Adicionar conteúdo completo do ListaSmart antes de tornar sua rota pública.
- [ ] Otimizar a imagem Open Graph quando houver uma nova versão.
- [ ] Avaliar analytics somente após definir solução e consentimento.
- [ ] Adicionar novos idiomas além do inglês e novos projetos quando aprovados.
