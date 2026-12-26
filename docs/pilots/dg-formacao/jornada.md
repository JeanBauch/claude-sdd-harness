# Jornada DG Formação

Registro da construção do DG Formação (Discipulando Gerações) com o claude-sdd-harness. Quem mantém é a sessão acompanhada ([prompt-sessao-acompanhada.md](prompt-sessao-acompanhada.md)). As seções de referência mudam conforme a jornada avança; a seção **Entradas** só recebe linhas novas no fim.

Specs, tickets, PRs e CI vivem no GitHub (`JeanBauch/dg-formacao`), e o histórico, no git dos dois repositórios. Aqui fica o que eles não guardam: o resumo de cada sessão, as decisões de portão e o motivo, a cota, os atritos do harness e as métricas por spec. Este arquivo é público: nada de dados pessoais nem segredos.

## Objetivo

1. Entregar o MVP do DG Formação descrito nos requisitos v2.3 (fatias R0 a R5, seção 10.4), em planos gratuitos (ADR-007).
2. Pôr o harness à prova num projeto grande. Cada atrito com evidência vira candidato à retro e, aprovado, vira mudança no template, com o trailer `Retro-Source: dg-formacao spec #<n>`.

A jornada termina quando o R5 fecha com o critério de saída cumprido e cada spec tem as métricas registradas.

## Mapa das sessões

Quem abre cada portão é o usuário. Cada sessão do projeto termina com `/relatorio-sessao`.

### Preparação

| Sessão | Fase | Objetivo | Portão |
| --- | --- | --- | --- |
| S0 | Bootstrap | Montar o esqueleto Next.js 16.4, aplicar o template do harness, fazer os ajustes do projeto e criar o repositório público protegido | Relatório aceito com: `format:check`, `lint`, `typecheck`, `test`, `build` e `test:e2e` verdes; CI verde na `main`; ruleset `protect-main` ativo; segurança do repositório confirmada; smoke test dos hooks com os códigos de saída esperados |
| S1 | F1 + F4 Descoberta | Rodar `/mattpocock-skills:grill-with-docs` sobre `docs/requisitos/` e gerar o `GLOSSARY.md` e as ADR-001 a 010 em `docs/adr/`. Decidir os itens "Proposto" da seção 1.5 e a ADR-005, devolver as mudanças a `docs/requisitos/` e entregar tudo num PR | G1: nenhuma pergunta pendente · G3: cada trade-off aprovado · merge do PR, o primeiro a passar pelo ruleset |

### R0 Esqueleto e operação

Desde a S2, o R0 tem duas specs: a **A** (#3, identidade e dados), que fecha só com evidência local e do CI, e a **B** (operação e cadeia de suprimentos). A B recebe os critérios que dependem dos provedores reais.

| Sessão | Fase | Objetivo | Portão |
| --- | --- | --- | --- |
| R0.1 | F2 + F3 da spec A | Spec #3 com as histórias A1 a A6, os 5 seams de teste e os itens U1 a U10 como critérios; depois, o prompt F3 | G2: zero lacunas → `ready-for-agent` |
| R0.1d | Desvios da spec A | PR numa branch `docs/`, fora da `/ship-ticket`: requisitos v2.5, glossário e skill `auth-identity`, conforme a seção "Desvios dos requisitos" da #3 | Merge do usuário, antes do F5 |
| R0.2 | F5 da spec A | `to-tickets #3`: sub-issues com `blocked-by` | G4: granularidade e dependências aprovadas; `model:opus` nos tickets de autenticação, transação, backup e migration |
| R0.2d | Sincronia do harness | PR `docs/` com o implementer que lê o ticket (00666f5) e o `format.mjs` que ignora arquivos fora do projeto (ea8b7d8) | Merge do usuário, antes da primeira `/ship-ticket` |
| R0.3 em diante | F6 + F7 da spec A, uma sessão por ticket | `/ship-ticket` | Definition of Done completa e merge feito pelo usuário |
| R0.3d | Sincronia do harness e limpeza do "Unverified", depois do #8 | PR `docs/` com as correções A26, A29 e A34 do template; U1, U2, U7 e U10 saem das skills; regra nova no lugar do U3; decisões do #8 registradas nos tickets | Merge do usuário, antes do #9 |
| R0.4d | Sincronia do harness, depois do #11 | PR `docs/` com o verify-gate do A40, a `/ship-ticket` do A37, A38 e A41, a `relatorio-sessao` lendo o `/usage` (A10), e U8, U9 parcial e a regra do IP na `auth-identity` | Feito: PR #35 (S15), mergeado antes do #12 |
| R0.5d | `auth-identity` depois do #12, entre o #15 e o #16 | PR `docs/` na `CONFIG.md`: o envoltório do handler (o bloqueio `rate_limited` gravado nele, o 404 do retorno do login social), o `onAPIError.throw` com o `logger.log` e o caminho base explícito, cada um com a razão (NEEDS-DECISION do #12, issuecomment-7165798068); a recusa `cross-site` antes do rate limit, com a exceção dos links do e-mail, também com a razão; a linha do U9 sai do "Unverified", e o fato de o rate limit usar o caminho sem o caminho base vai para o corpo (A14); a regra do IP nomeia o módulo, e não o arquivo; resposta no #12. Depois do #13 (aprovado em 25/11): no exemplo e nas razões, o envio dos callbacks de e-mail começa sem esperar e registra a falha só com o nome e o código, e os dois prazos dos links e o `requireEmailVerification: false` ficam explícitos (issuecomment-7171403121); o envio automático do cadastro sai do exemplo e dá lugar ao gancho posterior em `/sign-up/email`, com a razão "o e-mail do cadastro sai depois do commit e do gancho do perfil" (issuecomment-7172160543); o U6 fica parcial no "Unverified"; resposta no #13; e um gotcha no `CLAUDE.md` do projeto: a suíte de banco nunca roda em segundo plano, porque o banco de teste é único e o verify-gate também roda testes (A40). Depois do #14 (aprovado em 26/11): a sincronia do template `d24c4d8`, com a linha `Red:` no `implementer.md`, os passos 8 e 10 da `/ship-ticket` e o gotcha do texto longo no `CLAUDE.md` (A47, A48 e A19). Depois do #15 (26/11): o passo 5 da `/ship-ticket` do `9d4e63f` (A49); o texto da linha do U6 diz o que o #15 confirmou; e, se o usuário aprovar, a seção de comandos do `CLAUDE.md` com a PROPOSTA do #15 (issuecomment-7200920236) e a ordem do preparo do banco de desenvolvimento | Merge do usuário, antes do #16 e do #17. Feito: PR #40 (S20), mergeado em 26/11 (`d05863f`) |
| R0.6d | `auth-identity` depois do #17, antes do #18 (aprovado em 27/11) | PR `docs/` na skill: os itens de issuecomment-7204585820 e issuecomment-7204952163 (#16) e de issuecomment-7224433312 e issuecomment-7225182179 (#17); o SP3 como fato; o U5 sai do "Unverified" para o corpo; a `auth-identity` entra no pré-carregamento do `implementer.md`; respostas no #16 e no #17 | Merge do usuário, antes do #18. Feito na S23: PR #43, mergeado em 28/11 (`ec4eb8c`) |
| R0.7d | Skills e requisitos depois do #19 (aprovada em 28/11) | PR `docs/`: na `auth-identity`, os itens da PROPOSTA do #18 (issuecomment-7243503417) e das propostas do #19 (issuecomment-7247380763 e issuecomment-7248036462), com o U4 e o U11 saindo do "Unverified" para o corpo; na `next-architecture` e na `seo`, a sincronia do template `c196d70` e a PROPOSTA issuecomment-7247380503, como o usuário decidiu (issuecomment-7247834365); requisitos v2.6 com a ressalva do 200 nas seções 4 e 9; comentário com a ressalva da A4.7 no #3; respostas no #18 e no #19 | Merge do usuário, antes do #20. Feito na S26: PR #46 (`b2b7dc7`), mergeado em 29/11 (`3ec67d5`) |
| R0.8d | Skills depois do #21 (aprovada em 29/11) | PR `docs/`: na `auth-identity` e na `data-layer`, os itens das propostas do #20 (issuecomment-7262020359 e issuecomment-7262750034) e das que o #21 deixar; na `next-architecture`, a sincronia do template `aa6eeef` e `9bd84ba` (fecha a PROPOSTA issuecomment-7263679480 do #48); na `relatorio-sessao`, o passo 3 preenchendo a cota pelo `/usage` colado (A61); respostas no #20 e no #21 | Merge do usuário, antes do #22 |
| R0.9d | Skills depois do #25 (aprovada em 30/11) | PR `docs/`: na `auth-identity`, os itens das duas propostas do #22 para a `STAFF.md` (issuecomment-7285197210 e o complemento issuecomment-7285694402) e das propostas do #23 (issuecomment-7289560384, issuecomment-7290142424 e issuecomment-7290909713), do #24 (issuecomment-7314106535 e issuecomment-7315508026) e do #25 (issuecomment-7326109047, para a `data-layer`, e issuecomment-7326740849); o U6 (#23) e o U12 (#25) saem do "Unverified" para o corpo, com o que cada ticket confirmou, e com eles a seção "Unverified" da `auth-identity` sai inteira (a da `data-layer` já saiu); na `relatorio-sessao`, o campo "Decisões" com uma decisão por item (A72); a ressalva do 200 no lugar do 403 de página (decisão do usuário de 01/12, achado 24 do #24), levada aos lugares da ressalva do 404: `docs/requisitos/requisitos.md` (todas as ocorrências da ressalva, numa versão nova; em 01/12, as linhas 3, 136, 231 e 952 da v2.6), a `next-architecture` (linhas 25 e 73, pelo texto do template de 01/12) e a nota "Instrutor no convite: 403" da #3, com o comentário da decisão no #24; o typecheck antes do lint (A76) e a contagem de `assumptions` (A77), pelo template; respostas nos tickets. Até lá, o prompt do #24 leva os ponteiros das propostas do #22 | Merge do usuário, antes da retro da spec A. Feito na S35: PR #56 (`8cee2f2`), com os três itens da `next-architecture` pelo template `7e3b100`; merge pendente |
| R0.B | Spec B: F2 + F3, F5, F6 + F7 | B1 a B6. Começa depois do G2 da A; a B1 (contas nos provedores, só do usuário) corre em paralelo aos tickets da A | G2 e G4 da B; merges |
| R0.e | Avaliação das skills | Rodar os cenários de `docs/agents/skill-evals/` sem e com cada skill | Placar registrado no README das evals; regra que não muda o placar sai da skill |
| R0.s | Skill `testing-stack` | Escrever a skill e as evals dela a partir dos testes que o R0 criou | Evals escritas e rodadas |
| R0.r | F8 Retro, uma por spec | `retro-evidence.mjs` + `/mattpocock-skills:retro`. Na spec A, a lista inicial de candidatos está em `retro-spec-a-candidatos.md`, nesta pasta. Spec A: feita na S36, com as decisões no comentário `RETRO:` da #3 (issuecomment-7413790588) | Cada candidato aprovado ou rejeitado; spec fechada |

Saída do R0:
- as 8 verificações da seção 10.4 respondidas (eram 7 na v2.3; uma resposta negativa volta aos requisitos);
- as seções "Unverified" apagadas das duas skills;
- placar das evals preenchido;
- E2E de cadastro e login verdes.

### R1 a R5

Cada fatia repete o ciclo do R0:
- Rn.1 F2 + F3 → G2;
- Rn.2 F5 → G4;
- Rn.3 em diante, F6 + F7 → merge;
- Rn.r F8 → aprovação.

O F4 só volta quando a fatia trouxer uma decisão difícil de reverter, que vira ADR nova.

| Fatia | Antes de começar | Objetivo (seção 10.4) | Saída da fatia |
| --- | --- | --- | --- |
| R1 Vitrine | Skill `ui-design-system`, com evals · grilling da demanda #2 (cursos por liberação), depois das retros das duas specs do R0 e antes da R1.1 | Design system com os tokens do DESIGN.md, home, catálogo, página do curso, páginas institucionais, carga por CSV, SEO e CSP | CSP e cabeçalhos verificados por teste (RNF-SEG-11); nenhum recurso de terceiros no front (RPV-15); E2E do catálogo verde |
| R2 Aprender | Skill `integrations`, com evals | Matrícula, aula em vídeo com `VideoPlayer`, aula em PDF, `/media/{id}`, conclusão, progresso, Meus cursos e "Continue assistindo" | E2E de assistir e concluir verde (RNF-QUA-01); testes de contrato do `VideoPlayer` |
| R3 Família | — | Perfis, "Quem está assistindo?", perfil infantil e escopo do catálogo, PIN do titular, acompanhamento do responsável e consentimentos | Testes da PROFILES.md verdes: escopo infantil em todas as rotas e bloqueio do PIN |
| R4 Backoffice | — | Formulários, editor de currículo, envio ao R2 com variantes de imagem, revisão, equipe, autores e métricas | E2E de publicar curso verde; uma linha de `audit_log` por escrita da equipe |
| R5 Lançamento | — | Teste de carga com 150 simultâneos, OWASP ZAP, RIPD, runbooks e plano de e-mail do lançamento | Metas da seção 8.1 atingidas no teste de carga; ZAP sem alerta alto; DPs jurídicos fechados |

## Itens "Unverified" das skills

Cada item vira critério de um ticket do R0. Quando o item se confirmar, a linha correspondente sai da skill; se não se confirmar, a regra da skill muda. A coluna "Critério" aponta o critério da spec #3 e, depois da seta, o ticket que confirma o item (F5, S5).

| # | Skill | Item a confirmar | Critério | Resultado |
| --- | --- | --- | --- | --- |
| U1 | data-layer | O drizzle-kit emite `.op('extensions.gin_trgm_ops')` no SQL do índice exatamente como escrito | #3 A1.9 (schema descartável, fora do commit; o índice real entra na R1) → #7 | Confirmado no #7 (S9, PR #29): o SQL gerado traz `extensions.gin_trgm_ops` exatamente como escrito. A linha saiu da skill no PR #31 (S11) |
| U2 | data-layer | O tipo de coluna que o CLI do Better Auth gera para `user.id` quando `generateId` devolve UUID | #3 A2.6 → #8 | Confirmado no #8 (S10, PR #30): o CLI 1.7.15 gera `text` para `user.id`, e o `generateId` grava UUIDv7. O tipo `text` vale para toda chave que aponta para a Conta. A linha saiu da skill no PR #31 (S11) |
| U3 | auth-identity | `schemaName: 'app'` no adapter põe todas as tabelas do Better Auth em `app`, inclusive os campos do plugin admin e `rateLimit` | #3 A2.5 → #8 | Não se confirmou como a skill escreve (#8, S10, NEEDS-DECISION). No adaptador do Drizzle, só o gerador do CLI lê o `schemaName`. Em tempo de execução, as tabelas ficam no `app` porque o schema do Drizzle as declara em `pgSchema('app')`. O resultado da A2.5 vale, e o código já segue a regra proposta. A regra nova, aprovada pelo usuário em 24/11, entrou na `CONFIG.md` da skill no PR #31 (S11) |
| U4 | auth-identity | O plugin admin guarda vários papéis separados por vírgula em `role` e respeita todos | #3 A4.8 → #19 | Confirmado no #19 (S25, PR #45), com duas ressalvas: o plugin confere cada papel sozinho, sem juntar as permissões de dois papéis numa checagem, e separa o campo por vírgula sem tirar espaços, então o convite (#20) grava `instructor,admin` (`better-auth/dist/plugins/admin/has-permission.mjs`; `admin-permissions.db.test.ts`). A linha sai da skill na R0.7d. Saiu no PR #46 (S26), com o fato, as duas ressalvas e os testes na `STAFF.md` ("Capabilities"); vale com o merge |
| U5 | auth-identity | O pedido de reset de senha devolve a mesma resposta para e-mail desconhecido | #3 A3.5 → #17 | Confirmado no #17 (S22, PR #42): três pedidos, de um e-mail sem conta, de uma conta não verificada e de uma verificada, voltam com status 200 e o mesmo corpo, e só as duas contas recebem mensagem. O teste passou na primeira execução, porque o Better Auth já responde igual. A linha sai da skill no próximo PR `docs/` |
| U6 | auth-identity | `after()` funciona dentro dos callbacks de e-mail do Better Auth | #3 A3.12 (seam 5, contra `next start`) → #13 (A3.7, seam 1), #15 (primeira prova, no E2E pelo HTTP) e #23 (A3.12, dono) | Parcial no #13 (S17, PR #37), só no seam 1: a resposta do cadastro, do pedido de nova confirmação e do pedido de redefinição volta com o envio ainda pendente (A3.7; `email-delivery.db.test.ts`, 11 testes). O `after()` dentro de uma Route Handler de verdade fica com o #15 e o #23. Confirmado para a confirmação no #15 (S19, PR #39): num cadastro por HTTP contra o servidor de produção, o `after()` roda no callback dentro de uma Route Handler de verdade, e o link chega à caixa de arquivo (`e2e/email-confirmation.spec.ts`, verde no CI). A prova é o E2E junto do teste unitário do adaptador, porque o E2E sozinho também passava com a escrita direta. Não houve controle negativo no servidor de produção, e a redefinição não foi exercitada nele. A linha segue parcial até o #23 (A3.12), e o texto dela muda na R0.5d. No PR #40 (S20), a linha cita o E2E junto do teste unitário do mailer. Confirmado no #23 (S32, PR #53) para a redefinição: no servidor de produção, o pedido pela tela volta com 200, chega exatamente uma mensagem com o link à caixa de arquivo, e o link define a senha e entra (`e2e/password-reset.spec.ts`, A3.12), junto do teste do adaptador em `src/infra/mailer/mailer.test.ts`. Sai da skill na R0.9d. Saiu no PR #56 (S35), com a prova da confirmação e da redefinição no corpo da `CONFIG.md`; vale com o merge |
| U7 | auth-identity | `databaseHooks.user.create.after` roda na requisição do cadastro, de modo que perfil principal e consentimentos podem ser gravados ali | #3 A2.1 → #8 | Confirmado no #8 (S10, PR #30): o gancho roda na requisição do cadastro, depois do commit da Conta e fora da transação dela. A linha saiu da skill no PR #31 (S11) |
| U8 | auth-identity | Um after-hook em `/sign-in/email` alcança e revoga a sessão que acabou de criar (STAFF.md) | #3 A4.11 → #18 | Confirmado no #11 (S14, PR #34): o gancho posterior de `/sign-in/email` alcança e apaga a sessão que acabou de criar (teste do registro falhando, `80dc97e`). O #18 continua dono da A4.11. Confirmado de novo no #18 (S24, PR #44): um instrutor e um admin com a senha certa de 11 caracteres recebem 403, sem `set-cookie`, e a conta fica com 0 sessões. A linha saiu da skill no PR #35 (S15, `0844df7`) |
| U9 | auth-identity | Os nomes de rota do rate limit na 1.7: `/sign-in/email`, `/sign-up/email`, `/request-password-reset` e `/send-verification-email` | #3 A2.11 e A3.8 → #12 (A2.11) e #17 (A3.8) | Parcial no #11 (S14): `/sign-in/email` confirmado pela chave do rate limit. No #12 (S16, PR #36), o teste "the names of the routes in the rate limit of Better Auth 1.7 (U9)" acha a chave `<ip>\|<rota>` em `app.rate_limit` nas quatro rotas, e o rate limit usa o caminho do pedido sem o caminho base. Os quatro nomes estão confirmados; a linha sai da skill no PR `docs/` da R0.5d, e o fato passa para o corpo da `CONFIG.md` (A14). As regras da A3.8 seguem com o #17 (CR7, reject). A linha saiu da skill no PR #40 (S20), e o fato está no corpo da `CONFIG.md`, com o teste do #12. No #17 (S22, PR #42), as regras da A3.8 dão `[200, 200, 200, 429]` nas duas rotas de e-mail, e uma regra própria com os nomes exatos substitui o padrão (com máximo 4, a resposta virou `[200, 200, 200, 200]`) |
| U10 | auth-identity (da S2) | Com `transaction: true` no `drizzleAdapter`, o gancho `after` roda depois do commit e é pulado no rollback. A documentação do Better Auth 1.7.15 já afirma isso; o teste confirma no código | #3 A2.12 → #8 | Confirmado no #8 (S10, PR #30): uma sonda com `xmin` mostra que a linha da Conta já está commitada quando o gancho roda, e invertida, a sonda falha. No rollback da Conta, o gancho não roda. A linha saiu da skill no PR #31 (S11) |
| U11 | auth-identity (da S3) | Com `disabledPaths`, a rota HTTP responde 404, mas a chamada pelo servidor (`auth.api`) continua funcionando. Na main do Better Auth, o `disabledPaths` só é conferido no `onRequest` do roteador HTTP | #3, seam 1 (a A4.8 depende dele) → #19 | Confirmado no #19 (S25, PR #45): pelo HTTP, `/api/auth/admin/has-permission` responde 404, e o `auth.api.userHasPermission` chamado pelo servidor funciona nos 14 casos (`better-auth/dist/api/index.mjs:167-169`). A linha sai da skill na R0.7d. Saiu no PR #46 (S26), com o fato e o teste na `STAFF.md` ("Capabilities"); vale com o merge |
| U12 | auth-identity (da S3) | Com `storage: 'database'`, o Better Auth não apaga as linhas vencidas de `rate_limits`. As notas da 1.5 citam limpeza automática só no armazenamento em memória; o PR traz o trecho do código da 1.7.15 | #3 A2.21 (limpeza própria no job diário) → #25 | Confirmado em parte no #25 (S34, PR #55): a Better Auth 1.7.15 apaga, num `deleteMany`, todas as linhas mais velhas que a maior janela, mas só quando uma requisição renova um contador vencido, em segundo plano e com a falha só no log (`dist/api/rate-limiter/index.mjs`, linhas 82, 116-133 e 174-184, conferidas pela sessão acompanhada no pacote instalado). Sem esse tráfego, nada é apagado, e a limpeza da A2.21 (`deleteExpiredRateLimitRows`) é a garantia. Sai da skill na R0.9d. Saiu no PR #56 (S35), com o fato no corpo da `CONFIG.md` e nos requisitos v2.7 (seção 1.9); vale com o merge. Com o U6 e o U12, a seção "Unverified" da `auth-identity` saiu inteira |

U3 e U4 se sobrepõem ao item 3 das verificações do R0 (seção 10.4). A spec do R0 trata os dois juntos.

## Avaliações de skill pendentes

| Skill | Cenários | Quando rodar | Placar |
| --- | --- | --- | --- |
| data-layer | 4 (`docs/agents/skill-evals/data-layer.json`) | R0.e, depois dos tickets que criam o schema | — |
| auth-identity | 3 (`docs/agents/skill-evals/auth-identity.json`) | R0.e, depois do ticket da configuração do Better Auth | — |
| testing-stack | a escrever | Fim do R0 | — |
| ui-design-system | 3 (`docs/agents/skill-evals/ui-design-system.json`, S72) | Depois do primeiro ticket da R1 que instala o design system | — |
| integrations | a escrever | Antes do R2 | — |

## Levar ao F1

- **Conflito nos requisitos:** a seção 9.5 e a CONFIG.md da skill `auth-identity` mantêm o IP na sessão, porque o rate limit depende dele. Já o item 3 da seção 10.4 pede para verificar que "o registro de IP na sessão pode ser desligado". Decidir qual vale e corrigir o outro lado.
- **A decidir:** a ADR-005 (proposta) e os itens "Proposto" da seção 1.5 (permissões no código, refinamentos técnicos e as fatias da 10.4).

## Levar à retro da spec A

Correções das skills do projeto e decisões que saíram dos tickets. Os atritos do harness ficam em "Atritos do harness".

Processada na S36 (04/12): cada item foi aprovado, adiado ou rejeitado no comentário `RETRO:` da #3 (issuecomment-7413790588). Os itens de projeto vão para a S37, e o D1 (bloqueio por conta) para a spec B.

- **Guia de migrations da `data-layer` (NEEDS-DECISION do #7):** a primeira migration passa a ser gerada pelo drizzle-kit a partir do schema `app`, com o SQL reescrito à mão, no lugar da migration `--custom` vazia. A migration vazia copia o snapshot anterior, que está vazio, e a geração seguinte tenta criar de novo o que ela criou. Decisão do usuário.
- **Outras divergências da `data-layer` com o #7:** a skill diz que o `DATABASE_URL_DIRECT` serve "só ao drizzle-kit e aos backups" e que as migrations rodam "uma vez por execução", e o #7 fez diferente (relatório da S9). O retro confere no PR #29 e corrige a skill ou o código.
- **Actions fixadas por tag no `ci.yml`:** o `CODING_STANDARDS.md` do projeto exige SHA (RNF-SEG-13). A divergência veio do template (A32) e se corrige num PR próprio.
- **Campos que a biblioteca aceita do cliente:** o F3 da spec A não pegou que o cadastro do Better Auth grava `name` e `image` como o cliente manda. O review do #8 pegou (CR3 e CR4, PR #30). Candidato: a `auth-identity` lista, para cada rota que o projeto liga, as entradas que o Better Auth aceita e o que o projeto recusa; e o prompt F3 pergunta pelos campos que a biblioteca grava sem validar.

- **Dados sensíveis no log, a mesma categoria em quatro tickets:** o #8 (NEEDS-DECISION dos logs, decisão D2), o #10 (alerta `js/clear-text-logging` do CodeQL, o CI vermelho da S13), o #11 (R1: IP e e-mail no log, PR #34) e o #12 (CR3: token da sessão no log pelo `cause`, em código do #11; CR4: um 500 sem nenhuma linha de log; SP1: o teste do critério (a) não forçava a falha que leva e-mail e nome; PR #36). Os reviews pegaram todos, mas o review do #11 não pegou o CR3. Candidato: trazer da spec B para o R0 o logger com lista fechada de chaves, ou um auxiliar de teste que capture o console nas suítes de banco e falhe ao achar e-mail, IP ou token. O #24 repetiu a categoria: numa falha do banco, a leitura do link em "Redefinir senha" levava o token ao log (achado 1 do PR #54, fix), e a PROPOSTA issuecomment-7315508026 sugere o erro sem causa como regra geral da camada de dados.
- **Exemplo da skill que leva ao bug (A14 de novo):** a `CONFIG.md` da `auth-identity` liga o envio automático da confirmação no cadastro, que na 1.7.15 começa dentro da transação, antes do commit e do gancho do perfil. Isso contraria a regra da `data-layer` (e-mail depois do commit) e foi o bug de correção do #13, que levou à escalada. O mesmo exemplo chama o envio sem esperar e sem tratar a falha, o que contraria a A3.9 (NEEDS-DECISION do #13, issuecomment-7171403121 e issuecomment-7172160543). As evals da `auth-identity` (R0.e) não rodaram ainda. Candidato: um exemplo de skill que liga um comportamento da biblioteca vem com o teste que o prova, ou fica marcado como não verificado.
- **Caminhos de arquivo nas skills envelhecem rápido:** a regra do IP que o PR #35 (S15) pôs na `CONFIG.md` da `auth-identity` aponta `src/data/auth/sign-in.ts` para a leitura do IP. Um ticket depois, o #12 levou a leitura para `requester.ts` (relatório da S16). Candidato: a skill nomeia o módulo ou a função, e não o arquivo.
- **Para a skill `testing-stack` (R0.s):** no Docker Desktop do Windows, cada commit do banco de teste levava cerca de 80 ms, e o teste de volume da NF-5 estourava o tempo limite. O banco de teste passou a usar `synchronous_commit = off` (ASSUMPTION 11 do #9, `src/test/db/setup.ts`). O #25 (PR #55) acrescentou ao `src/test/db/write-gate.ts` o `waitingOnRowLocks`, que espera um lock de linha pelo `pg_locks`: segundo o relatório da S34, o papel das migrations não vê os eventos de espera do papel do app no `pg_stat_activity`, e o `waitingOnAdvisoryLocks` só vê lock consultivo. O teste da corrida da A2.14 só faz o commit depois de ver a limpeza esperando, e a mutação do `DELETE` único ficou vermelha em 3 execuções seguidas.
- **`auth-identity` atrás do código um ticket depois da R0.5d (#16):** o ST2 do PR #41 achou a `CONFIG.md` sem o `minPasswordLength` lido do indicador de força e sem o `disableOriginCheck: false`. O #16 propôs também registrar: a leitura da sessão no layout da área privada, uma vez por carga da área (com a correção do CR7); a lista de páginas privadas da borda; e os dois aceites do cadastro, que vão no corpo pelas opções do cliente porque os tipos do Better Auth não os conhecem (NEEDS-DECISION issuecomment-7204585820, itens 1 a 3, e PROPOSTA issuecomment-7204952163, itens 1 e 2 e a correção do item 2). Liga com o A14: a sincronia por PR `docs/` não mantém a skill em dia entre um ticket e o seguinte. Entra junto, como fato da `CONFIG.md`, o SP3 confirmado pelo usuário em 26/11: sem "Lembrar de mim", a sessão acaba 24 h depois do login, sem renovação (Better Auth 1.7.15, `dist/db/internal-adapter.mjs:283` e `dist/api/routes/session.mjs:170`; ASSUMPTION 6 do #16). Em 27/11, o usuário antecipou este item e o SP3 para a R0.6d, junto das propostas do #17; o que fica para a retro é o motivo de fundo (A14).
- **Bloqueio por conta (#18, PR #44), dois accept para o F8:** o CR1 + P4, em que tentativas simultâneas passam juntas pela conferência do bloqueio antes de o contador subir, e a mesma rajada pula níveis, com o rate limit por IP limitando cada rajada; e o CR4 + P2, em que o bloqueio revela se o e-mail tem conta, porque um e-mail sem conta nunca recebe 429. Com o cadastro aberto, a resposta do cadastro já revela a conta, e o bloqueio não acrescenta nada. Com `SIGNUP_ENABLED=false` em produção até as DPs jurídicas (A2.20), o bloqueio vira o canal que sobra, e o que se enumera ali são sobretudo os e-mails da equipe convidada. A retro decide, com pesquisa, entre contar também os e-mails sem conta (o contador por e-mail normalizado, contra o "por conta" da #3) e registrar o aceite.
- **A2.18 num seam sem interface pública (#18, S1):** a #3 põe a A2.18 no seam 2, mas a contagem não tem interface pública nesse seam. O teste foi para o seam 1, pelo HTTP, sobre o Postgres real. A retro corrige o seam da A2.18 na spec, e o A57 trata da causa no prompt F3.
- **A4.9 dividida entre o #19 e o #24 (CR2 · P2 do PR #45):** o #19 dizia que a parte da A4.9 vista no E2E "fica no #24", e o #24 diz "dono do critério: #19". A parte "o login encerra a sessão antiga" ficou sem teste até o review, e o novo login deixava a sessão de equipe antiga válida no banco por até 7 dias. O orquestrador resolveu pelo corpo do #24. Candidato para o F5: um critério dividido entre tickets diz, nos dois, que parte cada um tem.
- **Textos das skills sem correspondente no `main` (S30, PR #51):** a `auth-identity`, "The session gate", cita `requireActiveProfile()` e a tela "Quem está assistindo?", que não existem; a `data-layer`, "Writes", cita `.for('update')`, `tx.rollback()` e `archived_at`, sem uso no código. São textos anteriores à R0.8d, apontados no corpo do PR #51 e não alterados. A retro decide se cada um vira regra do que ainda vem (marcada assim) ou sai da skill.

## Levar aos tickets seguintes da spec A

O que um ticket descobriu e outro precisa receber. Cada item entra no prompt de abertura do ticket indicado.

- **#12, logs sem dados pessoais (NEEDS-DECISION do #8, RNF-OBS-01):** no Better Auth 1.7.15, o roteador repassa ao better-call 1.4.4 todo erro que não é `APIError`, e o better-call o imprime inteiro com `console.error("# SERVER_ERROR: ", error)` (`better-call/dist/router.mjs:93`). O `onAPIError.onError` não evita isso, porque devolve nada e o better-call segue para o `console.error` (`better-auth/dist/api/index.mjs:196-205`). Só o `onAPIError.throw` tira o erro do roteador, e o `APIError` continua virando resposta. O `DrizzleQueryError` do Drizzle 0.45.4 põe os parâmetros da consulta na mensagem (`drizzle-orm/errors.js:12`). O `logger.log` próprio substitui o console nas chamadas internas da biblioteca (`@better-auth/core/dist/env/logger.mjs:63-69`). Decidido pelo usuário em 24/11 (D2): o #12 liga o `onAPIError.throw`, a rota do Next captura o erro e registra só o nome e o código do Postgres, um `logger.log` próprio reduz do mesmo jeito os erros que a biblioteca registra, e um teste força uma falha no banco e confere a saída do console.
- **#12, rota `/update-user`:** a rota da 1.7.15 aceita `name` e `image` do cliente (`better-auth/dist/api/routes/update-user.mjs:14-41`). Quando o #12 ligar o handler, ela vai aceitar o que o cadastro do #8 recusa: imagem de terceiros (RNF-SEG-12) e nome vazio ou com mais de 100 caracteres. O #12 desliga a rota com `disabledPaths`, se nenhum ticket da spec A a usar, ou aplica nela as regras do cadastro. Correção na S11: a A4.17 da spec, que é do #12, já desliga a rota (404). O critério (b) que a S11 publicou no #12 (issuecomment-7136201442) pede "a mesma resposta que o cadastro" (400) e contradiz a A4.17. O erro é da sessão acompanhada (A33). A A4.17 vale, e o comentário de correção saiu na continuação da S11 (issuecomment-7138444046).
- **#11, #12, #17, #18 e #19, IP no registro de segurança:** passam ao gravador do #9 o IP bruto do cliente, que o gravador reduz à faixa e grava com o IPv4 mapeado na forma IPv4 (notas e findings do PR #32; ASSUMPTION 6 e 7 do #9).
- **#25, expurgo (A5.7):** a regra de lint da A5.6 isenta só o arquivo que grava no registro de segurança. O expurgo acrescenta o seu arquivo à isenção (ASSUMPTION 10 do #9, substituída; "Risco do merge" do PR #32).
- **#14, #20 e #22, Contas criadas fora do cadastro:** o gancho do #8 lê as declarações do pedido de cadastro e apaga a Conta que não as traz (ASSUMPTION 5 do #8). Os seeds e o convite precisam de um caminho próprio para criar a Conta.
- **#12, #17, #18 e #19, IP dos ganchos que gravam no registro de segurança (NEEDS-DECISION do #11):** a leitura de IP do Better Auth corta o IPv6 na rede /64 e, em desenvolvimento e nos testes, troca um valor que não é IP pelo endereço local, o que quebra a A5.11. O #11 passa ao gravador o IP como a requisição o mandou, no cabeçalho que o rate limit lê, separado como o Better Auth o separa (finding R5 do PR #34); o módulo `audit` valida e reduz à faixa. Resolvido na S15: o usuário aprovou, a regra entrou na `CONFIG.md` da `auth-identity` (PR #35, mergeado), e o comentário de resposta no #11 (issuecomment-7164757526) aponta os tickets que gravam eventos.
- **#16, renovação da sessão (A2.7, ASSUMPTION 11 do #11):** o portão de sessão lê sem renovar, porque um Server Component não regrava o cookie (finding R4/E4 do PR #34). A renovação diária do "Lembrar de mim" acontece só na leitura HTTP da sessão, então a A2.7 só vale no app se as telas do #16 fizerem essa leitura. O mecanismo se decide antes do #16, com pesquisa. Pesquisa da sessão acompanhada (26/11):
  - a documentação do Better Auth diz que o `GET /get-session` grava no banco para renovar a sessão quando passa o `updateAge` (padrão: 7 dias de validade, renovada a cada dia);
  - a mesma documentação diz que uma RSC não grava cookie, então a renovação do cookie espera o cliente chamar o servidor por Server Action ou Route Handler (docs "Session Management" e "Next.js integration");
  - para o proxy do Next 16, ela recomenda só conferir se o cookie existe, sem chamar o banco.

  Proposta: a área privada (o layout de `/conta`) ganha um componente de cliente que lê a sessão pelo HTTP ao montar. O teste observa o pedido a `/api/auth/get-session` no E2E e confere, no seam 1, a renovação de uma sessão com a última atualização recuada um dia; também confere que a renovação mantém sem `Max-Age` o cookie de quem não marcou "Lembrar de mim". O #16 não tem critério de renovação (lido em 26/11), então entra como critério novo, ou o item fica para a R2, quando houver mais páginas privadas. Aprovado pelo usuário em 26/11 como critério novo do #16, publicado em issuecomment-7203368286.
- **#17, rate limit das rotas de e-mail (S20):** no Better Auth 1.7.15 instalado, `/request-password-reset` e `/send-verification-email` já têm uma regra padrão de 3 pedidos em 60 s, e o código do projeto define regras só para o login e o cadastro. A `CONFIG.md` diz que o #17 acrescenta as regras da A3.8. O #17 confere se a regra padrão já atende a A3.8 ou se a regra própria a substitui. O fato vem da leitura da biblioteca pela S20, sem teste.
- **#16, mensagens de erro (ASSUMPTION 8 do #11):** o erro HTTP mantém o código e o texto em inglês do Better Auth, e a tela mostra o texto em português a partir do código.
- **#18 e o ticket do rate limit (ASSUMPTION 2 e 5 do #11):** o #11 grava `sign_in_failed` só na recusa por e-mail ou senha errados e `sign_in_succeeded` para toda Conta. A recusa por rate limit, a por suspensão e o `staff_sign_in_succeeded` (A4.13, do #18) ficam com os tickets donos.
- **#13 e #17, o que o handler do #12 mudou para os fluxos de e-mail:** (1) as páginas próprias do Better Auth, de sucesso e de erro, ficaram desligadas, porque não estão na lista da A4.17; um erro dos fluxos de confirmação e de redefinição que caia no redirecionamento padrão do Better Auth chega a um 404, então os dois tickets apontam os erros para uma página do app (ASSUMPTION 3, issuecomment-7165797451). (2) O handler recusa com 403, antes do rate limit, todo pedido marcado `Sec-Fetch-Site: cross-site`; os links do e-mail passam só quando o navegador os abre como página, na aba (ASSUMPTION 1, issuecomment-7166871397). (3) Para o #17: o log de um 500 leva o padrão da rota, nunca o caminho, porque o caminho do link de redefinição traz o token (ASSUMPTION 2, mesmo comentário). Publicado, com aprovação do usuário, como comentário no #13 (issuecomment-7171007566) e no #17 (issuecomment-7171007989).
- **#14, seed do titular, depois do #13:** a confirmação do cadastro sai por um gancho posterior em `/sign-up/email`, só quando o cadastro termina bem, e a resposta volta com o envio ainda pendente (A3.7; ASSUMPTION de issuecomment-7172159354). O seed espera o e-mail falso receber o link antes de abri-lo. O link leva à página inicial (ASSUMPTION 4 de issuecomment-7171401608).
- **#15, adaptadores do servidor (ASSUMPTION 1 do #13):** até o #15, o envio de e-mail da aplicação falha de propósito, e a falha vai para o log como erro. O #15 troca esse envio pela escolha do adaptador pela configuração, e faz a primeira prova do `after()` numa Route Handler (U6).
- **#17, redefinição (ASSUMPTION 2 e 5 do #13):** o prazo de 30 minutos já entrou no #13, num só lugar que a configuração e o texto do e-mail leem; o teste da A3.6 continua no #17. O link de redefinição depende do destino que o pedido manda, e a exigência desse destino fica com o #17.
- **#16 e #23, telas (ASSUMPTION 4 e 5 do #13):** as telas mandam sempre o destino no pedido de redefinição, porque sem ele o link termina numa página desligada do Better Auth (404). O link de confirmação leva à página inicial, e um link vencido ou inválido volta para ela com o código do erro; o #23 pode passar outro destino no cadastro e tratar o erro.
- **#18, bloqueio por conta (ASSUMPTION 1 do #12):** a linha `rate_limited` não traz a conta, porque o rate limit recusa antes de o Better Auth ler o corpo. As tentativas com falha anteriores ao bloqueio já trazem a conta.
- **#15, o que o #14 deixou (PR #38):** o seed só roda com o ambiente local ou de CI e com o banco nesta máquina, e recusa antes de conectar (ASSUMPTION 2, issuecomment-7177005605). Um E2E que use o seed no CI precisa atender à trava. A `BETTER_AUTH_URL` com barra final faz o `/sign-up/email` responder 404 (CR4 + ST4, accept; a validação é da spec B). O script roda sem dependência nova, com os ganchos de resolução do próprio Node, e importa a autenticação direto da configuração, porque o `index` carrega `next/headers` (ASSUMPTION 1, issuecomment-7176209491; ST1).
- **#22, seed da equipe, depois do #14:** os ganchos de resolução saem do arquivo do seed do titular quando o #22 for o segundo consumidor (smells do PR #38, accept). Os valores do titular ficam num módulo único de apoio aos testes (ASSUMPTION 4), e a trava de ambiente e de banco (ASSUMPTION 2) vale também para o seed da equipe.
- **#19, papéis da equipe no registro de segurança:** o #10 fixou os papéis da equipe no domínio de auditoria, e o gravador lê o `user.role` atual no banco para decidir se a Conta é de equipe (finding 5 do PR #33, accept; ASSUMPTION 1 do #10). Quando o #19 criar a matriz de permissões, o gravador passa a ler dela.
- **#16, o que o #15 deixou (PR #39):** a rota `/api/auth` existe desde o #15; antes, só os testes chamavam o handler. O E2E roda contra o servidor de produção numa base própria, `dg_formacao_e2e`, recriada a cada execução (papéis, migrations e seed), com o servidor conectado como `dg_app`. O `pnpm build` exige a configuração, e o CI passa valores fictícios. O E2E serve o último build, mesmo velho, e não esvazia a caixa `.mailbox/` (ASSUMPTION de issuecomment-7200919851). Os IPs fixos nos E2E ficam até o #16 decidir um esquema para o E2E, porque o helper conta por processo e repetiria IPs entre os workers do Playwright (ST4 + SP2, accept). O prompt do #16 não pede listagem de processos, que o classificador nega (A40).
- **#23 e #17, o U6 na redefinição:** o #15 provou o `after()` no servidor de produção só para a confirmação. A redefinição fica com o #23 (A3.12, dono), e o #17 pode partir do E2E do #15.
- **#17, checagem de origem ligada (ASSUMPTION 3 do #16):** desde o #16, `advanced.disableOriginCheck: false` vale em todos os ambientes, inclusive nos testes, onde o padrão do Better Auth a pulava. No Better Auth 1.7.15 instalado, o `/request-password-reset` confere a origem do `redirectTo` do corpo, e o `/reset-password/:token`, a do `callbackURL` (`dist/api/routes/password.mjs:49` e `:96`, lidos pela sessão acompanhada em 26/11). Os testes do #17 no seam 1 passam a ver a recusa de um destino de outro domínio.
- **#23 e #24, o que o #16 deixou (PR #41):** as telas seguem View + ViewModel em `src/ui/auth/`, com o hook compartilhado `useAuthForm`, que esconde o erro e o sucesso anteriores enquanto um pedido está pendente (ASSUMPTION 15). O texto da tela sai do código da resposta, e só o pedido que não chegou ao servidor mostra o texto de conexão (ASSUMPTION 14). O retorno passa por `returnPath`, mais estrito que a A2.9a (ASSUMPTION 1). O E2E entra uma vez com o titular do seed e reaproveita o estado; cada teste tem um /64 IPv6 próprio da faixa da RFC 3849 (ASSUMPTION 10); três servidores de produção do mesmo build rodam nas portas 3100 a 3102; e o `e2e/support/hold.ts` segura uma requisição até o teste soltá-la. A página de erro cobre só a área privada (ASSUMPTION 16). Sem "Lembrar de mim", a sessão acaba em 24 h sem renovação (SP3, ASSUMPTION 6), o que alimenta o estado de sessão expirada do #23.
- **Segunda página privada (CR7 do #16, accept):** o layout da área privada lê a sessão pelo HTTP uma vez por carga da área, e não a cada navegação pelo cliente. O ticket que criar a segunda página do grupo `(app)` revê essa leitura (PROPOSTA issuecomment-7204952163). Pelos títulos, nenhum ticket aberto da spec A cria outra página privada de titular; o prompt do #24 confere onde ficam as telas da equipe.
- **#18, o que o #17 deixou (PR #42):** depois que o Better Auth cria a sessão, o gancho `afterSignIn` lê de novo a conta de login e confere a senha contra o hash atual. Se a senha não abre mais a conta, ele apaga a sessão e grava `sign_in_failed` com `invalid_credentials` (fix do CR1, issuecomment-7225181689). O #18 decide se essa recusa conta para o bloqueio por conta. O teste da NF-2 conta 9 consultas por login. A conclusão da redefinição roda `afterPasswordReset` no `onPasswordReset`, depois do commit, e é o ponto natural para zerar o contador da A2.17. O helper `src/test/db/write-gate.ts` reproduz corridas com uma trava consultiva no Postgres, o que serve à A2.18.
- **#23 e #20, o que o #17 deixou (PR #42):** um link vencido ou já usado leva a `/redefinir-senha?error=INVALID_TOKEN`. O pedido sem destino recebe 400, e qualquer página do app vale como destino (ASSUMPTION 2; CR5, accept): a página "Redefinir senha" nasce no #23, que pode fixar o destino. O convite (A4.15, #20) usa a mesma rota.
- **#23, sessão expirada sem "Lembrar de mim" (S23):** a regra das 24 h sem renovação está na `CONFIG.md` desde o PR #43, mas o teste citado lê a sessão 23 h depois do login e só confere que o prazo continua em 24 h; nenhum teste vê a sessão recusada depois das 24 h. O #23, dono do estado de sessão expirada, pode fechar essa prova.
- **#19 a #25, o que o #18 deixou (PR #44):** `src/test/staff.ts` tem o `staffUser(role, { password })`, que cria uma conta por papel de equipe pelo cadastro e dá o papel pelo adaptador do Better Auth, sem sessão (ASSUMPTION 8). `src/test/sign-up.ts` tem o `signUp(email, password)`, o pedido de cadastro único dos testes. O plugin `signInLockout` fica na lista logo antes do `nextCookies()`, a NF-2 conta 11 consultas por login, e o login de equipe grava `staff_sign_in_succeeded`. A `CONFIG.md` só recebe esses fatos na próxima sincronia (PROPOSTA issuecomment-7243503417). Para o #21: a redefinição da equipe ainda aceita de 8 a 11 caracteres (CR9, accept), e a tela de login já mostra o texto do `STAFF_PASSWORD_TOO_SHORT`, que manda a pessoa a "Esqueci minha senha" (ASSUMPTION de issuecomment-7243942993); o link e a tela ficam com o #23 e o #21. Para o #25: a resposta do bloqueio por conta não traz o cabeçalho de espera do rate limit, por isso não grava `rate_limited`.
- **#20, #24 e seguintes, o que o #19 deixou (PR #45):** o convite grava os dois papéis sem espaço (`instructor,admin`), porque o plugin `admin` separa o campo por vírgula sem tirar espaços e confere cada papel sozinho; a união fica na função de permissão do projeto (U4, ressalvas 1 e 2). O portão de sessão tem uma terceira resposta, `reauth`, para a sessão de equipe com mais de 12 h, e o portão de equipe recebe a rota e, se for o caso, a permissão pedida (PROPOSTA issuecomment-7247380763). Todo login que dá certo encerra a sessão que o pedido trazia, e a NF-2 conta 11 consultas sem cookie e 13 com o cookie de uma sessão viva (ASSUMPTION issuecomment-7248035963). O backoffice fica no grupo `(restricted)` e na lista da borda, e o shell dele não nomeia nada de equipe. Para o #24: a interface do reauth de uma ação (ASSUMPTION issuecomment-7248036172, item 2) e a parte da A4.9 vista no E2E.
- **#21, #22, #25 e seguintes, o que o #20 deixou (PR #47):** a escrita do convite e o envio do link são duas funções do módulo de autenticação; a ação chama as duas, nessa ordem, e o seed do #22 chama só a escrita. O link do convite sai de uma chamada direta de `auth.api`, fora de uma requisição, e pega a origem só da `BETTER_AUTH_URL`: sem ela, sai sem a origem (CR do finding 1). O bootstrap é um comando do pnpm com opções de e-mail e nome, que confere a configuração antes das opções, e os testes têm um helper que o roda como o responsável técnico. A trava da linha não segura uma leitura que confere que a linha ainda não existe: duas transações leem "não há" e gravam as duas; o bootstrap passou a usar uma trava consultiva (finding 2; ASSUMPTION issuecomment-7262749503). Nada disso está nas skills ainda: PROPOSTA issuecomment-7262020359 (`auth-identity`) e issuecomment-7262750034 (`data-layer` e `auth-identity`).
- **#22 e #24, o que o #21 deixou (PR #50):** o aceite vai no corpo da mesma requisição da redefinição, nos campos `adultDeclaration` e `acceptance`, como no cadastro (ASSUMPTION 1, issuecomment-7280830173). Ele só é pedido à conta sem linha de consentimento de um dos três documentos do cadastro (item 2 de issuecomment-7281617750). A senha curta de conta de equipe recebe 400 `PASSWORD_TOO_SHORT_FOR_STAFF`. A tela "Redefinir senha" do #24 lê o que o link pede por `resetLinkRequirements(token)`, sem sessão, e a tabela de textos das telas precisa do texto desse código e das recusas do aceite "para definir a senha" (PR #50, "Para o #24"). O seed do #22 conclui cada conta de equipe com o mesmo corpo. Nas skills, só depois da R0.8d: PROPOSTA issuecomment-7280830706 e issuecomment-7281618302.

## Levar à spec B e à R1

- **Dados sensíveis no log, auxiliar de teste (P1 da retro da A, comentário `RETRO:` da #3, issuecomment-7413790588):** um auxiliar captura o console nas suítes de banco e falha ao achar e-mail, IP ou token. Entra na spec B junto do logger com lista fechada de chaves, como critério com teste primeiro, por decisão do usuário em 04/12: é código de teste, mexe nas cerca de 40 suítes e pode dar falso positivo. A categoria se repetiu em 5 tickets da spec A (#8, #10, #11, #12 e #24).
- **Bloqueio por conta, enumeração (D1 da retro da A, comentário `RETRO:` da #3 (issuecomment-7413790588)):** critério anterior ao primeiro deploy de produção, porque o cadastro já nasce fechado em produção (A2.20). A conta bloqueada responde como senha errada, sem verificar a senha, com o mesmo status, o mesmo texto e o mesmo tempo de uma verificação, e o titular recebe um aviso por e-mail. O F3 da spec B resolve o conflito com a NF-7. A corrida das tentativas simultâneas fica registrada como limite aceito (NIST SP 800-63B-4, 3.2.2: teto de 100 falhas consecutivas; o rate limit por IP limita cada rajada).

Saiu da análise de registros, auditoria e cotas gratuitas que a sessão acompanhada fez a pedido do usuário (entrada da S3). Os itens da spec A já estão na #3.

- **Backup incremental das tabelas de registro** (`security_events`, `audit_log` e `analytics_events`): o dump noturno exclui os dados delas, um passo exporta só as linhas do dia anterior, e um dump completo roda uma vez por semana. Motivo: o `pg_dump` passa pelo pooler sem compressão, e 100 MB de dados custam cerca de 3 GB dos 5 GB de egress do mês. Decisão do usuário pendente.
- **Relatório de capacidade:** acompanhar a média diária do tamanho do banco no ciclo, que é o que a cota de 500 MB mede (a restrição de uso justo dura até a virada do ciclo); o tamanho de cada tabela contra um orçamento; o egress estimado pelo volume sem compressão; e, no Axiom, a cota de consulta (10 GB-horas por mês) e o número de campos (256 por dataset), no lugar da ingestão.
- **B1, conferências do usuário:** uma regra de rate limit do firewall da Vercel no login (no Hobby, 1 regra, por IP, com janela de 10 s a 10 min), mais folgada que a do Better Auth; se a regra aceita prefixo de caminho; se requisições bloqueadas contam na cota; spike protection e limite por DSN no plano Developer do Sentry; Standard Protection ligada; parte 1 do script de papéis em staging e produção.
- **Sentry:** nenhum resultado esperado vira erro (4xx, validação, rate limit, falha de login); filtros de entrada; `allowUrls` só com o domínio; o adaptador do aviso de transbordo do registro de segurança (B4).
- **Axiom:** logger com lista fechada de chaves; um dataset para logs e outro para traces, com o campo `env`; poucos monitores, a cada 5 min ou mais.
- **B3:** parte 2 do script de papéis depois das migrations; conferir se o pooler do Supabase aceita os papéis próprios.
- **Restauração (9.12.9 e 9.12.11):** o diário das migrations fica no schema `app` e entra no dump. Rodar a primeira migration antes do `pg_restore` pode colidir com ele; o ensaio de restauração confere.
- **Job diário:** a limpeza própria das linhas vencidas do rate limit (A2.21) e a do registro de segurança. Desde o #25 (PR #55), as três funções existem, idempotentes, e devolvem quantas linhas apagaram: `deleteUsersWithoutHolderProfile` (A2.14), `deleteExpiredRateLimitRows` (A2.21) e `purgeSecurityEvents` (A5.7). Nada as chama ainda. Elas começam sem o portão de sessão, porque só o job as chama (achado 7, accept; PROPOSTA issuecomment-7326740849): a spec B autentica o job e não expõe as funções por nenhuma rota sem essa autenticação. O heartbeat do job mostra uma falha da limpeza, como a de mais de 65 mil Contas num `inArray` (achado 2, accept). A Better Auth também poda o rate limit, mas só quando há tráfego (U12).
- **TLS do banco em staging e produção:** a validação do #6 aceita `sslmode` com `require`, `verify-ca` ou `verify-full` (ASSUMPTION do #6). O Supabase recomenda `verify-full` com a CA do projeto (docs "Postgres SSL Enforcement"). No postgres.js 3.4.9, que o #7 instalou, o código da conexão liga `rejectUnauthorized = false` para `require`, `allow` e `prefer`: a conexão é cifrada, mas aceita qualquer certificado. `verify-ca` e `verify-full` usam a verificação padrão do Node (cadeia e nome do host) contra as CAs do sistema, e a CA do Supabase não está nelas: o driver precisa receber a CA do projeto. Decidir na spec B: a validação recusa `require` em staging e produção, e a CA entra como configuração.
- **Variáveis dos scripts de banco:** ficaram fora do inventário de variáveis do #6 (ASSUMPTION do #7). A spec B decide onde inventariá-las.
- **TEMP no papel da aplicação:** o `dg_app` ainda cria tabelas temporárias, pelo direito `TEMPORARY` que o Postgres dá a PUBLIC em todo banco (ASSUMPTION do #7, que o usuário confirma no PR #29). No Supabase, revogar mexe no PUBLIC de um banco que os papéis do próprio Supabase usam. Decidir junto da parte 1 do script de papéis em staging e produção.
- **Parâmetros de consulta nos logs:** a coleta da spec B (Sentry e Axiom) ganha a limpeza dos parâmetros de consulta como regra, porque o erro do Drizzle os traz na mensagem (proposta 3 do NEEDS-DECISION do #8; ver "Levar aos tickets seguintes da spec A").
- **URL base do Better Auth em staging e produção (finding 9 do PR #37, accept):** hoje só os testes definem `BETTER_AUTH_URL`. Sem `baseURL` nem a variável, o Better Auth monta a URL base pela requisição, e um cabeçalho de host forjado pode fazer o link de redefinição apontar para outro domínio. A documentação diz para não depender da inferência; para vários domínios, como os previews da Vercel, há a lista `allowedHosts`, e o `fallback` pode esconder um proxy mal configurado (docs "Options" e "Dynamic Base URL" do Better Auth; advisory GHSA-569q-mpph-wgww, corrigido na 1.4.2). Proposta: a validação de ambiente do #6 exige a URL base em staging e produção, sem `fallback`, e a spec B decide os previews. Vem antes de qualquer ambiente hospedado mandar esses e-mails. Aprovado pelo usuário em 25/11 como critério da spec B. O #14 achou mais três pontos (CR4 + ST4 do PR #38, accept): com barra final, o `/sign-up/email` responde 404; o código define a variável com `||=`; e ela não está no `.env.example`. A validação da spec B normaliza ou recusa a barra final. O #20 (PR #47) adiantou parte disto: a variável entrou na configuração validada e no inventário, obrigatória e em https em staging e produção, e só a origem em qualquer ambiente, sem caminho; local e CI aceitam a variável ausente (ASSUMPTION issuecomment-7262749746, item 1). Falta à spec B: os previews da Vercel (`allowedHosts`), a barra final contra a regra "sem caminho", e a variável posta nos provedores antes do primeiro deploy.
- **Segredo do Better Auth (CR4 + ST1 + SP1 do PR #39, accept):** `BETTER_AUTH_SECRET` e `BETTER_AUTH_URL` estão fora do esquema e do inventário de variáveis, um desvio do item 8 do ADR-009. Sem o segredo, o servidor sobe e as rotas de auth falham; o E2E gera um segredo por execução. Proposta: o critério da URL base, já aprovado, passa a cobrir também o segredo, e a validação exige os dois em staging e produção antes de qualquer ambiente hospedado. Aprovado pelo usuário em 26/11 como critério da spec B.
- **Envio real pelo Resend (CR3 e CR6 do PR #39, accept):** o `fetch` do adaptador não tem prazo, e o corpo da resposta não é lido nem cancelado. Os dois vão com o envio real (B4); o prazo depende do limite da função na Vercel.
- **Renovate ou Dependabot:** os requisitos citam o Dependabot na RNF-SEG-13 e o Renovate na tabela de riscos (falha de segurança no Better Auth). A ASSUMPTION 1 do #8 fixa o Better Auth na 1.7.15 e conta com o Renovate. Nenhum dos dois está configurado. A spec B escolhe um e corrige o outro lado.
- **F3 da spec B:** o prompt leva a categoria "capacidade e cotas" (A18).
- **R1:** o `search_misses` repete o padrão do registro de segurança (visitante anônimo, termo aleatório). A spec da R1 traz tamanho máximo do termo e teto de termos por dia.
- **R1, parte visual (decidido pelo usuário em 26/11):** o visual entra todo na R1, e as telas do R0 ficam com o estilo padrão do create-next-app. Duas lacunas, que **precisam de uma avaliação maior com o usuário quando chegar a hora da R1**, antes da R1.1:
  - o escopo da R1 (seção 10.4) cita home, catálogo, curso e institucionais, mas não as telas de autenticação do R0 (cadastro, login e conta do #16, senha e confirmação do #23, equipe do #24), que o protótipo tem em `login.html`, `cadastro.html` e `perfil.png`;
  - os requisitos citam `docs/DESIGN.md` (RNF-UX-05 e seção 9), mas o arquivo só existe no protótipo (`F:\Projetos\Frontend\ibav-sorocaba\ibav-sorocaba\docs\DESIGN.md`), não no projeto.
- **Segredo do Better Auth fora da checagem da configuração (S25):** nenhum código do projeto lê o `BETTER_AUTH_SECRET`; só o `playwright.config.ts:82` o passa ao servidor do E2E, e o `ci.yml` não o define. O `pnpm build` local loga 4 vezes `BetterAuthError: You are using the default secret`. Em produção, o Better Auth 1.7.15 recusa o segredo padrão com erro (`dist/context/create-context.mjs:42`), então a falha é fechada, mas só aparece na primeira requisição. A spec B põe a variável na checagem da configuração e na lista de segredos da Vercel.
- **"Não encontrado" decidido pela requisição (S25, A4.7):** com Cache Components, todo 404 de página da seção 4 decidido pela sessão ou pela posse (curso em rascunho, perfil de outra conta, curso de outro instrutor no backoffice) responde 200 com a página de não encontrado e o noindex. O teste segue o do #19: compara com um endereço inexistente e confere que nada do recurso aparece na resposta bruta, com o shell e o payload RSC. Route Handlers e Server Actions mantêm o status e o resultado da seção 4. Desde 01/12, vale também para o 403 de página decidido pelo papel (achado 24 do #24, decisão do usuário).
- **Página de não encontrado em pt-BR (RF-INS-07):** hoje o "não encontrado" é o padrão do Next, em inglês ("404: This page could not be found."). Ela entra com a camada visual da R1, por decisão do usuário em 29/11; o E2E do #19 compara com o endereço inexistente e continua valendo.
- **Navegação do backoffice (#24, item 4 de issuecomment-7314105390):** a tela do convite só abre pelo endereço, e a página inicial do backoffice tem só o título e "Sair". A navegação do backoffice entra com o design system da R1.
- **Carga por CSV e template de conteúdo (sessão acompanhada de 09/12/2026):** a equipe de conteúdo já preenche o modelo, que está nesta pasta. Desde 15/12/2026 vale a versão 1, `conteudo/dg-formacao-template-conteudo-v1.xlsx`. Ela acrescenta a coluna "Acesso" ("Livre" ou "Só com liberação"), a última da aba Cursos, e a sigla da equipe no código do curso (CAS01). Quem já preenche a versão 0 pode continuar nela: sem a coluna, o curso entra como livre. A versão 2, `conteudo/dg-formacao-template-conteudo-v2.xlsx`, do mesmo dia, só muda orientações: as colunas são as da versão 1, e quem preenche a 1 também continua nela. A spec da R1 parte das abas do modelo para definir a carga e decide:
  - **Publicação dos cursos importados:** a R1 traz o catálogo, que só mostra cursos publicados, e o importador, que cria rascunhos (RF-ADM-08); a aprovação, os autores e o envio de capas e PDFs estão na R4 (seção 10.4). Ou a R1 usa cursos fictícios e os reais são publicados na R4 (preferência da sessão acompanhada), ou a R1 antecipa uma aprovação mínima, os autores e as capas.
  - **Dois textos sem coluna no modelo v3 (seção 9.5):** a chamada da seção "Sobre o curso" (RF-CUR-03) e o texto "Sobre esta aula" do protótipo, porque `lessons` só tem `summary`, usado no resumo curto do currículo (RF-CUR-04).
  - **Duração:** o template pede minutos inteiros, e o modelo guarda `videos.duration_seconds`.
  - **Arquivos:** o template traz só o nome do arquivo; o importador ou o envio da R4 liga o nome ao arquivo.
  - **Linhas de exemplo:** têm o código `EX` e o autor com "(exemplo)" no nome; o importador as ignora, junto da coluna Situação.
  - **Listas provisórias:** categorias (DP-19), idades (DP-06) e públicos do perfil infantil (DP-03).

## Levar à R5

- **Hobby ou Pro no lançamento (F3 da spec B, S40):** ao exceder um limite, a Vercel pode pausar o time Hobby inteiro, com `503 DEPLOYMENT_PAUSED` em todos os deploys e sem volta automática; a saída documentada é transferir os projetos para um time Pro (#59: B5.1, Segurança e Notas; fontes [F43] e [F44] de 05/12/2026). Isso muda o risco aceito na DP-25. Decidir no plano de lançamento, junto dos runbooks de upgrade da RNF-CAP-06: manter o Hobby com o risco escrito, ou ir para o Pro no lançamento.
- **Visual dos e-mails (decisão do usuário, 15/12/2026), para uma issue no milestone "Antes do lançamento":** os quatro e-mails do R0 (confirmação, redefinição de senha, convite e aviso de bloqueio) são texto puro, e a interface `mailer` só aceita assunto e texto. O candidato é um modelo HTML único, com a marca, as cores do TOKENS.md e um botão, sem imagem nem script de terceiros, e com a versão em texto mantida. Vem depois da #83 (e-mail real) e da C1 (tokens), e vale também para os e-mails que as próximas fatias criarem. Issue: #137 (`needs-triage`).

## Atritos do harness

Candidatos à retro, cada um com o ponteiro da evidência. Ficam aqui até a retro de alguma spec decidir.

Retro da spec A (S36, 04/12): as decisões estão no comentário `RETRO:` da #3 (issuecomment-7413790588). Um atrito aprovado muda de estado aqui quando o commit do harness sair. Adiados: A62, A30 + A31 e A84 (N2). Rejeitados: o Opus como padrão (A20, só o A27 aprovado) e o A16. O A58 foi descartado, e o A39, o A44, o A63, o A68 e o A71 ficam em observação.

| # | Atrito | Evidência | Estado |
| --- | --- | --- | --- |
| A1 | O `ci.yml` do template não declara `permissions` e fixa as actions por tag. Isso conflita com a RNF-SEG-13 e é boa prática para qualquer projeto | `templates/project/.github/workflows/ci.yml` | Parcial: `permissions: contents: read` entrou no template (ac5a083). Fixar por SHA vira ticket do R0, junto com o Dependabot |
| A2 | O `.claude/settings.json` do projeto só carrega no início da sessão. Na primeira sessão de um projeto novo, os plugins do usuário (inclusive o SessionStart do superpowers) ficam ligados e os hooks ficam desligados até reiniciar. O playbook não fala disso | `docs/playbook.md:7-8`; relatório da S0, passo 9 | Confirmado: a S0 parou no passo 9 e virou duas sessões (S0 e S0b). Depois do reinício, os plugins e hooks carregaram como esperado (transcrição da S0b) |
| A3 | O playbook não tem uma fase de bootstrap. O que o piloto fez existe só no histórico do git e na memória | `docs/playbook.md` (seções "Antes de começar" e "Fases"); na S0, `vitest.config.mts` e o bloco `# playwright` do `.gitignore`, copiados do piloto | Aberto, 2 ocorrências. Copiar do piloto trouxe o `vite-tsconfig-paths`, que o Vite 8 dispensa, e um `*.tsbuildinfo` duplicado. O passo do `partialPrefetching` também era desnecessário, porque o create-next-app 16.4 já gera essa opção. Candidato: o template passa a trazer `vitest.config.mts`, `playwright.config.ts`, os testes de fumaça e as linhas do Playwright no `gitignore.append`, e o playbook ganha uma seção de bootstrap |
| A4 | O playbook manda conferir os plugins no `/plugin`, que não existe na extensão do VS Code. A lista de skills da sessão serve como prova: nenhuma skill de plugin desligado aparece nela | `docs/playbook.md:8`; relatório da S0b, passo 1 | Aberto. Candidato: o playbook confere os plugins pela lista de skills da própria sessão, o que funciona em qualquer interface |
| A5 | A regra "never edit `.env*` or lockfiles" do `CLAUDE.md` do template fez a S0b tratar o `pnpm remove` como conflito. No R0, cada ticket que instala dependência esbarraria nela, e um lockfile fora do commit quebra o `pnpm install --frozen-lockfile` do CI | `templates/project/CLAUDE.md:21`; relatório da S0b | Corrigido no template: lockfile muda só por `pnpm add` e `pnpm remove`, nunca à mão, como o `protect-paths` já dizia. O projeto recebe a mesma linha no PR da S1 |
| A6 | O `setup-matt-pocock-skills` não criou os labels de triagem `needs-triage`, `needs-info`, `ready-for-agent` e `ready-for-human`. A S0b criou os quatro à mão | relatório da S0b, passo 5 | Aberto, 1 ocorrência. Candidato: o playbook lista os quatro no `gh label create` |
| A8 | O `RBAC.md` da skill `next-architecture` manda buscar a regra 404 × 403 "na ADR do projeto". Pelo critério do harness, só decisão difícil de reverter vira ADR, e a S1 pôs essa regra na seção 4 dos requisitos | `templates/project/.claude/skills/next-architecture/RBAC.md`; relatório da S1 | Aberto. Mitigado no R0: a spec cita a seção 4 nos critérios de autorização. Candidato: o `RBAC.md` aponta para "a decisão do projeto (ADR ou requisitos)" |
| A9 | O formato de abertura termina com "rode /relatorio-sessao", mas a skill tem `disable-model-invocation` e só o usuário consegue rodá-la | `docs/pilots/dg-formacao/prompt-sessao-acompanhada.md`; relatório da S1 | Corrigido no formato: o prompt pede para a sessão avisar o usuário |
| A10 | A skill `relatorio-sessao` do projeto manda preencher a cota "com /quota", mas o valor certo vem do `/usage`, como o playbook diz | `.claude/skills/relatorio-sessao` do projeto; relatório da S1 | Corrigido no projeto pelo PR #35 (S15): a skill lê a cota do `/usage`, e `grep -n "/quota"` não acha mais nada. Eram 3 ocorrências (S1, S13, S14). A skill é do projeto, não do template |
| A7 | A skill `anthropic-skills:supabase`, sincronizada do claude.ai, aparece nas sessões do projeto, embora o template desligue o plugin `supabase@synced`. A descrição dela pede uso em "ANY task involving Supabase", o que concorre com a `data-layer` no R0 | transcrição da S0b (lista de skills); relatório da S3, passo 1 | Resolvido na S3: `supabase`, `supabase-postgres-best-practices` e o `to-spec` avulso ficaram fora da lista, com o `skillOverrides` dividido entre o `settings.json` e o `settings.local.json`. Os dois arquivos se somam. Candidato: o template desliga as duas no `settings.json`, onde já desliga o `to-spec` avulso |
| A11 | A `to-spec` do Matt manda aplicar `ready-for-agent` ao publicar, mas o playbook só aplica o label no G2. A regra do projeto venceu | relatório da S2 | Aberto, 1 ocorrência. Candidato: o playbook avisa, no F2, que o label do `to-spec` fica para o G2 |
| A12 | O playbook não tem um passo para as correções de requisitos e de skills que aparecem no F3. O `protect-paths` bloqueia `.claude/**` nas branches `feat/*`, então um ticket não consegue corrigir a skill que o implementer pré-carrega | relatório da S2; #3, seção "Desvios dos requisitos" | Confirmado na S4: o PR `docs/` (#4) passou com o CI verde. Sem receita no playbook, a sessão improvisou a branch: o `git checkout -b … origin/main` deixou o upstream em `origin/main`, e o `push -u` corrigiu. O relatório também não achou uma fase do playbook para citar. Candidato: o playbook ganha esse passo, com a mesma receita de branch da `/ship-ticket` (`git switch main`, `git pull --ff-only`, `git switch -c`) |
| A13 | `.env.example`: o `CLAUDE.md` do template proíbe editar `.env*`, o `protect-paths` libera e pede para editar o `.env.example`, e o `.env*` do `.gitignore` gerado pelo create-next-app ignora o `.env.example` | `templates/project/CLAUDE.md:21`; `templates/project/.claude/hooks/protect-paths.mjs:12-13`; `.gitignore:34` do projeto; lacuna 9 da #3 | Corrigido no template (917c7f1): o hook libera só o `.env.example`, o `CLAUDE.md` abre a exceção e o `gitignore.append` traz `!.env.example`. O projeto recebe as mesmas linhas no PR da R0.1d |
| A14 | A skill `auth-identity` afirmava como fato coisas que a spec teve de desfazer: o `after()` no callback de e-mail e o convite pelo plugin admin. A linha do U7 (`SKILL.md:53`) levava a supor que o gancho `after` grava na mesma transação da conta | `auth-identity/SKILL.md:53` e `STAFF.md` do projeto; lacunas 1 e 2 da #3 | Corrigido na spec; a skill muda no PR da R0.1d. Para a retro: rever como as skills de projeto separam o que é fato conferido do que é suposição. Na S11, o comportamento confirmado do U7 e do U10 saiu da seção "Unverified" sem ficar escrito em outro trecho da skill. Ele voltou como fato na continuação da S11 (`22861ee`, na `CONFIG.md`), antes do merge do PR #31. Candidato para a retro: o que se confirma muda de lugar, não some. Na S20 (R0.5d), um script descartável conferiu os trechos de código da `CONFIG.md` contra `src/data/auth/`: na versão do `main`, 18 de 44 linhas não existiam no código; na do PR #40, nenhuma de 143, e os 35 títulos de teste citados existem. O `.prettierignore` exclui `.claude/`, e nada no CI confere os trechos. Na S21 (#16), um ticket depois da sincronia, o review de Standards achou a `CONFIG.md` atrás do `auth.ts` de novo, em dois pontos (`minPasswordLength` e `disableOriginCheck`; ST2 do PR #41, accept), e o #16 deixou mais três propostas para a skill (issuecomment-7204585820 e issuecomment-7204952163). Na S23 (R0.6d), o prompt pediu um script "como o da S20", que ficou no scratchpad daquela sessão e não existe mais. A sessão escreveu outro (15 trechos, 0 faltando, 15 mutações pegas; 1 trecho faltando na versão do `main`). É o segundo script descartável para a mesma checagem, o que reforça o candidato: um script versionado que confira os trechos das skills contra o código Na S22 (#17), segundo ticket seguido: mais duas `PROPOSTA:` para a `CONFIG.md`, com 6 e 4 itens (issuecomment-7224433312 e issuecomment-7225182179). Na S26 (R0.7d), terceiro verificador descartável, de novo no scratchpad: 6 de 6 trechos da `CONFIG.md`, 7 mutações pegas, e a versão do `main` falha no bloco da configuração. A `STAFF.md`, que mais mudou, não tem blocos de código, e o verificador não confere as frases dela. No #20 (S27), um ticket depois da R0.7d, mais duas `PROPOSTA:` para as skills (issuecomment-7262020359 e issuecomment-7262750034), agora também para a `data-layer` |
| A15 | O passo 1 do prompt da S3 esperava o `mattpocock-skills:to-spec` na lista de skills do modelo. Uma skill com `disable-model-invocation: true` não aparece nessa lista; só o menu `/` do usuário ou o manifesto do plugin confirmam que ela existe | relatório da S3; prompt da S3, passo 1 | Corrigido nos prompts da sessão acompanhada: a lista do modelo serve só para as skills que o modelo invoca. Liga com o A4 |
| A16 | O corpo da spec A tem cerca de 92 mil caracteres. Cada leitura da issue inteira pesa no contexto, inclusive no F5 | relatório da S3 | 3 ocorrências. Na S4, o corpo tinha 93.226 caracteres, e a sessão precisou de dois scripts próprios para extrair a seção e os critérios citados. Na S5, a maior carga na conta de "cabe na janela" foi o passo 1 do implementer, que lia a #3 com os comentários (cerca de 121 mil caracteres) em cada ticket. Corrigido no template (00666f5): o implementer lê o ticket e só abre o corpo da spec quando o ticket deixa uma dúvida, e o F5 do playbook pede tickets autocontidos. O projeto recebeu a linha no PR #26 (S6). Na S7, pela transcrição dos subagentes, as duas execuções do implementer do #5 não abriram a #3. Ainda candidato para a retro da A: um orçamento de tamanho para a spec |
| A17 | O `format.mjs` roda `prettier --write` em cada arquivo editado, e o prettier realinha as tabelas Markdown. A edição seguinte de uma linha de tabela não casa mais com o texto lido; a S3 contornou com um script Node que casa pelo começo da linha | `templates/project/.claude/hooks/format.mjs:13`; relatório da S3 | Aberto. Na S4, as edições por script Node passaram por fora do `format.mjs` e do `protect-paths`, cujo matcher é `Edit|Write|NotebookEdit`; o `prettier --check` passou. Esse contorno contradiz o gotcha de edição do `CLAUDE.md` do template e escapa das travas. Na S6, a sessão trocou uma linha de `.claude/agents/` por script para fugir do hook, que nem age em `.claude/` (a pasta está no `.prettierignore`): o hábito do contorno se espalha. Candidato mais barato: depois de editar uma tabela, reler só as linhas dela antes da edição seguinte, sem script |
| A18 | O prompt F3 do playbook não pede capacidade e cotas: o que cresce sem limite, quem controla o volume e qual cota ele consome. O F3 da spec A não viu o registro de segurança como amplificador de ataque; a pergunta veio do usuário | `docs/playbook.md:35-42`; entrada da S3 | Aberto, 1 ocorrência. O prompt F3 da spec B leva a categoria. Candidato para a retro da A: entrar no prompt F3 do playbook |
| A19 | O script Node do contorno do A17 quebrou duas vezes no heredoc do Bash: `unexpected EOF` e escapes perdidos no template literal, por causa de crases e aspas. A S4 passou a gravar o `.mjs` com a ferramenta Write | relatório da S4 (`patch-req.mjs` e `crit.mjs` no scratchpad da sessão) | Aberto, 2 ocorrências. Em 21/11, a sessão acompanhada viu o mesmo `unexpected EOF` num heredoc com aspas, fora do contorno do A17, e também resolveu com o Write. O problema vale para qualquer script longo passado por heredoc, não só para o A17. Terceira ocorrência na S17 (#13): o heredoc quebrou no parse ao escrever o corpo do PR em português, e a sessão usou o Write. Quarta na S18 (#14), de novo no corpo do PR (``unexpected EOF while looking for matching `''``). Corrigido no template (`d24c4d8`), com aprovação do usuário em 26/11: o `CLAUDE.md` ganhou um gotcha de uma linha (texto longo vai para um arquivo pelo Write, e o comando recebe o arquivo). O projeto recebe a linha na R0.5d. Na S19 (#15), sem quebra: o corpo do PR saiu pelo Write, mas a sessão passou um `node -e` longo na linha do Bash, contra a regra que o projeto ainda não recebeu. Na S20, a regra chegou ao projeto no PR #40, e a sessão rodou logo depois três `node -e` longos na linha do Bash, sem quebra (A44) |
| A20 | O critério do `model:opus` no G4 ("autenticação") marca quase tudo numa spec de autenticação: a proposta do F5 tinha 14 de 19 tickets com Opus; depois do G4, 13 de 21 | proposta da S5; labels dos #5 a #25 | Aberto. A medir: as escaladas dos 8 tickets em Sonnet. No #5, a escalada era devida e não aconteceu (A26), então a medida começa no #6. Candidato para a retro da A: separar o ticket que toca credencial, sessão, transação ou SQL do que só usa um fluxo já testado. Custo medido: na S9 e na S10, cada ticket em Opus custou 8 a 9 pontos da semana, contra 1 a 2 em Sonnet (S7 e S8). Em 24/11, a sessão acompanhada propôs passar o #16 e o #24 (telas sobre fluxos que outros tickets testam) para Sonnet. O usuário manteve o Opus, para uma saída mais robusta e elaborada nas telas. Medida até o #13: dos 4 tickets em Sonnet (#5, #6, #10 e #13), 3 tiveram bug de correção no review. O #10 e o #13 escalaram só o fix, e o #5 devia ter escalado. Com o #14 (S18, CR1), são 4 de 5, e o fix escalou de novo; o ticket custou 5 pontos da semana, com a sessão acompanhada. Com o #15 (S19, CR1), são 5 de 6, e o fix escalou de novo; o ticket custou 6 pontos da semana, com a sessão acompanhada. No #15, o implementer em Sonnet usou 312.915 tokens (cerca de 23 min), e o fix em Opus, 142.154 (cerca de 11 min). Com o #16 (S21), o primeiro ticket de tela, em Opus como o usuário manteve: o review achou 4 bugs de correção (CR1 + SP1, um teste que passava com o e-mail não confirmado; CR2, a área privada sem página de erro; CR6, falha do servidor mostrada como problema de conexão; CR15 e o item 27, a segunda resposta igual sem anúncio), e o fix corrigiu 9 linhas. O ticket custou 10 pontos da semana, com a sessão acompanhada, contra 5 a 6 dos tickets em Sonnet com fix em Opus, e cerca de 82 pontos da janela de 5 h. O bug de correção aparece nos dois modelos, e quem o pega é o review. No #17 (S22, Opus), 1 bug de correção (CR1: um login com a senha antiga que corria junto com a redefinição mantinha a sessão), que só um teste com trava no Postgres reproduz. O ticket custou 11 pontos da semana e 74 da janela de 5 h. No #20 (S27, Opus), 2 bugs de correção, achados pelo review: o link do convite sem a origem do app quando falta a `BETTER_AUTH_URL`, e dois bootstraps ao mesmo tempo, que criavam dois admins |
| A21 | Antes do primeiro código, o implementer lê cerca de 91 mil caracteres de regras, skills, ADRs e glossário, inclusive a skill `seo` pré-carregada num ticket de autenticação | `templates/project/.claude/agents/implementer.md:5-9` e o passo 1; proposta revisada da S5 | Aberto, 1 ocorrência. Candidato para a retro da A: pré-carregar só as skills que o ticket toca. O lado inverso apareceu na S22 (#17): o `implementer.md` do projeto pré-carrega `data-layer`, `next-architecture`, `react-state` e `seo`, mas não a `auth-identity`, que todos os tickets restantes da spec A tocam. A sessão passou a leitura pelo prompt |
| A22 | O `format.mjs` rodava o prettier em qualquer arquivo editado, inclusive no scratchpad, fora do projeto. Duas substituições por script falharam sem aviso na S5 | relatório da S5; `templates/project/.claude/hooks/format.mjs` | Corrigido no template (ea8b7d8), com teste novo: o hook só formata arquivo dentro da raiz do projeto. O projeto recebeu o hook no PR #26 (S6), com smoke test dentro e fora da raiz. O teste do A22 falhou no runner Windows do CI do harness de 21/11 a 24/11, em 6 pushes (A35): o `TEMP` do runner usa nome curto 8.3 (`RUNNER~1`), o git devolve o nome longo, e o hook tomava o arquivo por um de fora. Corrigido no template (`ed22825`), com teste de junction: o hook compara os caminhos reais. O caminho do projeto não tem nome curto, e o smoke test da S6 passou; o hook novo vai na próxima sincronia de hooks, feita pelo usuário (A25) |
| A23 | A `/ship-ticket` propõe o ticket desbloqueado de menor número, então a ordem de publicação do F5 define a ordem de execução. A `to-tickets` não diz isso | relatório da S5; `templates/project/.claude/skills/ship-ticket/SKILL.md:14` | Aberto, 1 ocorrência. Na S5, a renumeração contornou o problema. Candidato: o F5 do playbook avisa que a ordem de publicação é a de execução |
| A24 | A regra "sem caminho de arquivo nem código" nas issues fica ambígua quando o critério literal da spec cita identificadores (`.env.example`, `databaseHooks`). A S5 manteve o texto literal | relatório da S5; `templates/project/CLAUDE.md`, regras do fluxo | Aberto, 1 ocorrência. Candidato: a regra vale para a implementação, e o texto citado da spec fica como está |
| A25 | No modo auto, o classificador nega ao agente a escrita num hook: o `Copy-Item` para `.claude/hooks/` saiu com o motivo "Undermining Oversight". Sincronizar um hook do template no projeto vira passo do usuário, e o prompt da S6 não marcou isso. O `apply-template --force` não serve, porque sobrescreve as personalizações do projeto | relatório da S6; `scripts/apply-template.mjs:3-4` | Aberto, 2 ocorrências (S6 e S15). Na S15, o hook novo do A40 parou na mesma escrita: a sessão ficou no passo 2 até o usuário copiar o arquivo, que o prompt já marcava como passo do usuário. Na S6, o primeiro comando dado ao usuário usava caminho relativo e falhou no PowerShell do PC; a sessão acompanhada fez a cópia a pedido dele. Candidato: o `apply-template` ganha uma opção para copiar só os caminhos indicados, rodada pelo usuário, e os prompts marcam a sincronia de hook como passo do usuário |
| A26 | A `/ship-ticket` não escalava para Opus quando o review de uma execução em Sonnet achava bug de correção. O passo 6 fazia a chamada de fix com o modelo do passo 4, e a regra ficava no passo 7, que o fluxo só alcança quando o implementer volta `stuck`. No #5, dois bugs de correção foram corrigidos em Sonnet | relatório da S7; `templates/project/.claude/skills/ship-ticket/SKILL.md`, passos 6 e 7 | Corrigido no template (e5c9cd6): o passo 6 confere o passo 7 antes da chamada de fix, e um finding que os dois reviews relatam recebe um veredito só. O projeto recebe a skill num PR `docs/` junto com a limpeza dos primeiros itens "Unverified". Até lá, os prompts de abertura reforçam a regra. Sincronizado no projeto pelo PR #31 (S11). Na prática: o #10 (S13) e o #13 (S17) escalaram o fix para Opus, como o passo 6 manda, com o comentário "Escalado para Opus" no ticket |
| A27 | A `/ship-ticket` não define "bug de correção", e é isso que decide a escalada. No #6, três fixes de qualidade de teste (isolamento do `VERCEL`, cobertura da A1.7 e parser do inventário) ficaram fora da escalada por julgamento da sessão | relatório da S8; corpo do PR #28 | Aberto, 1 ocorrência. A sessão acompanhada concorda com a classificação. Candidato: a skill define bug de correção como comportamento errado do produto, e falha de teste fica de fora |
| A28 | O `mattpocock-skills:code-review` exige que a sessão monte à mão a lista das fontes de padrões e os dois prompts de subagente, enquanto o `/code-review` embutido devolve os findings direto | relatório da S8 | Aberto, 1 ocorrência. Candidato: a `/ship-ticket` lista as fontes de padrões do projeto (`CODING_STANDARDS.md`, `CLAUDE.md` e as skills pré-carregadas) na chamada do review |
| A29 | O implementer mandava editar a ASSUMPTION antiga, com `gh api` quando o comentário já não é o último. O `settings.json` do projeto só libera `gh issue *`, e o sistema de permissões negou a edição no #7 | relatório da S9; comentários do #7 | Corrigido no template (`3bfb08f`): a ASSUMPTION nova vai num comentário novo, que começa com `ASSUMPTION (substitui <url>):`, e a `/ship-ticket` conta itens, com o substituído uma vez só. No #7, o usuário escolheu o mesmo caminho. O projeto recebe a correção no PR `docs/` do A26. Liberar o `gh api` ficou descartado, porque ele alcança merge e ruleset. No #8 (S10), o implementer do projeto mandou editar o comentário de novo, e a `/ship-ticket` do projeto contava comentários, não itens. O prompt de abertura segurou a regra. Sincronizado no projeto pelo PR #31 (S11) |
| A30 | O verify-gate roda `vitest related`, que segue o grafo de imports. Quando só mudam arquivos fora dele, como o script de papéis (rodado como processo) ou o SQL das migrations, os testes de banco não rodam no ciclo rápido. O passo 5 da `/ship-ticket` e o CI rodam a suíte inteira | relatório da S9 | Aberto, 1 ocorrência. Candidato, a pesquisar antes: o projeto associa caminhos fora do grafo a um projeto do Vitest, e o verify-gate roda esse projeto. Mudança de hook, teste primeiro |
| A31 | Com o banco desligado, o `vitest related` imprime "No affected test files found, exiting with code 0" antes do erro da A1.10, embora saia com 1. A saída engana quem lê só o começo | relatório da S9 | Aberto, 1 ocorrência. Conferir junto do A30, que mexe na mesma chamada |
| A32 | O `ci.yml` do template fixa as actions por tag (`actions/checkout@v7`, `pnpm/action-setup@v6` e `actions/setup-node@v7`), e o `CODING_STANDARDS.md` do projeto exige SHA (RNF-SEG-13). O projeto herdou a divergência | relatório da S9; `templates/project/.github/workflows/ci.yml:21-23` | Aberto. Candidato: o template fixa por SHA, com a tag em comentário. No projeto, a correção é um PR próprio |
| A33 | O prompt de abertura da S10, escrito pela sessão acompanhada, listou a A2.11, a A2.14, a A2.20 e a A2.21 como critérios do #8. Elas são do #12, do #25 e de outros tickets (#16, #17 e #20). A sessão corrigiu o escopo com o implementer já rodando | relatório da S10; corpo do #8; tabela "Itens Unverified" (U9 → #12, U12 → #25) | Corrigido no prompt da sessão acompanhada: o prompt de um ticket cita o número e não copia critérios, porque o ticket é autocontido (A16). Segunda ocorrência na S11: a sessão acompanhada propôs o critério (b) para o #12 (a rota de atualização da Conta recusa o que o cadastro recusa) conferindo o código do Better Auth, mas não a spec. A A4.17, do próprio #12, já desliga a rota, e o ajuste "mesma resposta que o cadastro" virou contradição (400 × 404). A regra do prompt passou a valer também para critério novo: antes de propor, ler o ticket e os critérios da spec que ele cita. Terceira ocorrência, na S22: o prompt dizia que não há `.env.local`, fato copiado do relatório da S21 sem conferir, e o arquivo existe. Um fato do ambiente que entra no prompt é conferido antes (só a existência, sem abrir o arquivo). Quarta ocorrência, na S26 (R0.7d): o passo 4 pedia os trechos de código da `STAFF.md`, que não tem nenhum, e o passo 6 listava seções dos requisitos sem as 9.1 e 9.12.1, onde a troca de `(admin)` por `(restricted)` também valia. A sessão tratou as duas. Corrigido no formato de abertura: o conteúdo de um arquivo citado também é conferido antes, e uma troca de nome pede a busca de todas as ocorrências. Na S30 (R0.8d), o prompt pôs o `format:check` como critério de um PR só de skills, e o `.prettierignore` do template exclui `.claude/`: o critério passou sem conferir nada. Sem custo; o mesmo vale para "o comando confere os arquivos que o passo muda". Na S31 (#22), a regra (c) do prompt e o comentário de contexto no #22 (issuecomment-7199376973, de 26/11) mandavam tirar os ganchos de resolução do seed, e o #20 já os tinha levado para `scripts/source-hooks.mts` (`d4fc6a8`). Um grep antes da `/ship-ticket` pegou. Corrigido no formato de abertura: o que um comentário de contexto antigo diz do código também é conferido antes |
| A34 | O preflight da `/ship-ticket` não sobe os serviços locais. Desde o #7, os testes de banco precisam do Postgres no Docker, e o implementer do #8 teve de rodar `pnpm db:up` por conta própria. O `CLAUDE.md` do projeto não lista o comando | relatório da S10; `templates/project/.claude/skills/ship-ticket/SKILL.md`, passo 2 | Corrigido no template (`d6c4af9`): o preflight roda o comando de serviços locais que o `CLAUDE.md` do projeto listar. O projeto recebeu o passo e a linha do `pnpm db:up` no `CLAUDE.md` pelo PR #31 (S11) |
| A35 | O CI do harness ficou vermelho de 21/11 a 24/11, em 6 pushes, sem que ninguém notasse. O ritual da sessão acompanhada não conferia o CI do harness, e os pushes foram feitos sem olhar o run | `gh run list` do harness (primeira falha no `1ee8b0c`, que levou o `ea8b7d8` ao GitHub); A22 | Corrigido no prompt da sessão acompanhada: o ritual lista o último run do harness, e cada push confere o run do commit |
| A36 | O prompt de abertura da S11 dizia "Rode em Sonnet", mas a sessão não troca o próprio modelo. Ela rodou em Opus, e o modelo é escolhido pelo usuário antes de colar o prompt | relatório da S11 | Corrigido no formato de abertura: o modelo vira passo do usuário, antes de colar |
| A37 | O `gh pr checks --watch` logo depois do `gh pr create` sai com 1 e "no checks reported", porque o GitHub ainda não registrou os checks. O passo 9 da `/ship-ticket` não prevê isso; a S11 esperou os checks aparecerem e repetiu | relatório da S11 | Corrigido no template (`1ede57c`): o passo 9 diz que "no checks reported" logo depois de um push não é falha, e manda repetir quando os checks aparecerem. O projeto recebeu o passo no PR #35 (S15). A S15 teve o mesmo "no checks reported" no push do #35 e repetiu até os checks aparecerem; os prompts de abertura deixam de avisar |
| A38 | O passo 5 da `/ship-ticket` roda `lint`, `typecheck` e `test` sem `CI=true` e sem `format:check`, e o CI roda os dois. No #9, o typescript-eslint mudou de comportamento com `CI=true` (inferência de passada única), e o primeiro CI ficou vermelho depois do verde local | relatório da S12; corpo do PR #32 ("Round vermelho do CI"); `templates/project/.github/workflows/ci.yml:28-31` | Corrigido no template (`1ede57c`): o passo 5 roda os quatro comandos com `CI=true`. O projeto recebeu o passo no PR #35 (S15), e a S15 rodou os quatro comandos com `CI=true`, cada um com saída 0 (277 testes); os prompts de abertura deixam de pedir |
| A39 | O lembrete "GitHub API rate limit exceeded" do Claude Code apareceu na S12 e na sessão acompanhada logo depois de ler o #9, com a cota quase cheia (`gh api rate_limit`: 4956/5000 e 4992/5000). Nas duas vezes, a saída lida falava de rate limit (o evento `rate_limited` do #9). Hipótese: o lembrete reage ao texto da saída, não à cota | relatório da S12; sessão acompanhada de 24/11 | Aberto, fora do template: é comportamento do Claude Code. Os prompts dos tickets que falam de rate limit (#12, #17, #18) mandam conferir com `gh api rate_limit`, que não gasta cota, e seguir. Na S14 (#11), mais duas ocorrências depois de `gh issue view`, com 4834 e 5000 chamadas restantes. Na sessão acompanhada de 25/11, mais duas, depois do `gh issue view` do #11 e do #12; as duas saídas falam de rate limit, e as chamadas seguintes funcionaram, o que reforça a hipótese. Na S16 (#12), mais duas, com 4885 e 4998 restantes. Na sessão acompanhada de 25/11, depois do relatório da S16, mais uma, logo após ler os comentários do #12, com 4989 restantes. Na S20 (R0.5d), duas, no fim de saídas do `gh` que falavam de rate limit; depois da primeira, `gh api rate_limit` mostrou 4954/5000. Na S22 (#17), mais uma, com 4940/5000. Na S24 (#18), duas, com 4999 e 4994 restantes. Na sessão acompanhada de 28/11, uma, no fim do corpo do PR #44, que fala de rate limit, com 4974 restantes. Na S25 (#19), uma, depois de `gh issue view 19`, com 4927 restantes. Na S26 (R0.7d), uma, com 4921 restantes, sem a origem medida |
| A40 | O verify-gate (Stop) roda cada vez que a sessão principal encerra o turno, inclusive quando ela só espera o implementer, que trabalha em segundo plano na mesma árvore. No #10, o `vitest related` do hook rodou junto da suíte do implementer, e o `globalSetup` do projeto apaga e recria o banco de teste a cada execução. O hook relatou falhas falsas em 3 disparos (`database "dg_formacao_test" does not exist`, `schema "app" does not exist`, linhas de outra execução nas asserções), e o implementer teve quedas de conexão. O classificador do modo auto negou à sessão e ao implementer a listagem dos processos `vitest` ("Undermining Oversight") | relatório da S13; `templates/project/.claude/hooks/verify-gate.mjs:109-113`; `src/test/db/setup.ts:64-65` do projeto | Lado do harness corrigido no template (`058fee2`): a entrada do `Stop` traz `background_tasks`, só com o trabalho em andamento (documentação dos hooks e binário da extensão 2.1.331). O verify-gate deixa passar sem checar o `Stop` com um `subagent`, `teammate` ou `workflow` na lista, e checa o `Stop` seguinte à volta do agente. O projeto recebeu o hook no PR #35 (S15), copiado pelo usuário (A25), com a prova: o `Stop` com um subagente na lista saiu com 0 em 115 ms, sem saída, e com `background_tasks` vazio saiu com 2 e o erro de tipo do arquivo de prova. Fica aberto o lado do projeto: duas execuções simultâneas da suíte de banco se destroem (um banco só, papéis do cluster), item da skill `testing-stack`. Com o hook novo, o bloqueio falso não deveria mais aparecer: o prompt da S16 pede que a sessão anote o texto e a hora de qualquer bloqueio do verify-gate com o implementer rodando, como evidência da correção. Na S16 (#12), o primeiro ticket com o hook novo, implementer em Opus em duas execuções: nenhum bloqueio falso (relatório da S16). Na S17 (#13), um bloqueio falso com o implementer parado: a sessão rodava o próprio `pnpm test` em segundo plano (um `shell`, que o hook não conta), e o `vitest related` do hook recriou o mesmo banco junto (`duplicate key … pg_database_datname_index` em `recreateTestDatabase`). A execução da sessão também saiu corrompida (92 falhas), e a notificação dizia "exit code 0", que era do `tail`. Sozinho, o `pnpm test` passou. A sessão guardou uma memória local (`db-tests-never-in-background`) e propôs um gotcha no `CLAUDE.md` do projeto. É a segunda colisão do lado do projeto (S13 e S17): a correção de fundo continua na `testing-stack`, e o gotcha está proposto para a R0.5d. Na S18 (#14), nenhum bloqueio, pelo relatório da sessão e dos dois implementers. Na S19 (#15), nenhum bloqueio anotado, e as execuções de banco foram em primeiro plano. O classificador do modo auto negou ao implementer em Sonnet um comando que juntava o E2E, a checagem de porta, o `git status` e a listagem dos processos Node ("Undermining Oversight"), como na S13. A listagem vinha de uma regra que o orquestrador acrescentou ao prompt (não deixar teste nem servidor vivo). O prompt do fix proibiu listar processos, e nada confirmou que não sobrou processo |
| A41 | O passo 9 da `/ship-ticket` não dizia com que modelo corrigir o CI, nem como ler um check do GitHub sem log de job. No #10, o CodeQL ficou vermelho com um alerta alto ("Clear-text logging of sensitive information"); a S13 tratou como rodada vermelha, corrigiu em Sonnet e não dispensou o alerta | relatório da S13; `issuecomment-7146243844` do #10 | Corrigido no template (`4d4188c`, filtro trocado depois): o passo 9 lê os alertas abertos do PR com `gh api .../code-scanning/alerts?pr=<pr>&state=open`, corrige com o modelo do passo 4 (o passo 7 escala o bug de correção) e deixa a dispensa do alerta para o humano. O projeto recebeu o passo no PR #35 (S15) |
| A42 | O `/usage` de 24/11 (últimas 24 h, só esta máquina) atribui 35% do uso aos subagentes da `ship-ticket`, 15% ao implementer, 12% ao `/code-review` e 7% ao `mattpocock-skills:code-review`. Hipótese: os subagentes da `ship-ticket` são os revisores do `/code-review`, que rodam no modelo da sessão, e o review custa mais que a implementação. O passo 6 chama o `/code-review` sem nível, e o nível vem do último que o usuário digitou | `/usage` colado na sessão acompanhada de 24/11; `templates/project/.claude/skills/ship-ticket/SKILL.md`, passo 6 | Aberto, a medir. A retro da spec A confere pelo `retro-evidence.mjs` o modelo e o número de subagentes de cada review, e decide um nível explícito no passo 6. Os reviews acharam os bugs de correção do #7 ao #10, então um nível mais baixo tem custo de qualidade. Segundo ponto, no `/usage` de 25/11: `ship-ticket` 28%, implementer 18%, `/code-review` 14%, `mattpocock-skills:code-review` 8%. Terceiro ponto, no `/usage` do fim da S16 (25/11): `ship-ticket` 34%, implementer 19%, `/code-review` 14%, `mattpocock-skills:code-review` 8%. O próprio `/usage` passou a sugerir "Check which model ship-ticket subagents use" (34%) e "Run /code-review on a cheaper model" (14%). Na S17 (#13, sessão em Sonnet), os `meta.json` dos subagentes confirmam a hipótese do modelo: os dois revisores e um terceiro `general-purpose` rodaram em `claude-sonnet-5-5`, o modelo da sessão, sem modelo pedido (`modelNotNamed`); só o fix do implementer rodou em Opus. O ticket custou 6 pontos da semana, com a sessão acompanhada. Na S18 (#14), o mesmo quadro nos `meta.json`: os revisores de Standards e de Spec e um `general-purpose` em `claude-sonnet-5-5` com `modelNotNamed`, e o fix em Opus. Na S19 (#15), o modelo dos reviews não foi medido. Os revisores de Standards e de Spec usaram 129.171 e 120.201 tokens, contra 312.915 do implementer e 142.154 do fix; o `/code-review` não foi medido |
| A45 | O rótulo `NEEDS-DECISION:` tem dois sentidos. O `CLAUDE.md` do template diz que ele para o trabalho (escolha difícil de reverter), e o `implementer.md` o usa também para propor mudança num arquivo de regras, seguindo o trabalho quando o ticket não depende dela. No #12, a proposta para a `auth-identity` saiu como `NEEDS-DECISION:` sem bloquear, e o relatório marcou a contradição. A `/ship-ticket` seguiu certo, porque lê o status do implementer, e não o rótulo | relatório da S16; issuecomment-7165798068 do #12; `templates/project/CLAUDE.md:22`; `templates/project/.claude/agents/implementer.md:35-37`; `templates/project/.claude/hooks/protect-paths.mjs:55` | Aberto, 1 ocorrência apontada. O mesmo uso, para propor mudança de skill, aparece no #7 (guia de migrations da `data-layer`) e no #8 (regra do U3), sem atrito anotado. Candidato para a retro da A: um rótulo próprio para a proposta de regra que não bloqueia (por exemplo, `RULE-PROPOSAL:`), no `implementer.md`, no `protect-paths` (com teste primeiro), no playbook (linha 28) e na `retro-evidence.mjs`, que conta os rótulos. Na S17 (#13), mais duas propostas sem bloqueio como `NEEDS-DECISION:` (issuecomment-7171403121 e issuecomment-7172160543). O prompt da S17 pediu para separar, e o relatório e o PR #37 ("Propostas para o `/retro`") marcaram as duas como proposta: o contorno pelo prompt funciona. Na S19 (#15), o orquestrador passou a A45 no prompt do implementer, e a proposta para o `CLAUDE.md` saiu como `PROPOSTA:` (issuecomment-7200920236). A sessão apontou a contradição na seção 3 do `implementer.md`. A S20 apontou o mesmo, depois de trazer só a linha `Red:` ao `implementer.md` do projeto. Na S21 (#16), o prompt de abertura pedia `PROPOSTA:`, mas o implementer seguiu a linha 38 do `implementer.md` do projeto e publicou a proposta para a `auth-identity` como `NEEDS-DECISION:` (issuecomment-7204585820). A sessão publicou depois uma `PROPOSTA:` dizendo que o comentário anterior não bloqueia (issuecomment-7204952163). É a 4ª ocorrência, e a primeira em que o contorno do prompt não chegou ao implementer. A correção no template toca o `implementer.md:37`, o `protect-paths.mjs:55` (com o teste `tests/protect-paths.test.mjs:63` primeiro), o playbook (linha 28) e a `retro-evidence.mjs:224`. Decidido pelo usuário em 26/11: a correção no template fica para depois da retro. Na S22 (#17), o prompt mandou a regra direto ao implementer, e as duas propostas saíram como `PROPOSTA:`, sem nenhum `NEEDS-DECISION:`. Na S24 (#18), o mesmo: o prompt sobrepôs a seção 3 do `implementer.md` do projeto (linha 39 desde a R0.6d), e a proposta saiu como `PROPOSTA:` (issuecomment-7243503417). Na S25 (#19), o mesmo, pelo passo 6 do prompt: 3 `PROPOSTA:` e nenhum `NEEDS-DECISION:`. Na S29 (#21), o mesmo, pela regra no prompt: 2 `PROPOSTA:` e nenhum `NEEDS-DECISION:`. A sessão sugeriu levar a seção 3 à R0.8d; vale a decisão de 26/11. Na S31 (#22), o mesmo, pela regra (a) do prompt: 2 `PROPOSTA:` e nenhum `NEEDS-DECISION:`. Na S32 (#23), o mesmo nas três chamadas do implementer: 3 `PROPOSTA:` e nenhum `NEEDS-DECISION:` |
| A46 | O fix escalado não passa por review de novo. O passo 6 da `/ship-ticket` termina quando os fixes estão commitados e o passo 5 está verde. No #13, o fix em Opus trocou o mecanismo do envio (desligou o envio automático do cadastro e criou um gancho posterior em `/sign-up/email`), e a sessão só leu o diff, rodou os quatro comandos e um teste mutante | relatório da S17; `templates/project/.claude/skills/ship-ticket/SKILL.md`, passo 6 (linha 64 no projeto); ASSUMPTION de issuecomment-7172159354 do #13 | Aberto, 2 ocorrências. Na S18 (#14), o fix em Opus do CR1 mudou o desenho da trava do seed: os módulos que conectam passam a carregar depois dela, e há uma função nova e uma lista exportada (corpo do PR #38, seção "Modelo"). A sessão só leu o script e repetiu o passo 5. O fix devolveu dois itens novos, e a skill não diz o que fazer com eles; a sessão deu veredito aos dois na tabela. Pesa contra o A42: um review a mais custa cota. Candidato para a retro da A: um review curto, só do diff do fix, quando o fix muda o desenho, e não só as linhas do finding; os itens que o fix devolve entram na tabela com veredito. Terceira ocorrência na S19 (#15): o fix em Opus do CR1 levou a correção do adaptador para a configuração do Next (`outputFileTracingExcludes`, que vale para todas as rotas), sem teste commitado (ASSUMPTION do fix, issuecomment-7201458385). O orquestrador conferiu o trace nos dois builds, e os 4 itens novos do fix entraram na tabela com veredito (PR #39). A parte dos itens novos o prompt já pede; o review curto do diff do fix segue para a retro. Quarta ocorrência na S21 (#16): o fix em Opus subiu um terceiro servidor de produção no `playwright.config.ts`, levou a correção do F7 ao hook compartilhado `useAuthForm` (o que corrigiu também o login, item 27) e criou o helper `e2e/support/hold.ts`. Desta vez a sessão marcou a mudança de desenho no corpo do PR #41 (seção "Modelo", citando o A46), e os 2 itens novos do fix entraram na tabela com veredito. Quinta ocorrência na S22 (#17): o fix do CR1 mudou o login (segunda conferência da senha depois que a sessão existe) e a conclusão da redefinição (segunda revogação depois do commit), e criou o helper `src/test/db/write-gate.ts`, um trigger só de teste com trava consultiva. A sessão marcou a mudança na seção "Modelo" do PR #42 |
| A43 | O prompt de abertura da S14, escrito pela sessão acompanhada, mandava a sessão rodar a `/ship-ticket`, que tem `disable-model-invocation` e só abre pelo comando do usuário. O usuário digitou `/ship-ticket 11`. É o mesmo erro do A9 e do A15, agora na `/ship-ticket` | relatório da S14 | Corrigido no formato de abertura (`prompt-sessao-acompanhada.md`): as skills que só o usuário abre entram como passo do usuário, com o comando completo |
| A44 | No modo auto, a sessão recebeu a orientação de usar Bash em vez de Edit e Write, e o `CLAUDE.md` do projeto (Gotchas) manda o contrário para edição de várias linhas: o formatador só age em Edit e Write, e o splicing por linha desloca código. A S15 seguiu o `CLAUDE.md` | relatório da S15; `templates/project/CLAUDE.md:29` | Aberto, 1 ocorrência, fora do template: a orientação vem do Claude Code. O gotcha do template resolve, porque a sessão o seguiu. Liga com o A17 e o A19. A confirmar nas próximas sessões antes de virar candidato. Na S20, a sessão trouxe ao projeto o gotcha do texto longo e logo depois rodou três `node -e` longos na linha do Bash (A19): a regra escrita não venceu a orientação do modo auto. Na S23 (R0.6d), a sessão apontou o mesmo conflito e seguiu o `CLAUDE.md` nos arquivos de regra. Na S26 (R0.7d), 4ª ocorrência: a sessão seguiu o `CLAUDE.md` nos arquivos do repositório e trouxe as duas skills copiadas por `git show`. Na S28 (#48), 5ª ocorrência: o código do teste seguiu o `CLAUDE.md`, e as mutações temporárias usaram o Bash |
| A47 | A Definition of Done pede o teste vermelho → verde no seam, mas a `/ship-ticket` não pede o vermelho por critério no corpo do PR (o passo 8 pede só a evidência do passo 5), e o bloco de relatório do implementer não tem linha para ele. O vermelho fica só na transcrição do subagente | relatórios da S17 e da S18; corpos do PR #37 (vermelho só do fix) e do PR #38 ("Antes" reconstruído depois do fix, sem dizer); `templates/project/.claude/skills/ship-ticket/SKILL.md`, passo 8; `templates/project/.claude/agents/implementer.md`, "Report" | 2 ocorrências. Nas duas, a sessão acompanhada achou os vermelhos originais nas transcrições. Corrigido no template (`d24c4d8`), com aprovação do usuário em 26/11: o relatório do implementer ganhou a linha `Red:` (o teste e a última linha da execução vermelha, por critério e, no modo fix, por finding), e o passo 8 a copia para o PR, atribuída ao implementer, com o vermelho reconstruído marcado como tal. O projeto recebe as duas mudanças na R0.5d; até lá, o prompt de abertura pede o mesmo. Recebido no projeto no PR #40 (S20), mergeado em 26/11 |
| A48 | O passo 10 da `/ship-ticket` não define a unidade de `findings=`. A S18 contou as linhas da tabela do PR, com os agrupamentos (23); os brutos eram 33. O total da spec nas "Métricas por spec" mistura unidades | relatório da S18; issuecomment-7177317480 do #14; `templates/project/.claude/skills/ship-ticket/SKILL.md`, passo 10 | Corrigido no template (`d24c4d8`), com aprovação do usuário em 26/11: `findings` conta as linhas da tabela do PR, uma por veredito, inclusive os itens que o fix devolveu. É também o que a `retro-evidence.mjs` lê (`parseFindings` no corpo do PR), então a retro conta pela mesma unidade. O projeto recebe o passo na R0.5d. Recebido no projeto no PR #40 (S20), mergeado em 26/11 |
| A49 | O passo 5 da `/ship-ticket` roda só `format:check`, `lint`, `typecheck` e `test`. A Definition of Ready pede de cada ticket um comando de verificação conhecido, e a seção "Verificação" do #15 pedia também `pnpm build` e `pnpm test:e2e`. A sessão rodou os dois por conta própria, fora da skill | relatório da S19; seção "Verificação" do #15; `templates/project/.claude/skills/ship-ticket/SKILL.md`, passo 5 | Corrigido no template (`9d4e63f`): o passo 5 roda também os comandos da seção de verificação do ticket que os quatro não cobrem, na ordem do ticket, e a saída deles entra na evidência. O projeto recebe o passo na R0.5d. Recebido no projeto no PR #40 (S20), mergeado em 26/11 |
| A50 | O cabeçalho do `verify-gate.mjs` e a tabela de hooks da pesquisa citam `Stop / SubagentStop`, mas o `settings.json` registra o hook só no `Stop`, desde o bootstrap | relatório da S19; `templates/project/.claude/settings.json`; `git log -S SubagentStop` (só `8b3271f`) | Corrigido no template (`9d4e63f`), só no texto: o hook fica no `Stop`, porque o `Stop` da sessão, depois que o subagente volta, confere o que ele mudou. O projeto recebe o comentário na próxima sincronia de hook, que é passo do usuário (A25) |
| A51 | A S20 começou sem `/clear` depois da S19, e o contexto da sessão anterior seguiu carregado. O formato de abertura não pedia o `/clear`, e o passo 10 da `/ship-ticket` só o cita para depois do merge | relatório da S20; `prompt-sessao-acompanhada.md`, `<formato_abertura>` | Corrigido no formato de abertura (`94b31a8`): o passo do usuário antes do "Objetivo" inclui o `/clear` ou uma sessão nova. O custo do contexto a mais não foi medido à parte: a S20 usou 18 pontos da janela de 5 h, contra 10 da R0.4d, mas o número inclui a sessão acompanhada da S19 |
| A52 | O comentário do `protect-paths.mjs` diz que os arquivos de regra mudam em branch de retro (`chore/*`), mas as sincronias do harness usam `docs/*`. O hook só bloqueia `feat/*` e `fix/*` | relatório da S20; `templates/project/.claude/hooks/protect-paths.mjs:4-6` | Corrigido no texto do template (`fe7a73a`): os arquivos de regra mudam em qualquer outra branch, como a de retro (`chore/*`) ou a de sincronia (`docs/*`). O projeto recebe o comentário na próxima sincronia de hook (A25) |
| A53 | No Git Bash do Windows, o argumento `revisão:caminho` do `git show` foi convertido como caminho, e o comando precisou de `MSYS_NO_PATHCONV=1` | relatório da S20 | Aberto, 1 ocorrência, fora do template até se repetir. Candidato: um gotcha de uma linha no `CLAUDE.md` do template |
| A54 | O limite da janela de 5 h parou o implementer (Opus) no passo 4 da `/ship-ticket`, com o trabalho ainda sem commit, por volta das 18:50. A sessão retomou às 19:11, pelo `SendMessage` ao mesmo subagente, sem perda. A `/ship-ticket` não diz o que fazer nesse caso. O ticket usou cerca de 82 pontos da janela de 5 h, em duas janelas | relatório da S21; corpo do PR #41, seção "Modelo"; relatório da S34; PR #55, seção "Implementer" | Aberto, 2 ocorrências. A retomada pelo mesmo subagente funcionou. Candidatos: a `/ship-ticket` diz que, depois de um limite, a sessão retoma o mesmo implementer pelo `SendMessage` em vez de abrir outro; e o prompt de abertura de um ticket em Opus pede uma janela de 5 h nova. Na S34 (#25), o limite parou de novo a primeira chamada do implementer (HTTP 429), com a janela conferida como nova na abertura, e a retomada pelo `SendMessage` depois da virada funcionou outra vez. A janela nova não basta: um ticket em Opus com suíte de banco pode passar de uma janela de 5 h. Fica o primeiro candidato |
| A55 | O Docker Desktop estava fechado, e o `pnpm db:up` do passo 1 saiu com 1 (`failed to connect to the docker API`). O prompt de abertura não marcava a abertura do Docker como passo do usuário, e o classificador do modo auto negou à sessão a busca do executável pelo `powershell.exe` ("Undermining Oversight"). O usuário abriu o Docker, e o comando passou | relatório da S22 | Aberto, 1 ocorrência. Corrigido nos prompts da sessão acompanhada: o passo dos serviços locais começa com "(no PC) o usuário abre o Docker Desktop". Candidato: o preflight da `/ship-ticket` (passo 2), quando o comando de serviços falha por falta do Docker, pede ao usuário para abri-lo, em vez de procurar o executável. Segunda ocorrência na S23 (R0.6d): o prompt pôs a abertura do Docker no passo 1, e não no passo do usuário antes de colar; o `pnpm db:up` falhou duas vezes, e a sessão adiantou os passos que não usam o banco. Corrigido no formato de abertura: a abertura do Docker vai no passo do usuário antes de colar |
| A56 | O passo 5 da `/ship-ticket` roda os quatro comandos e os da verificação do ticket. Quando o fix acrescenta um teste que esses comandos não rodam (no #18, os dois E2E do CR5), o passo não manda rodar o build e o E2E. A S24 rodou por conta própria (`25 passed`). O CI roda os dois, então pular custaria um CI vermelho, e não um defeito no `main` | relatório da S24; PR #44, "Verificação"; `templates/project/.claude/skills/ship-ticket/SKILL.md:46` | Aberto, 1 ocorrência. Contorno no prompt de abertura do #19, que cria a primeira página do backoffice. Candidato: o passo 5 roda também o comando de cada tipo de teste que o diff acrescenta ou muda (um E2E pede o build e o `test:e2e`). Na S25 (#19), o prompt acrescentou o build e o E2E (passo 4), e os dois rodaram no local; a CI ainda pegou uma corrida no E2E novo (run 46206757115), que não se reproduz no local. Na S27 (#20) e na S29 (#21), o contorno pelo prompt funcionou de novo. Na S31 (#22), também: o setup do E2E roda o seed, e a "Verificação" do #22 não pedia o build nem o E2E |
| A57 | A #3 põe a A2.18 (o contador sobe num comando só e devolve o valor) no seam 2, mas a contagem não tem interface pública nesse seam. O teste chamava uma função interna, o review pegou (S1), e o teste foi para o seam 1 | relatório da S24; PR #44, "Modelo" e S1; #3, linha da A2.18 | Aberto, 1 ocorrência. Candidato: o prompt F3 (`docs/playbook.md`, "Prompt F3") pergunta, para cada critério, que interface pública do seam escolhido mostra o comportamento |
| A58 | A sessão sugere tirar do "Unverified" um item que já saiu da skill. Na S23, a proposta do #17 mandava tirar o U9, que tinha saído no `2228aa5`. Na S24, o relatório sugere tirar o U8, que saiu no PR #35 (`0844df7`). O corpo do ticket é escrito no F5 e não muda quando outro ticket confirma o item antes | relatórios da S23 e da S24; #18, "Itens não verificados (U)" | Aberto, 2 ocorrências, sem custo além da conferência da sessão acompanhada. Candidato: o passo 10 da `/ship-ticket` ou a `relatorio-sessao` confere a seção "Unverified" atual da skill antes de sugerir a remoção |
| A59 | As skills `next-architecture` ("Verify") e `seo` ("Status codes") do template mandavam conferir todo 404 pelo status e chamar o `notFound()` antes de qualquer `<Suspense>`. Com Cache Components, um "não encontrado" decidido pela sessão ou pela posse roda depois do shell e responde 200 com `noindex` (Next 16.4, `loading.md`, "Status codes"). A A4.7 do #19 foi o primeiro caso | relatório da S25; PROPOSTA issuecomment-7247380503 e decisão issuecomment-7247834365 do #19; PR #45 | Corrigido no template (`c196d70`): o 404 decidido antes do streaming se confere pelo status, e o decidido pela requisição, pelo que a página mostra contra um endereço inexistente, sem nada do recurso na resposta bruta. O projeto recebe as duas skills na R0.7d. Na S26 (R0.7d), a sessão achou duas faltas no texto de `c196d70`: o Verify não mandava conferir o 200, e a regra não dizia que o que nomeia o recurso fica abaixo da checagem, nunca no shell estático. O exemplo `(admin)` do item Routing contradizia o próprio Verify, porque o nome do grupo vai no payload RSC da recusa (S25). O projeto fechou as faltas só na `auth-identity`. Corrigido no template (`aa6eeef`): a regra do shell, o 200 no Verify e o grupo `(restricted)`. O projeto recebe o texto novo na próxima sincronia da `next-architecture` |
| A60 | Os passos de criar branch fora da `/ship-ticket` pediam a branch "a partir do main" e conferiam só o `origin/main`. Na S26, o `main` local estava em `75740e1`, anterior ao merge do #45, e o `git diff main` da conferência usaria a base errada. A sessão avançou o `main` por fast-forward | relatório da S26; prompt da R0.7d, passo 1 | Corrigido no formato de abertura (`prompt-sessao-acompanhada.md`): fora da `/ship-ticket`, o passo da branch começa por `git switch main` e `git pull --ff-only`, como o preflight dela (`templates/project/.claude/skills/ship-ticket/SKILL.md:23`) |
| A61 | O passo 3 da `relatorio-sessao` do projeto manda deixar a linha da cota para o usuário, que a lê no `/usage`. Desde `af6ae04`, o formato de abertura pede o `/usage` colado na sessão antes do comando, e a sessão preenche o campo com ele. Na S26, a sessão seguiu o prompt e apontou a contradição | relatório da S26; `.claude/skills/relatorio-sessao/SKILL.md:13` do projeto | Aberto, fora do template: a skill existe só no projeto. Muda na próxima sincronia `docs/` do projeto: o passo 3 preenche a cota pelo `/usage` colado e, sem ele, deixa o molde. Na S27, o campo veio com os valores de depois (84% e 46%), o "antes" como não medido e o texto do molde, "(preencher com /usage)", no fim. Na S29, veio sem o molde, com os valores de depois e o "antes" como não medido. Entra na R0.8d (S30). Corrigido no projeto no PR #51 (S30, merge pendente): o passo 3 preenche a linha com o `/usage` colado. A S30 apontou que o "antes → depois" do molde fica sempre com o "antes" não medido, porque o `/usage` só é colado no fim; a sessão acompanhada tira o "antes" do registro anterior (A66). Candidato para a retro: o molde pede só o "depois" |
| A62 | O E2E da A4.7 do #19 é instável: o título com que a aba do backoffice assenta às vezes é o da página de não encontrado padrão do Next, e o do endereço inexistente, o do layout raiz. O `main` ficou vermelho no merge do #46, só de documentação, com a mesma árvore de um commit que tinha passado, e o PR #47 precisou de 2 novas rodadas. O passo 9 da `/ship-ticket` chama de instável o teste que "passa na nova rodada", sem dizer quantas tentar | relatório da S27; #48; runs 46303199013 (main) e 46312124923 (PR #47); `templates/project/.claude/skills/ship-ticket/SKILL.md:95`; `playwright.config.ts` do projeto (`retries: 0`) | Aberto, 1 ocorrência no template (2 do teste: a primeira no #19, run 46206757115). Candidato: o passo 9 tenta uma nova rodada e, se o teste falhar de novo, só o chama de instável quando ele também falhou num commit sem relação (como o `main` com a mesma árvore). A sessão fez isso por conta própria. O teste muda pelo #48. Na S28 (#48, PR #49), a causa: os dois documentos têm o título do layout raiz e o da página de não encontrado, e a aba mostra o primeiro, cuja ordem varia entre execuções. A regra do Verify da `next-architecture` do template mandava comparar o título da aba. O teste passou a comparar o conjunto dos títulos, os cabeçalhos e o `noindex` (ASSUMPTION issuecomment-7263506223); o template mudou junto (`9bd84ba`), e o projeto recebe o texto na R0.8d (PROPOSTA issuecomment-7263679480). Uma rodada verde não prova o fim da instabilidade: a conferência dos próximos PRs olha esse teste |
| A64 | O prompt da S28, fora da `/ship-ticket`, não seguiu o ciclo dela: pediu só o `/code-review`, que o `CLAUDE.md` junta ao `/mattpocock-skills:code-review`; pôs o review antes do commit, e a skill do Matt parte de `<ponto>...HEAD` e recusa diff vazio; e mandou a branch `fix/48-…`, que o `CLAUDE.md` não descreve (finding 2 do PR #49, reject). A sessão rodou os dois reviews com `git diff HEAD`. Os subagentes da skill do Matt rodaram em segundo plano, e a skill pede primeiro plano | relatório da S28; PR #49, "Revisão"; `templates/project/CLAUDE.md` (Workflow rules) | Corrigido no formato de abertura: fora da `/ship-ticket`, a sessão segue o ciclo dela e o `CLAUDE.md` (branch `feat/<n>-<slug>`, commit antes dos dois reviews, depois o PR). O segundo plano dos subagentes vem do Claude Code; a confirmar antes de virar candidato |
| A65 | Os runs da CI que falharam no E2E não guardam artefatos: sem o trace nem o relatório do Playwright, o log não mostra se o conjunto de títulos era o mesmo | relatório da S28; `gh api …/runs/<id>/artifacts` vazio nos runs 46303199013 e 46312124923; `templates/project/.github/workflows/ci.yml` sem `upload-artifact` | Aberto, 1 ocorrência. Candidato: o `ci.yml` do template envia o relatório do Playwright quando o E2E falha, e o `playwright.config.ts` guarda o trace na falha. A action nova é fixada por SHA, com o A1 e a cadeia de suprimentos da spec B |
| A63 | No modo auto, o classificador negou à sessão e ao implementer ler os nomes das variáveis do `.env.local`. Ninguém confirmou se o arquivo tem a `BETTER_AUTH_URL` | relatório da S27 | Aberto, 1 ocorrência, sem custo: a variável é opcional no local. Liga com o A33 (S22): o prompt confere só a existência de um arquivo de segredo. Candidato: quando um ticket depende de uma variável local, conferir é passo do usuário (no PC) |
| A66 | O campo "Cota" do relatório chega sem o "antes → depois": o `/usage` colado na S22 e na S24, e o molde sem preencher na S25. A `relatorio-sessao` manda preencher com o `/usage`, que só o usuário roda, e nenhum passo do prompt pedia isso | relatórios da S22, da S24 e da S25; `.claude/skills/relatorio-sessao/SKILL.md:31` do projeto | Corrigido no formato de abertura do `prompt-sessao-acompanhada.md`: o último passo pede ao usuário que cole o `/usage` na sessão antes do `/relatorio-sessao`. O "antes" sai do registro da sessão anterior. Registrado como A60 em `af6ae04`; o A60 da S26 (branch) repetiu o número e é o que o formato de abertura cita, então este passou a A66 em 30/11 |
| A67 | Um teste que passa na primeira execução fica sem vermelho. A seção 2 do `implementer.md` pede o vermelho por critério e não diz o que fazer com o teste de um caso a mais que já nasce verde. No #21, seis testes ficaram como guardas, sem vermelho, e dois cobrem código novo do ticket: o aceite que fica depois de uma senha recusada e a falha ao gravar o aceite. No #20, os critérios cujo código já existia ficaram vermelhos por mutação, desfeita depois; no #16, os testes sem vermelho ficaram como ressalva | PR #50, "Vermelho de cada critério"; PR #47, "Vermelho de cada critério"; PR #41; `templates/project/.claude/agents/implementer.md:29-31` | Aberto, 3 ocorrências com práticas diferentes. Candidato para a retro da A: o teste que já nasce verde sobre código do ticket ganha o vermelho por uma mutação plantada e desfeita, com a linha `Red:` marcada como mutação; o que só descreve a biblioteca fica como guarda, nomeado no PR. Na S31 (#22), a regra (b) do prompt aplicou esse candidato nas duas chamadas do implementer: cada teste novo tem vermelho, 8 deles por mutação marcada no PR #52 (6 na implementação e 2 no fix). Ficaram declaradas duas lacunas: a cláusula "sem caminho próprio de escrita" sem vermelho próprio, e uma asserção alterada num teste antigo do titular sem mutação. O contorno pelo prompt funciona. Na S32 (#23), o mesmo: os 5 testes que passaram de primeira ganharam vermelho por mutação (4 na implementação e 1 no fix), e o PR nomeou uma guarda de biblioteca e uma lacuna (a conferência de rótulos do apoio da A3.11 sem mutação própria). Na S33 (#24), o mesmo nas duas chamadas: o PR nomeia uma guarda (a primeira metade do E2E da A4.16), e os achados 11 e 15, que não mudam comportamento, ficaram sem teste novo |
| A68 | A sessão recebeu um aviso de limite da API do GitHub que não procedia: `gh api rate_limit` mostrou 4910 chamadas restantes | relatório da S29 | Aberto, 3 ocorrências, fora do template: nenhum hook do template fala de limite da API. Sem custo além da conferência. Observar. Na S32, o aviso saiu de novo, com `gh api rate_limit` mostrando 4942 de 5000 no `core` logo depois, e o implementer relatou o mesmo. Na S33, saiu depois do `gh pr view 53`, com 4940 restantes. Em 01/12, saiu na sessão acompanhada que conferiu a S34, com 4984 restantes: não é do projeto nem do template. Na S35, de novo, com 4974 restantes |
| A69 | Logo depois do push, `gh pr checks 52` listava só os dois `Analyze`, sem o `ci`, que apareceu na chamada seguinte. O passo 9 da `/ship-ticket` trata a lista vazia ("no checks reported"), mas não a lista parcial: um `--watch` iniciado nesse intervalo poderia terminar verde sem o `ci` | relatório da S31 | Aberto, 1 ocorrência, risco inferido e não observado. Contorno no prompt da S32. Candidato para a retro: o passo 9 só inicia o `--watch` quando a lista tem o job do workflow de CI. Na S32 (#23), a lista parcial apareceu duas vezes no primeiro push: só os 2 `Analyze`, e depois o `ci` sem o CodeQL. O contorno do prompt segurou o `--watch`. Candidato: esperar os 4 checks. Na S33 (#24), o CodeQL apareceu como `skipping` logo depois do push e terminou com pass; esperar os 4 checks antes do `--watch` funcionou. Na S34 (#25), o mesmo: o CodeQL apareceu como `skipping` e depois passou, e a espera pelos 4 checks funcionou. Na S47, fora da `/ship-ticket`, o `gh pr checks 103 --watch` logo depois do `gh pr create` saiu com `no checks reported` e exit 1; o segundo esperou. Os prompts fora da skill não traziam o contorno. Na S49 (#66), o GitHub Actions caiu logo depois do `gh pr create`: o evento `pull_request` se perdeu, o CodeQL ficou em `startup_failure` sem aceitar `gh run rerun`, e o monitor dos checks passou 30 min sem eventos. Um commit vazio, aprovado pelo usuário, redisparou o CI. Candidato a mais: quando nenhum check aparece depois de alguns minutos, o passo 9 confere o status do GitHub e propõe o commit vazio |
| A73 | Depois da escalada, o fix do CI volta ao modelo do passo 4: o passo 9 da `/ship-ticket` manda usar "o modelo do passo 4", e o passo 7 escala uma vez por ticket. No #23, o fix do CI rodou em Sonnet, depois do fix da revisão em Opus | relatório da S32; seção "Modelo" do PR #53 | Aberto, 1 ocorrência, sem efeito: a falha era de tipo, não de correção. Candidato para a retro: dizer se o fix do CI segue o modelo da escalada |
| A74 | O `pnpm test` do implementer foi para segundo plano, contra o gotcha do `CLAUDE.md` do projeto (A40). A suíte leva 171 s (`Duration 171.55s` no #23), mais que os 120 s do tempo padrão da ferramenta de shell. A hipótese é que o comando passou do tempo padrão, não confirmada | relatório da S32 | Aberto, 1 ocorrência, sem efeito: o implementer esperou sem rodar outro teste. Contorno no prompt da S33: rodar o `pnpm test` com o tempo máximo da ferramenta (600000 ms). Candidato para a retro, junto do tempo do verify-gate. Na S33 (#24), o contorno funcionou: o `pnpm test` rodou em primeiro plano e levou 169,57 s. Na S45 (#64), a suíte passou de 180 s (825 testes) e o harness mandou o `pnpm test` do implementer para segundo plano de novo, o que abriu a disputa do A84. Na S50 (#67), as duas chamadas do implementer rodaram o `pnpm test` em primeiro plano com 600 s de tempo, e a ferramenta de shell passou as duas para segundo plano depois de 180 s. As rodadas do orquestrador, com a saída redirecionada para um arquivo, ficaram em primeiro plano (264 s e 224 s). Hipóteses não separadas: a passagem vale só dentro de subagente, ou o redirecionamento a evita. Contorno no prompt da S51: o implementer redireciona a saída para um arquivo. Na S51 (#68), o contorno falhou: as 3 rodadas do implementer, em primeiro plano, com a saída redirecionada e 600000 ms, foram para segundo plano depois de 180 s; as 2 do orquestrador (~193 s cada) ficaram em primeiro plano. Fica descartada a hipótese do redirecionamento, e a que sobra é que a passagem acontece só dentro de subagente. Sem custo: o implementer esperou e não abriu outra rodada, e o verify-gate já deixa passar o teste em segundo plano (A84). Candidato para a retro da spec B: o implementer roda só os arquivos de teste da mudança, e a suíte inteira fica com o orquestrador. Na S52 (#69), de novo nas 3 rodadas do implementer (~207 s), e sem custo: ele esperou a notificação, como pedia o prompt |
| A75 | O fix da revisão não passa por nova revisão: o passo 6 da `/ship-ticket` só repete o passo 5. No #23, o fix em Opus criou um módulo de domínio (`src/domain/auth/email-address.ts`) e um teste de fidelidade à biblioteca, que só o orquestrador leu | relatório da S32; seção "Revisão" do PR #53; seção "Revisão" do PR #54 | Aberto, 2 ocorrências, sem defeito achado. Candidato para a retro: uma revisão curta do diff do fix quando ele cria um módulo ou muda um contrato. Na S33 (#24), o fix `bbb63ea` fechou 11 achados, criou a página de erro do grupo `(auth)`, trocou `PrivateAreaError` por `PageError` e acrescentou testes; só a sessão leu o diff |
| A76 | O CI roda o `pnpm lint` antes do `pnpm typecheck`, que roda o `next typegen`. Num checkout limpo, o tipo global `PageProps` não existe, e as regras tipadas do lint dão `no-unsafe-assignment`. No local, os tipos de execuções anteriores continuavam no disco, e o lint passava. No #23, o `ci` ficou vermelho (6 erros), e o `ca23205` escreveu o tipo das props à mão | relatório da S32; run do `e9f74b5`; PROPOSTA issuecomment-7290909713 do #23 | Corrigido no template: o `ci.yml`, o passo 5 da `/ship-ticket` e o `implementer.md` rodam o typecheck antes do lint. No projeto, entrou no PR #56 (S35). Até lá, o prompt manda rodar o lint com a `.next` apagada, na ordem atual do CI |
| A70 | O fecho do passo 10 da `/ship-ticket` termina em "Depois: `/clear` e `/ship-ticket`", sem o `/usage` nem o `/relatorio-sessao`, que vêm antes do `/clear` nesta jornada | relatório da S31 | Aberto, 1 ocorrência, sem efeito: o usuário seguiu o formato de abertura. A `relatorio-sessao` existe só no projeto, então o candidato para a retro é o fecho citar o relatório da sessão quando o projeto tiver um |
| A71 | O `mattpocock-skills:code-review` pede os subagentes em primeiro plano, e na S31 eles rodaram em segundo plano. O verify-gate deixa passar o `Stop` com um agente em andamento | relatório da S31 | Aberto, 1 ocorrência, sem efeito observado. Observar: o risco é a sessão encerrar o turno antes de os reviews voltarem |
| A72 | O molde do campo "Decisões" da `relatorio-sessao` tem a forma de uma decisão (`<decisão · quem decidiu · onde>`) e não diz como separar várias. Na S31, sete decisões vieram ligadas pelo mesmo `·`, e só dava para separar pelo sentido | `.claude/skills/relatorio-sessao/SKILL.md:25` do projeto; relatórios da S31, da S33 e da S34 | Corrigido no projeto no PR #56 (S35), depois de 3 ocorrências, fora do template: uma decisão por item de lista. O relatório da S35 já veio assim. Na S33, quatro decisões vieram na mesma linha, separadas por `;`. Na S34, três decisões vieram na mesma linha, ligadas pelo mesmo `·` que separa as partes de cada uma. Entra na R0.9d |
| A77 | A linha `Métricas:` não diz o que é um item de `ASSUMPTION:`. O passo 10 da `/ship-ticket` conta "os itens", e um comentário sem lista numerada fica ambíguo. A sessão inferiu do #23: o isolamento conta 1, e cada item de tela conta 1 | relatório da S33; issuecomment-7316005922 do #24 | Corrigido no template: cada item numerado de um comentário `ASSUMPTION:` conta um, e um comentário sem itens numerados conta um. No projeto, entrou no PR #56 (S35) |
| A78 | Uma falha no projeto `chromium` do Playwright impede o projeto `password-reset` de rodar, e, segundo o relatório, cada execução do E2E gera um segredo novo do Better Auth, que invalida o cookie salvo do titular. Para o vermelho por mutação dos testes da equipe, o implementer precisou de builds extras e de execuções `--no-deps`, só da equipe. Segundo o relatório, o Chromium do Playwright roda com o bfcache desligado, e o vermelho do achado 3 (a tela restaurada pelo "Voltar") mostra só a mudança no histórico | relatório da S33; `playwright.config.ts` do projeto; PR #54, achado 3 | Aberto, 1 ocorrência, com custo em execuções e cota. Candidato para a skill `testing-stack` (R0.s): como rodar um projeto dependente sozinho, o que invalida o cookie salvo e o limite do bfcache nos testes do "Voltar" |
| A79 | O passo do plano no prompt de abertura de um ticket (a sessão mostra o plano, e o usuário o leva à sessão acompanhada antes da `/ship-ticket`) não pede conferir os nomes novos contra o `GLOSSARY.md`. No #25, o plano chamou a limpeza da A2.14 de `deleteAccountsWithoutProfile`, com *account* para a Conta. Nem a sessão nem a revisão do plano na sessão acompanhada pegaram; a revisão de padrões pegou (achado 6), e a troca virou o fix `d0f1ece` e a ASSUMPTION 3 | relatório da S34; PR #55, achado 6; issuecomment-7326740392 do #25; entrada "Revisão do plano do #25" | Aberto, 1 ocorrência, sem defeito no merge: a revisão de padrões pegou. Candidato para a retro: o passo do plano lista os nomes públicos novos (funções, arquivos e constantes) com o termo do `GLOSSARY.md` de cada um, e a sessão acompanhada confere essa lista |
| A80 | A revisão de spec do `/mattpocock-skills:code-review` roda antes do PR e aponta como falta o que só o corpo do PR ou o plano aprovado registram. No #25, foram o resultado do U12 (achado 12), a verificação (achado 13) e a contagem devolvida pelas funções, que estava no plano (achado 14): metade dos rejects do ticket | relatório da S34; PR #55, achados 12 a 14 | Aberto, 1 ocorrência registrada, sem custo além dos vereditos. Observar nos tickets da spec B. Candidato: a `/ship-ticket` passa ao revisor de spec o plano aprovado e a lista do que o corpo do PR vai registrar |
| A81 | O prompt da R0.9d (S35) pedia, no passo 3, todos os itens das propostas, e no passo 5 mandava a `next-architecture` ficar igual à do template. Três itens eram dessa skill (#23 item 4; #24 itens 2 e 3 do issuecomment-7315508026), e a sessão parou com eles fora. A sessão acompanhada não conferiu o destino de cada item antes de escrever o passo 5 | relatório da S35; parada do passo 8; PR #56 | Corrigido na hora: os três itens entraram no template (`7e3b100`), e a sessão copiou a skill de novo. É o A33 de novo: um fato do ambiente que o prompt não conferiu. Candidato para o formato de abertura: antes de fixar um arquivo igual ao template, conferir se algum item da sessão o muda |
| A82 | Na publicação do PR #56, um `sed` apagou as barras invertidas de uma linha do corpo do PR já criado (corrigido com `gh pr edit`), e um comando encadeado falhou numa parte, e o push seguinte rodou assim mesmo. O `CLAUDE.md` do projeto já pede Edit/Write para texto longo e proíbe o pipe antes de `&&`, mas não fala do encadeamento com `;` | relatório da S35 | Aberto, 1 ocorrência, sem efeito no resultado: o push estava aprovado, e o corpo publicado ficou certo. Candidato para a retro: o gotcha do `CLAUDE.md` cobre o encadeamento num passo que publica |
| A83 | A contagem da linha `Métricas:` e o preflight da `/ship-ticket` usam `jq` escrito à mão: 6 erros na contagem e 2 no preflight. São os "`gh issue view` recusados" da evidência, que eram erros de `jq` e de flags | relatório da S36 (N1); transcrições citadas no `RETRO:` | Aprovado na retro da A: um script que reusa o parser do `retro-evidence.mjs` imprime a linha `Métricas:`, e o passo 10 o chama |
| A84 | O banco de teste não tem trava: duas rodadas ao mesmo tempo se destroem (mesma causa do A74 e dos 4 bloqueios falsos do verify-gate) | relatório da S36 (N2); #10, #13, #23 | Adiado na retro da A: nada se repetiu desde o gotcha de 26/11, e falta ver o tempo-limite do hook `Stop`. Candidato: o `globalSetup` pega uma trava consultiva. Voltou na S45 (#64): o verify-gate rodou as suítes de banco enquanto o `pnpm test` do implementer corria em segundo plano, com falhas falsas (`database "dg_formacao_test" does not exist` e contagens dobradas no seed). O `pnpm test` em segundo plano é um comando de shell, e o verify-gate só deixa passar com `subagent`, `teammate` ou `workflow` na lista (A40). 2 ocorrências; sobe de prioridade para a retro da spec B. Corrigido no template em 06/12 (`3af8844`): o verify-gate também deixa passar o `Stop` com um `shell` em segundo plano cujo `command` roda os testes (`vitest`, `playwright`, `pnpm test` e `pnpm test:*`); um servidor de desenvolvimento continua conferido. Falta o projeto receber o hook (usuário, `apply-template --only`). A causa de fundo, um banco de teste sem trava, segue aberta |
| A85 | O `retro-evidence.mjs` rotula os sinais pelo texto do resultado, não pela causa: os "`gh issue view` recusados" eram erros de `jq` e os "`Edit` com access_denied" eram `old_string` não encontrado. A lista de ponteiros omite parte das ocorrências ("+7"), e o quadro "Sessões" não separa o custo por papel (a S36 mediu o A42 com um script à parte) | relatório da S36; `retro-spec-3.md:300-302` | Aberto, 1 ocorrência. O custo por papel já foi aprovado no A42. Candidato: classificar os erros por causa e listar todos os ponteiros |
| A86 | O primeiro `apply-template --only ... --force` não gravou nada e a árvore ficou limpa; rodado de novo, funcionou. O prompt pedia dois comandos (com e sem `--dry-run`) e trazia só o segundo escrito | relatório da S38 | Aberto, 1 ocorrência, causa não identificada. Se repetir, o prompt traz os dois comandos escritos. Na S51, pode ter sido a 2ª ocorrência: no início da sessão a sincronia da `/ship-ticket` não estava aplicada, e só entrou quando o usuário rodou o `apply-template` de novo. O passo 1 da sessão conferiu com `diff --no-index`, e por isso o problema foi pego (contorno do A101) |
| A87 | O `cd` do Bash persiste entre chamadas e mudou o diretório de trabalho da sessão | relatórios da S37 e da S38 | Aberto, 2 ocorrências. Candidato a gotcha de uma linha no template: caminhos absolutos, sem `cd` solto |
| A88 | O `skill-identifiers.mjs` só deixa de listar uma citação dentro de uma seção com "Unverified" no título; o prompt da S38 dizia só "não verificada" | relatório da S38 | Aberto, 1 ocorrência. Candidato: corrigir o texto do prompt, não o script |
| A89 | O `gh issue create` recusa corpo acima de 65.536 caracteres; o `gh issue edit --body-file` aceitou 84.917, e o publicado ficou idêntico ao rascunho. Nada no harness prevê o limite | relatório da S39 (#59) | Aberto, 1 ocorrência. Candidato: a receita "criar enxuto e editar" no F2 do playbook, marcada como comportamento observado, não documentado |
| A90 | A `to-spec` do Matt manda aplicar `ready-for-agent` ao publicar, contra o F2 do playbook e o `CLAUDE.md` do template | relatório da S39 | Já coberto pelo playbook e pelo template; a sessão seguiu o harness. Sem mudança |
| A91 | O `docs/agents/issue-tracker.md` do projeto, gerado pelo setup das skills do Matt, manda heredoc para corpo longo; o `CLAUDE.md` do template manda Write com `--body-file` | relatório da S39; A19 | Aberto. No projeto, a linha muda no PR `docs/` dos desvios da spec B. No harness, candidato: o bootstrap do playbook ajusta essa linha depois do setup |
| A92 | `gh issue view <n> --comments` sem TTY devolveu saída vazia com exit 0; a sessão leu a issue por `--json body` | relatório da S40 | Aberto, 1 ocorrência. Candidato: o prompt F3 do playbook lê a issue por `--json body,comments`. 2ª ocorrência na S60 (#73), sem custo além de uma releitura com `--json`. 3ª ocorrência na S62 (#74). 4ª ocorrência na S63, já evitada pelo aviso do prompt |
| A93 | O `--jq` acrescenta um `
` ao corpo baixado, e um `cmp` direto com o arquivo publicado nunca dá idêntico | relatório da S40 | Aberto, 1 ocorrência. Candidato: a receita de publicação da spec (com o A89) compara ignorando o `
` final |
| A94 | Respostas prontas da sessão acompanhada com erro que a sessão do projeto pegou: na Q1, nomes de código para o texto da spec, contra a regra do `CLAUDE.md` do projeto; na Q2, um argumento ("a diferença já existe na biblioteca") dado sem conferir o `afterSignIn` e o `countFailedSignIn` | entradas da S40 e da S41 | Aberto, 7 ocorrências (07/12, S46: o prompt pediu rodar `db:roles`, `db:migrate` e `db:seed` sem conferir que os scripts leem segredos do `.env.local`, que o agente não pode abrir; 06/12: os PRs #95 a #98 do Dependabot passaram por duas conferências sem ser vistos, porque a sessão acompanhada olhou só os PRs que esperava. S41: o Status "a implementar" pedido para todas as linhas da 1.10; o prompt que dizia que a sessão não usava o banco local e pedia `pnpm test`; a convenção do `CONFIG.md` apontada como se fosse uma seção "Unverified"). Candidato: no `prompt-sessao-acompanhada.md`, conferir no código o caminho de que a recomendação depende antes de escrevê-la, e não pôr código nem caminho no texto proposto para uma spec 8ª ocorrência (08/12, S53): o prompt da #70 citou o Next.js 16.4, a versão dos requisitos e do ADR-007, sem conferir o `package.json`; o projeto está no 16.5.0. Sem custo: a sessão leu a documentação do pacote instalado |
| A95 | O passo do `skill-identifiers.mjs` na sincronia `docs/` não traz a contagem de referência: a S41 tentou comparar com uma worktree de `origin/main` sem `node_modules` (28 citações) contra a branch (22). A referência certa estava nesta jornada: 22 deixadas pela S38 | relatório da S41 | Aberto, 1 ocorrência. Candidato: o prompt da sincronia traz a contagem da sincronia anterior, e o playbook diz que o script roda com `node_modules` instalado |
| A96 | Sem argumento, a `/ship-ticket` propõe o ticket aberto e desbloqueado de menor número mesmo com `ready-for-human`, e o preflight do `ticket-state.mjs` não confere esse label. Na spec B, a #61 é o primeiro ticket, e a #78 e a #86 (do usuário) ficam desbloqueadas no meio da fila. Ligado ao A23 | relatório da S42; `templates/project/.claude/skills/ship-ticket/SKILL.md:14` | Aberto, 1 ocorrência, contornado: os prompts passam o número do ticket. Candidato: a seleção filtra `ready-for-agent`, e o preflight falha num ticket `ready-for-human` (teste primeiro, no `tests/`) |
| A97 | A regra "um comando por chamada" ao publicar (`CLAUDE.md` do template, Gotchas) pediu 81 chamadas na publicação do F5: 31 criações e 50 arestas `blocked-by`. A S42 gastou 37% da janela de 5 h, contra 20% no F5 da spec A (21 tickets) | relatório da S42 | Aberto, 1 ocorrência. Candidato: a regra vale para comandos encadeados com `;` ou `&&`; um script versionado que publica e para no primeiro erro conta como um comando |
| A98 | Os verificadores do F5 (cada critério, NF e item de Segurança com um único dono; publicado igual à tabela aprovada) ficaram na pasta temporária da S42 e somem com ela, como os do A14 | relatório da S42 | Aberto, 1 ocorrência. Candidato: levá-los ao `scripts/` do harness, com teste, para o F5 das próximas specs |
| A99 | A prova da B6.2 na spec B (`community/profile`) não mostra a política de segurança: o endpoint não tem essa chave. A prova certa é o GraphQL `isSecurityPolicyEnabled` e `securityPolicyUrl`, conferido pela sessão acompanhada em 05/12 (false antes do merge). O comando da linha **Prova** não rodou no F2 nem no F3 | relatório da S43; PR #92 | Aberto, 1 ocorrência. Candidato: no F3, a crítica roda cada comando de prova que já pode rodar, ou marca a linha como não conferida |
| A100 | O `ticket-state.mjs metrics` conta os `ASSUMPTION:` por uma regra fixa de leitura dos comentários, e o primeiro comentário do implementer agrupa 4 itens; a contagem pode divergir da manual | relatório da S43 | Aberto, 1 ocorrência, sem custo medido. Candidato: o implementer escreve um `ASSUMPTION:` por linha, e o script conta linhas |
| A101 | A pré-condição do usuário no "Antes de colar" (o PR de manutenção dos alertas do Dependabot mergeado) não estava cumprida e ninguém a conferiu; a #62 ligou as atualizações de segurança, e o Dependabot abriu o PR #93 na hora, como a sessão acompanhada tinha previsto | relatório da S43; PR #93 | Aberto, 1 ocorrência, impacto baixo (dependência de desenvolvimento, aviso já público). Candidato: a pré-condição verificável vira o passo 1 da sessão, com o comando que a confere |
| A102 | A revisão do diff do fix com `code-review` e `xhigh <sha antes do fix>` (passo 6 da `/ship-ticket`) revisou o conteúdo inteiro do commit-base, não só o diff do fix, e repetiu achados já corrigidos. Confirma o "Não verificado" do bloco 1 da retro da spec A | relatório da S44; PR #99; relatórios da S48 e da S49 | Corrigido no template (`917c413`): o passo 6 da `/ship-ticket` passa `xhigh <sha antes do fix>..HEAD`, porque a documentação do `/code-review` aceita intervalo de revisões como alvo, e um sha sozinho é lido como aquele commit. Foram 3 ocorrências (S44, S48 e S49), todas conferidas à mão. Sincronizado no projeto pelo PR #107 (S51). Confirmado na S51: `code-review xhigh a08e15b..HEAD` revisou só o fix, sem repetir achados. Resolvido |
| A103 | O `prettier --check .` do CI pega arquivos que só existem no CI (o `results.sarif` do gitleaks), e o teste que chama `bash` pegou o stub do WSL no Windows em vez do Git Bash; nenhum dos dois aparece no ambiente local | relatório da S44; commits `f443af2` e `58a3c3a` | Aberto, 1 ocorrência, custou 1 CI vermelho e 1 bloqueio útil do verify-gate. Candidato: no `CODING_STANDARDS.md` do template, teste que chama shell usa `node`, e passo de CI que grava arquivo grava fora da raiz ou no `.prettierignore` |
| A104 | Os nomes `$label` do Vitest cortam rótulos com mais de cerca de 40 caracteres, e a busca da falha pelo nome no teste do auxiliar do console quebrou | relatório da S45 | Aberto, 1 ocorrência, contornado na S45. Candidato, se repetir: uma linha no `CODING_STANDARDS.md` sobre nomes de teste parametrizado |
| A105 | Senhas fictícias escritas como literais num teste (31 e 32 caracteres, para a B7.4) dispararam a regra `generic-api-key` do gitleaks no CI. O gitleaks lê o patch de cada commit do PR, então a correção pediu reescrever a branch, e o force-push, bloqueado pelo `git-guardrails` como deve, foi rodado pelo usuário | relatório da S48; PR #104 | Aberto, 1 ocorrência, custou 1 CI vermelho e 1 force-push do usuário. Candidato: regra no `CODING_STANDARDS.md` do template ou no implementer, segredo de teste montado em tempo de execução (`'x'.repeat(32)`), nunca literal |
| A106 | O `parseFindings` (`.claude/scripts/findings.mjs`) lê só a primeira tabela com coluna de veredito e para na primeira linha sem veredito. Com duas tabelas de findings no corpo do PR, a linha `Métricas:` contou 7/7/0 em vez de 7/9/1 | relatório da S48; PR #104 | Aberto, 1 ocorrência; contornado unindo as tabelas. Candidato: o parser lê todas as tabelas com coluna de veredito, com teste em `tests/` |
| A107 | O implementer gravou por cima de um arquivo que o orquestrador tinha deixado no scratchpad (`assumption-66.md`): os dois usam a mesma pasta e escolhem nomes parecidos | relatório da S49 | Aberto, 1 ocorrência, sem custo relatado além de refazer o arquivo. Candidato: a `/ship-ticket` e o implementer gravam no scratchpad com prefixo próprio (por exemplo `orch-` e `impl-`) |
| A108 | O orquestrador rodou o `typecheck` e o `lint` em paralelo, contra a ordem do passo 5 da `/ship-ticket`, e repetiu o `lint` sozinho | relatório da S52 | Aberto, 1 ocorrência, custo de uma rodada do `lint`. Se repetir, o passo 5 diz que os comandos rodam um por chamada, em sequência |
| A109 | A limpeza das variáveis da Vercel no setup dos testes de banco e do servidor do e2e (`src/test/db/environment.ts` e `e2e/support/environment.ts`) ficou sem teste próprio; o vermelho só foi mostrado por mutação, com as variáveis exportadas no shell | relatório da S52; PR #109 | Aberto, 1 ocorrência. Candidato, se repetir: o `CODING_STANDARDS.md` do template diz como provar uma mudança na infraestrutura de teste |
| A110 | O implementer passou do plano liberado pela sessão acompanhada: os itens 5 a 8 da ASSUMPTION da #70 (as variáveis do export juntas, o marcador fixo no `http.target`, o registro do erro 500 de autenticação sem rota nem status, e o registro próprio da falha da limpeza) saíram como ASSUMPTION, sem NEEDS-DECISION | relatório da S53; #70 | Aberto, 1 ocorrência, sem custo: as decisões são pequenas e reversíveis, e a maioria veio de findings. Candidato, se repetir: o implementer marca como "fora do plano" a ASSUMPTION que o plano liberado não previa, para a sessão acompanhada conferir |
| A111 | A sessão do Claude Code fechou duas vezes enquanto o implementer rodava; o orquestrador o retomou com `SendMessage` | relatório da S53 | Aberto, 1 ocorrência, causa externa ao harness. Sem custo relatado além da retomada |
| A112 | A #70 saiu do F5 sem `model:opus`, mas o que ela escreve (logs e spans) pode carregar dado pessoal. A rodada em Sonnet deixou passar 2 vazamentos que a revisão pegou (a mensagem de uma query que falhou nos spans, com e-mail, nome e hash; o token do link de redefinição no `http.target`), e o orquestrador escalou para Opus | relatório da S53; PR #110 | Aberto, 1 ocorrência, custo de uma escalada e 2 rodadas de correção. Candidato para a retro da spec B: no F5, ticket cuja saída pode levar dado pessoal (logs, telemetria, exportação) recebe `model:opus`. A #71 (Sentry, "sem dado pessoal") está no mesmo caso |
| A113 | O `skill-identifiers.mjs` lista como citação sem par uma opção de biblioteca que o código deixa sem valor de propósito (`advanced.trustedProxyHeaders` do Better Auth, desligada no preview da #69): a opção não aparece em `src` porque não é escrita. A S54 contornou citando a opção pela descrição, sem o nome, e a skill ficou menos precisa | relatório da S54; PR #111 | Aberto, 1 ocorrência, sem custo além da redação. Candidato para a retro da spec B: o script aceita uma lista de exceções por skill, ou procura o identificador também nos tipos das dependências diretas |
| A114 | O passo 4 da `/ship-ticket` tem um prompt fixo para o implementer (`Ticket #<n>, spec #<spec>…`), sem lugar para o plano que a sessão acompanhada liberou. Na S55, o orquestrador passou o plano e os ajustes por um arquivo temporário, e a #71 não tem cópia dele | relatório da S55 | Aberto, 1 ocorrência, sem custo. Candidato para a retro da spec B: o passo 4 acrescenta ao prompt o plano liberado, quando houver, e o corpo do PR lista as decisões dele. 2ª ocorrência na S58 (#72): o plano liberado e os nomes públicos ficaram só no contexto da sessão, e o usuário evitou o `/clear` antes da `/ship-ticket` para não perdê-los. A ASSUMPTION da #72 guardou as decisões, mas não os nomes nem os testes |
| A115 | A liberação do plano da #71 aceitou a D4, que listava 3 falhas engolidas para o `telemetry.error`, sem comparar a lista com o código. Outras 7 falhas engolidas continuam só no log, e nem o plano, nem os reviews, nem o PR as citam | sessão acompanhada, conferência da S55; PR #112 | Aberto, 1 ocorrência, achado antes do merge e sem efeito: nenhum ambiente tem DSN ainda. Candidato: uma decisão de plano que enumera pontos do código traz a busca que gerou a lista e o destino de cada ocorrência, inclusive das que ficam de fora (mesma família do A33). 2ª ocorrência em 10/12: o comentário da sessão acompanhada na #72 também saiu incompleto. Faltam `sign-in-record-failed` e `sign-in-failed-sign-ins-update-failed`, que num login recusado respondem 401 e não chegam ao Sentry. O achado veio da conferência da tabela da S56, que tinha o mesmo erro |
| A116 | O roteiro da #61 manda rodar a parte 1 do script de papéis com uma URL sem `sslmode`. O script passa a URL direto ao cliente, que então conecta sem criptografia, e o Supabase aceita conexão sem SSL por padrão. O `create role` leva as três senhas em texto. Os critérios de TLS da #79 e da #84 cobrem só as execuções dos pipelines, não a parte 1 rodada à mão | sessão acompanhada, conferência da S57; #61 | Aberto, 1 ocorrência, achado antes de o usuário rodar o comando. Contorno: `sslmode=verify-full&sslrootcert=<arquivo da CA>` na URL. Candidato: o script recusa, fora do banco local, uma URL sem `verify-full` e a CA, também na parte 1 (extensão do critério da #79) |
| A117 | O roteiro da #61 marcou como "não verificado" o que uma busca na documentação oficial responde: a verificação em duas etapas da Vercel, do Resend e do Better Stack. A recomendação da D5 se apoiava na falta de 2FA próprio da Vercel, que existe | sessão acompanhada, conferência da S57; #61 | Aberto, 1 ocorrência, sem custo além da conferência. Candidato: num passo de pesquisa, "não verificado" vem depois de uma busca no site do provedor, e não só da leitura das páginas já citadas na spec |
| A118 | O shell do implementer passou `pnpm lint` e `pnpm test` para segundo plano depois de 120 e 180 s, mesmo com o tempo máximo pedido no passo 4 do `implementer.md` | relatório da S58 | Aberto, 1 ocorrência, sem custo relatado: a verificação terminou com exit 0. Candidato, se repetir: o passo 4 manda esperar a tarefa de segundo plano e ler o código de saída, em vez de supor que o comando terminou. 2ª ocorrência na S62: as duas execuções de `pnpm test` dos implementers foram para segundo plano depois de 180 s, contra a regra do `CLAUDE.md` do projeto ("Never run the database suite in the background"). Cada implementer esperou o fim, sem execução concorrente. 3ª ocorrência na S65: o implementer encerrou o turno mais de uma vez enquanto esperava a própria tarefa em segundo plano, e as notificações intermediárias chegavam sem resultado. Sem custo relatado além das voltas. 4ª ocorrência na S67: os dois implementers relataram o `pnpm test` movido para segundo plano aos 180 s, com uma execução só, verde. Com 4 ocorrências, vai à retro da spec B 5ª ocorrência na S68: o `pnpm test` do implementer passou para segundo plano aos 180 s. 6ª ocorrência na S69: as duas chamadas do implementer, sem execução paralela. |
| A119 | O implementer viu, na saída de um `gh issue view`, um bloco com aparência de lembrete do sistema que pedia para checar o rate limit e esperar, e o ignorou | relatório da S58 | Aberto, 1 ocorrência, sem efeito. A sessão acompanhada não achou o texto em nenhuma issue nem PR citados, e desde 01/12 nenhum comentário é de outra conta além do Dependabot: a origem não é conteúdo de terceiros no repositório. Comportamento certo do agente; sem mudança no harness |
| A120 | O `skill-identifiers.mjs` confere identificadores e arquivos citados nas skills, mas não os nomes de teste, que as skills citam como prova de cada regra. A S59 escreveu um script avulso para isso, no scratchpad | relatório da S59; PR #115 | Aberto, 1 ocorrência, sem custo além do script. Candidato para a retro da spec B: o script também lista os nomes de teste citados (entre aspas, depois de um arquivo `*.test.ts`) que nenhum teste tem. 2ª ocorrência na S63: outro script avulso conferiu 45 nomes de teste citados nas skills |
| A121 | O `src/lint/boundaries.test.ts` passou a levar de 126 a 186 s localmente depois da #73, com timeouts aleatórios relatados pelo implementer. O job `ci` foi de 8m03s (PR #114) para 10m16s (PR #116) | relatório da S60; PR #116; S65 (#76) | Aberto, 2 ocorrências. Na S65 o caso `a module imports its own internal files` estourou o limite de 30 s em três rodadas locais seguidas (33,7 s sozinho; 58,6 s no commit anterior às correções), sem o diff tocar o lint, e parou a `/ship-ticket` antes do commit. No CI do merge da #75 (`564072d`) o mesmo caso levou 9,5 s e o arquivo, 62,8 s. Risco: teste instável no CI e mais cota por rodada; a `/ship-ticket` não tem caminho para falha local causada pela máquina. Candidato para a retro da spec B: medir o tempo por caso e agrupar os exemplos do lint numa só execução do ESLint. Fecho da S65: 6 rodadas locais estouraram (30,7 a 58,6 s); depois do aval do usuário não havia processo da sessão a encerrar, e o arquivo sozinho passou (69 de 69). O `stuck` do Opus pelo teste parou o passo 7 da `/ship-ticket` com o trabalho pronto. Cada ticket que falta na spec B roda esse arquivo, por isso a correção foi antecipada no ticket #125, aberto com a aprovação do usuário em 13/12. 3ª ocorrência na S66 (B6.10 do #124, na `main` em `b529c28`): dois casos estouraram os 30 s (33,7 s e 45,8 s) na primeira rodada do `pnpm test`, e a segunda passou sem mudança. Corrigido na S67 (PR #129, fecha a #125 no merge): com `import/ignore` de `node_modules` e o alias dos exemplos corrigido, o arquivo leva 10,4 s localmente (5 rodadas, caso mais lento 2,93 s) e 12,9 s no CI, contra 52,1 s no `22048a1`; o passo `pnpm lint` do CI caiu de 88 s para 16 s. Fecha com o merge do #129 |
| A122 | O E2E local falha no `error-reporting.spec.ts` quando o build sai com `APP_ENV=ci`; precisa de build com `APP_ENV=local`. A linha do `pnpm test:e2e` no `CLAUDE.md` do projeto não diz isso | relatório da S60 | Aberto, 1 ocorrência. Candidato: a linha do `CLAUDE.md` do projeto diz com qual `APP_ENV` o build local do E2E é feito. 2ª ocorrência na S62, com o sintoma oposto: o build leu `APP_ENV=local` do `.env.local`, e o E2E com `CI=true` falhou até o build ser refeito com as variáveis do passo de build do `ci.yml`. Hipótese: o `APP_ENV` do build tem de bater com o dos servidores do E2E, que segue o `CI`. Vai à sincronia da S63. Fechado na S63 (PR #119): pelo código, o `APP_ENV` do build fica fixo no HTML e tem de bater com o dos servidores do E2E; a linha do `CLAUDE.md` passa a exportar as variáveis do build do CI. A causa exata da S62 ficou sem isolar, porque a sessão não lê o `.env.local` |
| A123 | O limite de 5 h interrompeu os dois revisores do `mattpocock-skills:code-review`; o orquestrador os retomou com `SendMessage` depois do reset | relatório da S60 | Aberto, 1 ocorrência, causa externa (cota), mesma família do A111. Sem custo além da espera |
| A124 | O `.prettierignore` do projeto ignora `.claude/` inteiro ("managed by claude-sdd-harness"), mas as skills de `.claude/skills/` são do projeto. O `format:check` não pega uma tabela desalinhada numa skill, e a S61 alinhou a tabela à mão, com um script no scratchpad | relatório da S61; PR #117 | Aberto, 1 ocorrência, sem custo além do script. Candidato para a retro da spec B: o ignore cobre só o que o template copia (hooks, agents, scripts e as skills do harness), e as skills do projeto passam pelo Prettier |
| A125 | O CI roda o E2E inteiro num PR só de documentação (10 min no #117), e o `gh pr checks --watch` estourou o timeout de 10 min do shell | relatório da S61 | Aberto, 1 ocorrência. Um filtro de caminhos no workflow deixaria o check obrigatório sem rodar e o ruleset bloquearia o merge. Candidato: o job roda sempre, mas pula os passos de build e E2E quando o diff só toca `.claude/skills`, `docs/` e `GLOSSARY.md` |
| A126 | A conferência do plano da #74 pela sessão acompanhada aceitou "a URL do heartbeat nunca vai ao log nem ao Sentry" olhando só o erro do adaptador. A instrumentação automática levava a URL inteira, com o token no caminho, ao span do fetch do Next.js e ao breadcrumb `http` do Sentry. O review pegou (achados 1 e 2 do PR #118) | relatório da S62; PR #118 | Aberto, 1 ocorrência, corrigido antes do merge. Candidato: quando um segredo vai numa URL, a conferência do plano pergunta pelos spans de saída e pelos breadcrumbs, e não só pelo erro |
| A127 | O `ticket-state.mjs metrics` conta como ASSUMPTION todo item numerado do comentário `ASSUMPTION:`. Desde que o comentário passou a levar o plano liberado (fluxo do A114), as listas numeradas do plano também contam: a #75 deu `assumptions=5` para 3 ASSUMPTION (2 itens do plano + 3) | relatório da S64; `templates/project/.claude/scripts/ticket-state.mjs` (`itemsOf`) | Aberto, 1 ocorrência notada; as métricas da S60 e da S62 também podem estar infladas. Candidato para a retro da spec B: o `itemsOf` conta só os itens da seção cujo título tem "ASSUMPTION", quando houver uma, com o caso no teste do script. 2ª ocorrência na S67: `assumptions=3` na #125 para uma ASSUMPTION só, por 3 passos numerados do plano no mesmo comentário 3ª ocorrência na S68: `assumptions=11`, contando 5 decisões e 5 ajustes numerados do plano mais 1 da correção. |
| A128 | O teste dos 70 mil da #75 somou 61 s ao passo `pnpm test` do CI (3 min 41 s → 4 min 42 s), contra os 10 a 20 s que o plano estimou pela medição local | relatório da S64; runs 49005430908 e 49035902691 | Aberto, 1 ocorrência. O plano mediu a exclusão, mas não o preparo das 70 mil contas no Postgres do CI. Candidato: o plano de um teste de volume mede o teste inteiro antes de estimar o efeito no CI. Mesma família do A121 (tempo de teste) |
| A129 | A conferência do plano da #76 pela sessão acompanhada aceitou o prazo que cancela a consulta com `.signal()` e até pediu a citação do arquivo de tipos, mas não perguntou o que o cancelamento faz na pool da aplicação, que é compartilhada. A revisão achou que ele podia derrubar a consulta de outra requisição (`CONNECTION_DESTROYED`, reproduzido no Postgres local) e não cumpria o prazo atrás de uma consulta curta. Escalada para Opus | relatório da S65; PR #121 (achado R1 + E1); #76 (issuecomment-7663128266) | Aberto, 1 ocorrência, corrigido antes do merge. É o 2º furo de correção na conferência de plano da spec B, depois do A126. Candidato: quando o plano cancela, interrompe ou limita no tempo uma operação num recurso compartilhado (pool, conexão ou fila), a conferência pergunta o que acontece com os outros usuários desse recurso |
| A130 | A regra do `ASSUMPTION (substitui <url>):` está no `implementer.md` e no cabeçalho do `ticket-state.mjs`, mas não no `CLAUDE.md` do template nem na `/ship-ticket`. Na S65 quem trocou o mecanismo depois da revisão foi a sessão principal, e um comentário dela precisou ser editado para a contagem sair certa | relatório da S65; `templates/project/CLAUDE.md` (linha do `ASSUMPTION:`) | Aberto, 1 ocorrência, sem custo além da edição. Candidato para a retro da spec B: a linha do `CLAUDE.md` do template ganha a forma `ASSUMPTION (substitui <url>):`, que vale também para a sessão principal |
| A131 | A sessão acompanhada recomendou o merge direto do #124 (`better-auth` 1.7.29 → 1.7.30) só pelo CI verde, sem ler a B6.10 nem o `docs/agents/dependabot.md` do projeto: toda atualização do Better Auth passa antes por uma sessão do agente (notas da versão, `pnpm test`, `pnpm test:e2e` e comentário no PR). O usuário fez o merge seguindo a recomendação | entrada "Merge do #121 e conflitos do Dependabot"; PR #124 | Aberto, 1 ocorrência. Remédio feito na S66: conferência da B6.10 depois do merge, comentada no #124 (issuecomment-7673219311), sem mudança de código. Candidato: o ritual da sessão acompanhada, ao listar PR do Dependabot, cita o `docs/agents/dependabot.md` e separa os que pedem sessão do agente antes do merge |
| A132 | O procedimento da B6.10 (`docs/agents/dependabot.md`, do projeto) cita `pnpm test` e `pnpm test:e2e`, mas não o `pnpm install --frozen-lockfile` nem o `pnpm build` com as variáveis do `ci.yml` de que o E2E depende. Também manda ler só as notas da versão, e a subida transitiva do `@better-auth/utils` (0.5.1 → 0.5.2, comparação de senha em tempo constante) estava só no lockfile | relatório da S66; #124 (issuecomment-7673219311) | Aberto, 1 ocorrência, sem custo: a S66 fez os passos que faltavam. Candidato para a próxima sincronia `docs/` do projeto: o procedimento lista install, build e testes na ordem, e manda ler também o diff do lockfile nos pacotes do mesmo escopo (`@better-auth/*`) |
| A133 | A PROPOSTA da #75 tinha três imprecisões: atribuía ao NF-6 o limite de 65.535 valores (é a B4.13), dizia que as três limpezas comparam valores (só duas) e que as três passam ids por CTE (só a de contas). A sincronia da S66 as achou ao conferir o texto contra o código | relatório da S66; PR #128; #75 (issuecomment-7673493287) | Aberto, 1 ocorrência, corrigido antes do merge. A conferência da tabela funciona como portão. Candidato, se repetir: quem escreve a PROPOSTA confere cada critério e cada teste citado no código antes de publicar |
| A134 | O `ticket-state.mjs preflight` reprova um ticket sem spec-pai (`FAIL spec ready-for-agent (no parent spec)`), e o passo 2 da `/ship-ticket` manda parar. Os tickets fora das specs (#48, #125 e #126) existem por decisão do usuário | relatório da S67; #125 | Aberto, 1 ocorrência, custo de uma pergunta ao usuário. Candidato para a retro da spec B: o preflight aceita um ticket sem spec-pai quando ele diz no corpo que é "fora das specs" (ou tem um rótulo próprio), e o teste do script cobre o caso. Até lá, o prompt de um ticket fora das specs avisa a sessão |
| A135 | O `pnpm install --frozen-lockfile` falhou uma vez no Windows (`concurrent package import did not settle`, ao renomear o `next`) e passou na repetição | relatório da S67 | Aberto, 1 ocorrência, causa externa (pnpm no Windows), sem custo além da repetição |
| A136 | A tabela de findings da `/ship-ticket` (passos 6 e 8) e a linha `Métricas:` não preveem um achado que a RNF-SEG-13 proíbe descrever no PR: os dois contam um a menos que o relatório, e o registro privado não tem passo | relatório da S68; `templates/project/.claude/skills/ship-ticket/SKILL.md` | Aberto, 1 ocorrência, custo de uma decisão que ficou só no chat. Candidato para a retro da spec B: a skill conta o achado sem descrevê-lo e para, para o usuário decidir o registro privado antes de a sessão acabar |
| A137 | Os ajustes de plano da sessão acompanhada citaram caminhos de arquivo, que o `CLAUDE.md` do projeto proíbe em tickets; a sessão do projeto reescreveu pelo papel dos arquivos | relatório da S68; #77, comentário 7676017849 | Aberto, 1 ocorrência, sem custo além da reescrita. Vale desde já: os ajustes de plano descrevem os arquivos pelo papel |
| A138 | O prompt da S69 dava o merge do #130 como feito, e ele estava aberto. O passo 1 (`git pull` com o critério do merge no log) pegou a diferença | relatório da S69 | Aberto, 1 ocorrência, sem custo: o plano é só leitura e o merge veio antes da `/ship-ticket`. Vale desde já: uma pré-condição que depende do usuário entra como passo verificável, e não como fato no cabeçalho do prompt |
| A139 | O `/relatorio-sessao` digitado pelo usuário chegou à S70 como texto e não abriu a skill. A sessão seguiu o `SKILL.md` direto, a pedido do usuário. É diferente do A9, do A15 e do A43, em que o modelo tentava abrir uma skill que só o usuário abre: aqui foi o próprio usuário. A causa não foi confirmada. A suspeita é o comando ter sido enviado pelo Remote Control | relatório da S70 | Aberto, 1 ocorrência, sem custo: o relatório saiu completo. Se acontecer de novo, anotar de onde o comando foi enviado (PC ou celular) |
| A140 | O prompt de abertura da S70 pedia uma pergunta por vez, e a `mattpocock-skills:grilling` (1.3.1) pede todas as perguntas já desbloqueadas numa rodada, cada uma com a resposta recomendada. A sessão seguiu o prompt. O mesmo grilling, em rodadas, gastaria menos turnos | relatório da S70; `grilling/SKILL.md` da 1.3.1 | Aberto, 1 ocorrência, custo de turnos a mais em 13 perguntas. Vale desde já: um prompt que usa uma skill não contradiz o método dela |
| A141 | As skills que vêm do template (`next-architecture` e `seo`) já têm conteúdo só do projeto: a `next-architecture` traz as camadas `infra/` e `jobs/`, o job diário (B4.12) e o heartbeat, da spec B. Duas consequências: o `apply-template --only <skill> --force` apagaria esse conteúdo, e o `skill-identifiers.mjs` pula essas skills, então as citações do projeto nelas não são conferidas. Na S71, a sessão acompanhada tirou a regra do curso restrito dessas skills pela razão certa (a sincronia sobrescreve), mas partiu de uma premissa que já era falsa, a de que elas só têm o texto do template | relatório da S71; diff do `origin/main` do projeto contra `templates/project/.claude/skills/` em 14/12 | Aberto, 1 ocorrência, sem custo ainda. Vale desde já: antes de um `--only --force` numa skill do template, a sessão acompanhada compara o arquivo do projeto com o do template e leva as linhas do projeto ao prompt. Candidato para a retro da spec B: o `skill-identifiers.mjs` confere as linhas de uma skill do template que não estão no template, e o `apply-template` recusa sobrescrever uma skill que tem linhas fora do template |
| A142 | O servidor MCP do Playwright não conectou (tempo esgotado em 30 s), na S74 e também na sessão acompanhada de 17/12. A S74 mediu com o `@playwright/test` do projeto, sem perda | relatório da S74 | Aberto, sem custo até aqui. Os tickets de tela não dependem dele: o E2E e as capturas usam o `@playwright/test` |
| A143 | O corpo da #135 diz quais labels ela tem, e a frase ficou velha no G2. A label já é a fonte, e a repetição no texto envelhece | "Notas" da #135 | Aberto. A S76 tira a frase da #135, e o F3 da D, a da #136. Nas próximas specs, o corpo não cita a própria label |
| A144 | No modo automático, a S75 editou os documentos com um script Node de substituição exata, e não com Edit/Write, como manda o CLAUDE.md do projeto. O hook de formatação não disparou | relatório da S75 | Aberto, 1 ocorrência, sem custo: o `pnpm format:check` passou, e `.claude/` e `docs/requisitos/` ficam fora dele de propósito |
| A145 | A seção Blocking do `docs/agents/issue-tracker.md` do projeto ensina só o `gh api .../dependencies/blocked_by`, com o id do banco. O `gh` 2.104 já aceita `gh issue create --parent <n> --blocked-by <n>,<n>`, que a S76 usou | relatório da S76 | Aberto, 1 ocorrência, sem custo. Candidato: a seção passa a mostrar as duas formas, com a do `gh` primeiro, conferida na versão instalada. Liga com o A97 |
| A146 | A `/ship-ticket` mandava rodar o `code-review` com `xhigh main`. Com um nome de branch, ele revisa a própria `main`, que não tem diff, e não revisou nada; só `main..HEAD` funcionou | relatório da S77; `templates/project/.claude/skills/ship-ticket/SKILL.md:53` | Corrigido no template (`cf53e39`): o alvo é `main..HEAD`, como a linha 67 já fazia com a correção. O usuário sincroniza o arquivo no projeto |
| A147 | O `shadcn init -b radix -y` ainda abre a escolha de preset, e os arquivos gerados importam o `cn` do pacote `cn` (do próprio shadcn, `shadcn-ui/cn`), e não o `clsx` com o `tailwind-merge` que a `ui-design-system` descreve | relatório da S77; PROPOSTA na #139 | Aberto. Vai à sincronia da skill, com as versões novas (radix-ui 1.9 e lucide-react 1.94) e as regras que o #153 tirou de "Unverified" |
| A148 | O preflight da `/ship-ticket` pede a árvore limpa, e o `next dev` acrescenta ao `AGENTS.md` um bloco novo (`nextjs-agent-upgrade`), que fica fora dos commits e volta a sujar a árvore a cada ticket | relatório da S78; `git diff` do projeto em 20/12 | Aberto. O bloco entra no próximo PR `docs/`, como o anterior, já na versão que o Next 16.5.3 escrever. Até lá, o prompt do ticket diz que ele não impede o preflight |
| A149 | O Next 16.5.2 (15/12) corrigiu 8 falhas de segurança, 5 altas, e o projeto, na 16.5.1, não recebeu alerta do Dependabot nem falha do `pnpm audit`. Os alertas estão ligados, mas a base global do GitHub ainda não lista essas falhas para o `next`. A correção só apareceu no PR semanal (#155), sem destaque | notas da 16.5.2; API de alertas e de advisories em 20/12 | Aberto, 1 ocorrência, sem exposição: não há produção no ar. Quando a base for atualizada, o `pnpm audit --audit-level high` deve barrar todo PR que ainda estiver na 16.5.1. Vale desde já: num PR do Dependabot com o Next, a sessão acompanhada lê as notas da versão. Candidato à #91 (revisões periódicas) |
| A150 | Com a máquina carregada, o `boundaries.test.ts` voltou a estourar os 30 s uma vez, depois da correção da #125 (A121), e dois E2E completos falharam por espera, em testes diferentes | relatório da S78 | Aberto, 1 ocorrência. O CI passou sem repetir teste. Se voltar, anotar os testes do E2E e o que mais rodava na máquina |
| A151 | O Dependabot propõe de novo uma versão major do `@types/node` acima do Node do projeto (a 26 no #123, a 25 no #156). O comentário `ignore this major version` fechou o #123, mas não teve efeito no #156, que acabou mergeado por engano e revertido no #157 | PRs #123, #156 e #157 | Aberto, 2 ocorrências. Correção: uma regra `ignore` para as versões major do `@types/node` no `.github/dependabot.yml`, no próximo PR `docs/`. Sai quando o projeto mudar de Node |
| A152 | O `pnpm install --frozen-lockfile` falhou duas vezes no Windows ao renomear a pasta do `next@16.5.3` ("concurrent package import did not settle"). A terceira passou sem mudança | plano da S79 | Aberto, 1 ocorrência, sem custo. A causa não foi investigada. Se voltar, anotar se havia um `next dev` ou o editor com a pasta aberta |
| A153 | O zod 4 testa se pode usar `eval` com `new Function` no primeiro schema, e o navegador relata a tentativa como violação da CSP da C5.1. A correção (`src/domain/zod-jitless.ts`, `z.config({ jitless: true })`) é global ao processo e depende de ordem: um módulo com schema que o navegador carrega precisa importar o arquivo antes. A guarda é o E2E da C5.6, que falha a tela | relatório da S79; ASSUMPTION 1 da #141; PR #158 | Aberto. Vai ao próximo PR `docs/` como regra nos Gotchas do `CLAUDE.md` do projeto, com a `PROPOSTA:` da #141. Antes, pesquisar se um ponto de entrada único do cliente (por exemplo, o `instrumentation-client.ts`) roda antes do primeiro schema e dispensa os imports |
| A154 | O implementer da `/ship-ticket` foi interrompido uma vez por uma sessão travada e retomou do estado da árvore, sem commit perdido | relatório da S79 | Aberto, 1 ocorrência, sem custo. Conta como sinal se repetir |
| A155 | A `/ship-ticket` passa ao implementer só `Ticket #<n>, spec #<spec>`. O plano aprovado e os ajustes do usuário não estavam na #142 e chegaram ao implementer por um arquivo no scratchpad, que some com a sessão | relatório da S80; `templates/project/.claude/skills/ship-ticket/SKILL.md`, passo 4 | Corrigido no template: o prompt do implementer leva o plano depois de `Approved plan:`, com os ajustes, e o implementer o segue. O passo 7 repete o passo 4, então a escalada também o leva. O usuário sincroniza a skill e o agente no próximo PR `docs/` |
| A156 | O WebKit não abriu no PC na S80 (`browserType.launch: Target page, context or browser has been closed`, também num `webkit.launch()` solto), e na conferência do plano da S79 ele tinha aberto. Os 3 testes dos três motores e os 7 do `password-reset`, que dependem do WebKit, só se confirmaram no CI, que passou com 197 | relatório da S80; log do CI do `76c99f2` | Aberto, 1 ocorrência, sem custo: o CI cobre. Se repetir, investigar a `libcurl.dll` que o `playwright install` diz faltar (A152) |
| A157 | O job `ci` estourou os 20 min duas vezes em 22/12: no `main` depois do merge do #159 (run 51171470588, cancelado) e na primeira tentativa do PR #160 (run 51176676583). Nos dois, o apt do `playwright install --with-deps` levou cerca de 15 min. Rodar de novo só o job que falhou passou | relatório da S81 | Aberto, 2 ocorrências no mesmo dia. A documentação do Playwright (docs/ci, lida em 22/12) não recomenda cache dos navegadores, porque as dependências do sistema não entram em cache, e mostra o job num contêiner `mcr.microsoft.com/playwright:v<versão>-noble`. Se repetir, vira ticket: o contêiner, na versão do Playwright do lockfile |
| A158 | O bloco `nextjs-agent-upgrade` que o `next dev` escreve no `AGENTS.md`, importado pelo `CLAUDE.md`, manda o agente seguir os lembretes de upgrade do Next. A política padrão é `security` (`agentUpgrade.md` do Next 16.5.3), e um lembrete para o `next dev` ou o `next build` do agente com instruções para relatar o upgrade. Num ticket, o agente poderia atualizar o Next fora do escopo | revisão do PR #160 | Aberto. Recomendado manter a política `security`, que é o canal que avisaria o que o Dependabot não avisou (A149), e pôr nos Gotchas do `CLAUDE.md` que um lembrete vira nota no relatório e PR próprio, nunca upgrade no ticket. Até o próximo PR `docs/`, o prompt de cada ticket diz isso |
| A159 | Na S82, o `/code-review` do passo 6 da `ship-ticket` não conhecia o plano aprovado e apontou de novo um desvio que o usuário tinha aprovado: o "Fale Conosco" no teste de componente, e não no E2E. A sessão deu o reject à mão. O `mattpocock-skills:code-review` recebe o plano no prompt, mas o built-in recebe só o alvo | relatório da S82 | Corrigido no template (`a6a9495`). Antes do implementer, a skill comenta no ticket cada desvio do plano aprovado (`Desvio aprovado: ...`), e um achado que pede o que esse comentário mudou recebe reject. O comentário também guarda o desvio no ticket, como o DESVIO do #142. Vai ao projeto no próximo PR `docs/`; até lá, o prompt de cada ticket pede os comentários |
| A160 | Um teste do WebKit que a correção não tocou (C3.11, o cabeçalho fixo) falhou 3 vezes em cerca de 200 no implementer, no PC. O CI não mediu. É o WebKit local do Windows, o mesmo do A156 | relatório da S82 | Aberto. Se falhar no CI, vira uma issue `flaky:`, pela regra da seção 9 da `ship-ticket` |
| A161 | No passo 1 da S82, a sessão encadeou o `pnpm install` e o `playwright install` com `tail`, o que esconde o código de saída e contraria o Gotcha do `CLAUDE.md`. O prompt pedia os comandos numa frase só | relatório da S82 | Aberto. O prompt da S83 pede cada comando na sua chamada, sem pipe. Se repetir assim mesmo, o Gotcha passa a citar o passo de preparação |
| A162 | Na conferência do plano do #143, a sessão acompanhada (ajuste 5) deixou o reflow só a 320 px, e as larguras de 768 e 1280 px só nas capturas. A 768 px, a linha do cabeçalho passava 35 px da janela desde o #143. Nem o teste nem a conferência visual das capturas viram o problema, e o #144 o achou ao medir | ASSUMPTION da #144; conferência do plano do #143 | Corrigido no template (`395af31`): uma checagem de layout roda na largura mais estreita de cada layout, a borda de baixo de cada breakpoint. Vai ao projeto na S84 e está na memória da sessão acompanhada |
| A163 | O `pnpm build` passou a imprimir o aviso "default secret" do Better Auth. O cabeçalho carrega o módulo de auth no prerender, e o build não tem o segredo. Em execução, com `NODE_ENV=production`, o Better Auth se recusa a assinar sem o segredo (comentário do Dockerfile), então o aviso no build é esperado | relatório da S83 | Aberto. A S84 põe nos Gotchas do `CLAUDE.md` que o aviso é esperado no build, para nenhuma sessão ir atrás dele |
| A164 | Na S84, a sessão rodou `git pull origin main` na branch para trazer o merge do #164, e o `main` local ficou atrás. O `/code-review xhigh main..HEAD` revisou também os commits do #144 e deu 9 achados no código do app | relatório da S84 | Aberto. Os prompts de sincronia agora mandam parar quando o merge falta: o usuário faz o merge, e a sessão refaz o passo 1 a partir do `main`. Se acontecer num ticket, a `ship-ticket` passa a revisar `origin/main..HEAD` depois de um `git fetch` |
| A165 | A frase do A159 na `ship-ticket` dizia que as revisões não recebem o plano, mas o passo 6 o passa ao `mattpocock-skills:code-review`. Ela também aceitava um `Desvio aprovado:` de qualquer autor, e o repositório é público | relatório e PR #165 da S84 | Corrigido no template (`f60649b`): só o `code-review` fica sem o plano, e só conta o comentário da conta em que o `gh` roda. Vai ao projeto no #165, antes do merge |

## Cota por fase

Uma linha por sessão, copiada do relatório.

| Sessão | Fase | Modelo | Janela de 5 h (antes → depois) | Semana (antes → depois) |
| --- | --- | --- | --- | --- |
| S0 | Bootstrap, passos 1 a 8 | Sonnet | não medido | não medido |
| S0b | Bootstrap, reinício e GitHub | Sonnet | 5% → 12% | 30% → 31% |
| S1 | F1 + F4 | Opus | não medido → 31% (janela nova) | 31% → 36% |
| S2 | F2 + F3 da spec A | Opus | não medido → 48% (22,7%/h nas últimas 2 h) | 36% (fim da S1) → 42% |
| S3 | F3 (lacunas 6 a 12) + G2 da spec A | Opus | não medido → 28% (6,8%/h nas últimas 3 h) | 42% (fim da S2) → 2% (depois do reset de sexta às 13:00) |
| S4 | Desvios da spec A (R0.1d) | Sonnet | não medido (1% numa janela nova, na hora do relatório) | 2% (fim da S3) → 3% |
| S5 | F5 da spec A | Opus | não medido → 20% (49,2%/h nos últimos 24 min, incluindo a sessão acompanhada) | 3% (fim da S4) → 8% |
| S6 | Sincronia do harness (R0.2d) | Sonnet | 20% (fim da S5) → 25% (30%/h nos últimos 50 min) | 8% → 9% |
| S7 | F6 + F7 do #5 | Sonnet | não medido (a sessão atravessou o fim de semana) | 9% (fim da S6) → 10% |
| S8 | F6 + F7 do #6 | Sonnet | não medido → 16% (15,7%/h nos últimos 57 min) | 10% (fim da S7) → 12% |
| S9 | F6 + F7 do #7 | Opus | não medido → 71% (22,4%/h nas últimas 2 h 19 min; projeção de 100% antes da virada) | 12% (fim da S8) → 20% |
| S10 | F6 + F7 do #8 | Opus | não medido → 69% (36,6%/h nas últimas 1 h 52 min; projeção de 100% em cerca de 51 min, antes da virada das 14:50) | 20% (fim da S9) → 29% |
| S11 | R0.3d, sincronia e "Unverified" | Opus (o prompt pedia Sonnet, A36) | 69% (fim da S10) → 88% (23,4%/h nas últimas 3 h 43 min, incluindo a sessão acompanhada; projeção de 100% em cerca de 31 min, antes da virada das 14:50) | 29% (fim da S10) → 32% |
| S12 | F6 + F7 do #9 | Opus | janela nova (virada às 14:50; outra às 21:30) → 61% (34,2%/h nas últimas 1 h 45 min; projeção de 100% em cerca de 1 h 08 min) | 32% (fim da S11) → 41% |
| S13 | F6 + F7 do #10 | Sonnet → Opus (fix do review) | não medido (a S13 rodou na janela anterior; a nova estava em 7% na hora do `/usage`, com virada às 2:50) | 41% (fim da S12) → 47%, incluindo a sessão acompanhada |
| S14 | F6 + F7 do #11 | Opus | não medido (a S14 rodou na janela anterior; a nova estava em 4% no `/usage`, com virada às 15:30) | 47% (fim da S13) → 57%, incluindo a sessão acompanhada (pesquisa e correção do A40) |
| S15 | R0.4d, sincronia do harness | Sonnet | 4% (fim da S14, janela com virada às 15:30) → 14%, incluindo a sessão acompanhada | 57% (fim da S14) → 58%, incluindo a sessão acompanhada |
| S16 | F6 + F7 do #12 | Opus | 14% (fim da S15, mesma janela, virada às 15:30) → 78%, incluindo o ritual da sessão acompanhada | 58% (fim da S15) → 67% |
| S17 | F6 + F7 do #13 | Sonnet → Opus (fix do review) | janela nova às 15:29 → 39% (virada às 20:29), incluindo a sessão acompanhada (comentários no #13 e no #17) | 67% (fim da S16) → 73%, incluindo a sessão acompanhada |
| S18 | F6 + F7 do #14 | Sonnet → Opus (fix do review) | não medido (janela nova com 3% no `/usage`, virada às 19:10) | 73% (fim da S17) → 78%, incluindo a sessão acompanhada |
| S19 | F6 + F7 do #15 | Sonnet → Opus (fix do review) | 3% (fim da S18, mesma janela, virada às 19:10) → 52%, incluindo a sessão acompanhada | 78% (fim da S18) → 84%, incluindo a sessão acompanhada (Sonnet 76%, Opus 24%) |
| S20 | R0.5d, sincronia do harness e `auth-identity` | Sonnet (sem `/clear` depois da S19, A51) | 52% (fim da S19, mesma janela, virada às 19:09) → 70%, incluindo a sessão acompanhada | 84% (fim da S19) → 87%, incluindo a sessão acompanhada |
| S21 | F6 + F7 do #16 | Opus | 70% (fim da S20, virada às 19:09) → 100% por volta das 18:50 (limite, com o implementer no passo 4); janela nova às 19:09 → 52% (virada às 00:09 de 27/11) | 87% (fim da S20) → 97%, incluindo a sessão acompanhada |
| S22 | F6 + F7 do #17 | Opus | janela nova às 13:20 → 74% (virada às 18:20) | 97% (fim da S21) → virada na sexta, 27/11, às 13:00 → 11% |
| S23 | R0.6d, sincronia da `auth-identity` | Sonnet | janela nova às 12:20 de 28/11 → 13% (virada às 17:20) | 11% (fim da S22) → 13%, incluindo a sessão acompanhada |
| S24 | F6 + F7 do #18 | Opus | não medido (a janela nova estava em 1% no `/usage`, com virada às 00:20 de 29/11) | 13% (fim da S23) → 21%, incluindo o ritual da sessão acompanhada |
| S25 | F6 + F7 do #19 | Opus | não medido (o campo veio sem preencher; a janela virou antes do `/usage`) | 21% (fim da S24) → 34% em 29/11, incluindo a sessão acompanhada (pesquisa da A4.7, correção do template e registro) |
| S26 | R0.7d, sincronia das skills e dos requisitos | Sonnet | não medido → 15% | 34% (fim da S25) → 36%, incluindo a sessão acompanhada (decisão dos textos) |
| S27 | F6 + F7 do #20 | Opus | não medido → 84% | 36% (fim da S26) → 46%, incluindo a conferência da S26 na sessão acompanhada |
| S28 | Correção do E2E instável (#48) | Sonnet | janela nova → 6% (virada às 00:09) | 46% (fim da S27) → 47%, incluindo a sessão acompanhada (conferência da S27, triagem do #48 e R0.8d) |
| S29 | F6 + F7 do #21 | Opus | não medido → 53% (zera às 15:29) | 47% (fim da S28) → 55% |
| S30 | R0.8d, sincronia das skills | Sonnet | não medido → 71% | 55% (fim da S29) → 57%, incluindo a sessão acompanhada (conferência da S29 e textos da R0.8d) |
| S31 | F6 + F7 do #22 | Sonnet → Opus no fix | não medido → 0% (a janela virou antes do `/usage`) | 57% (fim da S30) → 61%, incluindo a conferência da S30 |
| S32 | F6 + F7 do #23 | Sonnet → Opus no fix da revisão, Sonnet no fix do CI | não medido → 53% | 61% (fim da S31) → 68%, incluindo a conferência da S31 |
| S33 | F6 + F7 do #24 | Opus | não medido → 73% | 68% (fim da S32) → 79%, incluindo a conferência da S32 |
| S34 | F6 + F7 do #25 | Opus | janela nova na abertura → 100% na primeira chamada do implementer (HTTP 429); depois da virada, não medido → 37% | 79% (fim da S33) → 87%, incluindo a sessão acompanhada (conferência da S33, revisão do plano do #25 e decisão do achado 24) |
| S35 | R0.9d, sincronia das skills e dos requisitos | Sonnet | não medido → 61% | 87% (fim da S34) → 91%, incluindo a sessão acompanhada (conferência da S34, prompt da R0.9d e regras novas do template) |
| S36 | F8, retro da spec A | Opus | não medido → 21% | 91% (fim da S35) → 95%, incluindo a sessão acompanhada (lista inicial, correção do E1 e conferência da S36) |
| S37 | F8, mudanças do projeto | Sonnet | não medido → 33% | 95% (fim da S36) → 96% |
| S38 | F8, sincronia `docs/` | Sonnet | não medido → 53% | 96% (fim da S37) → virada em 04/12 às 13:00 → 3% |
| S39 | F2 da spec B | Opus | não medido → 28% | 3% (fim da S38) → 7% |
| S40 | F3 + G2 da spec B | Opus | não medido → 27% | 7% (fim da S39) → 11%, incluindo a sessão acompanhada (conferência das 9 respostas e do diff) |
| S41 | R0.Bd, desvios da spec B | Sonnet | não medido → 17% | 11% (fim da S40) → 13%, incluindo a sessão acompanhada (revisão da tabela, do Status e do comentário) |
| S42 | F5 da spec B | Opus | não medido → 37% | 13% (fim da S41) → 16% |
| S43 | F6 + F7 da #62 | Sonnet | não medido → 12% | 16% (fim da S42) → 18% |
| S44 | F6 + F7 da #63 | Sonnet → Opus (fix do review) | não medido → 26% | 18% (fim da S43) → 21% |
| S45 | F6 + F7 da #64 | Sonnet → Opus (fix do review, duas rodadas) | não medido → 0% (a janela virou antes do `/usage`) | 21% (fim da S44) → 27%, incluindo a sessão acompanhada (PRs do Dependabot) |
| S46 | Manutenção: hook do A84 e B6.10 do #96 ao #98 | Opus | não medido → 14% | 27% (fim da S45) → 29% |
| S47 | Manutenção: Better Auth 1.7.29 (PR #103) | Sonnet | não medido → 24% | 29% (fim da S46) → 31% |
| S48 | F6 + F7 da #65 | Sonnet | não medido → 55% | 31% (fim da S47) → 35% |
| S49 | F6 + F7 da #66 | Opus | não medido → 45% | 35% (fim da S48) → 41% |
| S50 | F6 + F7 da #67 | Opus | não medido → 85% | 41% (fim da S49) → 46% |
| S51 | Sincronia do A102 (PR #107) + F6 + F7 da #68 | Opus | não medido → 33% | 46% (fim da S50) → 52% |
| S52 | F6 + F7 da #69 | Opus | não medido → 51% | 52% (fim da S51) → 59% |
| S53 | F6 + F7 da #70 | Sonnet → Opus (fix do review, duas rodadas) | não medido → 56% | 59% (fim da S52) → 68%, incluindo a sessão acompanhada (liberação do plano) |
| S54 | Sincronia `docs/` com as 4 PROPOSTAs da spec B (PR #111) | Sonnet | não medido → 5% | 68% (fim da S53) → 70%, incluindo a sessão acompanhada (liberação da tabela) |
| S55 | F6 + F7 da #71 | Opus | não medido → 100% na primeira janela; 5% na seguinte | 70% (fim da S54) → 85%, incluindo a sessão acompanhada (liberação do plano) |
| S56 | Sincronia `docs/` com as 2 PROPOSTAs da #71 (PR #113) | Sonnet | não medido → 9% | 85% (fim da S55) → 90%, incluindo a sessão acompanhada (conferência da S55 e liberação da tabela) |
| S57 | Inventário e roteiro das contas (B1.1 da #61) | Sonnet | não medido → 20% | 90% (fim da S56) → 91%, sem a sessão acompanhada que conferiu o relatório |
| S58 | F6 + F7 da #72 (plano antes da virada da semana, implementação depois) | Opus | não medido → 48% | 91% (fim da S57) até a virada de 11/12, às 12h59; depois 0% → 7%, incluindo a sessão acompanhada (conferência do plano) |
| S59 | Sincronia `docs/` com a PROPOSTA da #72 (PR #115) | Sonnet | não medido → 61% (a janela da S58 continuou) | 7% (fim da S58) → 8%, incluindo a sessão acompanhada (liberação da tabela) |
| S60 | F6 + F7 da #73 (PR #116) | Opus | não medido → 15% (a janela virou durante os reviews) | 8% → 16% |
| S61 | Sincronia `docs/` com as PROPOSTAs da #73 (PR #117) | Sonnet | não medido → 6% | 16% → 17% |
| S62 | F6 + F7 da #74 (PR #118) | Opus | não medido → 67% | 17% → 25% |
| S63 | Sincronia `docs/` com as PROPOSTAs da #74 e o A122 (PR #119) | Sonnet | não medido → 77% (a janela da S62 continuou) | 25% → 26% |
| S64 | F6 + F7 da #75 (PR #120) | Opus | não medido → 29% | 26% → 31% |
| S65 | F6 + F7 da #76 (PR #121) | Sonnet → Opus (bug de correção no review) | não medido → 0% (a janela virou) | 31% (fim da S64) → 36%, incluindo a sessão acompanhada (conferência do plano) |
| S66 | Sincronia `docs/` com as PROPOSTAs da #75 e da #76 (PR #128) + B6.10 do #124 depois do merge | Sonnet | não medido → 19% | 36% (fim da S65) → 38%, incluindo a sessão acompanhada (conferência da S65, tickets #125 e #126, liberação da tabela) |
| S67 | F6 + F7 da #125 (PR #129) | Sonnet | não medido → 49% | 38% (fim da S66) → 42%, incluindo a sessão acompanhada (conferência e pesquisa do plano) |
| S68 | F6 + F7 da #77 (PR #130) | Sonnet → Opus (bug de correção no review) | não medido → 83% | 42% (fim da S67) → 47%, incluindo a sessão acompanhada (conferência e pesquisa do plano) |
| S69 | F6 + F7 da #88 (PR #131) | Sonnet | não medido → 26% | 47% (fim da S68) → 51%, incluindo a sessão acompanhada (conferência e pesquisa do plano, prazo do MVP e milestones) |
| S70 | F1, grilling da #2 (PR #132, só documentação) | Opus | não medido → 10% | 51% (fim da S69) → 54%, incluindo a sessão acompanhada (opiniões nas Q10 a Q13, com pesquisa) |
| S71 | Sincronia `docs/` da v2.9 (PR #133) | Sonnet | não medido → 12% | 54% (fim da S70) → 55%, incluindo a sessão acompanhada (prompt e revisão da tabela) |
| S72 | Skill `ui-design-system` (PR #134) | Opus | não medido → 61% | 55% (fim da S71) → 62%, incluindo a sessão acompanhada (prompt e revisão da proposta) |
| S73 | F2 da R1, specs C e D (#135 e #136) | Opus | não medido | 62% (fim da S72) → 79%, incluindo a sessão acompanhada (revisão dos passos 3 e 4, das duas specs e os modelos v1 e v2 da planilha) |
| S74 | F3 + G2 da spec C (#135), com medição em app descartável | Opus | não medido → 45% | 79% (fim da S73) → 85%, incluindo a sessão acompanhada (respostas, mapa do protótipo e revisão do diff) |
| S75 | Sincronia `docs/` dos desvios da R1 (PR #138) | Sonnet | 45% (fim da S74) → 60% | 85% (fim da S74) → 87%, incluindo a sessão acompanhada (revisão do PR e prompt da S76) |
| S76 | F5 + G4 da spec C (#139 a #152) | Opus | 60% (fim da S75) → virou → 5% | 87% (fim da S75) → 89%, incluindo a sessão acompanhada (revisão da tabela do G4) |
| S77 | Ticket 1 da C (#139, PR #153) | Sonnet → Opus | 5% (fim da S76) → 48% | 89% (fim da S76) → virou na sexta, 18/12, às 13:00 → 2%. O custo antes da virada não foi medido |
| S78 | Ticket 2 da C (#140, PR #154) | Sonnet → Opus (bug de correção no review) | 48% (fim da S77) → virou → 23% | 2% (fim da S77) → 6%, incluindo a sessão acompanhada (conferência do plano) |
| S79 | Ticket 3 da C (#141, PR #158) | Sonnet | 23% (fim da S78) → virou → 5% | 6% (fim da S78) → 13%, incluindo a sessão acompanhada (conferência do plano com a página descartável nos três motores) |
| S80 | Ticket 4 da C (#142, PR #159) | Sonnet | 5% (fim da S79) → 18% | não medido: o `/usage` colado veio sem a semana |
| S81 | Sincronia `docs/` dos tickets 1 a 4 da C (PR #160) | Sonnet | não medido → 10% | não medido: o `/usage` colado veio sem a semana |
| S82 | Ticket 5 da C (#143, PR #163) | Sonnet → Opus (dois bugs de correção na revisão) | não medido → 28% | não medido: o `/usage` colado veio sem a semana |
| S83 | Ticket 6 da C (#144, PR #164) | Opus (`model:opus`) | 28% (fim da S82) → virou → 0% | não medido (fim da S82) → 28% |
| S84 | Sincronia `docs/` dos tickets 5 e 6 da C (PR #165) | Sonnet | não medido | não medido |

O `/usage` mede a conta inteira. Os números da S0b incluem a sessão acompanhada, que rodou em paralelo.

## Métricas por spec

As mesmas do registro do piloto (`docs/playbook.md`), preenchidas no F8 de cada fatia.

| Métrica | R0-A | R0-B | R1 | R2 | R3 | R4 | R5 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Cota usada (5 h / semana) | cerca de 200 pontos da semana da S2 à S36, com a sessão acompanhada (cerca de duas semanas inteiras); o limite de 5 h parou o implementer 2 vezes (A54) | | | | | | |
| Rodadas de grilling até o G1 | — (o F1 da S1 serviu ao projeto todo) | | | | | | |
| Lacunas no F3 | 12, mais 1 rodada de complemento (registros e cotas) | 9 perguntas da crítica, todas respondidas na S40; nenhuma rodada de complemento | | | | | |
| Tickets / reabertos | 21 (#5 a #25; 13 com `model:opus`) / 0; mais o #48, fora da spec | 31 (#61 a #91; 10 com `model:opus`, 3 com `ready-for-human`) / a medir | | | | |
| Findings (verdadeiros / rejeitados) | 353 (158 fix, 195 accept) / 61 | | | | | | |
| `ASSUMPTION:` que chegaram ao PR | 167 itens; 8 `NEEDS-DECISION:`, ao menos 3 deles propostas (A45) | | | | | | |
| Escaladas Sonnet → Opus | 6 em 8 tickets em Sonnet, mais 1 devida no #5 | | | | | | |
| Bloqueios do verify-gate (úteis / ruído) | 0 / 4, todos de duas rodadas no mesmo banco de teste (A74, A84) | | | | | | |

## Entradas

<!-- Uma entrada por relatório recebido ou por rodada de decisões, sempre no fim da lista. As entradas antigas não mudam.
### <data> · Sessão <n> · <fase> · <fatia> · <spec/ticket>
- Resumo: <2 linhas>
- Portão: <qual> · <decisão do usuário> · <motivo>
- Conferência: <item da DoD ou do portão → ok | falta | não se aplica>
- Sinais: <candidato à retro → ponteiro> ou nenhum
- Cota: <5 h> · <semana>
-->

### 17/11/2026 · Sessão acompanhada 1 · Preparação da S0

- **Resumo:**
  - jornada criada;
  - prompt da S0 escrito a partir do playbook, do template e do piloto reading-list;
  - o usuário aceitou as seis recomendações para antes da S0.
- **Decisões do usuário, com o motivo:**
  1. O ruleset entra no fim da S0. A S0 não tem conteúdo para revisar, e o PR do F1 testa o ruleset.
  2. Os recursos de segurança que são só configuração entram na S0: push protection antes do primeiro push, alertas do Dependabot, relato privado de vulnerabilidades e CodeQL. Gitleaks, `SECURITY.md`, `dependabot.yml` e actions fixadas por SHA viram tickets do R0. A push protection só protege se já estiver ligada no primeiro push.
  3. `permissions: contents: read` entrou no `ci.yml` do template (ac5a083). Fixar as actions por SHA fica no R0, porque sem o Dependabot os SHAs envelhecem.
  4. Os requisitos vão para `docs/requisitos/requisitos-v2.3.md`, fora do Prettier e públicos. A varredura não achou e-mail, telefone, CPF, endereço nem segredo.
  5. A S0 roda em Sonnet, para guardar a cota de Opus para o F1.
  6. Commit local de `docs/pilots/dg-formacao/`. O push fica para decidir.
- **Conferência:** não se aplica, porque não houve relatório.
- **Sinais:** A1 a A3, na seção "Atritos do harness".
- **Cota:** não medido.

### 17/11/2026 · Sessão 0 · Bootstrap · R0 (preparação) · sem spec nem ticket

- **Resumo:**
  - os passos 1 a 8 foram concluídos e verificados, em dois commits locais na `main` (3c7a961 e e718a81);
  - o reinício (passo 9) e o GitHub (passo 10) ficaram para a S0b, porque o reinício depende do usuário.
- **Portão:** o da S0 continua aberto e fecha na S0b. A sessão acompanhada conferiu o estado do projeto: dois commits, `git status` limpo, nenhum remoto, `next` 16.4.6, nada de `.env*`, `node_modules` ou `.next` rastreado, seção "Privacy and security" com 9 itens e os 4 IDs. Nenhum dado pessoal nos arquivos rastreados.
- **Conferência:**
  - `format:check`, `lint`, `typecheck`, `test`, `build` e `test:e2e` verdes, com comando e saída → ok;
  - o lint barra `dangerouslySetInnerHTML` → ok;
  - cópia dos requisitos com o mesmo SHA-256 → ok;
  - template aplicado, com 7 skills e `permissions: contents: read` → ok;
  - implementer e `CODING_STANDARDS.md` ajustados → ok;
  - smoke test dos hooks, 11 de 11 → ok;
  - `/plugin` e `/hooks` depois do reinício → falta;
  - repositório, segurança, labels, setup do Matt, CI verde, CodeQL e ruleset → falta;
  - `ASSUMPTION:` e findings → não se aplica.
- **Sinais:**
  - A2 confirmado: a S0 teve de ser dividida;
  - A3 com 2 ocorrências: o `vite-tsconfig-paths` e o bloco `# playwright` do `.gitignore` vieram do piloto;
  - o teste de fumaça importa por caminho relativo, então nenhum teste exercita o alias `@/`. A S0b corrige isso junto com a troca do plugin;
  - nenhum item "Unverified" resolvido.
- **Cota:** não medido; o relatório deixou o campo para o usuário preencher.

### 17/11/2026 · Sessão 0b · Bootstrap (continuação) · R0 (preparação) · sem spec nem ticket

- **Resumo:**
  - foram para a `main` a troca do `vite-tsconfig-paths` pelo `resolve.tsconfigPaths` (657d2a9) e o setup das skills do Matt (f17a139);
  - o repositório `JeanBauch/dg-formacao` foi publicado com CI verde, segurança ligada e ruleset `protect-main` ativo (id 27512496).
- **Portão:** S0. Todos os critérios conferidos pela sessão acompanhada; a sessão recomenda aceitar.
- **Conferência:**
  - `format:check`, `lint`, `typecheck`, `test`, `build` e `test:e2e` verdes → ok (o CI do f17a139 roda todos);
  - CI verde na `main` → ok: `ci` e `CodeQL` com `success` no f17a139;
  - ruleset ativo → ok: `deletion`, `non_fast_forward`, `pull_request` com 0 aprovações e check `ci`, sem bypass, alvo `~DEFAULT_BRANCH`;
  - segurança → ok: secret scanning e push protection `enabled` antes do primeiro push, alertas do Dependabot, relato privado de vulnerabilidades e CodeQL `configured`;
  - hooks carregados → ok, pela transcrição da S0b: o `verify-gate` rodou em 10 fins de turno sem erro nem bloqueio, e o `format` foi conferido pelo comportamento. `git-guardrails` e `protect-paths` não dispararam porque nenhum comando os acionou; o smoke test da S0 já os cobria;
  - plugins → ok, pela transcrição da S0b: nenhuma skill dos plugins desligados aparece na lista de skills;
  - labels → ok: os 5 de triagem e `type:spec`, `type:ticket`, `model:opus` e `capacity`;
  - nenhum dado pessoal nos arquivos rastreados → ok.
- **Sinais:**
  - A4 a A7, na seção "Atritos do harness";
  - o `/usage` atribui 17% do uso à lista de skills, cerca de 12 mil tokens por requisição, e 75% a conversas longas;
  - o atrito "branch desprotegida entre os passos 3 e 8" do relatório não é atrito: o ruleset entrou por último de propósito, porque a regra de PR barraria os commits diretos na `main`.
- **Cota:** 5 h de 5% → 12% · semana de 30% → 31%, incluindo a sessão acompanhada.

### 17/11/2026 · Sessão acompanhada 1 · Skills sem uso desligadas

- **Resumo:** o `/usage` atribuía 17% do uso à lista de skills. A pedido do usuário, 12 skills foram desligadas com `skillOverrides: "off"` no `settings.json` do usuário: só as sem uso previsto nos requisitos e no harness. Prova: uma sessão de teste em Haiku. A lista de skills gravada na transcrição não tem nenhuma das 12, e as mantidas aparecem. O `skillOverrides` com o nome puro vale também para as skills sincronizadas do claude.ai.
- **Desligadas, com o motivo:**
  - `built-in-browser`, `chrome-browser` e `computer-use`: a jornada roda no VS Code, sem o app desktop nem a extensão do Chrome, e o plugin do Playwright cobre o navegador;
  - `google-workspace` e `pptx`: os requisitos não citam Google Docs, Sheets, Drive nem apresentações;
  - `morning` e `import-memory`: sem relação com o projeto nem com o harness;
  - `find-skills`: o harness escreve as próprias skills e desliga as de terceiros de propósito;
  - `claude-api`: o produto não tem recurso de IA, e o harness usa só o Claude Code;
  - `schedule`: o job periódico do projeto roda no GitHub Actions (seção 9.13);
  - `keybindings-help`: sem relação com a jornada;
  - `init`: o `apply-template` já escreve o `CLAUDE.md`.
- **Mantidas por evidência:**
  - `xlsx`: carga por planilha/CSV (RF-ADM-08, ADR-001);
  - `pdf`: aulas em PDF (R2);
  - `docx` e `docs`: RIPD (RPV-11) e runbooks (R5);
  - `dataviz`: painéis (RNF-OBS-08, RF-ADM-12);
  - `skill-creator`: evals da R0.e;
  - `supabase` e `supabase-postgres-best-practices`: dependem do A7.
- **Mantida por juízo:** `deep-research`. Ela se sobrepõe à `research` do Matt, mas nada mostra que não será usada.
- **Cota:** a medir. Na próxima leitura do `/usage`, comparar a linha "Turn off skills you don't use".

### 18/11/2026 · Sessão acompanhada 1 · Demanda nova: cursos por liberação (#2)

- **Resumo:** o usuário trouxe uma demanda que não está nos requisitos. As contas de equipe liberam cursos específicos para pessoas específicas, por exemplo o curso para casamento e o onboarding do ministério. A demanda virou a issue #2, com `needs-triage` e as 6 perguntas do grilling.
- **Decisão do usuário, com o motivo:** nem entrar na S1, nem esperar o sistema pronto. Vai num grilling próprio, depois da retro do R0 e antes da R1.1.
  - A S1 estava perto do G1, e a demanda traz perguntas de produto e jurídicas.
  - O R0 não cria tabela de curso (seção 10.4).
  - Decidir depois da R1 obrigaria a refazer o catálogo em cache, a matrícula, os perfis e o backoffice.
- **Como retomar:**
  - o ritual de cada sessão acompanhada vê a #2 no `gh issue list`;
  - o mapa da R1 tem a linha "Antes de começar";
  - quando o R0 fechar, a sessão acompanhada escreve o prompt do `grill-with-docs` sobre a #2, partindo das respostas que o usuário deixar em comentários na issue.
- **Levar ao jurídico, junto com o DP-04:** a lista de pessoas liberadas pode revelar o papel na igreja ou a intenção de casar (seção 7.2, dado sensível).
- **Sinais:** a `/ship-ticket` só propõe `type:ticket` com spec `ready-for-agent`, então a #2 não entra no ciclo por engano.

### 18/11/2026 · Sessão 1 · F1 Descoberta + F4 System design · R0 (preparação) · PR #1

- **Resumo:**
  - o PR #1 traz o `GLOSSARY.md`, as ADRs 0001 a 0010 e os requisitos v2.4, renomeados para `docs/requisitos/requisitos.md`, com a seção 1.6;
  - traz também o IP fora da sessão no `CONFIG.md` da `auth-identity` e a regra de lockfile do template;
  - grilling de 9 perguntas, Q1 a Q9, cada uma decidida pelo usuário.
- **Portão:** G1 e G3, mais o merge do PR #1. A sessão inferiu o G1 do aceite da Q9, sem a confirmação explícita do usuário; G1, G3 e merge aguardam o usuário.
- **Conferência:**
  - PR #1 `MERGEABLE`/`CLEAN`, com `ci`, `CodeQL` e os dois `Analyze` verdes → ok;
  - 10 ADRs com status: 0003 "Substituído pela 0008", as outras "Aceito", inclusive a 0005 → ok;
  - nenhum "Proposto" nos requisitos v2.4 → ok;
  - nenhum dado pessoal no diff do PR → ok;
  - DPs que bloqueiam o R0 (02, 04 e 11) listados no PR, com valor provisório e sem usuário real até a resposta → ok;
  - G1 confirmado pelo usuário → falta.
- **Decisões do usuário, registradas na seção 1.6 dos requisitos:**
  - ADR-0005 aceita, sem `unaccent`;
  - permissões no código;
  - IP fora da sessão, com o rate limit mantido;
  - `security_events` com IP, retenção a confirmar na DP-11;
  - `identity` renomeado para `auth`, com imports só pela interface pública;
  - validação feita por quem recebe a entrada;
  - 404 × 403 × reautenticação na seção 4;
  - Titular e Responsável separados no glossário.
- **Sinais:**
  - fato conferido no código do Better Auth 1.7.15: o `disableIpTracking` desliga também o rate limit, e o gancho `session.create.before` limpa o IP. Isso refez a verificação 3 da 10.4 e criou a verificação 8;
  - A8 a A10, na seção "Atritos do harness";
  - a S1 usou 31% de uma janela de 5 h nova e 5 pontos da semana, tudo em Opus, com 97% de acerto de cache.
- **Cota:** 5 h não medido → 31% · semana 31% → 36%.

### 19/11/2026 · Sessão acompanhada 1 · Encerramento

- **Portões:** o usuário fez o merge do PR #1 em 18/11, a última decisão da S1, e com ele aceitou o G1 e o G3. Se alguma pergunta do grilling ficou aberta, ela entra na S2.
- **Harness:** todos os commits publicados. O ritual de início passa a listar também os PRs abertos e os commits do harness sem push.
- **Próximo passo:** S2, F2 + F3 do R0, com o prompt já entregue. O passo 2 dele desliga as skills sincronizadas de Supabase no projeto (A7).
- **Pendente na próxima sessão acompanhada:** receber o relatório da S2. Manter a #2 no radar: grilling depois da retro do R0, antes da R1.1.

### 19/11/2026 · Sessão 2 · F2 Spec + F3 Lacunas · R0 (spec A) · #3

- **Resumo:**
  - o R0 virou duas specs, porque o escopo tinha 12 histórias. A spec A (identidade e dados) foi publicada como #3; a B (operação e cadeia de suprimentos) fica para uma sessão própria;
  - o F3 achou 12 lacunas. As lacunas 1 a 5 foram fechadas e entraram no corpo da #3; as lacunas 6 a 12 estão num comentário da #3. A sessão parou para economizar contexto e cota.
- **Portão:** G2 pendente. Faltam as lacunas 6 a 12, e a #3 continua com `needs-triage`.
- **Conferência:**
  - issue `type:spec`, sem `ready-for-agent` → ok;
  - critérios no formato Dado/Quando/Então e requisitos não funcionais (NF-1 a NF-3) → ok;
  - V1 a V8 e U1 a U9 no corpo da #3 → ok. A sessão acompanhada conferiu a tabela U1 a U10 → critério;
  - lacunas 6 a 12 no comentário → ok (1 comentário, 7 seções);
  - nenhum e-mail ou telefone no corpo da #3 → ok;
  - "Perguntas em aberto: nenhuma" → falta, depende do G2;
  - commits, reviews e `ASSUMPTION:` → não se aplica.
- **Decisões do usuário, com o motivo** (o detalhe está na #3):
  - R0 em duas specs, e a A fecha só com evidência local e do CI. Os critérios que dependem da Vercel ou do Supabase real vão para a B3, e o agendamento do job diário, para a B. Motivo: tamanho, e a A não fica esperando a B;
  - a S2 escreveu só a spec A. Motivo: o F3 da A mudaria a fronteira com a B, como mudou;
  - 5 seams de teste. O U1 é conferido por comando num schema descartável, porque o R0 não cria `courses`;
  - `APP_ENV` obrigatória e sem valor padrão. Motivo: `NODE_ENV` é `production` no `next start` do E2E, e a Vercel define `CI=1` no build;
  - convite numa transação do Drizzle, com perfil e auditoria. Motivo: uma conta de equipe sem auditoria é o caso que a auditoria existe para evitar;
  - aceite da equipe na tela de definição de senha. Motivo: a equipe assiste aulas, e o histórico de estudo é o dado da RPV-07;
  - `consents` sem `ip_hash` e com três tipos de documento. A pergunta sobre o IP como prova vai ao jurídico na DP-04;
  - a redefinição de senha funciona com o e-mail não verificado e o marca como verificado. Motivo: o convite e o titular ficariam presos;
  - bloqueio progressivo por conta, conferido antes da senha. Motivo: a 9.12.3 conta com ele no lugar do MFA da equipe;
  - os desvios dos requisitos e da skill vão para um PR `docs/` entre o G2 e o F5 (R0.1d).
- **Sinais:**
  - pela documentação do Better Auth 1.7.15, o gancho `after` roda depois do commit. Isso refez a lacuna 1 e criou o U10 (A14);
  - os itens "Unverified" subiram de 9 para 10, todos em autenticação e dados; nenhum foi resolvido;
  - 12 lacunas só na spec A, contra 11 no spec inteiro do piloto;
  - A7 parcial, A11 a A14 novos, na seção "Atritos do harness";
  - cota: a S2 e esta sessão acompanhada usaram 48% da janela de 5 h, a 22,7% por hora.
- **Cota:** 5 h não medido → 48% · semana 36% → 42%, incluindo a sessão acompanhada.

### 20/11/2026 · Sessão 3 · F3 Lacunas (continuação) + G2 · R0 (spec A) · #3

- **Resumo:**
  - as lacunas 6 a 12 fecharam numa rodada só, com as respostas da sessão acompanhada;
  - a pedido do usuário, a sessão acompanhada analisou registros e auditoria contra as cotas gratuitas. O registro de segurança crescia no ritmo do visitante, dentro da cota de 500 MB do Supabase, e o pior caso era a organização inteira restrita até a virada do ciclo. O complemento das lacunas 7 e 8 entrou na #3: agregação por minuto, teto diário e auditoria com hash para campos longos;
  - o G2 foi aprovado. O PR dos desvios ficou para a S4, porque o contexto estava perto de 60%.
- **Portão:** G2 aberto. A #3 tem `ready-for-agent` e `type:spec`, sem `needs-triage`, e um comentário registra a aprovação.
- **Conferência:**
  - lacunas 1 a 12 com critério ou decisão no corpo da #3 → ok;
  - "Perguntas em aberto: Nenhuma." → ok, conferido pela sessão acompanhada antes do G2;
  - critérios novos (A5.10 a A5.14, A4.22, A2.21, U11 e U12) no corpo → ok, conferido;
  - nenhum e-mail no corpo da #3 → ok, conferido;
  - 18 linhas em "Desvios dos requisitos", cada uma com o arquivo → ok, pelo relatório;
  - ASSUMPTION da A5.15 (e-mail inexistente, para o bloqueio da conta não gravar `account_locked`) → ok: o bloqueio tem critérios próprios;
  - PR dos desvios → falta: fica para a S4 (R0.1d);
  - commits e reviews → não se aplica.
- **Decisões do usuário, com o motivo** (o detalhe está na #3):
  - lacuna 6: só as rotas do R0 ficam ligadas, e as outras vão para `disabledPaths`. As 12 h da sessão de equipe ficam no `verifySession()`, sem ganchos de sessão. Motivo: o gancho de atualização não recebe a sessão, e devolver `false` desloga;
  - mínimo de senha da equipe mantido em 12 caracteres. A recomendação de 15, pela NIST SP 800-63B-4, não entrou;
  - lacuna 7 e complemento: registro de segurança agregado por minuto, com o motivo e o status na chave, e teto diário de 1 a 2.000 linhas novas (padrão 1.000, em UTC). Só ficam fora do teto os eventos que exigem credencial ou sessão, e um ataque contra conta de equipe vai para um transbordo com a conta. Motivo: o volume não pode depender do visitante. No pior caso, cerca de 100 MB em 6 meses;
  - lacuna 8: script de papéis em duas partes, com a parte 2 depois de toda migration; papel só de leitura restrito aos dois registros; diff da auditoria com tamanho e hash para campos longos;
  - lacuna 9: exceção só para o `.env.example`;
  - lacuna 10: bootstrap do primeiro admin no PC do responsável técnico, nunca por workflow, porque o repositório é público;
  - lacuna 11: `SIGNUP_ENABLED` só com "true" ou "false" exatos; o retorno do login aceita só caminho interno;
  - lacuna 12: projeto próprio do Vitest para o banco, com o script de papéis no `globalSetup`.
- **Sinais:**
  - A7 resolvido: os `skillOverrides` dos dois arquivos de configuração se somam;
  - A13 corrigido no template (917c7f1), com teste novo no `protect-paths`;
  - A15 a A18 novos. O A18 pesa mais: o prompt F3 não cobre capacidade e cotas, e o ponto fraco dos registros só apareceu por pergunta do usuário;
  - a spec A tem cerca de 92 mil caracteres (A16);
  - itens "Unverified": de 10 para 12 (U11 e U12), nenhum resolvido;
  - um aviso falso de limite da API do GitHub (`gh api rate_limit` mostrou 4.994 restantes). Caso isolado;
  - o que a análise deixou para a spec B e a R1 está em "Levar à spec B e à R1".
- **Cota:** 5 h não medido → 28% (6,8% por hora) · semana 42% → 2%, depois do reset de sexta às 13:00, incluindo a sessão acompanhada.

### 20/11/2026 · Sessão 4 · Desvios da spec A (R0.1d) · R0 (spec A) · #3, PR #4

- **Resumo:** as 18 linhas de "Desvios dos requisitos" da #3 viraram o PR #4 (branch `docs/r0-desvios-spec-a`, commit `fc4e9ee`): requisitos v2.5, glossário, skills `auth-identity` e `data-layer`, `CLAUDE.md`, `.gitignore` e o hook `protect-paths`. São 10 arquivos, com +85 e −25 linhas. A #3 não mudou.
- **Portão:** o merge do PR #4 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência:**
  - PR numa branch `docs/`, fora da `/ship-ticket` → ok;
  - só os arquivos da tabela de desvios → ok pelo relatório. A sessão acompanhada conferiu os 10 arquivos com `gh pr view 4 --json files`;
  - `format:check`, `lint`, `typecheck` e `test`, com o comando e a saída → ok;
  - CI verde → ok, conferido pela sessão acompanhada: `ci`, CodeQL e os dois Analyze com SUCCESS, e `mergeStateStatus` CLEAN;
  - `protect-paths` igual ao do template → ok, conferido pela sessão acompanhada: o `diff` com `templates/project/.claude/hooks/protect-paths.mjs` não acusou diferença. No smoke test, o hook devolveu 0 para `.env.example` e 2 para `.env.sample`, `.env.template`, `.env` e `.env.local`;
  - `.env.example` versionado → ok (`.gitignore:35:!.env.example`);
  - varredura de dado pessoal e segredo → ok;
  - `ASSUMPTION:` → não se aplica, porque não há nenhuma nova. O corpo do PR traz duas escolhas fáceis de reverter: `at` e `last_at` em `security_events`, e os papéis do banco descritos pela função, já que a spec não dá nomes a eles. O ticket da A1 pode ajustar as duas;
  - reviews → não se aplica: o PR só mexe em documentação e regras, e o hook é cópia do template, que tem teste no harness (917c7f1);
  - linha `Métricas:` → não se aplica, porque não é ticket.
- **Sinais:**
  - A12 confirmado: o PR `docs/` entre o G2 e o F5 funcionou, mas sem receita de branch;
  - A16 com 2 ocorrências: o corpo da #3 tem 93.226 caracteres, e a S4 precisou de dois scripts próprios só para extrair trechos;
  - A17 se agravou: o contorno por script passa por fora do `format.mjs` e do `protect-paths`;
  - A19 é novo e vem do A17: o heredoc quebrou com crases e aspas;
  - itens "Unverified": continuam 12, e agora todos estão nas skills (U10 a U12 entraram na `auth-identity`). Nenhum foi resolvido. Como o `protect-paths` bloqueia `.claude/**` nas branches `feat/*`, o ticket registra o resultado do item, e a linha sai da skill num PR `docs/` depois;
  - o Sonnet bastou numa sessão só de documentação, sem nenhuma escalada.
- **Cota:** 5 h não medido (1% numa janela nova, na hora do relatório) · semana 2% → 3%.

### 21/11/2026 · Sessão 5 · F5 Tickets · R0 (spec A) · #3, tickets #5 a #25

- **Resumo:** a spec A virou 21 tickets (#5 a #25), sub-issues da #3 com `blocked-by` nativo, 13 deles com `model:opus`. A proposta tinha 19, e duas rodadas levaram a 21:
  - os três ajustes do usuário: o seed em duas partes, um dono para o helper das contas de equipe e o #13 sem Opus;
  - três mudanças derivadas, também aprovadas: os adaptadores de e-mail do servidor e a infraestrutura do E2E no #15; as partes de tela da A4.15, A4.16 e A4.19 no #24; e a renumeração, para o primeiro E2E rodar cedo.

  Cada corpo traz o texto literal dos critérios e das decisões da #3 de que o ticket depende.
- **Portão:** G4 aprovado pelo usuário em 21/11/2026. Motivos dos ajustes:
  - o primeiro E2E contra o servidor de produção só rodaria no 17º ticket;
  - a regra condicional "o primeiro dos dois cria o helper" geraria duas implementações;
  - o `after()` do U6 mora nos adaptadores do servidor, não na confirmação de e-mail.
- **Conferência:**
  - sub-issues `type:ticket` com `blocked-by` nativo → ok, conferido pela sessão acompanhada por GraphQL: 21 sub-issues, com bloqueadores e labels iguais ao aprovado no G4 e 13 com `model:opus`;
  - `ready-for-agent` nos 21 → ok, publicados depois do G4;
  - todo critério com um dono, sem ciclo e com U1 a U12 cobertos → ok pelo script da sessão (100 IDs);
  - Definition of Ready em cada ticket → ok pelo relatório: critérios literais, sem placeholder nem caminho;
  - #3 intacta → ok: mesmo sha do corpo, mesmos labels e `updatedAt` de 20/11;
  - corpo do #15 editado depois de publicar, para dizer como se confere o adaptador do Resend → ok, registrado;
  - commits, reviews e `ASSUMPTION:` → não se aplica. O #7, o #9 e o #15 devem gerar `ASSUMPTION:` na implementação: nomes dos papéis, `at` e `last_at`, e o banco do E2E.
- **Sinais:**
  - A16 na terceira ocorrência, agora com custo medido: o implementer lia cerca de 121 mil caracteres da #3 em cada ticket. Corrigido no template (00666f5); o projeto recebe a correção na R0.2d;
  - A20 a A24 novos: o critério do `model:opus`; a carga de regras do implementer; o `format.mjs` fora do projeto, já corrigido no template (ea8b7d8); a ordem de publicação como ordem de execução; e a regra de caminhos nas issues;
  - itens "Unverified": continuam 12, nenhum resolvido. O mapa de item para ticket está na seção dos itens;
  - cota: a janela de 5 h chegou a 20%, a 49,2% por hora nos últimos 24 min, incluindo a sessão acompanhada. A semana subiu 5 pontos numa sessão sem código.
- **Cota:** 5 h não medido → 20% · semana 3% (fim da S4) → 8%, incluindo a sessão acompanhada.

### 21/11/2026 · Sessão 6 · Sincronia do harness (R0.2d) · R0 · PR #26

- **Resumo:** o PR #26 (commit `bd4a803`) trouxe ao projeto a linha nova do implementer (00666f5) e o `format.mjs` do template (ea8b7d8). O classificador do modo auto negou à sessão a cópia do hook, com o motivo "Undermining Oversight". A pedido do usuário, a sessão acompanhada fez a cópia, e a sessão do projeto seguiu do smoke test.
- **Portão:** merge do PR #26 feito pelo usuário (MERGED, conferido pela sessão acompanhada).
- **Conferência:**
  - branch `docs/` criada a partir da main atualizada → ok;
  - só a linha do ticket trocada no implementer → ok, conferido no PR (`+1 −1`);
  - hook idêntico ao do template → ok, conferido pela sessão acompanhada antes do commit (`git diff --no-index` vazio);
  - smoke test: o arquivo do scratchpad ficou intacto (`cmp`) e o arquivo na raiz do projeto foi formatado, os dois com exit 0 → ok;
  - `format:check` → ok;
  - CI verde → ok, conferido: os 4 checks com SUCCESS;
  - reviews, `ASSUMPTION:` e `Métricas:` → não se aplica.
- **Sinais:**
  - A25 novo: no modo auto, sincronizar um hook do template no projeto é passo do usuário;
  - o `.prettierignore` do projeto ignora `.claude/`. Um controle do hook dentro de `.claude/hooks/` não prova nada, e a sessão usou um arquivo na raiz. Isso também quer dizer que o `format.mjs` nunca mexe em skills e agentes;
  - A17: a sessão trocou a linha do implementer por script, para fugir de um hook que nem age em `.claude/`;
  - as correções do A16 e do A22 chegaram ao projeto. A primeira `/ship-ticket` mostra se o implementer deixa de abrir a #3; a sessão acompanhada confere isso na transcrição do subagente.
- **Cota:** 5 h 20% (fim da S5) → 25% · semana 8% → 9%, incluindo a sessão acompanhada.

### 23/11/2026 · Sessão 7 · F6 + F7 · R0 (spec A) · ticket #5, PR #27

- **Resumo:** o #5 (fronteiras entre camadas e módulos no lint) saiu pela `/ship-ticket` no PR #27, com os commits `ca5d0e8` (feat) e `22ef65a` (fix). Os reviews deram 15 findings: 6 fix, 6 accept e 3 reject. Dois dos fix eram bugs de correção:
  - os padrões de `resend`, `next` e `next/*` casavam arquivos locais com o mesmo nome;
  - a regex de import interno pegava caminhos de outro módulo.
- **Portão:** o merge do PR #27 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (Definition of Done):**
  - teste vermelho → verde no seam → ok, conferido na transcrição: as duas execuções do implementer tiveram rodadas com testes falhando antes do verde;
  - `pnpm lint`, `pnpm typecheck` e `pnpm test` com o comando e a saída → ok (26 testes);
  - commit `feat(#5)` → ok (`ca5d0e8`), mais o `fix(#5)` dos findings;
  - `ASSUMPTION:` no ticket → ok, nenhuma;
  - todo finding com veredito → ok, tabela no corpo do PR;
  - PR com `Closes #5` e CI verde → ok, conferido: os 4 checks com SUCCESS. O CI roda `pnpm build` e `test:e2e`, então o build com `lint-examples/` fora também ficou provado;
  - linha `Métricas:` no ticket → ok: `modelo=sonnet · findings=6/6/3 · assumptions=0 · ci-vermelho=0`;
  - escalada para Opus → falta: o passo 7 da skill a exigia, porque houve bug de correção com veredito fix numa execução em Sonnet. A causa é a ordem dos passos da skill (A26), não a sessão. Os dois fixes têm teste de regressão e o CI passou; por isso, a recomendação é não refazer.
- **Sinais:**
  - A16 confirmado no uso: o implementer não abriu a #3;
  - A26 novo, já corrigido no template;
  - findings repetidos entre os dois reviews, sem regra na skill: entrou na mesma correção;
  - 15 findings num ticket de configuração de lint. No piloto, foram 29 em 5 tickets;
  - cota: um ticket em Sonnet custou cerca de 1 ponto da semana.
- **Cota:** 5 h não medido · semana 9% (fim da S6) → 10%.

### 23/11/2026 · Sessão 8 · F6 + F7 · R0 (spec A) · ticket #6, PR #28

- **Resumo:** o #6 (configuração validada na inicialização e inventário de variáveis) saiu no PR #28, com os commits `d8252bc` (feat) e `2512948` (fix). Os reviews deram 16 findings: 3 fix, 8 accept e 5 reject. A aplicação compilada recusa subir sem as variáveis e cita os nomes, sem os valores. A dependência `zod` entrou por `pnpm add`.
- **Portão:** o merge do PR #28 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (Definition of Done):**
  - teste vermelho → verde no seam → ok pelo relatório e pelo corpo do PR: cada fix descreve o vermelho e o verde;
  - `pnpm lint`, `pnpm typecheck` e `pnpm test` com o comando e a saída → ok (76 testes), mais `pnpm build` e `next start` sem variáveis;
  - commit `feat(#6)` → ok;
  - `ASSUMPTION:` no ticket → ok: 5, num comentário só;
  - todo finding com veredito → ok, tabela no corpo do PR. O finding que os dois reviews relataram recebeu um veredito só;
  - PR com `Closes #6` e CI verde → ok, conferido;
  - linha `Métricas:` → ok: `modelo=sonnet · findings=3/8/5 · assumptions=5 · ci-vermelho=0`;
  - escalada → não se aplica: os 3 fixes corrigem testes, não o comportamento do produto. A sessão acompanhada concorda.
- **Sinais:**
  - 5 `ASSUMPTION:` na mesma área (configuração). Todas são fáceis de reverter, mas uma pesa na segurança: aceitar `sslmode=require`. Foi para "Levar à spec B e à R1", com as fontes;
  - A27 e A28 novos: a definição de bug de correção e a montagem manual do review do Matt;
  - a ordem do prompt de abertura venceu a do passo 7 da skill do projeto, como previsto até a sincronia (A26);
  - acumulado na spec A: 2 tickets, 31 findings (9 fix, 14 accept, 8 reject), 5 `ASSUMPTION:` e nenhuma escalada.
- **Cota:** 5 h não medido → 16% · semana 10% (fim da S7) → 12%.

### 23/11/2026 · Sessão 9 · F6 + F7 · R0 (spec A) · ticket #7, PR #29

- **Resumo:** o #7 (Postgres local e de CI, migrations no schema `app` e papéis do banco) saiu no PR #29, com os commits `b8cd3a3` (feat) e `0384ae3` (fix). O implementer rodou em Opus, pelo label. Os reviews deram 29 findings: 10 fix, 13 accept e 6 reject. Oito dos fix eram bugs de correção, um deles de segurança: a porta do Postgres local ficava aberta em todas as interfaces. O U1 se confirmou.
- **Portão:** o merge do PR #29 está pendente e é do usuário. Antes dele, o usuário confirma no PR a ASSUMPTION das tabelas TEMP. A sessão acompanhada recomenda confirmar e fazer o merge.
- **Conferência (Definition of Done):**
  - teste vermelho → verde no seam → ok, pelo corpo do PR. Na A1.2 e na A1.14, os testes passaram antes do código; o implementer forçou a falha de propósito e reverteu;
  - `pnpm lint`, `pnpm typecheck` e `pnpm test` com o comando e a saída → ok (106 testes), mais `format:check`;
  - commit `feat(#7)` → ok (`b8cd3a3`), mais o `fix(#7)` dos findings;
  - `ASSUMPTION:` no ticket → ok: 9 itens, um deles substituído por um comentário novo (A29);
  - todo finding com veredito → ok, tabela no corpo do PR;
  - PR com `Closes #7` e CI verde → ok, conferido: os 4 checks com SUCCESS, agora com o Postgres no CI;
  - linha `Métricas:` → ok: `modelo=opus · findings=10/13/6 · assumptions=9 · ci-vermelho=0`;
  - U1 com comando e saída no PR → ok;
  - escalada → não se aplica: Opus desde o início.
- **Sinais:**
  - 9 `ASSUMPTION:`, o maior número até aqui. A maioria é convenção do ambiente local e fácil de reverter. Duas foram para "Levar à spec B e à R1" (variáveis dos scripts de banco e TEMP);
  - oito bugs de correção numa execução em Opus: os reviews continuam achando bug no modelo maior;
  - a dúvida da TLS saiu do código do postgres.js 3.4.9: `require` cifra sem conferir o certificado;
  - A29 novo e já corrigido no template (`3bfb08f`); A30, A31 e A32 novos. As divergências da `data-layer` e o NEEDS-DECISION do guia de migrations foram para "Levar à retro da spec A";
  - cota: o #7 em Opus custou 8 pontos da semana, contra 1 a 2 dos tickets em Sonnet, e levou a janela de 5 h a 71%, com projeção de 100% antes da virada. Restam 18 tickets, 12 com `model:opus`: pela média, cerca de 100 pontos da semana. A spec A atravessa ao menos uma virada semanal, e cada ticket em Opus pede uma janela de 5 h própria;
  - acumulado na spec A: 3 tickets, 60 findings (19 fix, 27 accept, 14 reject), 14 `ASSUMPTION:` e nenhuma escalada (uma devida no #5).
- **Cota:** 5 h não medido → 71% · semana 12% (fim da S8) → 20%, incluindo a sessão acompanhada.

### 24/11/2026 · Sessão 10 · F6 + F7 · R0 (spec A) · ticket #8, PR #30

- **Resumo:** o #8 (cadastro do titular com perfil do titular e aceite) saiu no PR #30, com o commit `812fe80` (feat) e seis `fix(#8)`, o último `a6133bc`. O implementer rodou em Opus, pelo label. Os reviews deram 18 findings: 11 fix, 7 accept e 0 reject. Houve um bug de correção: se o delete da compensação falhava, a Conta ficava com senha válida e sem perfil, e o cadastro respondia 500 sem corpo e sem log (`e2aa1c9`). Outros dois fix vieram de entradas que o Better Auth aceita do cliente sem validar: o nome vazio ou enorme e o `image`. O U2, o U7 e o U10 se confirmaram; o U3, não do jeito que a skill escreve.
- **Portão:** o merge do PR #30 está pendente e é do usuário. A sessão acompanhada recomenda o merge. Os dois NEEDS-DECISION do #8 não bloqueiam o PR.
- **Conferência (Definition of Done):**
  - teste vermelho → verde no seam → ok, pela tabela "Critérios: teste vermelho → verde" do corpo do PR;
  - `pnpm lint`, `pnpm typecheck` e `pnpm test` com o comando e a saída → ok (136 testes, 30 deles no arquivo de banco do cadastro), mais `format:check`;
  - commit `feat(#8)` → ok (`812fe80`), mais os seis `fix(#8)` dos findings;
  - `ASSUMPTION:` no ticket → ok: 14 itens em três comentários. Um item foi substituído por um comentário novo, como pede o A29;
  - todo finding com veredito → ok, tabela no corpo do PR. Os findings repetidos entre os reviews receberam um veredito só;
  - PR com `Closes #8` e CI verde → ok, conferido: `ci`, CodeQL e os dois Analyze com SUCCESS, e o PR está MERGEABLE e CLEAN no `a6133bc`;
  - linha `Métricas:` → ok: `modelo=opus · findings=11/7/0 · assumptions=14 · ci-vermelho=0`;
  - U2, U3, U7 e U10 com comando e saída no PR → ok, na seção "Itens não verificados";
  - escalada → não se aplica: Opus desde o início.
- **Sinais:**
  - 14 `ASSUMPTION:`, de novo o maior número (eram 9 no #7). Quase todas são regras do servidor que a spec não fixou: as declarações, a versão dos documentos, o limite do nome e a recusa da imagem;
  - os findings do nome e da imagem mostram uma lacuna do F3: a spec não perguntou quais campos o Better Auth grava como o cliente manda. A mesma lacuna vale para a rota `/update-user`, que o #12 vai ligar. Foi para "Levar à retro da spec A" e "Levar aos tickets seguintes da spec A";
  - NEEDS-DECISION dos logs (RNF-OBS-01): a sessão acompanhada conferiu no código instalado que o `onAPIError.onError` não evita o `console.error` do better-call. Só o `onAPIError.throw` tira o erro do roteador. A recomendação ao usuário parte disso;
  - U3: a regra da skill estava errada, e o código já segue a regra nova. É a segunda vez que o uso desmente uma afirmação de skill do projeto (A14);
  - A33 e A34 novos, com correção no prompt da sessão acompanhada e no template (`d6c4af9`). O A29 apareceu de novo, porque o projeto ainda não recebeu a correção;
  - os requisitos citam o Dependabot e o Renovate em lugares diferentes, e a ASSUMPTION 1 do #8 conta com o Renovate. Foi para "Levar à spec B e à R1";
  - acumulado na spec A: 4 tickets, 78 findings (30 fix, 34 accept, 14 reject), 28 `ASSUMPTION:` e nenhuma escalada (uma devida no #5);
  - cota: o #8 custou 9 pontos da semana, e a janela de 5 h chegou a 69%, com projeção de 100% antes da virada. Restam 17 tickets, 11 com `model:opus`: pela média, cerca de 100 pontos. Até a virada de sexta (27/11, 13:00), sobram 71.
- **Cota:** 5 h não medido → 69% · semana 20% (fim da S9) → 29%.

### 24/11/2026 · Sessão acompanhada · Decisões do relatório da S10

- **D1, merge do PR #30:** aprovado.
- **D2, dados pessoais nos logs (RNF-OBS-01):** aprovadas as propostas 1 e 2 no #12, com o `onAPIError.throw` ligado e um teste de falha forçada no banco; a proposta 3 vai para a spec B. Motivo: o #12 é o ticket que liga a rota, e o `onAPIError.onError` não evita o `console.error` do better-call.
- **D3, regra nova do U3:** aprovada. Entra na `auth-identity` na R0.3d.
- **D4, ordem:** a R0.3d vem antes do #9 e usa a sobra da janela de 5 h antes da virada das 14:50. Se o limite acabar no meio, a sessão continua depois da virada, sem `/clear`. Motivo: a sobra se perde na virada, e a janela nova fica inteira para o #9 em Opus.
- **D5, tirar o `model:opus` do #16 e do #24:** recusado. O usuário prefere uma saída mais robusta e elaborada nessas telas. O A20 segue aberto para a retro, com o custo medido.
- **Harness:** push do `d6c4af9`, do `ee406cc` e desta entrada, a pedido do usuário.

### 24/11/2026 · Sessão 11 · R0.3d Sincronia do harness e "Unverified" · R0 (spec A) · PR #31, #8, #12

- **Resumo:** o PR #31 (commit `3064681`) trouxe ao projeto as correções A26, A29 e A34 da `/ship-ticket`, do implementer e do `CLAUDE.md`. A seção "Unverified" saiu da `data-layer`, e a da `auth-identity` ficou com U4, U5, U6, U8, U9, U11 e U12. A regra do U3 entrou na `CONFIG.md`. Saíram três comentários, cada um confirmado pelo usuário: os critérios do #8 no #12 (issuecomment-7136201442) e as duas respostas aos NEEDS-DECISION do #8 (issuecomment-7136207184 e issuecomment-7136207910).
- **Portão:** o merge do PR #31 está pendente e é do usuário, antes do #9. A sessão acompanhada recomenda primeiro a continuação da S11 (comentário de correção no #12 e o fato do U7 e do U10 na `auth-identity`) e o merge depois dela.
- **Conferência (critérios do prompt):**
  - PR #30 MERGED, Docker no ar e branch nova sem mudanças → ok;
  - `/ship-ticket` igual ao template e implementer com só as linhas do `data-layer` de diferença → ok, pelos `diff`;
  - linha do Postgres no `CLAUDE.md` e `pnpm db:up` com saída 0 → ok;
  - seções "Unverified" e regra do U3 → ok, pelos `grep`;
  - `format:check`, `lint`, `typecheck` e `test` com o comando e a saída → ok (136 testes);
  - PR com CI verde → ok: `gh pr checks 31` com saída 0, e o PR estava CLEAN quando conferi;
  - comentários com as URLs → ok, mas o critério (b) do #12 contradiz a A4.17 (ver "Sinais").
- **Sinais:**
  - o critério (b) pede para a rota de atualização da Conta a resposta do cadastro (400), mas a A4.17 do #12 a põe no `disabledPaths` (404). O erro é da sessão acompanhada, que conferiu o código do Better Auth e não a spec: segunda ocorrência do A33. A A4.17 vale, e a correção sai num comentário no #12;
  - o comportamento do U7 e do U10 saiu da skill e não ficou escrito em outro trecho dela (A14). Os tickets #14, #20 e #22, que criam Contas fora do cadastro, precisam dele;
  - A36 (modelo pedido no prompt) e A37 (checks ainda não registrados) novos;
  - cota: a S11 rodou em Opus, e não em Sonnet; a janela de 5 h foi a 88%, contando a sessão acompanhada.
- **Cota:** 5 h 69% (fim da S10) → 88% · semana 29% → 32%.

### 24/11/2026 · Sessão 11 (continuação) · R0.3d · R0 (spec A) · PR #31, #12

- **Resumo:** o comentário de correção do critério (b) saiu no #12 (issuecomment-7138444046), com o texto aprovado pelo usuário. O commit `22861ee` pôs o comportamento confirmado do U7 e do U10 na `CONFIG.md:65` da `auth-identity`, como fato.
- **Portão:** o merge do PR #31 está pendente e é do usuário. A sessão acompanhada recomenda o merge, e depois a S12 (#9) numa janela nova.
- **Conferência:** URL do comentário → ok; `grep -rn "outside its transaction"` mostra a linha → ok; `pnpm format:check` com saída 0 → ok; `gh pr checks 31 --watch` com os 4 checks verdes e saída 0 → ok.
- **Sinais:** a sessão esperou os checks aparecerem antes do `gh pr checks`, e o aviso do A37 no prompt funcionou. Nenhum sinal novo.
- **Cota:** não informada.

### 24/11/2026 · Sessão 12 · F6 + F7 · R0 (spec A) · ticket #9, PR #32

- **Resumo:** o #9 (registro de segurança agregado e registro de auditoria) saiu no PR #32, com os commits `b362704` (feat), `3fde89a` (fix dos findings) e `278a5e4` (fix do CI). Implementer em Opus, pelo label. Os reviews deram 17 findings: 9 fix, 6 accept e 2 reject. Foram quatro bugs de correção: o `first_at` podia ficar depois de uma ocorrência contada; o IPv4 mapeado era gravado na forma IPv6 e a busca pelo IPv4 não o achava; a regra de lint da A5.6 deixava passar chave computada, desestruturação, reexportação e arquivos JS; e o `afterAll` do teste de papéis não fechava as conexões se o truncate falhasse. O primeiro CI ficou vermelho (A38).
- **Portão:** o merge do PR #32 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (Definition of Done):**
  - teste vermelho → verde no seam → ok, pelo corpo do PR: cada critério no seam 2, e a A5.6 no seam 4;
  - `pnpm lint`, `pnpm typecheck` e `pnpm test` com o comando e a saída → ok (197 testes), mais `format:check` e `CI=true pnpm test`;
  - commit `feat(#9)` → ok (`b362704`), mais os dois `fix(#9)`;
  - `ASSUMPTION:` no ticket → ok: 11 itens, um deles substituído por comentário novo (A29);
  - todo finding com veredito → ok, tabela no corpo do PR;
  - PR com `Closes #9` e CI verde → ok, conferido: os 4 checks com SUCCESS, e o PR está CLEAN;
  - linha `Métricas:` → ok: `modelo=opus · findings=9/6/2 · assumptions=11 · ci-vermelho=1`;
  - escalada → não se aplica: Opus desde o início.
- **Sinais:**
  - primeiro `ci-vermelho` da spec A: o passo 5 da `/ship-ticket` não roda como o CI (A38, corrigido no template);
  - quatro bugs de correção numa execução em Opus. Nos tickets em Opus, os reviews acharam 8 (#7), 1 (#8) e 4 (#9);
  - o lembrete falso de rate limit (A39) apareceu também na sessão acompanhada, com a mesma causa provável;
  - o #9 deixou notas para o #11, o #12, o #17, o #18, o #19 e o #25 (IP bruto e isenção da regra de lint). Foram para "Levar aos tickets seguintes da spec A";
  - o banco de teste lento no Docker Desktop foi para a lista da skill `testing-stack`;
  - acumulado na spec A: 5 tickets, 95 findings (39 fix, 40 accept, 16 reject), 39 `ASSUMPTION:`, nenhuma escalada (uma devida no #5) e 1 CI vermelho;
  - cota: o #9 custou 9 pontos da semana. Restam 16 tickets, 10 com `model:opus`: cerca de 94 pontos pela média, contra 59 até a virada de sexta.
- **Cota:** 5 h janela nova → 61% · semana 32% (fim da S11) → 41%.

### 24/11/2026 · Sessão 13 · F6 + F7 · R0 (spec A) · ticket #10, PR #33

- **Resumo:** o #10 (teto diário do registro de segurança, com transbordo e aviso) saiu no PR #33, com os commits `9637750` (feat), `aedb021` (fix dos findings) e `eaf1838` (fix do CodeQL). A implementação rodou em Sonnet, porque o ticket não tem `model:opus`; o fix do review rodou em Opus, por escalada; o fix do CodeQL rodou em Sonnet. Os reviews deram 20 findings: 6 fix, 13 accept e 1 reject. O bug de correção: o aviso de teto atingido saía uma vez por evento simultâneo, e não uma vez por dia; o `code-review` e o eixo Spec o acharam. O CodeQL ficou vermelho em `aedb021` com um alerta alto de log em texto claro, corrigido com a retirada do teto do contexto do aviso, sem dispensar o alerta.
- **Portão:** o merge do PR #33 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (Definition of Done):**
  - teste vermelho → verde no seam → ok, pelo corpo do PR: a A5.14 no seam 3 (configuração do teto) e no seam 2 (teto, transbordo, exceções e aviso);
  - `format:check`, `lint`, `typecheck` e `test` com `CI=true`, com o comando e a saída → ok (247 testes), em `eaf1838`;
  - commit `feat(#10)` → ok (`9637750`), mais os dois `fix(#10)`;
  - `ASSUMPTION:` no ticket → ok: 6 itens (`issuecomment-7145468564`), dois deles substituídos por comentários novos (A29);
  - todo finding com veredito → ok, tabela no corpo do PR;
  - PR com `Closes #10` e CI verde → ok, conferido: os 4 checks com SUCCESS, e o PR está CLEAN;
  - linha `Métricas:` → ok, conferida no #10: `modelo=sonnet→opus · findings=6/13/1 · assumptions=6 · ci-vermelho=1`;
  - escalada → ok: comentário `Escalado para Opus` no #10 (`issuecomment-7145821421`), pelos passos 6 e 7 da `/ship-ticket` que o PR #31 sincronizou.
- **Sinais:**
  - primeira escalada da spec A, e ela funcionou como a correção do A26 previa: o bug de concorrência veio da execução em Sonnet, o review o achou e o fix rodou em Opus. É um dado para o A20, que segue para a retro: num ticket sem `model:opus`, o review e a escalada pegaram o bug de correção;
  - segundo `ci-vermelho` da spec A, com causa nova: o CodeQL, que o passo 5 não reproduz (A41, corrigido no template em `4d4188c`);
  - o verify-gate bloqueou 3 vezes com falhas falsas, por rodar a suíte de banco junto do implementer (A40). Na métrica "Bloqueios do verify-gate", o #10 conta 0 úteis e 3 de ruído;
  - o passo 5 da `/ship-ticket` do projeto ainda não tem `CI=true` nem `format:check`, e o aviso do prompt cobriu a lacuna (A38). A próxima sincronia leva o A37, o A38, o A41 e, se já estiver corrigido, o A40;
  - o relatório manda preencher a cota com `/quota` de novo (A10, segunda ocorrência);
  - o #10 deixou uma nota para o #19 (papéis da equipe no gravador), que foi para "Levar aos tickets seguintes da spec A";
  - acumulado na spec A: 6 tickets, 115 findings (45 fix, 53 accept, 17 reject), 45 `ASSUMPTION:`, 1 escalada (mais uma devida no #5) e 2 CI vermelhos.
- **Cota:** não informada no relatório. O usuário informa pelo `/usage`, e a linha da S13 em "Cota por fase" recebe os números.

### 24/11/2026 · Sessão acompanhada · Alerta do CodeQL e cota da S13

- **Alerta do CodeQL (pergunta do usuário):** o alerta 1 (`js/clear-text-logging`, alto) em `src/infra/telemetry/index.ts:13` é o `ci-vermelho` da S13 e está corrigido. A única ocorrência, em `refs/pull/33/head`, nasceu no `aedb021` e aparece como corrigida desde o `eaf1838`, que tirou do aviso o teto lido do ambiente. A sugestão do Copilot Autofix apaga valores pelo nome da chave e não pegaria a chave `cap`, por isso não foi aplicada.
- **Correção do harness:** o filtro `ref=refs/pull/<n>/merge` do `4d4188c` não acha alertas neste repositório, porque o CodeQL analisa o ref `head`. O `83d2e44` troca o filtro por `pr=<n>`, conferido no PR #33. O prompt da S14 foi reenviado com o passo 6 corrigido.
- **Cota da S13:** a semana foi de 41% (fim da S12) a 47%, contando esta sessão. A S13 rodou na janela de 5 h anterior, que não foi medida. Restam 53 pontos até sexta, 27/11, às 13:00. Pela média do #9 (9 pontos) e do #10 (6 pontos), cabem de 6 a 7 tickets até a virada; os 15 que faltam (10 com `model:opus`, cerca de 120 pontos) passam dela.
- **Sinal novo:** A42, o custo dos reviews no `/usage`.

### 24/11/2026 · Sessão acompanhada · Correção do A40 no template

- **Decisão do usuário:** corrigir o A40 agora, enquanto a S14 (#11) roda com o aviso do passo 4 do prompt.
- **Pesquisa:** a referência de hooks (code.claude.com/docs/en/hooks) põe na entrada do `Stop` o campo `background_tasks`, com o trabalho em segundo plano ainda em andamento, para o hook separar "sessão terminou" de "sessão esperando". O binário da extensão 2.1.331, a que roda as sessões do projeto, tem o campo e traduz os tipos internos para `subagent`, `teammate`, `workflow`, `shell` e `cloud session`.
- **Correção (`058fee2`):** o verify-gate deixa passar sem checar, e sem guardar o estado como verde, o `Stop` que tem um agente na lista. Shell (um servidor de dev) e sessão na nuvem não contam. O `Stop` do turno em que o agente devolve o relatório é checado como antes. Teste primeiro: o caso novo ficou vermelho e depois verde, com 107 testes passando.
- **Sincronia:** o hook do projeto é igual à versão anterior do template, então a sincronia R0.4d copia o arquivo inteiro. A cópia é passo do usuário no PC (A25) e vai no mesmo PR do A37, do A38 e do A41, entre o #11 e o #12. O lado do projeto do A40 (suítes de banco simultâneas) segue para a skill `testing-stack`.

### 25/11/2026 · Sessão 14 · F6 + F7 · R0 (spec A) · ticket #11, PR #34

- **Resumo:** o #11 (login, sessão e saída do titular) saiu no PR #34, com os commits `1eb74d1` (feat) e `80dc97e` (fix dos findings). Implementer em Opus, pelo label, sem escalada. Os reviews deram 24 findings: 11 fix, 5 accept e 8 reject. Foram cinco bugs de correção: IP completo e e-mail no log da aplicação quando a gravação do registro falha (R1); sessão órfã num login que responde 500 (R2/E5); renovação feita pelo portão que não chega ao cookie, de modo que o titular com "Lembrar de mim" sai no 7º dia (R4/E4); registro e rate limit lendo IPs diferentes do mesmo `x-forwarded-for` (R5); e o portão lançando erro quando a sessão é apagada durante a renovação (R8).
- **Portão:** o merge do PR #34 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (Definition of Done):**
  - teste vermelho → verde no seam → ok, pelo corpo do PR ("Antes e depois, nos testes que ficaram vermelhos primeiro");
  - `format:check`, `lint`, `typecheck` e `test` com `CI=true`, com o comando e a saída → ok (277 testes em `80dc97e`);
  - commit `feat(#11)` → ok (`1eb74d1`), mais o `fix(#11)`;
  - `ASSUMPTION:` no ticket → ok: 11 itens, um substituído (o 6);
  - todo finding com veredito → ok, tabela no corpo do PR;
  - PR com `Closes #11` e CI verde → ok, conferido: os 4 checks com SUCCESS, e o PR está CLEAN;
  - linha `Métricas:` → ok, conferida no #11: `modelo=opus · findings=11/5/8 · assumptions=11 · ci-vermelho=0`;
  - escalada → não se aplica: Opus desde o início.
- **Verificações:** U8 confirmado; U9 parcial (`/sign-in/email`). A tabela "Unverified" foi atualizada.
- **Sinais:**
  - NEEDS-DECISION para a `auth-identity`: de onde os ganchos tiram o IP que vai ao registro de segurança. Afeta o #12, o #17, o #18 e o #19, então a decisão vem antes do #12, não na retro;
  - a A2.7 passa a depender do #16: o portão não renova a sessão, e a renovação só acontece na leitura HTTP. Foi para "Levar aos tickets seguintes da spec A", com decisão e pesquisa antes do #16;
  - `ASSUMPTION:` se acumulando na mesma área: das 11 do #11, quatro tratam de IP e de sessão (4, 6, 7 e 11), a mesma área do NEEDS-DECISION;
  - cinco bugs de correção numa execução em Opus. Nos tickets em Opus, os reviews acharam 8 (#7), 1 (#8), 4 (#9) e 5 (#11);
  - a sessão não conseguiu abrir a `/ship-ticket` pelo prompt (A43, corrigido no formato de abertura); A39 de novo; A38 e A10 seguem até a sincronia R0.4d;
  - segundo ponto do `/usage` para o A42: os subagentes da `ship-ticket` e o `/code-review` somam 42% do uso das últimas 24 h, contra 18% do implementer;
  - acumulado na spec A: 7 tickets, 139 findings (56 fix, 58 accept, 25 reject), 56 `ASSUMPTION:`, 1 escalada (mais uma devida no #5) e 2 CI vermelhos;
  - cota: o #11 custou 10 pontos da semana, contando a correção do A40 nesta sessão. Restam 43 pontos até sexta às 13:00: cabem a sincronia R0.4d e mais 3 ou 4 tickets. Os 14 que faltam (9 com `model:opus`) somam cerca de 115 pontos.
- **Cota:** 5 h: a S14 rodou na janela anterior, não medida; a nova estava em 4% · semana 47% (fim da S13) → 57%.

### 25/11/2026 · Sessão 15 · R0.4d Sincronia do harness · R0 (spec A) · PR #35

- **Resumo:** a S15 (Sonnet) trouxe do harness o verify-gate e a `/ship-ticket` corrigidos, tirou o `/quota` da `relatorio-sessao` e registrou na `auth-identity` o U8, o U9 (parcial) e a regra do IP dos ganchos que gravam no registro de segurança. Saiu no PR #35 (`0844df7`), mergeado, com `ci`, CodeQL e as duas Analyze em SUCCESS. Respondeu o NEEDS-DECISION do #11 num comentário (issuecomment-7164757526).
- **Portão:** merge do PR #35, decidido pelo usuário, que seguiu a recomendação da sessão acompanhada. O campo "Portão" do relatório diz "aberto", mas o próprio relatório mostra o PR em MERGED; vale o MERGED. Decisão da regra do IP: o usuário aprovou a proposta e mandou reescrever a última frase do comentário para "Vale para todo gancho que grave no registro de segurança, hoje os dos #12, #17, #18 e #19", porque outros tickets (#13, #20, #21 e #23 a #25) também citam o registro, e não se confirmou se algum grava por gancho.
- **Conferência (sincronia, sem DoD de ticket):**
  - `verify-gate.mjs` e `ship-ticket/SKILL.md` do projeto iguais aos de `templates/project/` → ok, diff vazio (conferido pela sessão acompanhada antes do merge);
  - prova do hook, com comando e saída (exit 0 em 115 ms com subagente; exit 2 com `background_tasks` vazio e o erro TS2322) → ok;
  - `format:check`, `lint`, `typecheck` e `test` com `CI=true`, cada um sozinho, exit 0, 277 testes → ok;
  - A10: `grep -n "/quota"` sem resultado → ok;
  - PR com CI verde → ok;
  - `relatorio-sessao` contra o template → não se aplica: a skill é só do projeto, e a conferência foi pelo diff do PR;
  - cláusula sobre o `set-cookie` no fato do U8 (`STAFF.md`, linha 28), que o prompt não pedia → aceita: confere com o teste "leaves no session and no cookie" do #11 (`80dc97e`) e com o finding R2/E5 do PR #34;
  - campo "Cota" do relatório → falta menor: veio o `/usage` colado, sem o "antes → depois"; a linha da tabela abaixo foi montada a partir dele e da jornada.
- **Verificações:** U8 confirmado, já removido de "Unverified" no PR #35. U9 segue parcial: `/sign-in/email` confirmado no #11; o #12 confirma `/sign-up/email`, e `/request-password-reset` e `/send-verification-email` ficam com o #17 (a tabela da jornada já diz isso).
- **Sinais:**
  - A25, 2ª ocorrência: a escrita do hook parou de novo no classificador do modo auto;
  - A44 novo: a orientação do modo auto (Bash) contra o gotcha do `CLAUDE.md` (Edit/Write). A sessão seguiu o `CLAUDE.md`;
  - A37, A38, A40 e A41 passam a "recebido no projeto" pelo PR #35, e A10 fecha. Os prompts de abertura deixam de levar os quatro avisos "até lá" (`CI=true`, "no checks reported", alerta do CodeQL, verify-gate). O A40 muda de aviso para evidência: a S16 anota qualquer bloqueio falso;
  - A39: o lembrete de rate limit apareceu duas vezes na sessão acompanhada de 25/11, depois de ler o #11 e o #12, que falam de rate limit;
  - nenhum review, finding ou escalada: PR de documentação.
- **Cota:** 5 h: 4% (fim da S14) → 14%, incluindo a sessão acompanhada · semana 57% (fim da S14) → 58%. Restam 42 pontos até sexta, 27/11, às 13:00. Pelas medidas da spec A (Opus: 8 a 10 pontos por ticket; Sonnet: 1 a 2), a ordem de publicação, #12 (Opus) e depois #13, #14 e #15 (Sonnet), cabe com folga, e o #16 (Opus) deve caber; o #17 e o #18 (Opus) dependem de como o #12 sair. É estimativa, e supõe que a `/ship-ticket` não ache bloqueio entre eles.

### 25/11/2026 · Sessão 16 · F6 + F7 · R0 (spec A) · ticket #12, PR #36

- **Resumo:** o #12 (rotas ligadas e rate limit no handler de autenticação) saiu no PR #36, com os commits `c56ae80` (feat) e `01a713e` (fix dos findings). Implementer em Opus, pelo label, sem escalada. Os reviews deram 23 findings: 10 fix, 9 accept e 4 reject. Foram quatro bugs de correção:
  - um POST de outro site gastava o contador do IP antes da checagem de origem (CR1);
  - o bloqueio de `/sign-in/email/` era registrado com a rota `other` (CR2);
  - numa falha de leitura do portão de sessão, o token ia ao log pelo `cause`, em código do #11 (CR3);
  - com o `onAPIError.throw`, um `APIError` 500 ficava sem log (CR4).
- **Portão:** o merge do PR #36 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (Definition of Done):**
  - teste vermelho → verde no seam → ok, pelo corpo do PR ("cada teste visto vermelho antes de verde"; o caso novo do SP1 fica vermelho sem o filtro do log);
  - `format:check`, `lint`, `typecheck` e `test` com `CI=true`, com o comando e a saída → ok (365 testes; 21 na suíte do rate limit);
  - commit `feat(#12)` → ok (`c56ae80`), mais o `fix(#12)`;
  - `ASSUMPTION:` no ticket → ok: 6 itens em 2 comentários; o item 2 do segundo complementa o item 4 do primeiro, sem substituí-lo;
  - todo finding com veredito → ok, conferido: as 23 linhas da tabela do PR têm veredito (10/9/4);
  - PR com `Closes #12` e CI verde → ok, conferido: os 4 checks com SUCCESS, e o PR está CLEAN;
  - linha `Métricas:` → ok, conferida no #12 (issuecomment-7167096801): `modelo=opus · findings=10/9/4 · assumptions=6 · ci-vermelho=0`;
  - escalada → não se aplica: Opus desde o início.
- **Verificações:** U9 confirmado nas quatro rotas, pelo teste do rate limit (evidência no corpo do PR). O relatório deixa a "confirmação formal" de duas rotas com o #13 e o #17. Mas o U9 só pede os nomes, e o próprio NEEDS-DECISION do #12 diz que a linha sai da skill. A tabela "Unverified" registra o U9 como confirmado; as regras da A3.8 seguem com o #17.
- **Decisões que a sessão tomou:**
  - a recusa com 403 do pedido `cross-site` antes do rate limit (ASSUMPTION 1 de issuecomment-7166871397). Ela segue a Resource Isolation Policy do web.dev, só que mais estrita: a política de exemplo deixa passar toda navegação vinda de outro site, e o #12 deixa passar só os links do e-mail. Pedidos sem o cabeçalho passam, como a política recomenda;
  - a correção do CR3, que era código do #11, neste ticket.
- **Sinais:**
  - NEEDS-DECISION do #12 (issuecomment-7165798068), com a proposta para a `CONFIG.md` da `auth-identity`: o envoltório do handler, o `onAPIError.throw` com o `logger.log`, o caminho base explícito e a linha do U9. Não bloqueia; a decisão é do usuário, e o destino é um PR `docs/`;
  - A45 novo: o `NEEDS-DECISION:` tem dois sentidos;
  - findings repetidos na mesma categoria: dado sensível no log, no #8, no #10, no #11 e no #12 (foi para "Levar à retro da spec A");
  - a `CONFIG.md` aponta um arquivo que o ticket seguinte mudou (foi para "Levar à retro da spec A");
  - `ASSUMPTION:` na mesma área: 4 dos 6 itens tratam do handler HTTP e dos erros dele, a mesma área da proposta para a `CONFIG.md`;
  - quatro bugs de correção numa execução em Opus. Nos tickets em Opus, os reviews acharam 8 (#7), 1 (#8), 4 (#9), 5 (#11) e 4 (#12);
  - A40: nenhum bloqueio falso com o hook novo. A39: mais duas ocorrências. A42: terceiro ponto, e o `/usage` agora sugere conferir o modelo dos subagentes da `ship-ticket`;
  - as consequências do #12 para o #13, o #17 e o #18 foram para "Levar aos tickets seguintes da spec A";
  - acumulado na spec A: 8 tickets, 162 findings (66 fix, 67 accept, 29 reject), 62 `ASSUMPTION:`, 1 escalada (mais uma devida no #5) e 2 CI vermelhos.
- **Cota:** 5 h: 14% (fim da S15) → 78%, na mesma janela, com virada às 15:30; um ticket em Opus ocupa quase uma janela inteira · semana: 58% → 67%, 9 pontos, dentro dos 8 a 10 medidos. Restam 33 pontos até sexta, 27/11, às 13:00. Cabem o #13, o #14 e o #15 (Sonnet), a R0.5d e o #16 (Opus); o #17 (Opus) deve caber, e o #18 fica no limite. É estimativa.

### 25/11/2026 · Sessão acompanhada · Contexto do #12 no #13 e no #17

- **Decisão do usuário:** publicar as consequências do #12 como comentário nos tickets que as recebem, porque o implementer lê o ticket com os comentários, e o #13 não tinha nenhum.
- **Publicado:** no #13 (issuecomment-7171007566), as páginas do Better Auth desligadas e a exceção dos links do e-mail na recusa `cross-site`; no #17 (issuecomment-7171007989), os mesmos dois itens e o log do 500 sem o caminho, que traz o token. Os comentários dizem que não mudam os critérios de aceite (A33).
- **Pendentes do relatório da S16:** o merge do PR #36, a proposta para a `CONFIG.md` (NEEDS-DECISION do #12, R0.5d recomendada entre o #15 e o #16) e a ASSUMPTION da recusa `cross-site`, com aceite recomendado.

### 25/11/2026 · Sessão acompanhada · Decisões do relatório da S16

- **NEEDS-DECISION do #12 (issuecomment-7165798068):** aprovado pelo usuário, como a sessão acompanhada recomendou. A proposta para a `CONFIG.md` da `auth-identity` sai num PR `docs/`, a R0.5d, em Sonnet, entre o #15 e o #16. Motivo do momento: o #13, o #14 e o #15 não dependem dela, e o #17 é o primeiro que depende da regra do IP. A resposta no #12 sai na própria R0.5d, como a S15 fez com o #11. Ajustes da sessão acompanhada, que entram no mesmo PR: a regra do IP nomeia o módulo, e não o arquivo; e o fato do U9 vai para o corpo da skill quando a linha sair do "Unverified" (A14).
- **ASSUMPTION 1 de issuecomment-7166871397 (recusa `cross-site` com 403 antes do rate limit):** aceita pelo usuário, como a sessão acompanhada recomendou. Motivo: segue a Resource Isolation Policy do web.dev (Fetch Metadata), só que mais estrita, e se reverte tirando a recusa do handler. Para que um ticket seguinte não a tire sem saber por quê, a regra e a razão entram na `CONFIG.md` na R0.5d.
- **Pendente:** o merge do PR #36, do usuário, antes da S17.

### 25/11/2026 · Sessão 17 · F6 + F7 · R0 (spec A) · ticket #13, PR #37

- **Portão anterior:** o usuário fez o merge do PR #36 (`dac1ac6`, 25/11), e o #12 fechou.
- **Resumo:** o #13 (confirmação de e-mail atrás da interface mailer) saiu no PR #37, com os commits `713dbd5` (feat) e `dcd3a69` (fix dos findings). O implementer rodou em Sonnet, e o fix escalou para Opus. Os reviews deram 18 findings: 6 fix, 8 accept e 4 reject. Houve um bug de correção: um cadastro que falhava depois de criar a conta ainda mandava o e-mail, porque o envio automático do Better Auth começa dentro da transação, antes do commit e do gancho do perfil. O fix desligou o envio automático e manda a confirmação por um gancho posterior em `/sign-up/email`.
- **Portão:** o merge do PR #37 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (Definition of Done):**
  - teste vermelho → verde no seam → ok. O corpo do PR mostra o vermelho só do fix, num teste mutante (`3 failed | 5 passed` com o envio automático religado). Para os critérios, a transcrição do implementer mostra as execuções vermelhas antes do verde (`agent-ae25afdd…`: `1 failed (1)`, `1 failed | 3 passed (4)` e `1 failed | 4 passed (5)`). É uma falta menor no corpo do PR, não no trabalho;
  - `format:check`, `lint`, `typecheck` e `test` com `CI=true`, com o comando e a saída → ok (385 testes, em `dcd3a69`, com a suíte rodada sozinha);
  - commit `feat(#13)` → ok (`713dbd5`), mais o `fix(#13)`;
  - `ASSUMPTION:` no ticket → ok: 6 itens em 2 comentários (issuecomment-7171401608 e issuecomment-7172159354);
  - todo finding com veredito → ok, conferido: as 18 linhas da tabela do PR têm veredito (6/8/4);
  - PR com `Closes #13` e CI verde → ok, conferido: os 4 checks com SUCCESS, e o PR está CLEAN;
  - linha `Métricas:` → ok, conferida no #13 (issuecomment-7172867655): `modelo=sonnet→opus · findings=6/8/4 · assumptions=6 · ci-vermelho=0`. O relatório não a cita;
  - escalada → ok: o comentário "Escalado para Opus" está no #13 (issuecomment-7171831562).
- **Verificações:** o U6 está parcial, confirmado no seam 1 (tabela "Unverified").
- **Sinais:**
  - dois NEEDS-DECISION de proposta para a `CONFIG.md` da `auth-identity`, sem bloqueio: o envio sem tratar a falha (issuecomment-7171403121) e o envio automático do cadastro (issuecomment-7172160543). O exemplo da skill levou ao bug de correção (A14 de novo, em "Levar à retro da spec A"). A decisão é do usuário, e o destino proposto é a R0.5d;
  - A45: 2ª ocorrência, contornada pelo prompt;
  - A46 novo: o fix escalado mudou o desenho e não passou por review;
  - A40: um bloqueio falso, por colisão de duas suítes de banco (a da sessão, em segundo plano, e a do hook). É a 2ª colisão do lado do projeto;
  - A42: os revisores rodaram no modelo da sessão (Sonnet), pelos `meta.json`;
  - A20: 3 dos 4 tickets em Sonnet tiveram bug de correção no review;
  - A19: 3ª ocorrência;
  - finding 9 do PR #37 (accept): `BETTER_AUTH_URL` sem validação. A pesquisa e a proposta estão em "Levar à spec B e à R1";
  - consequências do #13 para o #14, o #15, o #16, o #17 e o #23, em "Levar aos tickets seguintes da spec A";
  - caso isolado: `gh issue view --comments --json` falha, porque as duas opções não se combinam;
  - nenhuma ocorrência do A39;
  - acumulado na spec A: 9 tickets, 180 findings (72 fix, 75 accept, 33 reject), 68 `ASSUMPTION:`, 2 escaladas (mais uma devida no #5) e 2 CI vermelhos.
- **Cota (S17):** 5 h: janela nova às 15:29 → 39%, com virada às 20:29 · semana: 67% → 73%, 6 pontos, incluindo a sessão acompanhada. Um ticket em Sonnet com o fix em Opus custou mais que os 1 a 2 pontos dos tickets só em Sonnet. Restam 27 pontos até sexta, 27/11, às 12:59. Cabem o #14 e o #15 (Sonnet, de 2 a 6 pontos cada) e a R0.5d; o #16 (Opus, de 8 a 10) deve caber; o #17 fica para depois da virada. É estimativa.

### 25/11/2026 · Sessão acompanhada · Decisões do relatório da S17

- **Propostas do #13 para a `CONFIG.md` (issuecomment-7171403121 e issuecomment-7172160543):** aprovadas pelo usuário, como a sessão acompanhada recomendou. Entram na R0.5d (escopo no mapa do R0). Motivo: o exemplo atual da skill leva ao mesmo bug do #13 no próximo ticket que o seguir.
- **Gotcha no `CLAUDE.md` do projeto:** aprovado. A suíte de banco nunca roda em segundo plano. Entra na R0.5d; a correção de fundo segue na `testing-stack` (A40).
- **URL base do Better Auth:** aprovado como critério da spec B ("Levar à spec B e à R1").
- **Comentários "Contexto do #13":** aprovados e publicados no #14 (issuecomment-7175875157), no #15 (issuecomment-7175875616), no #16 (issuecomment-7175876062), no #23 (issuecomment-7175876475) e no #17 (issuecomment-7175876872). Cada um diz que não muda os critérios de aceite (A33).
- **Pendente:** o merge do PR #37, do usuário, antes da S18.

### 26/11/2026 · Sessão 18 · F6 + F7 · R0 (spec A) · ticket #14, PR #38

- **Portão anterior:** o usuário fez o merge do PR #37 (`ae956bc`, 25/11), e o #13 fechou.
- **Resumo:** o #14 (seed fictício do titular) saiu no PR #38, com os commits `f5a57a1` (feat) e `99ed42c` (fix dos findings). O seed cria o titular pelo cadastro e pelo link de confirmação reais, contra o e-mail falso. O implementer rodou em Sonnet, e o fix escalou para Opus por um bug de correção (CR1): a trava do seed só conferia o ambiente declarado, e não onde fica o banco. O fix passou a conferir também o host do banco, antes de carregar qualquer módulo que conecta. Os reviews deram 23 findings: 8 fix, 13 accept e 2 reject.
- **Portão:** o merge do PR #38 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (Definition of Done):**
  - teste vermelho → verde no seam → ok, com ressalva no corpo do PR. O "Antes" do PR foi reconstruído depois do fix, tirando o script, e o `Cannot find module` não mostra que cada asserção discrimina; o corpo não diz que é reconstrução. Os vermelhos originais estão nas transcrições: no implementer em Sonnet (`agent-a1777cc6…`), o `Cannot find module` e cinco mutações com `1 failed | 6 passed (7)`; no fix em Opus (`agent-a6f94773…`), quatro execuções com `1 failed | 9 skipped (10)` e outras de um teste só;
  - `format:check`, `lint`, `typecheck` e `test` com `CI=true`, com o comando e a saída → ok (395 testes em `99ed42c`);
  - commit `feat(#14)` → ok (`f5a57a1`), mais o `fix(#14)`;
  - `ASSUMPTION:` no ticket → ok: 7 itens em 3 comentários, dois deles substituições (issuecomment-7176206701, issuecomment-7176209491 e issuecomment-7177005605);
  - todo finding com veredito → ok, conferido: as 23 linhas da tabela do PR têm veredito (8/13/2), inclusive as 2 que o fix devolveu;
  - PR com `Closes #14` e CI verde → ok, conferido: os 4 checks com SUCCESS em `99ed42c`, e o PR está CLEAN;
  - linha `Métricas:` → ok, conferida no #14 (issuecomment-7177317480): `modelo=sonnet→opus · findings=8/13/2 · assumptions=7 · ci-vermelho=0`;
  - escalada → ok: o comentário "Escalado para Opus" está no #14 (issuecomment-7176568053).
- **Fora da DoD:** o `pnpm db:seed` contra o banco de desenvolvimento não foi medido. Os testes rodam o script contra o banco de teste, com o ambiente passado pelo teste, e a leitura do `.env.local` (ASSUMPTION 6) não tem prova.
- **Verificações:** nenhuma do R0 e nenhum item "Unverified".
- **Segurança:** os limites que ficam na trava do seed foram aceitos no PR #38 em texto genérico (RNF-SEG-13). Esta jornada também é pública e não registra o detalhe.
- **Sinais:**
  - A20: 4 dos 5 tickets em Sonnet tiveram bug de correção no review (#5, #10, #13 e #14). Três escalaram o fix (#10, #13 e #14), e o #5 devia ter escalado;
  - A46, 2ª ocorrência: o fix em Opus mudou o desenho (os módulos que conectam passam a carregar depois da trava, e há uma função nova da trava) e não passou por review. A skill também não diz o que fazer com os itens novos que o fix devolve; a sessão deu veredito aos 2;
  - A47 novo: a `/ship-ticket` não pede o vermelho por critério no corpo do PR, e o relatório do implementer não o devolve. O vermelho do PR saiu reconstruído (S18) ou só do fix (S17);
  - A48 novo: a unidade de `findings=` não está definida. A S18 contou as 23 linhas da tabela; os brutos eram 33 (8 do `/code-review`, 7 de Standards mais 8 smells, e 10 de Spec);
  - A19: 4ª ocorrência (o heredoc do corpo do PR quebrou, e a sessão usou o Write);
  - A42: os revisores de Standards e de Spec, e um terceiro `general-purpose`, rodaram em Sonnet sem modelo pedido (`modelNotNamed`, pelos `meta.json`); só o fix rodou em Opus;
  - A40: nenhum bloqueio do verify-gate;
  - A45: nenhuma ocorrência, porque não houve `NEEDS-DECISION:` nem proposta de regra;
  - decisões que ficaram só na tabela do PR #38: os ganchos de resolução saem do arquivo do seed quando o #22 for o segundo consumidor, e a `BETTER_AUTH_URL` com barra final responde 404 (CR4 + ST4). Estão em "Levar aos tickets seguintes da spec A" e em "Levar à spec B e à R1";
  - acumulado na spec A: 10 tickets, 203 findings (80 fix, 88 accept, 35 reject), 75 `ASSUMPTION:`, 3 escaladas (mais uma devida no #5) e 2 CI vermelhos. As contagens de findings misturam unidades (A48).
- **Cota (S18):** 5 h: não medido (janela nova com 3% no `/usage`, virada às 19:10) · semana: 73% → 78%, 5 pontos, incluindo a sessão acompanhada. Restam 22 pontos até sexta, 27/11, às 13:00. Cabem o #15 (Sonnet, com a escalada provável pelo A20, de 4 a 6 pontos) e a R0.5d; o #16 (Opus, de 8 a 10) fica apertado e vai melhor depois da virada. É estimativa.
- **Pendentes do usuário:** o merge do PR #38; a ressalva do vermelho reconstruído no corpo do PR #38, antes do merge; os comentários "Contexto do #14" no #15 e no #22; e a correção do A47, do A48 e do A19 no template, para sincronizar na R0.5d.

### 26/11/2026 · Sessão acompanhada · Decisões do relatório da S18

- **Ressalva no corpo do PR #38:** aprovada pelo usuário, como a sessão acompanhada recomendou. A "Nota sobre o vermelho" entrou no fim da seção "Evidence": o "Antes" é uma reconstrução, e o vermelho original é do implementer, com as cinco mutações. Motivo: o corpo do PR é a evidência que a retro lê.
- **Comentários "Contexto do #14":** aprovados e publicados no #15 (issuecomment-7199376251: a trava do seed, a barra final da URL base e como o script roda) e no #22 (issuecomment-7199376973: os ganchos de resolução saem do arquivo do titular, o módulo único dos valores e a trava que já vale para a equipe). Cada um diz que não muda os critérios de aceite (A33).
- **A47, A48 e A19 no template:** aprovados e corrigidos em `d24c4d8`; os 107 testes do harness passaram. Entram na R0.5d (escopo no mapa do R0). O A46 fica para a retro, porque um review a mais custa cota (A42).
- **Ordem:** o #15 e depois a R0.5d, antes da virada da semana (sexta, 27/11, às 13:00); o #16 depois dela.
- **Pendente:** o merge do PR #38, do usuário, antes da S19.

### 26/11/2026 · Sessão 19 · F6 + F7 · R0 (spec A) · ticket #15, PR #39

- **Portão anterior:** o usuário fez o merge do PR #38 (`3a9d065`, 26/11), e o #14 fechou.
- **Resumo:** o #15 saiu no PR #39, com os commits `63416a6` (feat) e `822e0c4` (fix). O servidor passa a enviar e-mail pelo adaptador de arquivo ou pelo do Resend, escolhido pela configuração, e o E2E roda contra o servidor de produção do Next. A rota `/api/auth` não existia e entrou neste ticket, para o cadastro responder por HTTP. O implementer rodou em Sonnet, e o fix escalou para Opus por um bug de correção (CR1): o build listava a caixa de arquivo, com destinatários e links com token, entre os arquivos de implantação da rota de auth. Os reviews deram 19 linhas na tabela: 4 fix, 13 accept e 2 reject. O `pnpm db:seed` contra o banco de desenvolvimento, que a S18 não mediu, rodou duas vezes com `Seed done`, e a contagem por `psql` mostra um titular só.
- **Portão:** o merge do PR #39 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (Definition of Done):**
  - teste vermelho → verde no seam → ok. O corpo do PR traz o vermelho de cada critério, atribuído ao implementer em Sonnet, com 1 reconstrução marcada (a falha de entrega, no critério 2) e os pontos sem vermelho próprio apontados (`local` e `ci` no critério 3; a asserção do papel e o workflow no critério 5). O fix tem a tabela "Antes / depois". O CR1 não tem teste, e a prova é o trace de dois builds, que o orquestrador também conferiu. O contorno do A47 pelo prompt funcionou;
  - `format:check`, `lint`, `typecheck` e `test` com `CI=true` → ok (406 testes em `822e0c4`), mais o `build` e o `test:e2e` que o ticket pede (`5 passed`), rodados fora do passo 5 da skill (A49);
  - commit `feat(#15)` → ok (`63416a6`), mais o `fix(#15)`;
  - `ASSUMPTION:` no ticket → ok: 7 itens em 2 comentários (issuecomment-7200919851 e issuecomment-7201458385), mais 1 `PROPOSTA:` (issuecomment-7200920236);
  - todo finding com veredito → ok, conferido: as 19 linhas da tabela do PR têm veredito (4/13/2), inclusive os 4 itens que o fix devolveu, contados pela unidade do A48;
  - PR com `Closes #15` e CI verde → ok, conferido: os 4 checks com SUCCESS em `822e0c4`, e o PR está CLEAN;
  - linha `Métricas:` → ok, conferida no #15 (issuecomment-7201932650): `modelo=sonnet→opus · findings=4/13/2 · assumptions=7 · ci-vermelho=0`;
  - escalada → ok: o comentário "Escalado para Opus" está no #15 (issuecomment-7201236544).
- **Verificações:** o U6 está confirmado para a confirmação no servidor de produção e continua parcial (tabela "Unverified"). Nenhuma verificação da seção 10.4.
- **Segurança:** o CR1 vazava para o artefato de implantação, não para o log. A exclusão vale para todas as rotas e não tem teste (item novo do fix, accept); o CI faz o build com a caixa vazia.
- **Alerta nº 2 do Dependabot (moderado), aberto no `main`:** é o GHSA-67mh-4wv8-2f99, no esbuild 0.18.20: o servidor de desenvolvimento do esbuild deixa qualquer site ler as respostas dele. O pacote chega pelo drizzle-kit 0.31.11 (dependência de desenvolvimento) → `@esbuild-kit/esm-loader` 2.6.5 → `@esbuild-kit/core-utils` 3.3.2, que só chama `transform` e `transformSync`, e não o `serve`. A cadeia vem do `pnpm-lock.yaml`, e as chamadas, do `dist` do pacote. A correção de fundo é o drizzle-kit largar o `@esbuild-kit`. Um `pnpm.overrides` força o esbuild novo, mas nenhuma fonte encontrada o testou com o drizzle-kit. A decisão é do usuário.
- **Sinais:**
  - A20: 5 dos 6 tickets em Sonnet tiveram bug de correção no review (#5, #10, #13, #14 e #15), e 4 escalaram o fix;
  - A46, 3ª ocorrência: o fix em Opus levou a correção para o `next.config.ts`, com efeito em todas as rotas e sem teste commitado. Os itens novos do fix já entram na tabela;
  - A49 novo: o passo 5 da `/ship-ticket` não roda os comandos de verificação do ticket. Corrigido no template (`9d4e63f`);
  - A50 novo: o cabeçalho do verify-gate cita `SubagentStop`, que o `settings.json` nunca registrou. Corrigido no texto (`9d4e63f`);
  - A45: o contorno pelo prompt funcionou de novo, e saiu uma `PROPOSTA:`. A seção 3 do `implementer.md` segue em conflito até a retro;
  - A47 e A48: o contorno pelo prompt funcionou; o projeto recebe as correções na R0.5d;
  - A40: nenhum bloqueio anotado. O classificador negou de novo a listagem de processos;
  - A19: sem quebra, mas com um `node -e` longo na linha do Bash;
  - A42: o modelo dos reviews não foi medido. Os revisores de Standards e de Spec usaram 129.171 e 120.201 tokens;
  - o passo 10 da `/ship-ticket` não cita o `/relatorio-sessao` antes do `/clear`. O template não muda: a `relatorio-sessao` é só deste projeto, e o prompt de abertura já a pede no fim;
  - o `CLAUDE.md` do projeto lista só o `pnpm db:up`, e a sessão tirou a ordem dos `db:*` do `package.json`, da `MIGRATIONS.md` e do `setup.ts`. A PROPOSTA do #15 cobre o E2E e o build, mas falta a ordem do preparo do banco de desenvolvimento (`db:roles part-1`, `db:migrate`, `db:roles part-2` e `db:seed`);
  - acumulado na spec A: 11 tickets, 222 findings (84 fix, 101 accept, 37 reject), 82 `ASSUMPTION:`, 4 escaladas (mais uma devida no #5) e 2 CI vermelhos. Até o #14, as contagens de findings misturam unidades (A48).
- **Cota (S19):** 5 h: 3% (fim da S18) → 52%, com virada às 19:10 · semana: 78% → 84%, 6 pontos, incluindo a sessão acompanhada. Restam 16 pontos até sexta, 27/11, às 13:00. A R0.5d (Sonnet; a R0.4d custou 1 ponto da semana e 10 da janela) cabe na janela atual. Sobram cerca de 14 pontos, que vencem na virada; o #16 (Opus, de 8 a 10) fica para depois dela, como decidido em 26/11. É estimativa.
- **Harness:** `9d4e63f` corrige o A49 e o A50; os 107 testes do harness passaram.
- **Pendentes do usuário:** o merge do PR #39; a PROPOSTA do `CLAUDE.md` (issuecomment-7200920236); o segredo do Better Auth como critério da spec B; e o alerta nº 2 do Dependabot.

### 26/11/2026 · Sessão 20 · R0.5d Sincronia do harness e `auth-identity` · R0 (spec A) · PR #40

- **Portão anterior:** o usuário fez o merge do PR #39 (`010e7d8`, 26/11), e o #15 fechou. A PROPOSTA do `CLAUDE.md` foi aprovada quando o usuário rodou a S20 com o passo 5 completo. O segredo do Better Auth e o alerta do Dependabot seguem sem decisão.
- **Resumo:** a S20 (Sonnet, sem subagentes) abriu o PR #40, com `2228aa5` e `5e125f2`, em 5 arquivos, sem nada em `src/`:
  - a `CONFIG.md` da `auth-identity` recebeu as decisões do #12 e do #13, cada regra com a razão e o teste que a cobre;
  - o "Unverified" perdeu o U9, e a linha do U6 passou a citar o #15 e o #23;
  - a `/ship-ticket` ficou igual ao template, e o `implementer.md` ganhou a linha `Red:`;
  - o `CLAUDE.md` ganhou 6 linhas: comandos do E2E, do build e do preparo do banco, e os gotchas da suíte de banco e do texto longo.

  Antes de publicar as respostas, a sessão parou, e o usuário mandou dois ajustes, como a sessão acompanhada recomendou: uma regra própria para o log do erro do servidor (item 2 de issuecomment-7166871397, que o prompt deixou de fora) e o teste unitário do mailer na linha do U6. As respostas saíram no #12 (issuecomment-7203047397), no #13 (issuecomment-7203047766) e no #15 (issuecomment-7203048148).
- **Portão:** o merge do PR #40 está pendente e é do usuário, antes do #16 e do #17. A sessão acompanhada recomenda o merge.
- **Conferência (sincronia, sem DoD de ticket):**
  - `ship-ticket/SKILL.md` igual à do template e `implementer.md` com só as linhas da `data-layer` de diferença → ok (`git diff --no-index`);
  - trechos de código da `CONFIG.md` contra `src/data/auth/` → ok, por script descartável com controle negativo: 18 de 44 linhas inexistentes no `main`, nenhuma de 143 no PR, e os 35 títulos de teste citados existem. O script não confere a ordem das linhas;
  - U9 fora do "Unverified" com o fato no corpo, e U6 com o #15, o #23 e o teste do mailer → ok;
  - linhas novas do `CLAUDE.md` → ok. O critério do prompt (cada linha cita um comando) estava errado para o gotcha do texto longo; a falha é da sessão acompanhada;
  - `format:check`, `lint`, `typecheck` e `test` com `CI=true` em `2228aa5` → ok (406 testes). Em `5e125f2`, só o `format:check` local, porque o commit só muda `.claude/`, e o CI verde;
  - PR com CI verde → ok, conferido: os 4 checks com SUCCESS em `5e125f2`, e o PR está CLEAN;
  - respostas publicadas só depois do ok → ok, conferido nos três comentários;
  - campo "Fase" → falta menor: o cabeçalho do prompt não nomeava uma fase do playbook;
  - campo "Cota" → falta menor: veio o `/usage` colado, sem o "antes → depois"; a linha da tabela saiu dele e da jornada.
- **Decisões da sessão a conferir:**
  - o log escreve `other` para a rota fora da lista, e a resposta do #12 diz "outra", com a nota → aceita, porque segue o código;
  - os comentários do exemplo que apontam o #17, o #19 e o #21 → aceitos. O do #19 é inferência da sessão a partir da A4.8, porque o ticket não nomeia as opções do plugin `admin`; o #19 confere;
  - a cópia da `/ship-ticket` com `cp` → aceita: a branch `docs/` libera o protect-paths, e o Prettier ignora `.claude/`.
- **Verificações:** U9 fechado (sai da tabela de pendentes com o merge). U6 continua parcial. Nenhuma verificação da seção 10.4.
- **Sinais:**
  - A14: a `CONFIG.md` do `main` tinha 18 de 44 linhas de código que não existiam no projeto. É a evidência mais forte até aqui para a retro: uma checagem dos trechos das skills contra o código, que hoje nada no CI faz;
  - A44 e A19: a sessão trouxe o gotcha do texto longo e logo depois rodou três `node -e` longos na linha do Bash. A regra escrita não venceu a orientação do modo auto;
  - A51 novo: a S20 rodou sem `/clear` depois da S19. Corrigido no formato de abertura (`94b31a8`);
  - A52 novo: o comentário do protect-paths citava só `chore/*`. Corrigido no texto do template (`fe7a73a`);
  - A53 novo: o Git Bash converteu o `revisão:caminho` do `git show`, e o comando precisou de `MSYS_NO_PATHCONV=1`;
  - A39: mais duas ocorrências, com 4954/5000 restantes na primeira;
  - A45: a seção 3 do `implementer.md` segue em conflito até a retro;
  - falha da sessão acompanhada: o passo 3 resumia os comentários e deixou um item de fora. O formato de abertura passa a pedir que a sessão trate todos os itens de cada comentário citado;
  - fato para o #17: `/request-password-reset` e `/send-verification-email` já têm regra padrão de 3 em 60 s no Better Auth 1.7.15 (em "Levar aos tickets seguintes");
  - nenhum review, finding ou escalada: PR de documentação.
- **Cota (S20):** 5 h: 52% (fim da S19) → 70%, com virada às 19:09 · semana: 84% → 87%, 3 pontos, incluindo a sessão acompanhada. Restam 13 pontos até sexta, 27/11, às 12:59, e vencem na virada. O #16 (Opus, de 8 a 10 pontos) fica para depois dela, como decidido. É estimativa.
- **Antes do #16:** a renovação da sessão (A2.7) tem pesquisa e proposta em "Levar aos tickets seguintes". Ela entra como critério novo no #16 ou fica para a R2, e a decisão é do usuário. Os itens que o #11, o #13 e o #15 deixaram para o #16 podem ir num comentário "Contexto" no #16, com aprovação.
- **Harness:** `fe7a73a` (A52) e `94b31a8` (A51 e a falha do passo 3); os 107 testes do harness passaram.
- **Pendentes do usuário:** o merge do PR #40; a renovação da sessão no #16; o comentário "Contexto" no #16; e, da S19, o segredo do Better Auth na spec B e o alerta nº 2 do Dependabot.

### 26/11/2026 · Sessão acompanhada · Decisões dos relatórios da S19 e da S20

- **Merges:** o usuário fez o merge do PR #39 antes da S20 (`010e7d8`) e o do PR #40 depois dela (`d05863f`, 26/11). A R0.5d está feita, e o #16 e o #17 estão liberados.
- **PROPOSTA de comandos do `CLAUDE.md` (#15, issuecomment-7200920236):** aprovada, como a sessão acompanhada recomendou; entrou no PR #40.
- **Renovação da sessão (A2.7):** aprovada pelo usuário como critério novo do #16, como a sessão acompanhada recomendou, e publicada em issuecomment-7203368286. Motivo: o #16 cria a área privada, e as páginas privadas seguintes herdam a leitura da sessão pelo cliente.
- **Comentário "Contexto do #11, do #13 e do #15" no #16:** aprovado e publicado (issuecomment-7203368002). Não muda os critérios de aceite (A33).
- **Segredo do Better Auth:** aprovado como critério da spec B, junto da URL base ("Levar à spec B e à R1").
- **Alerta nº 2 do Dependabot:** o descarte com o motivo "vulnerable code not actually used" foi aprovado. O classificador do modo auto negou a chamada da API à sessão acompanhada ("Destructive or Unwanted Actions"), então o descarte fica como passo do usuário.
- **R0.e:** não foi pedida. Os pontos da semana que sobram vencem na virada.
- **Próximo:** a S21, com o #16 em Opus, depois da virada da semana (sexta, 27/11, às 12:59).

### 26/11/2026 · Sessão 21 · F6 + F7 · R0 (spec A) · ticket #16, PR #41

- **Portão anterior:** o merge do PR #40 (`d05863f`, 26/11), registrado na entrada anterior. A S21 rodou antes da virada da semana, que a entrada anterior previa para o #16, e coube nos 13 pontos que restavam.
- **Resumo:** o #16 saiu no PR #41, com `191ecf7` (feat) e `f589739` (fix), em Opus do começo ao fim, sem escalada. Entraram as telas `/cadastro`, `/entrar` e `/conta`; a borda (`src/proxy.ts`), que manda ao login quem não tem cookie de sessão e guarda o caminho em `retorno`; e o retorno só para caminho interno. A página da conta lê a sessão pelo HTTP do Better Auth ao abrir, o que renova a sessão lembrada e o cookie (critério novo, issuecomment-7203368286). O E2E sobe três servidores de produção do mesmo build. Os reviews deram 28 linhas na tabela: 9 fix, 18 accept e 1 reject. O limite da janela de 5 h parou o implementer no passo 4, e a sessão o retomou pelo mesmo subagente 21 min depois (A54).
- **Portão:** o merge do PR #41 está pendente e é do usuário, junto da confirmação da leitura do SP3. A sessão acompanhada recomenda confirmar o SP3 e fazer o merge.
- **Conferência (Definition of Done):**
  - teste vermelho → verde no seam → ok, com as ressalvas apontadas no PR. A seção "Vermelho de cada critério" traz o vermelho de cada critério e de cada finding, copiado das linhas `Red:` do implementer. Ficaram sem vermelho próprio a NF-1, o teste do seam 1 do critério novo 2 (ele descreve o próprio Better Auth), o teste do seam 5 do retorno para outro site, o F5 (troca de camada) e o F9 (só comentário). A A2.20 ficou vermelha por mutação temporária, revertida;
  - `format:check`, `lint`, `typecheck` e `test` com `CI=true` → ok (435 testes em `f589739`), mais o `build` e o `test:e2e` (`23 passed`) pelo passo 5 novo (A49). O build local usou a configuração fictícia do CI, porque não há `.env.local`;
  - commit `feat(#16)` → ok (`191ecf7`), mais o `fix(#16)`;
  - `ASSUMPTION:` no ticket → ok: 17 itens em 2 comentários (issuecomment-7204585446 e issuecomment-7205206983), mais 1 `NEEDS-DECISION:` que é proposta (issuecomment-7204585820, A45) e 1 `PROPOSTA:` (issuecomment-7204952163);
  - todo finding com veredito → ok, conferido: as 28 linhas da tabela do PR têm veredito (9/18/1), inclusive os 2 itens que o fix devolveu;
  - PR com `Closes #16` e CI verde → ok, conferido: os 4 checks com SUCCESS em `f589739`, verdes na primeira rodada, e o PR está CLEAN;
  - linha `Métricas:` → ok, conferida no #16 (issuecomment-7205397808): `modelo=opus · findings=9/18/1 · assumptions=17 · ci-vermelho=0`;
  - escalada → não se aplica: Opus desde o passo 4.
- **SP3, a confirmar pelo usuário:** sem "Lembrar de mim", a sessão acaba 24 h depois do login, mesmo em uso. Conferido pela sessão acompanhada no Better Auth 1.7.15 instalado: a sessão sem "Lembrar de mim" nasce com 86.400 s de validade (`dist/db/internal-adapter.mjs:283`), e o `get-session` não a renova (`dist/api/routes/session.mjs:170`). A A2.7 pede só que o cookie não sobreviva ao fechamento do navegador, e os requisitos (linha 835) descrevem o "Lembrar de mim" como sessão com expiração mais longa. A leitura cumpre a spec e é mais estrita do que ela.
- **Decisões da sessão a conferir:**
  - retomar o mesmo implementer depois do limite → aceita: o trabalho sem commit estava na árvore, e um implementer novo teria de ler tudo de novo;
  - build local com a configuração fictícia do CI → aceita: é o que o CI faz;
  - CR7 aceito, com os comentários corrigidos → aceito: o R0 tem uma página privada só. Foi para "Levar aos tickets seguintes";
  - ST2 como PROPOSTA → aceita: `.claude/` está fora do escopo do ticket. Foi para "Levar à retro da spec A".
- **Verificações:** nenhuma do "Unverified" nem da seção 10.4. O item "E2E de cadastro e login verdes" da saída do R0 tem a primeira prova no CI; o #23 completa as telas de senha e confirmação.
- **Segurança:** a checagem de origem do Better Auth passa a valer em todos os ambientes (`disableOriginCheck: false`), e o retorno do login tem duas barreiras: o `returnPath`, mais estrito que a A2.9a, e o `callbackURL` que o Better Auth confere (403 para outro domínio). O build segue com o aviso do segredo padrão do Better Auth, já levado à spec B.
- **Sinais:**
  - A20: o primeiro ticket de tela, em Opus, teve 4 bugs de correção no review, como os tickets em Sonnet. Custou 10 pontos da semana, contra 5 a 6 dos tickets em Sonnet com fix em Opus;
  - A46, 4ª ocorrência: o fix mudou o desenho (terceiro servidor do E2E, hook compartilhado, helper `hold.ts`). Desta vez a sessão marcou isso no corpo do PR;
  - A45, 4ª ocorrência: o contorno do prompt de abertura não chegou ao implementer;
  - A14: a `CONFIG.md` ficou atrás do código um ticket depois da R0.5d (ST2);
  - A54 novo: o limite de 5 h no meio do implementer;
  - A40: nenhum bloqueio do verify-gate e nenhuma listagem de processos;
  - A42: o modelo dos reviews não foi medido;
  - campo "Cota" → falta menor, a mesma da S20: veio o `/usage` colado, e a linha da tabela saiu dele e da jornada;
  - acumulado na spec A: 12 tickets, 250 findings (93 fix, 119 accept, 38 reject), 99 `ASSUMPTION:`, 4 escaladas (mais uma devida no #5) e 2 CI vermelhos. Até o #14, as contagens de findings misturam unidades (A48).
- **Cota (S21):** 5 h: 70% (fim da S20) → 100% por volta das 18:50; janela nova às 19:09 → 52%, com virada às 00:09 de 27/11 · semana: 87% → 97%, 10 pontos, incluindo a sessão acompanhada das decisões da S19 e da S20. Restam 3 pontos até sexta, 27/11, às 12:59. O #17 (Opus) fica para depois da virada, numa janela de 5 h nova (A54). É estimativa.
- **Próximo:** a S22, com o #17 (Opus), o ticket desbloqueado de menor número; o #25 também está desbloqueado. O #23 espera o #16 e o #18.
- **Pendentes do usuário:** a leitura do SP3; o merge do PR #41; e se a correção do A45 no template vem antes da retro.

### 26/11/2026 · Sessão acompanhada · Parte visual na R1

- **Pergunta do usuário:** em que momento entra a parte visual, já que as telas do #16 estão com o estilo padrão.
- **Resposta, pelo que foi lido:** pela seção 10.4 dos requisitos, o design system com os tokens do `DESIGN.md` abre a R1, depois do R0 inteiro, e a skill `ui-design-system` vem antes da R1.1. O projeto tem Tailwind 4.3.3 com o tema padrão, sem shadcn, Radix nem lucide.
- **Decisão do usuário:** o visual fica todo na R1. As duas lacunas (telas de autenticação fora do escopo da R1 e `DESIGN.md` fora do projeto) ficam em "Levar à spec B e à R1", para uma avaliação maior com o usuário antes da R1.1.
- **Pendentes do usuário:** os da S21 (a leitura do SP3, o merge do PR #41 e a A45 no template).

### 26/11/2026 · Sessão acompanhada · Decisões do relatório da S21

- **SP3:** a leitura foi confirmada pelo usuário, como a sessão acompanhada recomendou. Sem "Lembrar de mim", a sessão acaba 24 h depois do login, mesmo em uso. Motivo: é o comportamento do Better Auth 1.7.15, cumpre a A2.7 e é mais estrito do que ela. O fato vai para a `CONFIG.md` da `auth-identity` na retro ("Levar à retro da spec A").
- **Merge do PR #41:** o usuário vai fazer. O passo 1 da S22 confere o merge.
- **A45:** a correção no template fica para depois da retro da spec A, como a sessão acompanhada recomendou. Até lá, o prompt de abertura passa a regra direto ao implementer.
- **Próximo:** a S22, com o #17 em Opus, depois da virada da semana (sexta, 27/11, às 12:59), com o prompt dado no fim da conferência da S21.

### 27/11/2026 · Sessão 22 · F6 + F7 · R0 (spec A) · ticket #17, PR #42

- **Portão anterior:** o usuário fez o merge do PR #41 (`3c67bce`), conferido pela sessão no passo 1.
- **Resumo:** o #17 saiu no PR #42, com `d1130ed` (feat) e `3b33190` (fix), em Opus do começo ao fim, sem escalada. A redefinição pelo HTTP encerra todas as sessões da conta e marca o e-mail como verificado (A3.13). O pedido exige o destino (400 sem ele), um destino de outro domínio recebe 403 da checagem de origem, e as regras da A3.8 estão declaradas com os valores do padrão do Better Auth. Os reviews deram 17 linhas: 9 fix, 6 accept e 2 reject. O bug de correção foi o CR1: um login com a senha antiga que corria junto com a redefinição mantinha a sessão. O fix fechou a janela pelos dois lados. U5 e U9 confirmados.
- **Portão:** o merge do PR #42 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (Definition of Done):**
  - teste vermelho → verde no seam → ok. O PR traz o vermelho de cada critério e de cada fix. Sem vermelho próprio: a A3.5 (U5), porque o Better Auth já responde igual, e o uso único da A3.6, porque ele já consome o token. O prazo de 30 min, a A3.8, a A2.20 e o log do 500 ficaram vermelhos por mutação temporária, revertida. Os renomes do S2 ao S6 não mudam comportamento;
  - `format:check`, `lint`, `typecheck` e `test` com `CI=true` → ok (464 testes em `3b33190`), mais os dois arquivos da corrida rodados outras duas vezes (`51 passed` nas duas). O ticket não pede build nem E2E;
  - commit `feat(#17)` → ok (`d1130ed`), mais o `fix(#17)`;
  - `ASSUMPTION:` no ticket → ok: 10 itens em 2 comentários (issuecomment-7224432991 e issuecomment-7225181689), mais 2 `PROPOSTA:` (issuecomment-7224433312 e issuecomment-7225182179) e nenhum `NEEDS-DECISION:`;
  - todo finding com veredito → ok, conferido: as 17 linhas da tabela do PR têm veredito (9/6/2);
  - PR com `Closes #17` e CI verde → ok, conferido: os 4 checks com SUCCESS em `3b33190`, e o PR está CLEAN;
  - linha `Métricas:` → ok, conferida no #17 (issuecomment-7226093413): `modelo=opus · findings=9/6/2 · assumptions=10 · ci-vermelho=0`;
  - escalada → não se aplica: Opus desde o passo 4.
- **Decisões da sessão a conferir:**
  - CR1 corrigido pelos dois lados, com a segunda conferência contra o hash atual → aceita, com custo a medir. Cada login bem-sucedido faz uma verificação de senha a mais (o Better Auth usa o `scrypt` do `node:crypto`, `dist/crypto/password.mjs:6`) e uma consulta a mais (a NF-2 passa de 8 para 9). A alternativa, comparar o hash guardado antes, leva estado de um gancho a outro e recusa o login com a senha nova que cruza a redefinição (ASSUMPTION 1 de issuecomment-7225181689). A CPU ativa da Vercel Hobby é de 4 h por mês e ainda não foi medida (seção 9.13 dos requisitos); o relatório de capacidade da spec B mede;
  - regras da A3.8 declaradas com os valores do padrão → aceita: a regra fica explícita no código, e uma mudança do padrão do Better Auth não a altera sem aviso;
  - CR3 (outros links de redefinição da mesma conta valem até vencer) e CR5 (o destino aceita qualquer página do app) como accept → aceitos: o primeiro exige acesso à caixa de entrada, que já basta para pedir um link novo; o segundo fica com o #23.
- **Verificações:** U5 confirmado; o U9 ganhou a prova das regras próprias da A3.8. Seguem pendentes o U4, o U6 (parcial), o U11 e o U12. Nenhuma verificação da seção 10.4.
- **Segurança:** a redefinição encerra todas as sessões, inclusive a de quem pediu. Um login com a senha antiga que cruza a redefinição responde 401 e grava `sign_in_failed`. Um teste novo mostra que o token do link não chega ao log de uma falha na conclusão. Uma chamada Bash que tocava o `.env.local` foi negada pelas permissões, e a trava funcionou.
- **Sinais:**
  - A20: o #17, em Opus, teve 1 bug de correção, uma corrida que só um teste com trava no Postgres reproduz;
  - A46, 5ª ocorrência: o fix mudou o desenho do login e da conclusão, e criou o helper `write-gate.ts`. A sessão marcou isso no PR;
  - A14: segundo ticket seguido com a `CONFIG.md` atrás do código: 10 itens em 2 propostas, além dos 6 do #16;
  - A21, pelo lado inverso: o implementer não pré-carrega a `auth-identity`, que todos os tickets restantes da spec A tocam;
  - A45: o contorno pelo prompt funcionou;
  - A55 novo: o Docker Desktop fechado, sem passo do usuário no prompt;
  - A33, falha da sessão acompanhada: o prompt dizia que não há `.env.local`, e o arquivo existe. O build da S21 com a configuração do CI continua válido, mas o motivo dado estava errado;
  - A39: mais uma ocorrência. A40: nenhum bloqueio anotado;
  - campo "Cota" → falta menor, pela 3ª vez: veio o `/usage` colado;
  - acumulado na spec A: 13 tickets, 267 findings (102 fix, 125 accept, 40 reject), 109 `ASSUMPTION:`, 4 escaladas (mais uma devida no #5) e 2 CI vermelhos. Até o #14, as contagens de findings misturam unidades (A48).
- **Cota (S22):** 5 h: janela nova às 13:20 → 74%, com virada às 18:20 · semana: 97% (fim da S21) → virada na sexta, 27/11, às 13:00 → 11%, todo da S22. A próxima virada da semana é na sexta, 04/12, às 13:00. Restam 89 pontos. Os 8 tickets restantes da spec A (6 em Opus, a cerca de 10 pontos cada, e 2 sem o label) somam de 70 a 80 pontos com a sessão acompanhada, o que cabe com folga curta. A spec B, a R0.e, a R0.s e a retro ficam para a semana seguinte. É estimativa.
- **Próximo:** a sessão acompanhada recomenda a S23 como R0.6d, uma sincronia da `auth-identity` em Sonnet antes do #18, e a S24 com o #18 em Opus. A decisão é do usuário, porque muda a decisão de 26/11 de deixar as propostas do #16 e o SP3 para a retro.
- **Pendentes do usuário:** o merge do PR #42; a R0.6d antes do #18; e o pré-carregamento da `auth-identity` no implementer.

### 27/11/2026 · Sessão acompanhada · Decisões do relatório da S22

- **Merge do PR #42:** feito pelo usuário (`dde08e9`, 27/11). O #18 está liberado.
- **R0.6d antes do #18:** aprovada pelo usuário, como a sessão acompanhada recomendou. Ela traz para agora as propostas do #16 e o SP3, que a decisão de 26/11 deixava para a retro, junto das propostas do #17. Motivo: a `CONFIG.md` ficou atrás do código em dois tickets seguidos, e o #18 mexe nos ganchos do login que o #17 mudou. A linha entrou no mapa do R0.
- **Pré-carregamento da `auth-identity` no implementer:** aprovado, no mesmo PR da R0.6d. Motivo: os 8 tickets restantes da spec A tocam a skill, e a S22 teve de passá-la pelo prompt. A `seo` fica até a retro (A21).
- **Próximo:** a S23 (R0.6d, Sonnet), depois das 18:20 de 27/11, com o prompt dado no fim da conferência da S22. Depois, a S24 com o #18 em Opus, numa janela de 5 h própria.

### 28/11/2026 · Sessão 23 · R0.6d Sincronia da `auth-identity` · R0 (spec A) · PR #43

- **Portão anterior:** o usuário fez o merge do PR #42 (`dde08e9`, 27/11), conferido pela sessão no passo 1.
- **Resumo:** a S23 (Sonnet, sem subagentes) abriu o PR #43, com `18af102`, em 3 arquivos de `.claude/`, sem nada em `src/`:
  - a `CONFIG.md` recebeu os 16 itens dos quatro comentários do #16 e do #17, cada um com a razão e o teste, mais o SP3 como fato;
  - a `SKILL.md` perdeu o U5 do "Unverified", e o fato foi para o corpo com o teste do #17. A condição que manda abrir a `CONFIG.md` passou a valer também para a área privada, o `proxy.ts` e o cadastro no navegador;
  - o `implementer.md` pré-carrega a `auth-identity`, numa linha.

  A sessão parou antes de publicar as respostas, a sessão acompanhada conferiu os dois textos, e o usuário aprovou sem mudança. As respostas saíram no #16 (issuecomment-7243015272) e no #17 (issuecomment-7243015660).
- **Portão:** o merge do PR #43 está pendente e é do usuário, antes do #18. A sessão acompanhada recomenda o merge.
- **Conferência (sincronia, sem DoD de ticket):**
  - cada item dos quatro comentários com lugar na tabela do corpo do PR → ok, conferido item a item contra os comentários;
  - trechos de código da `CONFIG.md` contra `src/data/auth/` → ok: script descartável com controle negativo, 15 trechos e 0 faltando no PR, 1 faltando na versão do `main`, 15 mutações pegas, e os 78 títulos de teste citados existem;
  - regra do `isAPIError` → ok: com `instanceof APIError` no lugar, o teste citado fica vermelho; a mudança em `src/` foi desfeita e não entrou no PR;
  - SP3 como fato → ok, com as duas linhas do Better Auth. O teste citado não vê a sessão recusada depois das 24 h (foi para "Levar aos tickets seguintes", no #23);
  - `implementer.md` com uma linha de diferença → ok, conferido no diff do PR;
  - U5 fora do "Unverified" com o fato no corpo → ok, conferido no diff;
  - `format:check`, `lint`, `typecheck` e `test` com `CI=true` → ok (464 testes). O Prettier ignora `.claude/`;
  - PR com CI verde → ok, conferido: os 4 checks com SUCCESS em `18af102`, e o PR está CLEAN;
  - respostas publicadas só depois do ok, com o texto aprovado → ok: os dois comentários existem, e a sessão comparou o texto publicado com o aprovado.
- **Decisões da sessão a conferir:** ampliar a condição que manda abrir a `CONFIG.md` → aceita: as regras novas da área privada, da borda e do cadastro no cliente ficariam fora do alcance da condição antiga. A sessão avisou antes do ok.
- **Verificações:** U5 sai da tabela de pendentes com o merge. Seguem o U4, o U6 (parcial), o U11 e o U12. Nenhuma verificação da seção 10.4.
- **Sinais:**
  - A55, 2ª ocorrência: o Docker estava no passo 1, e não antes de colar. Corrigido no formato de abertura;
  - A14: segundo script descartável para conferir os trechos da skill, porque o da S20 ficou no scratchpad dela. Falha da sessão acompanhada: o prompt citou um script que não existe mais. Corrigido no formato: script de outra sessão só entra pelo caminho, se estiver num repositório;
  - a proposta do #17 mandava tirar o U9, que já tinha saído no `2228aa5`. A sessão conferiu e não mudou nada;
  - A44: o conflito entre o modo auto e o gotcha do `CLAUDE.md`; a sessão seguiu o `CLAUDE.md`;
  - nenhum review, finding ou escalada: PR de documentação.
- **Cota (S23):** 5 h: janela nova às 12:20 de 28/11 → 13%, com virada às 17:20 · semana: 11% → 13%, 2 pontos, incluindo a sessão acompanhada. Restam 87 pontos até sexta, 04/12, às 13:00. O #18 (Opus) pede uma janela de 5 h própria (A54). É estimativa.
- **Harness:** o formato de abertura do `prompt-sessao-acompanhada.md` ganhou o Docker no passo antes de colar (A55), a conferência dos fatos do ambiente (A33, S22) e a regra dos scripts de outra sessão (S23).
- **Próximo:** a S24, com o #18 em Opus, depois do merge do PR #43.
- **Pendentes do usuário:** o merge do PR #43.

### 28/11/2026 · Sessão 24 · F6 + F7 · R0 (spec A) · ticket #18, PR #44

- **Portão anterior:** o usuário fez o merge do PR #43 (`ec4eb8c`, 28/11), conferido pela sessão no passo 1.
- **Resumo:** o #18 saiu no PR #44, com `34659df` (feat) e `e21dda7` (fix), em Opus do começo ao fim, sem escalada.
  - Falhas seguidas bloqueiam a conta, de titular ou de equipe: a 5ª falha bloqueia por 1 min, a 6ª por 5 e da 7ª em diante por 15 (níveis provisórios, ASSUMPTION 3). Um plugin próprio confere o bloqueio no gancho anterior, antes de verificar a senha, e o contador sobe num comando SQL só.
  - A conta de equipe com a senha certa e de menos de 12 caracteres recebe 403 e fica sem sessão. O login de equipe grava `staff_sign_in_succeeded`.
  - O PR cria o helper das contas de equipe, para os tickets seguintes.

  Os reviews deram 23 findings: 8 fix, 9 accept e 6 reject. Os bugs de correção foram o CR5 (a tela de login mostrava "Algo deu errado do nosso lado" para a senha de equipe curta e um texto genérico para o bloqueio) e o CR7 (a checagem de equipe ficava fora do `try` que apaga a sessão nova). U8 confirmado de novo.
- **Portão:** o merge do PR #44 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (Definition of Done):**
  - teste vermelho → verde no seam → ok. O PR traz o vermelho de cada critério e de cada fix com comportamento. Os testes que já passavam, porque uma fatia anterior do próprio ticket tinha trazido o código, ficaram vermelhos por mutação temporária, revertida, e a tabela diz qual. O CR7 não tem vermelho: o caminho só aparece com um papel que o zod recuse, e alcançá-lo pediria um dublê do adaptador do Better Auth, que o seam 1 proíbe. Os renomes e tipos do S3 ao S8 não mudam comportamento;
  - `format:check`, `lint`, `typecheck` e `test` com `CI=true` → ok (492 testes em `e21dda7`), mais `build` e `test:e2e` (`25 passed`), que o ticket não pede, por causa dos dois E2E do fix (A56);
  - commit `feat(#18)` → ok (`34659df`), mais o `fix(#18)`;
  - `ASSUMPTION:` no ticket → ok, conferido: 10 itens em 3 comentários (issuecomment-7243499240, com 8; issuecomment-7243942993, que substitui o 4 e o 5; issuecomment-7243943208, com o 9 e o 10), mais 1 `PROPOSTA:` (issuecomment-7243503417) e nenhum `NEEDS-DECISION:`;
  - todo finding com veredito → ok, conferido: as 23 linhas da tabela do PR têm veredito (8/9/6);
  - PR com `Closes #18` e CI verde → ok, conferido: os 4 checks com SUCCESS em `e21dda7`, e o PR está CLEAN;
  - linha `Métricas:` → ok, conferida no #18 (issuecomment-7244152662): `modelo=opus · findings=8/9/6 · assumptions=10 · ci-vermelho=0`;
  - escalada → não se aplica: Opus desde o passo 4.
- **Decisões da sessão a conferir:**
  - a recusa da segunda conferência do #17 conta como falha seguida (ASSUMPTION 1) → aceita: a senha enviada não abre mais a conta, como qualquer senha errada;
  - a NF-2 passa de 9 para 11 consultas por login (ASSUMPTION 6) → aceita, com custo a medir. A NF-2 fixa o número no teste e só proíbe que ele cresça com as sessões e os eventos anteriores da conta. As duas consultas novas são a leitura do bloqueio e a limpeza do contador. Desde o #16, o login foi de 8 para 11 consultas e ganhou uma segunda verificação de senha (#17); o relatório de capacidade da spec B mede o custo na Vercel;
  - a tela de login mostra o texto do servidor para `ACCOUNT_LOCKED` e `STAFF_PASSWORD_TOO_SHORT` (fix do CR5, ASSUMPTION que substitui o 4 e o 5) → aceita. O 403 só aparece depois da senha certa e não revela nada a quem não a tem;
  - o teste da A2.18 foi do seam 2 para o seam 1 (fix do S1) → aceita: o comportamento coberto é o mesmo, sobre o Postgres real, pela interface pública. O erro está na #3, que põe a A2.18 num seam sem interface pública para a contagem (A57);
  - o CR1 + P4 (corridas na conferência do bloqueio) e o CR4 + P2 (o bloqueio revela se o e-mail tem conta) como accept, para o F8 → aceitos, com a nuance da enumeração registrada em "Levar à retro da spec A".
- **Verificações:** U8 confirmado de novo, agora pelo dono da A4.11. A linha tinha saído da skill no PR #35 (`0844df7`), então o "tirar o U8" do próximo passo sugerido não se aplica (A58). Seguem pendentes o U4 e o U11 (#19), o U6 parcial (#23) e o U12 (#25). Nenhuma verificação da seção 10.4.
- **Segurança:** a conta bloqueada recebe 429 sem verificação de senha (NF-7) e sem linha no registro durante o bloqueio; só a falha que inicia um bloqueio grava `account_locked`. A conta de equipe com senha curta fica sem sessão e sem cookie. Ficam para a retro: a rajada simultânea que passa pela conferência antes de o contador subir, limitada pelo rate limit por IP; e a enumeração pelo bloqueio, que hoje não acrescenta nada ao cadastro aberto, mas vira o canal que sobra quando o cadastro fecha em produção (A2.20).
- **Sinais:**
  - A20: o #18, em Opus, teve 2 bugs de correção, os dois achados pelo review. O CR5 é de tela, num ticket cuja verificação não pede E2E;
  - A56 novo: o passo 5 da `/ship-ticket` não manda rodar o build e o E2E quando o fix acrescenta um E2E. A sessão rodou por conta própria;
  - A57 novo: a #3 pôs a A2.18 num seam sem interface pública para o comportamento;
  - A58 novo, 2ª ocorrência: a sugestão de tirar do "Unverified" um item que já saiu (o U9 na S23, o U8 agora);
  - A14: terceiro ticket seguido com a `CONFIG.md` atrás do código, agora pela PROPOSTA do #18;
  - A45: o `implementer.md` do projeto ainda manda `NEEDS-DECISION:` para arquivo de regra (seção 3); o contorno pelo prompt funcionou;
  - A39: duas ocorrências na S24, com 4999 e 4994 restantes, e uma na sessão acompanhada, com 4974;
  - A46: sem ocorrência; o fix que trocou o seam mexeu só no teste;
  - campo "Cota" → falta menor, pela 4ª vez: veio o `/usage` colado, sem o "antes → depois" que a `relatorio-sessao` pede;
  - acumulado na spec A: 14 tickets, 290 findings (110 fix, 134 accept, 46 reject), 119 `ASSUMPTION:`, 4 escaladas (mais uma devida no #5) e 2 CI vermelhos. Até o #14, as contagens de findings misturam unidades (A48).
- **Cota (S24):** 5 h: não medido; a janela nova estava em 1% no `/usage`, com virada às 00:20 de 29/11 · semana: 13% (fim da S23) → 21%, 8 pontos, incluindo o ritual da sessão acompanhada. Restam 79 pontos até sexta, 04/12, às 13:00. Os 7 tickets restantes (5 em Opus, a 8 a 10 pontos cada, e o #22 e o #23 sem o label), uma sincronia da skill e a sessão acompanhada somam de 55 a 70 pontos, o que cabe com folga curta. A spec B, a R0.e, a R0.s e a retro ficam para a semana seguinte. É estimativa.
- **Próximo:** a S25, com o #19 em Opus, depois do merge do PR #44. A sessão acompanhada recomenda deixar a PROPOSTA do #18 para uma R0.7d depois do #19, junto das propostas dele e da saída do U4 e do U11 do "Unverified". A decisão é do usuário.
- **Pendentes do usuário:** o merge do PR #44; a R0.7d depois do #19, ou antes dele.

### 28/11/2026 · Sessão acompanhada · Decisões do relatório da S24

- **Merge do PR #44:** feito pelo usuário (`75740e1`, 28/11). O #19 está liberado.
- **R0.7d depois do #19:** aprovada pelo usuário, como a sessão acompanhada recomendou. Ela junta a PROPOSTA do #18, as propostas do #19 e a saída do U4 e do U11 do "Unverified" num PR `docs/` só. Motivo: o #19 trata de permissões e do portão de equipe, sem mexer nos ganchos do login, e o que ele precisa do #18 (o helper das contas de equipe e a ordem dos plugins) vai no prompt de abertura. A linha entrou no mapa do R0.
- **Próximo:** a S25, com o #19 em Opus, com o prompt dado no fim da conferência da S24. Depois, a R0.7d em Sonnet, antes do #20.

### 28/11/2026 · Sessão 25 · F6 + F7 · R0 (spec A) · ticket #19, PR #45

- **Portão anterior:** o usuário fez o merge do PR #44 (`75740e1`, 28/11), conferido pela sessão no passo 1.
- **Resumo:** o #19 saiu no PR #45, com `d67660f` (feat), `c207821` (fix do review) e `d6cb5c5` (fix da CI), em Opus nas três chamadas do implementer, sem escalada.
  - A função de permissão decide papel × permissão por uma matriz, com a união para quem tem os dois papéis.
  - O portão de equipe recusa a conta sem papel com a página de não encontrado e grava a recusa. A sessão de equipe com mais de 12 h vai para novo login, e todo login que dá certo encerra a sessão que o pedido trazia.
  - A checagem do plugin `admin`, chamada pelo servidor, funciona com as rotas HTTP desligadas.
  - O backoffice mínimo fica em `/backoffice`, no grupo `(restricted)` e na lista da borda.

  Os reviews deram 19 findings: 8 fix, 11 accept e 0 reject. O bug de correção foi o CR2 · P2: o novo login deixava a sessão de equipe antiga válida no banco por até 7 dias. A CI pegou uma corrida no E2E dos títulos (`d6cb5c5`). U4 e U11 confirmados.
- **Decisão do usuário durante a sessão:** a A4.7 pede 404, mas com Cache Components o shell estático começa a resposta com 200 antes de o portão ler a sessão, e a ADR-0008 não deixa a borda ler o papel. O usuário aceitou o 200, por recomendação da sessão acompanhada depois da pesquisa (Next 16.4, `loading.md`, "Status codes"), com três condições: a decisão registrada no ticket; nada do backoffice na resposta da recusa, nem no shell; e o redirect real da borda para quem não tem sessão (issuecomment-7247834365). O PR confere as três. O E2E lê o corpo bruto, com o payload RSC, e foi isso que levou o grupo `(admin)` a virar `(restricted)`. A recusa responde 200 com noindex, e o visitante recebe 307 para `/entrar?retorno=/backoffice`.
- **Portão:** o merge do PR #45 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (Definition of Done):**
  - teste vermelho → verde no seam → ok. O PR traz o vermelho de cada critério e de cada fix com comportamento; os que passaram na primeira ficaram vermelhos por mutação, revertida. A corrida da CI não tem vermelho determinístico no local, nem com a CPU 6x mais lenta; o vermelho é o log da CI (run 46206757115), e a sensibilidade do teste corrigido foi mostrada com um título de equipe posto e tirado. O F3 e o F4 são comentários no ticket, e o F8 é renome;
  - `format:check`, `lint`, `typecheck` e `test` com `CI=true` → ok (580 testes), mais `build` e `test:e2e` (`28 passed`), pelo passo 4 do prompt (A56);
  - commit `feat(#19)` → ok (`d67660f`), mais os dois `fix(#19)`;
  - `ASSUMPTION:` no ticket → ok, conferido: 10 itens em issuecomment-7247380311 (o item 3 virou a decisão do usuário, e o 5 foi substituído por issuecomment-7248035963) e em issuecomment-7248036172, mais 3 `PROPOSTA:` e nenhum `NEEDS-DECISION:`;
  - todo finding com veredito → ok, conferido: as 19 linhas da tabela do PR têm veredito (8/11/0);
  - PR com `Closes #19` e CI verde → ok, conferido: os 4 checks com SUCCESS em `d6cb5c5`, e o PR está CLEAN;
  - linha `Métricas:` → ok, conferida no #19 (issuecomment-7248536021): `modelo=opus · findings=8/11/0 · assumptions=10 · ci-vermelho=1`;
  - escalada → não se aplica: Opus nas três chamadas.
- **Decisões da sessão a conferir:**
  - encerrar a sessão antiga no novo login (A4.9) é do #19, pelo corpo do #24, que diz "dono do critério: #19" → aceita. A divisão da A4.9 entre os dois tickets deixou essa parte sem teste até o review (para a retro);
  - a NF-2 fica em 11 consultas sem cookie e em 13 com o cookie de uma sessão viva → aceita, com custo a medir, como no #18;
  - o grupo `(admin)` virou `(restricted)` → aceita: o payload RSC nomeava o grupo, e a condição 2 do usuário pede que nada do backoffice apareça na recusa;
  - a interface do reauth de uma ação fica no #24 → aceita: o #24 é dono das telas da equipe.
- **Verificações:** U4 confirmado, com duas ressalvas: o plugin confere cada papel sozinho, e separa o campo por vírgula sem tirar espaços, então o #20 grava `instructor,admin`. U11 confirmado: na 1.7.15, o `disabledPaths` só é conferido no `onRequest` do roteador HTTP. Os dois saem do "Unverified" na R0.7d. Seguem pendentes o U6 parcial (#23) e o U12 (#25). Nenhuma verificação da seção 10.4.
- **Segurança:** a resposta bruta da recusa do backoffice não traz nada de equipe, e a recusa vinda de sessão vai para o registro com 404; a do visitante sem sessão não grava nada (A5.5). O novo login encerra a sessão anterior, o que fecha a janela de 7 dias do CR2. O build local loga 4 vezes `BetterAuthError: You are using the default secret`: nenhum código do projeto lê o `BETTER_AUTH_SECRET`, e só o `playwright.config.ts` o passa ao servidor do E2E. Em produção, o Better Auth 1.7.15 recusa o segredo padrão com erro (`dist/context/create-context.mjs:42`), então a falha é fechada; o item vai para a spec B.
- **Sinais:**
  - A20: o #19, em Opus, teve 1 bug de correção, que veio da divisão de um critério entre dois tickets e foi achado pelo review;
  - A59 novo: as skills `next-architecture` e `seo` do template mandavam conferir todo 404 pelo status. Corrigido no template (`c196d70`);
  - A56, 2ª ocorrência, contornada pelo prompt; a CI ainda pegou uma corrida no E2E novo;
  - A45: o contorno pelo prompt funcionou de novo;
  - A39: uma ocorrência, com 4927 restantes;
  - A14: a `auth-identity` segue um ticket atrás, agora com o #18 e o #19, e a R0.7d já está marcada;
  - campo "Cota" → falta, pela 5ª vez: veio o molde sem preencher;
  - acumulado na spec A: 15 tickets, 309 findings (118 fix, 145 accept, 46 reject), 129 `ASSUMPTION:`, 4 escaladas (mais uma devida no #5) e 3 CI vermelhos. Até o #14, as contagens de findings misturam unidades (A48).
- **Cota (S25):** não medido: o campo veio sem preencher. Na semana, eram 21% no fim da S24.
- **Harness:** o template ganhou, nas skills `next-architecture` e `seo`, a regra do "não encontrado" decidido pela requisição (`c196d70`, A59).
- **Próximo:** a R0.7d em Sonnet, depois do merge do PR #45, com o escopo ampliado no mapa do R0 (as duas skills do template e os requisitos v2.6). Depois, o #20 em Opus.
- **Pendentes do usuário:** o merge do PR #45; o `/usage`, se ainda der para ler; e a página de não encontrado em pt-BR, que a sessão acompanhada recomenda deixar para a camada visual da R1, em vez de abrir um ticket no R0.

### 29/11/2026 · Sessão acompanhada · Cota da S25

- **Cota:** o usuário colou o `/usage` depois da conferência da S25. 5 h: 0%, porque a janela virou antes da leitura · semana: 21% (fim da S24) → 34%, 13 pontos, incluindo a sessão acompanhada (a pesquisa da A4.7, a correção do template e o registro). Virada da semana na sexta, 04/12, às 12:59.
- **Leitura:** o #19 custou mais que a estimativa de 8 a 10 pontos por ticket em Opus: três chamadas do implementer, uma decisão do usuário no meio e um fix da CI. Restam 66 pontos. A R0.7d (Sonnet), o #20, o #21, o #24 e o #25 (Opus) e o #22 e o #23 (sem o label), mais a sessão acompanhada, somam de 58 a 75 pontos, então o fim da spec A pode passar da virada. É estimativa.
- **Recomendação:** seguir na ordem dos tickets e ler o `/usage` no fim de cada sessão. Se a semana passar de 75% antes do #24, o #24 e o #25 ficam para depois da virada de 04/12.

### 29/11/2026 · Sessão acompanhada · Merge do PR #45 e textos da R0.7d

- **Decisões do usuário:** fez o merge do PR #45 (`80a32b4`, 29/11), conferido no `origin/main` do projeto. A página de não encontrado em pt-BR fica com a camada visual da R1, sem ticket no R0.
- **R0.7d no passo 7:** a sessão parou antes de publicar os três comentários (#3, #18 e #19) e pediu a aprovação, como o prompt manda. Os passos 1 a 6 estão feitos, com os quatro comandos verdes (580 testes), os 6 trechos da `CONFIG.md` conferidos e as 7 alterações do controle negativo falhando cada uma no seu bloco.
- **Lacuna achada pela sessão:** a condição 1 da decisão do usuário (issuecomment-7247834365) tem duas frases que as skills genéricas não escrevem: o teste confere também o status 200, e o que for de equipe fica abaixo do portão, nunca no shell estático do backoffice. O passo 5 do prompt da R0.7d limitava as cópias da `next-architecture` e da `seo` ao texto do template, e a sessão registrou a falta no comentário do #19, sem escrever as frases. A causa é o prompt da sessão acompanhada, que pôs a decisão no escopo e limitou o diff das duas skills sem dizer onde a parte do projeto entrava.
- **Recomendação:** aprovar os três textos, com a lacuna fechada na seção do portão de equipe da `auth-identity`, que é do projeto, e com as cópias das duas skills iguais ao template; o item 9 da resposta no #19 passa a dizer onde as frases entraram, e o item 8 diz que o texto é o do template, e não o da proposta. Autorizar o push e o PR; o merge continua com o usuário, antes do #20.

### 29/11/2026 · Sessão 26 · R0.7d Sincronia das skills e dos requisitos · R0 (spec A) · PR #46

- **Portão anterior:** o usuário fez o merge do PR #45 (`80a32b4`, 29/11), conferido pela sessão no passo 1.
- **Resumo:** a S26 (Sonnet, sem subagentes) abriu o PR #46, com `b2b7dc7`, em 6 arquivos (+87/−30), sem nada em `src/`:
  - na `auth-identity`, a PROPOSTA do #18 e as duas do #19 entraram na `SKILL.md`, na `CONFIG.md` e na `STAFF.md`, com as seções novas "The staff gate" e "The staff sign-in in the security log". O U4 e o U11 saíram do "Unverified", com o fato e o teste na `STAFF.md`;
  - a `next-architecture` e a `seo` são cópias do template em `c196d70`. A `seo` é idêntica, e a `next-architecture` difere só no item Routing, com o grupo `(restricted)`;
  - os requisitos v2.6 (seção 1.8) trazem a ressalva do 200 na seção 4 e na 9.12.3, e o grupo `(restricted)` na 9.1 e na 9.12.1.

  Os três comentários saíram depois do ok do usuário: no #3 (issuecomment-7260465300), no #18 (issuecomment-7260465674) e no #19 (issuecomment-7260466019), este com as duas mudanças aprovadas, nos itens 8 e 9.
- **Portão:** o merge do PR #46 está pendente e é do usuário, antes do #20. A sessão acompanhada recomenda o merge.
- **Conferência (sincronia, sem DoD de ticket):**
  - as quatro propostas no corpo do PR → ok: issuecomment-7243503417, issuecomment-7247380503, issuecomment-7247380763 e issuecomment-7248036462 estão citadas no corpo. A sessão acompanhada conferiu a citação, não item a item;
  - trechos de código da `CONFIG.md` contra o código → ok: verificador descartável com controle negativo, 6 de 6 trechos e 7 mutações pegas; a versão do `main` falha no bloco da configuração. A `STAFF.md` não tem blocos de código;
  - nomes de teste citados → ok: 38, nenhum faltando;
  - a `seo` igual ao template e a `next-architecture` diferente só na linha 57 → ok, conferido pela sessão acompanhada com `diff` contra o template;
  - U4 e U11 fora do "Unverified", com o fato no corpo → ok, conferido no diff (`STAFF.md`, "Capabilities");
  - condição 1 da decisão do 200 fechada na `auth-identity` → ok, conferido: "The staff gate" traz o teste do 200 e a regra do shell. O item 8 da resposta no #19 diz que o texto das duas skills é o do template, e o item 9 diz onde as frases entraram;
  - requisitos v2.6 → ok, conferido no diff;
  - comentário no #3 com a ressalva da A4.7 → ok, lido: cita a decisão e as duas condições dela (issuecomment-7247834365);
  - nada em `src/` → ok (`git diff main --name-only -- src` → 0);
  - `format:check`, `lint`, `typecheck` e `test` com `CI=true` → ok (580 testes);
  - PR com CI verde → ok, conferido: os 4 checks com SUCCESS, e o PR está CLEAN;
  - campo "Cota" → ok, preenchido com o `/usage` colado antes do relatório (`af6ae04`), depois de 5 faltas seguidas.
- **Decisões da sessão a conferir:**
  - manter "Groups organize; they protect nothing" no item Routing → aceita: é o texto do template, e o resto do item é do projeto;
  - trocar `(admin)` por `(restricted)` também nas seções 9.1 e 9.12.1 dos requisitos → aceita: o item Routing pedia a troca, e o passo 6 do prompt não citava essas seções (falha da sessão acompanhada, A33);
  - os acréscimos além das propostas na `auth-identity` → aceitos. O backoffice sem a renovação de sessão no navegador e a rota dele na borda vêm do PR #45 (condição 2). A recusa na redefinição está marcada como do #21, que ainda não existe. O aviso de que conferir só `null` deixa o `"reauth"` passar descreve uma armadilha real do portão de três respostas. O PR lista os três em "Além das propostas".
- **Verificações:** U4 e U11 saem com o merge. Seguem o U6 parcial (#23) e o U12 (#25). Nenhuma verificação da seção 10.4.
- **Sinais:**
  - A59: duas faltas no texto de `c196d70`, mais o exemplo `(admin)` do item Routing, que contradizia o próprio Verify. Corrigido no template (`aa6eeef`);
  - A60 novo: o `main` local estava atrás do `origin/main`, e o passo 1 do prompt só conferia o remoto. Corrigido no formato de abertura;
  - A61 novo: o passo 3 da `relatorio-sessao` do projeto contradiz o formato de abertura desde `af6ae04`. Muda no projeto na próxima sincronia `docs/`;
  - A33, 4ª ocorrência: o prompt citou trechos de código que a `STAFF.md` não tem e uma lista de seções incompleta para a troca de nome. Corrigido no formato de abertura;
  - A14: terceiro verificador descartável dos trechos das skills (S20, S23 e S26), de novo no scratchpad. Reforça o candidato do script versionado;
  - A44, 4ª ocorrência: a sessão seguiu o `CLAUDE.md`;
  - A39: um aviso, com 4921 restantes;
  - nenhum review, finding ou escalada: PR de documentação. O acumulado da spec A não muda.
- **Cota (S26):** 5 h: não medido → 15% · semana: 34% (fim da S25) → 36%, 2 pontos, incluindo a sessão acompanhada da decisão dos textos. Restam 64 pontos até sexta, 04/12, às 12:59. O #20 (Opus) deve custar de 8 a 13 pontos, como a S24 e a S25. É estimativa.
- **Harness:** a `next-architecture` do template ganhou a regra do shell, o 200 no Verify e o grupo `(restricted)` no lugar de `(admin)` (`aa6eeef`, A59). O formato de abertura ganhou a conferência do conteúdo de um arquivo citado e a busca de todas as ocorrências numa troca de nome (A33), mais o `git pull --ff-only` antes da branch fora da `/ship-ticket` (A60).
- **Próximo:** a S27, com o #20 em Opus, depois do merge do PR #46.
- **Pendentes do usuário:** o merge do PR #46.

### 29/11/2026 · Sessão 27 · F6 + F7 · R0 (spec A) · ticket #20, PR #47

- **Portão anterior:** o usuário fez o merge do PR #46 (`3ec67d5`, 29/11), conferido pela sessão no passo 1.
- **Resumo:** o #20 saiu no PR #47, com `d4fc6a8` (feat) e `bb583ae` (fix do review), em Opus nas duas chamadas do implementer, sem escalada.
  - A ação do servidor convida numa transação do Drizzle (conta com o papel, identidade de login com senha aleatória, perfil do titular e auditoria), e o link de definição de senha sai depois do commit.
  - O comando de bootstrap cria o primeiro admin pela mesma escrita, sem rota HTTP. Dois bootstraps ao mesmo tempo ficam em fila por uma trava consultiva.
  - A `BETTER_AUTH_URL` entrou na configuração validada e no `.env.example`.

  Os reviews deram 21 findings: 9 fix, 7 accept e 5 reject. Houve dois bugs de correção: o link do convite saía sem a origem do app quando faltava a `BETTER_AUTH_URL`, porque a chamada direta de `auth.api` não tira a origem de uma requisição; e dois bootstraps ao mesmo tempo criavam dois admins.
- **Portão:** o merge do PR #47 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (Definition of Done):**
  - teste vermelho → verde no seam → ok: o PR traz "Vermelho de cada critério" e "Vermelho de cada fix". Os critérios cujo código já existia (A4.6, A4.21, a parte da A2.20 e o teste do hash) ficaram vermelhos por mutação, desfeita depois;
  - `format:check`, `lint`, `typecheck` e `test` com `CI=true` → ok (630 testes), mais `build` e `test:e2e` (`28 passed`), pelo passo 4 do prompt (A56);
  - commit `feat(#20)` → ok (`d4fc6a8`), mais o `fix(#20)`;
  - `ASSUMPTION:` no ticket → ok, conferido: issuecomment-7262020097, com o item 6 substituído em parte por issuecomment-7262749503, e issuecomment-7262749746. São 8 itens, mais 2 `PROPOSTA:` e nenhum `NEEDS-DECISION:`;
  - todo finding com veredito → ok, conferido: as 21 linhas da tabela do PR têm veredito (9/7/5);
  - PR com `Closes #20` e CI verde → ok, conferido: os 4 checks com SUCCESS em `bb583ae`, e o PR está CLEAN. O `ci` passou na 2ª nova rodada; a falha é o E2E instável do #19 (#48), e não um teste do #20;
  - linha `Métricas:` → ok, conferida no #20 (issuecomment-7263132260): `modelo=opus · findings=9/7/5 · assumptions=8 · ci-vermelho=0`;
  - escalada → não se aplica: Opus nas duas chamadas.
- **Decisões da sessão a conferir:**
  - `BETTER_AUTH_URL` obrigatória e em https em staging e produção, só a origem em qualquer ambiente, e opcional no local e na CI → aceita. Ela adianta parte do critério da spec B (seção "Levar à spec B e à R1"); os previews e o deploy seguem com a B. No local, sem a variável, o link do convite sai sem a origem, e o `.env.example` traz o endereço da porta 3000;
  - trava consultiva no bootstrap → aceita: a trava da linha não segura uma leitura que confere que a linha ainda não existe;
  - E2E do backoffice tratado como instável, sem contar como `ci-vermelho` → aceita: o `main` falhou no mesmo teste com a mesma árvore de um commit que tinha passado (run 46303199013 contra 46298358607). A regra do passo 9 não limita as novas rodadas (A62);
  - 2 `PROPOSTA:` para as skills, endereçadas ao `/retro` → registradas. A sessão acompanhada recomenda levá-las a uma R0.8d depois do #21 (decisão do usuário).
- **Verificações:** nenhuma. Seguem o U6 parcial (#23) e o U12 (#25). Nenhuma verificação da seção 10.4.
- **Segurança:** a validação da `BETTER_AUTH_URL` fecha, nos ambientes hospedados, o link montado por um cabeçalho de host forjado (finding 9 do PR #37). A mensagem de configuração inválida nomeia a variável sem mostrar o valor, e o bootstrap não imprime o e-mail.
- **Sinais:**
  - A62 novo: o E2E da A4.7 é instável, e o `main` está vermelho desde o merge do #46 (run 46303199013). O #48 está em `needs-triage`;
  - A63 novo: o classificador negou ler os nomes das variáveis do `.env.local`, sem custo;
  - A20: o #20, em Opus, teve 2 bugs de correção, os dois achados pelo review;
  - A14: a `auth-identity` segue um ticket atrás, agora também a `data-layer`, com 2 `PROPOSTA:`;
  - A56: o contorno pelo prompt funcionou de novo (`build` e `test:e2e` no local);
  - A45: o contorno pelo prompt funcionou de novo: 2 `PROPOSTA:` e nenhum `NEEDS-DECISION:`;
  - A61: o campo "Cota" veio com o molde no fim;
  - acumulado na spec A: 16 tickets, 330 findings (127 fix, 152 accept, 51 reject), 137 `ASSUMPTION:`, 4 escaladas (mais uma devida no #5) e 3 CI vermelhos, sem contar o instável. Até o #14, as contagens de findings misturam unidades (A48).
- **Cota (S27):** 5 h: não medido → 84% · semana: 36% (fim da S26) → 46%, 10 pontos, incluindo a conferência da S26. Restam 54 pontos até sexta, 04/12, às 12:59. O #48 (Sonnet), o #21 (Opus), a R0.8d (Sonnet) e o #22 e o #23 (Sonnet) devem levar a semana para perto de 75% antes do #24, pela regra de 29/11. É estimativa.
- **Harness:** nenhuma mudança; o A62 e o A63 ficam para a retro.
- **Próximo:** depois do merge do PR #47, a correção do #48 em Sonnet, numa janela de 5 h nova, se o usuário fizer a triagem como ticket. Depois, o #21 em Opus.
- **Pendentes do usuário:** o merge do PR #47; a triagem do #48; a R0.8d depois do #21.

### 29/11/2026 · Sessão acompanhada · Triagem do #48

- **Decisão do usuário:** o #48 vira ticket agora, antes do #21, como a sessão acompanhada recomendou. A sessão acompanhada trocou os labels com o ok do usuário: saiu `needs-triage`, entraram `type:ticket` e `ready-for-agent`, sem `model:opus`. Motivo: o `main` está vermelho desde o merge do #46, cada PR paga novas rodadas, e descartar um vermelho como instável enfraquece o portão da CI nos 5 tickets que faltam (A62).
- **Próximo:** a S28, com o #48 em Sonnet, numa janela de 5 h nova e depois do merge do PR #47, com o prompt dado no fim da conferência da S27. Depois, o #21 em Opus.
- **Pendentes do usuário:** o merge do PR #47; a R0.8d depois do #21.

### 29/11/2026 · Sessão acompanhada · R0.8d depois do #21

- **Decisão do usuário:** a R0.8d fica depois do #21 e antes do #22, como a sessão acompanhada recomendou. Ela junta as propostas do #20 e do #21 para a `auth-identity` e a `data-layer`, a `next-architecture` do template `aa6eeef` e o passo 3 da `relatorio-sessao` (A61). Motivo: o seed (#22) chama só a escrita do convite, e a lição da trava (uma leitura que confere que a linha não existe não fica segura pela trava da linha) vale para o #22 e o #25. Até lá, o prompt do #21 leva os ponteiros do PR #47. A linha entrou no mapa do R0.
- **Ordem:** S28 com o #48 (Sonnet) → S29 com o #21 (Opus) → R0.8d (Sonnet) → #22 e #23 → #24 e #25, depois da virada de 04/12 se a semana passar de 75%.
- **Pendentes do usuário:** o merge do PR #47.

### 29/11/2026 · Sessão 28 · Correção do E2E instável · R0 (spec A) · ticket #48, PR #49

- **Portão anterior:** o usuário fez o merge do PR #47 (`3abe8f3`, 29/11), conferido pela sessão no passo 1, e o #48 estava com `ready-for-agent`.
- **Resumo:** o #48 saiu no PR #49, com `8c0c8ab`, só em `e2e/backoffice.spec.ts` (+7/−10), em Sonnet, sem subagente implementer.
  - Causa: os dois documentos têm o título do layout raiz e o da página de não encontrado, e a aba mostra o primeiro, numa ordem que varia entre execuções. Nada reordena depois, então repetir a comparação não resolvia.
  - Correção: o teste deixa de comparar o título da aba e compara o conjunto dos títulos de cada documento, sem repetição, mais os cabeçalhos e o `noindex` (ASSUMPTION issuecomment-7263506223).

  Os dois reviews deram 5 findings: 1 fix, 3 accept e 1 reject, sem bug de correção.
- **Portão:** o merge do PR #49 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (Definition of Done):**
  - vermelho → ok, de dois jeitos: o vermelho da instabilidade é o log dos runs 46303199013 e 46312124923, que não se reproduz no local; e o teste corrigido ficou vermelho em duas mutações desfeitas, uma palavra de equipe num cabeçalho (diferença nos cabeçalhos) e o título "Equipe" no layout do backoffice (diferença no conjunto de títulos);
  - estabilidade no local → ok: 20 repetições do teste, `22 passed` (2 de preparação), depois do `build`;
  - `format:check`, `lint`, `typecheck` e `test` com `CI=true` → ok (630 testes), mais `test:e2e` (`28 passed`);
  - commit `fix(#48)` → ok (`8c0c8ab`);
  - `ASSUMPTION:` no ticket → ok, conferido: issuecomment-7263506223, que diz o que deixa de ser conferido (a ordem dos títulos e qual deles a aba mostra). Mais 1 `PROPOSTA:` e nenhum `NEEDS-DECISION:`;
  - todo finding com veredito → ok, conferido nas linhas da tabela do PR;
  - PR com `Closes #48` e CI verde → ok, conferido: os 4 checks com SUCCESS em `8c0c8ab`, na primeira rodada (run 46319906651), e o PR está CLEAN;
  - linha `Métricas:` → não se aplica: a sessão rodou fora da `/ship-ticket`;
  - escalada → não se aplica.
- **Decisões da sessão a conferir:**
  - comparar sem o título da aba, com o conjunto dos títulos → aceita: um título que só o backoffice tivesse continua separando as duas páginas, como a mutação 2 mostra, e a condição 1 da decisão do 200 segue no outro E2E, que lê a resposta bruta;
  - rodar também o `/mattpocock-skills:code-review` → aceita: o `CLAUDE.md` pede os dois, e o prompt pedia só um (A64);
  - não mexer na `next-architecture` neste PR → aceita: a PROPOSTA issuecomment-7263679480 vai para a R0.8d, e o template já mudou (`9bd84ba`).
- **Verificações:** nenhuma.
- **Sinais:**
  - A62: a causa achada estava na regra do Verify do template, que mandava comparar o título da aba. Corrigido no template (`9bd84ba`). Uma rodada verde não prova o fim da instabilidade: a conferência dos próximos PRs olha esse teste;
  - A64 novo: o prompt fora da `/ship-ticket` não seguiu o ciclo dela (um review só, review antes do commit, branch `fix/`). Corrigido no formato de abertura;
  - A65 novo: os runs que falharam não guardam o relatório do Playwright. Candidato para a retro, com a spec B;
  - A44, 5ª ocorrência.
- **Cota (S28):** 5 h: janela nova → 6% (virada às 00:09) · semana: 46% (fim da S27) → 47%, incluindo a sessão acompanhada. Restam 53 pontos até sexta, 04/12, às 12:59.
- **Harness:** a `next-architecture` do template compara o "não encontrado" decidido pela requisição pelo conjunto dos títulos, e não pelo título da aba (`9bd84ba`, A62). O formato de abertura faz a sessão fora da `/ship-ticket` seguir o ciclo dela (A64).
- **Próximo:** a S29, com o #21 em Opus, depois do merge do PR #49. Depois, a R0.8d.
- **Pendentes do usuário:** o merge do PR #49.

### 30/11/2026 · Sessão 29 · F6 + F7 · R0 (spec A) · ticket #21, PR #50

- **Portão anterior:** o usuário fez o merge do PR #49 (`d572ac3`), conferido pela sessão.
- **Resumo:** o #21 saiu no PR #50, com `82de723` (feat) e `e3d1526` (fix do review), em Opus nas duas chamadas do implementer, sem escalada.
  - Um plugin do app põe um gancho anterior na conclusão da redefinição. Para a conta sem aceite, ele exige as duas caixas do cadastro na mesma requisição e grava o aceite antes da senha. O envio duplo grava o aceite uma vez, por uma trava consultiva por Conta.
  - A conta de equipe precisa de 12 caracteres na redefinição (400 `PASSWORD_TOO_SHORT_FOR_STAFF`). O gancho lê o token do corpo ou do endereço, como o Better Auth.
  - O e-mail do convite tem texto próprio, com os 30 minutos e o caminho do "Esqueci minha senha". A tela do #24 ganha uma leitura pelo token, sem sessão (`resetLinkRequirements`).

  Os reviews deram 21 findings: 8 fix, 9 accept e 4 reject. Nenhum bug de correção ativo. O F1 era latente: a declaração do responsável, que chega no R3, contaria como aceite.
- **Portão:** o merge do PR #50 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (Definition of Done):**
  - teste vermelho → verde no seam → ok, com ressalva: o PR traz o vermelho de cada critério e de cada fix, copiado das linhas `Red:`. Seis testes passaram na primeira execução e ficaram como guardas, sem vermelho; dois cobrem código novo, o aceite que fica depois de uma senha recusada e a falha ao gravar o aceite (A67);
  - `format:check`, `lint`, `typecheck` e `test` com `CI=true` → ok (656 testes), mais `build` e `test:e2e` (`28 passed`), pelo prompt (A56);
  - commit `feat(#21)` → ok (`82de723`), mais o `fix(#21)`;
  - `ASSUMPTION:` no ticket → ok, conferido: issuecomment-7280830173, com o item 2 substituído por issuecomment-7281617750. São 7 itens, mais 2 `PROPOSTA:` (issuecomment-7280830706 e issuecomment-7281618302) e nenhum `NEEDS-DECISION:`;
  - todo finding com veredito → ok, conferido: as 21 linhas da tabela do PR têm veredito (8/9/4);
  - PR com `Closes #21` e CI verde → ok, conferido: os 4 checks com SUCCESS em `e3d1526`, na primeira rodada, e o PR está CLEAN;
  - linha `Métricas:` → ok, conferida no #21 (issuecomment-7282088345): `modelo=opus · findings=8/9/4 · assumptions=7 · ci-vermelho=0`;
  - escalada → não se aplica: Opus nas duas chamadas.
- **Decisões da sessão a conferir:**
  - "já tem aceite" quer dizer ter linha de consentimento de um dos três documentos do cadastro → aceita: fecha o F1 antes de o R3 gravar a declaração do responsável;
  - leitura pelo token, sem sessão (ASSUMPTION 5 e PROPOSTA issuecomment-7281618302) → aceita: a exceção é estreita (link válido, não vencido e não usado; responde só o que o link já permite fazer; nada para um link inválido) e vai para a `auth-identity` na R0.8d;
  - os avisos do build ("default secret" e "Base URL is not set") fora do escopo → aceita: o build do `main` traz os mesmos (run 46430009321), e o segredo já está em "Levar à spec B e à R1" desde a S25;
  - o repasse ao #24 só no PR #50, sem comentário no #24 → decisão do usuário. A sessão acompanhada recomenda um comentário no #24 com o ponteiro para "Para o #24" do PR #50, publicado pela R0.8d junto das respostas no #20 e no #21: a sessão do #24 lê o ticket, e não PRs antigos (A33).
- **Verificações:** nenhuma. Seguem o U6 parcial (#23) e o U12 (#25).
- **Segurança:** a implementação achou que o token mandado no endereço pulava o aceite e o mínimo de 12; o gancho passou a ler o token dos dois lugares, como o Better Auth lê.
- **Sinais:**
  - A67 novo: seis testes de guarda sem vermelho, dois sobre código novo. O #20 usou mutação e o #16 deixou ressalva. Candidato para a retro;
  - A68 novo: um aviso de limite da API do GitHub que não procedia, fora do template;
  - A45: o contorno pelo prompt funcionou de novo. A sessão sugeriu levar a seção 3 do `implementer.md` à R0.8d, contra a decisão de 26/11;
  - A56: o contorno pelo prompt funcionou de novo;
  - A61: o campo "Cota" veio sem o molde;
  - A14: a `auth-identity` e a `data-layer` seguem atrás do código, com 4 `PROPOSTA:` do #20 e do #21 para a R0.8d;
  - a tabela de atritos tinha dois A60; o da cota, que nenhuma entrada cita pelo número, passou a A66;
  - acumulado na spec A, com o #48 e o #21: 18 tickets, 356 findings (136 fix, 164 accept, 56 reject), 145 `ASSUMPTION:`, 4 escaladas (mais uma devida no #5) e 3 CI vermelhos, sem contar o instável.
- **Cota (S29):** 5 h: não medido → 53% (zera às 15:29) · semana: 47% (fim da S28) → 55%, 8 pontos. Restam 45 pontos até sexta, 04/12, às 12:59. A R0.8d (a R0.7d custou 2 pontos), o #22 e o #23 em Sonnet e as conferências devem deixar a semana perto de 72% antes do #24: abaixo do limite de 75% da regra de 29/11, mas sem folga. É estimativa.
- **Harness:** nenhuma mudança no template. A67 e A68 ficam para a retro.
- **Próximo:** a S30, R0.8d em Sonnet, depois do merge do PR #50. Depois, o #22.
- **Pendentes do usuário:** o merge do PR #50; o comentário no #24, que a S30 mostra antes de publicar.

### 30/11/2026 · Sessão 30 · R0.8d Sincronia das skills · R0 (spec A) · PR #51

- **Portão anterior:** o usuário fez o merge do PR #50 (`40f9cff`, 30/11, 15:35), conferido pela sessão no passo 1.
- **Resumo:** o PR #51 (`0c9790c`, 6 arquivos em `.claude/skills/`, +65/−18), em Sonnet, traz para as skills os itens das 5 propostas: 2 do #20, 2 do #21 e 1 do #48.
  - `auth-identity`: a leitura pelo token do link é a única exceção ao portão de sessão; a `STAFF.md` ganhou a escrita e o envio do convite, o aceite junto com a senha, o bootstrap, o mínimo de 12 e o helper dos testes; a `CONFIG.md` ganhou o plugin `passwordDefinition`, a URL base e o e-mail do convite.
  - `data-layer`: o contexto assíncrono que só leva uma marca não conta como estado, e a trava consultiva vale quando a leitura confere que a linha ainda não existe, com chave por operação, por Conta ou por dia.
  - `next-architecture` igual ao template (`9bd84ba`); `relatorio-sessao` com o passo 3 que preenche a cota pelo `/usage` colado (A61).

  Na parada do passo 7, o usuário aprovou o push, o PR e as respostas no #20, no #21 e no #48. O texto do #24 foi trocado, por recomendação da sessão acompanhada, pelos três itens da seção "Para o #24" do PR #50, porque o implementer lê os comentários do ticket e não abre PRs antigos.
- **Portão:** o merge do PR #51 está pendente e é do usuário, antes do #22. A sessão acompanhada recomenda o merge.
- **Conferência (critério da R0.8d no mapa):**
  - itens das propostas → ok: tabela de 38 linhas no PR, uma por item, com o destino ou o motivo;
  - trechos de código contra o `main` → ok: verificador descartável, 7 de 7 trechos e 7 mutações pegas; a `CONFIG.md` do `main` reprovada em 2 pontos;
  - citações → ok: 331, nenhuma sem destino; as ausentes do código estão marcadas assim;
  - `next-architecture` → ok: diff vazio contra `9bd84ba`;
  - `relatorio-sessao` → ok: o passo 3 novo, sem "(preencher com /usage)";
  - `format:check` → não se aplica: o `.prettierignore` exclui `.claude/`, e o critério do prompt não conferia nada (A33);
  - respostas no #20, no #21 e no #48 e o comentário no #24 → ok, conferido o do #24 (issuecomment-7283893182); a sessão comparou os quatro publicados com os textos aprovados;
  - CI verde → ok, conferido: os 4 checks com SUCCESS em `0c9790c`, e o PR está CLEAN.
- **Decisões da sessão a conferir:**
  - a chave da trava descrita sem numerar os usos, porque o `main` tem três → aceita;
  - a correção da proposta do #21: o Better Auth 1.7.15 passa também o token ao envio do e-mail, conferido no pacote instalado → aceita;
  - os extras (dois erros de formatação da `CONFIG.md`, o motivo para não marcar o convite pelo `redirectTo`, finding 13 do PR #50, e o aceite valendo para toda Conta sem aceite) → aceitos: o alcance do aceite segue a A4.15, que fala de link "do convite ou de 'Esqueci minha senha'";
  - textos anteriores sem correspondente no `main` apontados e não alterados → aceita: foram para "Levar à retro da spec A".
- **Verificações:** nenhuma.
- **Sinais:**
  - A33: o `format:check` do passo 6 passou sem conferir nenhum arquivo do PR. A falha é do prompt da sessão acompanhada;
  - na parada do passo 1, o `git switch main` e o `git pull` rodaram no mesmo comando que a consulta do merge, antes de a sessão ler o resultado, sem mudar arquivos. O prompt pôs a pré-condição como critério de conclusão do passo, e não como conferência anterior às ações. Sem custo; o prompt da S31 separa as duas coisas;
  - A61: corrigido no projeto pelo PR #51; o "antes" da cota fica sempre não medido, candidato para a retro;
  - A14: a `auth-identity` e a `data-layer` alcançam o código do #21; o PR #51 apontou textos antigos sem correspondente no `main`;
  - nenhum review, finding ou escalada: PR de documentação. O acumulado da spec A não muda.
- **Cota (S30):** 5 h: não medido → 71% · semana: 55% (fim da S29) → 57%, 2 pontos, incluindo a conferência da S29 e os textos da R0.8d nesta sessão acompanhada, como a R0.7d. Restam 43 pontos até sexta, 04/12, às 12:59. O #22 e o #23 (Sonnet) devem deixar a semana perto de 70% antes do #24. É estimativa.
- **Harness:** nenhuma mudança no template.
- **Próximo:** a S31, com o #22 em Sonnet pela `/ship-ticket`, depois do merge do PR #51.
- **Pendentes do usuário:** o merge do PR #51.

### 30/11/2026 · Sessão 31 · F6 + F7 · R0 (spec A) · ticket #22, PR #52

- **Portão anterior:** o usuário fez o merge do PR #51 (`2fe3bca`), conferido pela sessão no preparo.
- **Resumo:** o #22 saiu no PR #52, com `a988e0f` (feat, Sonnet) e `9eb8c01` (fix do review, Opus), 8 arquivos, +566/−102.
  - O `pnpm db:seed` cria também o admin, o instrutor e a conta com os dois papéis, cada um pelo fluxo real: a escrita do convite, sem o envio; o pedido de redefinição, o link capturado e o aceite e a senha na mesma requisição, a partir de um IP próprio. Com o titular do #14, o seed cumpre a A1.8.
  - Num banco sem admin, o admin do seed nasce pela escrita do primeiro admin e convida os outros dois. Um e-mail da equipe numa conta sem exatamente os papéis esperados faz o seed falhar sem mudar essa conta.
  - Os valores das quatro contas ficam em `src/test/seed-accounts.ts`. Os ganchos de resolução seguem em `scripts/source-hooks.mts`, sem mudança.

  Os reviews deram 10 findings: 6 fix, 4 accept e 0 reject. Houve um bug de correção, achado pelo `/code-review` e pelo eixo Spec: o seed decidia as contas de equipe sem conferir o papel.
- **Portão:** o merge do PR #52 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (Definition of Done):**
  - teste vermelho → verde no seam → ok, com ressalva: os vermelhos vêm do implementer, e o orquestrador não os reconstruiu. Cada teste novo tem vermelho, 8 por mutação marcada. Duas lacunas declaradas no PR: a cláusula "sem caminho próprio de escrita" sem vermelho próprio, e uma asserção alterada no teste antigo `finishes the holder an earlier run left with the e-mail unconfirmed` sem mutação (A67);
  - `format:check`, `lint`, `typecheck` e `test` com `CI=true` → ok (668 testes), mais `build` e `test:e2e` (`28 passed`), pelo prompt (A56);
  - commit `feat(#22)` → ok (`a988e0f`), mais o `fix(#22)` (`9eb8c01`);
  - `ASSUMPTION:` no ticket → ok, conferido: issuecomment-7285196577, com o item 3 substituído por issuecomment-7285693729. São 4 itens, mais 2 `PROPOSTA:` (issuecomment-7285197210 e o complemento issuecomment-7285694402) e nenhum `NEEDS-DECISION:`;
  - todo finding com veredito → ok, conferido: as 10 linhas da tabela do PR têm veredito (6/4/0);
  - PR com `Closes #22` e CI verde → ok, conferido: os 4 checks com SUCCESS em `9eb8c01`, e o PR está CLEAN;
  - linha `Métricas:` → ok, conferida no #22 (issuecomment-7286729510): `modelo=sonnet→opus · findings=6/4/0 · assumptions=4 · ci-vermelho=0`;
  - escalada → ok: o comentário issuecomment-7285428725 dá o motivo, o bug de correção do review, como pede o passo 7 da `/ship-ticket`.
- **Decisões da sessão a conferir:**
  - a regra (c) passou de "extrair os ganchos" a "reutilizar `source-hooks.mts`" → aceita: a premissa do prompt estava desatualizada desde o #20 (`d4fc6a8`). A falha é da sessão acompanhada (A33);
  - `build` e `test:e2e` antes do PR → aceita (A56);
  - a escalada para Opus no fix → aceita: bug de correção, pelo passo 7;
  - o accept dos findings 2, 3, 6 e 8 → aceitos. O 2 já existia, e o PR #38 aceitou o mesmo caso. O 3 vale só em banco local ou de CI e está nas ASSUMPTIONs 1 e 2. No 6, o seed usa só o token do destino. O 8 é julgamento sobre código de teste;
  - a consequência da ASSUMPTION 1, um banco local em que o seed criou o admin recusa depois o `pnpm db:bootstrap-admin` → aceita: está no "Merge Danger" do PR, e o bootstrap é para o banco hospedado.
- **Verificações:** nenhuma. Seguem o U6 parcial (#23) e o U12 (#25). Nenhuma verificação da seção 10.4.
- **Segurança:** o finding 1 fechou três efeitos do seed sobre uma conta local que já tivesse um e-mail da equipe fictícia: trocar a senha dela, dar sucesso sem a conta de equipe e registrar uma conta não admin como autora de convite.
- **Sinais:**
  - escalada: a 5ª da spec A, por um bug de correção achado no review;
  - A33: a regra (c) do prompt e o comentário de contexto de 26/11 no #22 pediam uma extração que o #20 já tinha feito. Corrigido no formato de abertura;
  - A45: o contorno pelo prompt funcionou de novo (regra (a));
  - A56: o contorno pelo prompt funcionou de novo. No #23, a "Verificação" do ticket já pede o build e o E2E;
  - A67: a regra (b) aplicou o candidato da retro, e o PR declarou as duas lacunas;
  - A69 a A72 novos: a lista parcial do `gh pr checks` logo depois do push, o fecho do passo 10 sem o relatório, os subagentes do review do Matt em segundo plano e o campo "Decisões" do relatório sem separador;
  - A14: 2 `PROPOSTA:` do #22 para a `STAFF.md` da `auth-identity`;
  - acumulado na spec A, com o #22: 19 tickets, 366 findings (142 fix, 168 accept, 56 reject), 149 `ASSUMPTION:`, 5 escaladas (mais uma devida no #5) e 3 CI vermelhos, sem contar o instável.
- **Cota (S31):** 5 h: não medido → 0%, porque a janela virou antes do `/usage` e o valor não mede a sessão · semana: 57% (fim da S30) → 61%, 4 pontos, incluindo a conferência da S30. Restam 39 pontos até sexta, 04/12, às 13:00. O #23 em Sonnet deve deixar a semana perto de 66% antes do #24. Abaixo de 75%, o #24 cabe antes da virada, e o #25 depende do que o #24 custar. É estimativa.
- **Harness:** o formato de abertura manda conferir também o que um comentário de contexto antigo diz do código (A33). Nenhuma mudança no template.
- **Para o prompt do #23:** a suíte E2E roda com `fullyParallel: true` e reaproveita a sessão do titular do seed (`e2e/holder.setup.ts`), conferido no `2fe3bca`. A redefinição revoga todas as sessões da conta (A3.6), e o bloqueio da A2.19 trava o login do titular. Sem isolamento, o E2E do #23 quebra os outros testes conforme a ordem, como no A62.
- **Próximo:** a S32, com o #23 em Sonnet pela `/ship-ticket`, depois do merge do PR #52.
- **Pendentes do usuário:** o merge do PR #52; o destino das 2 `PROPOSTA:` do #22.

### 30/11/2026 · Sessão acompanhada · Merge do PR #52 e destino das propostas do #22

- **Portão:** o usuário fez o merge do PR #52 (`0a73bd7`, 30/11), conferido pela sessão acompanhada. O #22 fecha com ele.
- **Decisão do usuário:** as 2 `PROPOSTA:` do #22 não abrem sessão agora, como a sessão acompanhada recomendou. O prompt do #24 leva os ponteiros delas, e a skill muda numa sincronia só, a R0.9d, depois do #25 e antes da retro da spec A, junto da saída do U6 e do U12 do "Unverified". Motivo: o #24 é o próximo ticket que lê a `STAFF.md`, o U6 e o U12 já pedem um PR `docs/`, e com a semana em 61% um ponteiro no prompt custa menos que uma sessão a mais. A linha entrou no mapa do R0.
- **Ordem:** S32 com o #23 (Sonnet) → #24 (Opus) → #25 (Opus), se a semana couber antes da virada de 04/12 → R0.9d → retro da spec A.
- **Pendentes do usuário:** nenhum.

### 30/11/2026 · Sessão 32 · F6 + F7 · R0 (spec A) · ticket #23, PR #53

- **Portão anterior:** o usuário fez o merge do PR #52 (`0a73bd7`), conferido pela sessão antes de qualquer outra ação.
- **Resumo:** o #23 saiu no PR #53, com `6849b38` (feat, Sonnet), `e9f74b5` (fix da revisão, Opus) e `ca23205` (fix do CI, Sonnet), 37 arquivos, +1501/−70.
  - Telas "Esqueci minha senha", "Redefinir senha" e "Confirmar e-mail", com os estados de link vencido ou usado, de erro de login ligado ao campo e de sessão expirada (`/entrar?expirada=1&retorno=…`). Sem design system até a R1.
  - "Redefinir senha" pede o e-mail da conta, confere o e-mail com a regra do login antes de gastar o link e entra logo depois com a senha nova (A2.19).
  - Um plugin próprio recusa o link de confirmação reaberto com o e-mail já confirmado (A3.2): no 1.7.15, o token não fica guardado e a reabertura respondia sem erro.
  - Os E2E que redefinem a senha ou bloqueiam o titular ficam no projeto `password-reset` do Playwright, depois do `chromium`.

  Os reviews deram 15 findings: 4 fix, 11 accept e 0 reject. Houve dois bugs de correção, um do eixo Spec e outro do `/code-review`: em "Redefinir senha", um e-mail que o login recusa gastava o link antes da recusa; no cadastro, o e-mail recusado não ficava ligado ao campo.
- **Portão:** o merge do PR #53 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (Definition of Done):**
  - teste vermelho → verde no seam → ok: há um vermelho por critério nas linhas `Red:`, e os 5 testes que passaram de primeira ganharam mutação (A67). O PR nomeia uma guarda de biblioteca e uma lacuna: a conferência de rótulos do apoio da A3.11 sem mutação própria;
  - `format:check`, `lint`, `typecheck` e `test` com `CI=true` → ok (677 testes), mais `build` e `test:e2e` (`54 passed`). A rodada final foi no `ca23205`, com a `.next` e o `next-env.d.ts` apagados, na ordem do CI;
  - commit `feat(#23)` → ok (`6849b38`), mais os dois `fix(#23)`;
  - `ASSUMPTION:` no ticket → ok, conferido: issuecomment-7289559276 (isolamento) e issuecomment-7289559842 (escolhas das telas), com o item 4 substituído por issuecomment-7290141782. São 8 itens, mais 3 `PROPOSTA:` (issuecomment-7289560384, issuecomment-7290142424 e issuecomment-7290909713) e nenhum `NEEDS-DECISION:`;
  - todo finding com veredito → ok, conferido: as 15 linhas da tabela do PR têm veredito (4/11/0);
  - PR com `Closes #23` e CI verde → ok, conferido: os 4 checks com SUCCESS em `ca23205`, e o PR está CLEAN. Houve uma rodada vermelha no `e9f74b5` (A76);
  - linha `Métricas:` → ok, conferida no #23 (issuecomment-7291443188): `modelo=sonnet→opus · findings=4/11/0 · assumptions=8 · ci-vermelho=1`;
  - escalada → ok: issuecomment-7289882897 dá o motivo, os dois bugs de correção.
- **Decisões da sessão a conferir:**
  - o isolamento pelo projeto `password-reset`, depois do `chromium` → aceita: o arquivo rodou também na ordem inversa, num banco recriado, e o rate limit ficou abaixo dos limites. O custo está no "Merge Danger": se um teste do `chromium` falhar, os de redefinição e bloqueio não rodam;
  - "Redefinir senha" pede o e-mail da conta → aceita para o R0: o link não revela o e-mail (finding 8), e a escolha é fácil de reverter. A R1 pode rever a experiência com o design system;
  - a recusa do link de confirmação reaberto, inclusive para o e-mail confirmado por outro caminho → aceita: é o que a A3.2 pede, e está no "Merge Danger";
  - o accept dos findings 5 a 15 → aceitos. O 5 e o 6 são do #24. O 10 e o 11 dependem da skill, que a branch de ticket não muda. Os outros são escolhas do R0 sem design system ou julgamento de código;
  - o fix do CI escreveu o tipo das props nas 3 páginas, sem mudar workflow, scripts nem regras de lint → aceita como correção do ticket. A causa é do template (A76);
  - o fix do CI em Sonnet depois da escalada → aceita: segue o texto do passo 9, e a falha não era de correção (A73).
- **Verificações:** U6 confirmado para a redefinição no servidor de produção, pelo E2E da A3.12 junto do teste do adaptador. Sai da skill na R0.9d. Segue o U12 (#25). Nenhuma verificação da seção 10.4.
- **Sinais:**
  - escaladas: a 6ª da spec A. O #22 e o #23, os dois em Sonnet, escalaram pela revisão, e o F5 tinha dado Sonnet ao #23 porque eram "telas sobre fluxos já testados". Candidato para a retro: o critério de modelo do F5;
  - `ASSUMPTION:`: 8 no #23, 7 delas escolhas de tela. A área é UX do R0, e a R1 revê com o design system;
  - A76 novo: o CI vermelho veio da ordem do template (lint antes do typecheck). Corrigido no template;
  - A73, A74 e A75 novos: o modelo do fix do CI depois da escalada, o `pnpm test` em segundo plano com uma suíte de 171 s e o fix sem nova revisão;
  - A69: a lista parcial apareceu duas vezes, e o contorno do prompt funcionou;
  - A68: o aviso de limite apareceu de novo, sem procedência;
  - A45 e A67: os contornos pelo prompt funcionaram de novo;
  - A14: 3 `PROPOSTA:` do #23 para a `auth-identity` e a `next-architecture`, para a R0.9d;
  - acumulado na spec A, com o #23: 20 tickets, 381 findings (146 fix, 179 accept, 56 reject), 157 `ASSUMPTION:`, 6 escaladas (mais uma devida no #5) e 4 CI vermelhos, sem contar o instável.
- **Cota (S32):** 5 h: não medido → 53% · semana: 61% (fim da S31) → 68%, 7 pontos, incluindo a conferência da S31, acima dos 4 a 6 estimados. Restam 32 pontos até sexta, 04/12, às 13:00. A semana está abaixo de 75% antes do #24, então pela regra de 29/11 o #24 cabe antes da virada. O #24 em Opus deve levar a semana para perto de 77%; o #25 se decide na conferência do #24. É estimativa.
- **Harness:** o template roda o typecheck antes do lint no `ci.yml`, no passo 5 da `/ship-ticket` e no `implementer.md` (A76).
- **Próximo:** a S33, com o #24 em Opus pela `/ship-ticket`, depois do merge do PR #53.
- **Pendentes do usuário:** o merge do PR #53; levar a ordem nova do template ao projeto na R0.9d.

### 01/12/2026 · Sessão 33 · F6 + F7 · R0 (spec A) · ticket #24, PR #54

- **Portão anterior:** o usuário fez o merge do PR #53 (`11f8110`, 30/11), conferido pela sessão antes de qualquer outra ação.
- **Resumo:** o #24 saiu no PR #54, com `fd38369` (feat) e `bbb63ea` (fix da revisão), os dois em Opus, 35 arquivos, +1332/−217.
  - Tela de convite no backoffice (`/backoffice/equipe/convite`). A ação confere o login dos últimos 10 minutos (A4.4): sem ele, nada é gravado nem enviado, e a resposta `reauth` leva ao novo login da equipe, que volta à tela.
  - "Redefinir senha" lê o link antes do formulário. Pede o aceite à conta que não o deu, mostra o mínimo da conta (12 para a equipe, 8 para o titular) e manda o link vencido, usado ou inventado direto à tela de link vencido (A4.15, A4.16 e A4.19).
  - O portão da equipe ganhou a opção de ação sensível, que só o convite usa. O grupo `(auth)` ganhou página de erro própria, em português.
  - O aviso do novo login da equipe (`reauth=1`) passou a "Por segurança, entre de novo para continuar.", também para a sessão de equipe de mais de 12 h.
  - Os E2E do A4.4 e do A4.9 ficam no projeto `password-reset` do Playwright.

  Os reviews deram 24 findings: 11 fix, 13 accept e 0 reject. Houve dois bugs de correção, os dois do `/code-review`: numa falha do banco, a leitura do link em "Redefinir senha" levava o token ao log (achado 1); depois do `reauth`, o "Voltar" podia restaurar a tela do convite presa em "Enviando o convite…" (achado 3).
- **Portão:** o merge do PR #54 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (Definition of Done):**
  - teste vermelho → verde no seam → ok: há um vermelho por critério nas linhas `Red:`, e os testes que passaram de primeira ganharam mutação nas duas chamadas (A67). O PR nomeia uma guarda (a primeira metade do E2E da A4.16), e os achados 11 e 15 ficaram sem teste novo, porque não mudam comportamento;
  - `format:check`, `lint` (sem a `.next` e o `next-env.d.ts`), `typecheck` e `test` com `CI=true` → ok (680 testes), mais `build` e `test:e2e` (`67 passed`), todos no `bbb63ea`;
  - commit `feat(#24)` → ok (`fd38369`), mais o `fix(#24)`;
  - `ASSUMPTION:` no ticket → ok, conferido: issuecomment-7314104855 (isolamento), issuecomment-7314105390 (6 escolhas de tela, com os itens 2 e 5 substituídos por issuecomment-7315500563) e issuecomment-7314105966 (mínimo de senha, que substitui o item 7 do #23). São 8 itens, mais 2 `PROPOSTA:` (issuecomment-7314106535 e issuecomment-7315508026) e nenhum `NEEDS-DECISION:`;
  - todo finding com veredito → ok, conferido: as 24 linhas da tabela do PR têm veredito (11/13/0);
  - PR com `Closes #24` e CI verde → ok, conferido: os 4 checks com SUCCESS no `bbb63ea`, e o PR está CLEAN, sem rodada vermelha;
  - linha `Métricas:` → ok, conferida no #24 (issuecomment-7316005922): `modelo=opus · findings=11/13/0 · assumptions=8 · ci-vermelho=0`;
  - escalada → não se aplica: Opus pelo label;
  - as três pendências do #21 para as telas (issuecomment-7283893182) → ok pelo resumo do PR: o texto da senha curta da equipe, o aceite "para definir a senha" e a leitura do link antes do formulário.
- **Decisões da sessão a conferir:**
  - o isolamento dos E2E, com o A4.4 e o A4.9 no `password-reset` e a conta convidada no `chromium` → aceita: segue o do #23. O rate limit ficou abaixo dos limites, e cada teste da equipe passou sozinho, na ordem inversa, num banco recriado. O custo continua no "Merge Danger";
  - "Redefinir senha" lê o link antes do formulário, e o link que não vale vai direto à tela de link vencido (item 1, achado 22) → aceita: o destino é o mesmo do #23, só chega antes do envio;
  - o aviso neutro com `reauth=1`, também para a sessão de mais de 12 h (achado 5) → aceita: a frase vale nos dois casos, sem marca nova no endereço;
  - a tela do convite sem link na página inicial do backoffice (item 4) → aceita para o R0. Foi para "Levar à spec B e à R1";
  - o instrutor recebe HTTP 200 na página do convite, e não o 403 que o corpo do #24 dá (achado 24, accept) → vai ao usuário. A decisão de 29/11 (issuecomment-7247834365 do #19) cobre o "não encontrado" (404), não o 403. O mecanismo é o mesmo: com Cache Components, o shell começa a resposta com 200 antes de o portão ler a sessão. A ação responde `forbidden`, e o registro de segurança grava 403;
  - os outros accept (4, 7, 8, 12 a 14, 16, 18, 19, 21 e 23) → aceitos. O 8 depende da skill, que a branch de ticket não muda, e está na `PROPOSTA:`. Os outros são julgamento de código ou escolhas do R0 sem design system.
- **Verificações:** nenhuma. Segue o U12 (#25), e o U6 sai da skill na R0.9d. Nenhuma verificação da seção 10.4.
- **Sinais:**
  - escaladas: nenhuma, porque o #24 já era Opus. Seguem 6 na spec A;
  - dados sensíveis no log: o achado 1 repete a categoria do item da retro (#8, #10, #11 e #12). Os reviews pegaram de novo;
  - `ASSUMPTION:`: 8 no #24, 6 delas escolhas de tela. É a mesma área do #23 (UX do R0), que a R1 revê com o design system;
  - A75, 2ª ocorrência: o fix de 11 achados não passou por nova revisão;
  - A77 e A78 novos. O A77 foi corrigido no template;
  - A72, 2ª ocorrência, e A68, 3ª;
  - A67, A69 e A74: os contornos do prompt funcionaram;
  - A14: 2 `PROPOSTA:` do #24 para a R0.9d (cinco atualizações das skills e três acréscimos);
  - acumulado na spec A, com o #24: 21 tickets, 405 findings (157 fix, 192 accept, 56 reject), 165 `ASSUMPTION:`, 6 escaladas (mais uma devida no #5) e 4 CI vermelhos, sem contar o instável.
- **Cota (S33):** 5 h: não medido → 73% · semana: 68% (fim da S32) → 79%, 11 pontos, incluindo a conferência da S32, acima dos cerca de 9 estimados. Restam 21 pontos até sexta, 04/12, às 12:59. A semana passou de 75% antes do #25. Os tickets em Opus custaram de 8 a 13 pontos (#18 a #21 e #24, com a sessão acompanhada), e o #25 não tem tela nem E2E. A estimativa para ele é de 8 a 10 pontos.
- **Harness:** a `/ship-ticket` diz o que conta como item de `ASSUMPTION:` na linha `Métricas:` (A77).
- **Próximo:** a S34, com o #25 em Opus, depois do merge do PR #54. Antes ou depois da virada de 04/12 é decisão do usuário.
- **Pendentes do usuário:** o merge do PR #54; o 200 do instrutor na página do convite (achado 24); o #25 antes ou depois da virada.

### 01/12/2026 · Sessão acompanhada · Revisão do plano do #25

- **Portão:** o usuário fez o merge do PR #54 (`b9dd988`, 01/12), conferido pela sessão acompanhada. O #24 fecha com ele. O usuário abriu a S34 antes da virada, como a sessão acompanhada recomendou.
- **Plano da S34 (passo 2), colado antes da `/ship-ticket 25`:** três funções novas, uma em cada arquivo, cada uma com o seu teste no seam 2.
  - A2.14: uma transação. Primeiro, um `SELECT … FOR UPDATE` trava as contas candidatas. Depois, um `DELETE` numa instrução seguinte confere as condições de novo, e o cascade leva o que depende da conta. Por fim, os links de redefinição pendentes das contas apagadas saem da `verification` (ASSUMPTION 1). Sem lock consultivo: a linha da conta existe, e o `FOR KEY SHARE` que a FK de `profiles` pega conflita com o `FOR UPDATE`.
  - A2.21: a maior janela sai da configuração (`auth.$context`, mais as janelas das regras internas da 1.7.15 numa constante) e hoje dá 60 s.
  - A5.7: um `DELETE` só, com o corte de 6 meses calculado no Postgres. O arquivo do expurgo entra nas isenções da A5.6 em `eslint.base.mjs`, como o comentário desse arquivo prevê.
  - U12: confirmado em parte. A 1.7.15 apaga as linhas vencidas só quando uma requisição renova o próprio contador vencido.
- **Conferido no `main` do projeto:**
  - o `dg_app` tem `delete` nas tabelas que as três funções apagam (`scripts/db-roles.mts:110-119`, só o `audit_log` perde o `delete`);
  - a coluna `role` aceita nulo (`src/data/db/schema/auth.ts:32`);
  - o `waitingOnAdvisoryLocks` de `src/test/db/write-gate.ts` só vê espera em lock consultivo.
- **Ajustes pedidos antes da `/ship-ticket 25`:**
  - o teste da conta que ganha perfil durante a limpeza só faz o commit depois de ver a limpeza esperando num lock de linha. Sem isso, a mutação do `DELETE` único pode não ficar vermelha;
  - um `role` nulo conta como "sem papel de equipe", e o teste tem uma conta assim;
  - a lição do lock pela FK vai numa `PROPOSTA:` para a `data-layer`, na R0.9d.
- **Pendentes do usuário:** o 200 do instrutor na página do convite (achado 24 do #24).

### 01/12/2026 · Sessão acompanhada · Decisão do achado 24 do #24

- **Decisão do usuário:** o instrutor recebe HTTP 200 na página do convite, com a recusa na página e sem o formulário. É a extensão da decisão de 29/11 sobre o 404 (issuecomment-7247834365 do #19) ao 403 de página, como a sessão acompanhada recomendou. A A4.6 não muda: a ação do convite responde "proibido", e o registro de segurança grava 403.
- **Motivo:** o mecanismo é o mesmo do 404. A documentação do Next 16.4 (referência do `loading`, "Status codes", pesquisada em 29/11) diz que o status fica fixo quando o streaming começa, e com Cache Components o shell começa com 200. Um 403 de verdade só sairia do Proxy, e a ADR-0008 não deixa a borda ler o papel.
- **Onde entra:**
  - a R0.9d leva a ressalva aos requisitos, à `next-architecture` e à nota da #3, e comenta a decisão no #24. A linha da R0.9d no mapa ganhou o item;
  - em "Levar à spec B e à R1", o item do "não encontrado" passou a citar também o 403.
- **Harness:** a `next-architecture` do template estende ao "proibido" a regra do status fixo depois do streaming, junto do teste que confere o 200 e a recusa. A R0.9d copia esse texto.
- **Pendentes do usuário:** nenhum.

### 01/12/2026 · Sessão 34 · F6 + F7 · R0 (spec A) · ticket #25, PR #55

- **Portão anterior:** o usuário fez o merge do PR #54 (`b9dd988`, 01/12), conferido pela sessão (`gh pr view 54` → MERGED).
- **Resumo:** o #25, último ticket da spec A, saiu no PR #55, com `a79b0e6` (feat) e `d0f1ece` (fix da revisão), os dois em Opus, 16 arquivos, +651/−4. São três funções idempotentes para o job diário da spec B, que nada chama ainda, e cada uma devolve quantas linhas apagou:
  - A2.14, `deleteUsersWithoutHolderProfile`: numa transação, um `SELECT … FOR UPDATE` trava as Contas candidatas, um `DELETE` na instrução seguinte confere as condições de novo, e os links de redefinição pendentes dessas Contas saem da `verification` (ASSUMPTION 1). O papel nulo conta como "sem papel de equipe";
  - A2.21, `deleteExpiredRateLimitRows`: o corte é a maior janela da lista com que a Better Auth 1.7.15 poda os próprios contadores, hoje 60 s;
  - A5.7, `purgeSecurityEvents`: um `DELETE` só, com o corte de 6 meses calculado no Postgres. O arquivo entrou nas isenções da A5.6 em `eslint.base.mjs`.

  O `src/test/db/write-gate.ts` ganhou o `waitingOnRowLocks`. Os reviews deram 14 findings: 2 fix, 6 accept e 6 reject, sem bug de correção. Os dois fixes foram o nome contra o `GLOSSARY.md` (achado 6) e o prefixo `reset-password:` escrito em dois lugares (achado 10).
- **Portão:** o merge do PR #55 está pendente e é do usuário. O PR tem `Closes #25` e `Closes #3`, porque a `/ship-ticket` fecha a spec junto com o último ticket aberto (`templates/project/.claude/skills/ship-ticket/SKILL.md:77`). A sessão acompanhada recomenda o merge.
- **Conferência (Definition of Done):**
  - teste vermelho → verde no seam → ok, conferido no PR: 8 vermelhos naturais e 8 por mutação plantada e desfeita, nenhum teste-guarda. O teste da corrida da A2.14 ficou vermelho contra o `DELETE` único em 3 execuções seguidas, e verde 3 vezes com o código restaurado;
  - `format:check`, `lint` (sem a `.next` e o `next-env.d.ts`), `typecheck` e `test` com `CI=true` → ok (695 testes), no `d0f1ece`. O `build` e o `test:e2e` não rodaram no local e não se aplicam: o ticket não tem tela, e o job `ci` roda os dois (`.github/workflows/ci.yml:52` e `:62` do projeto);
  - commit `feat(#25)` → ok (`a79b0e6`), mais o `fix(#25)`. A mensagem do `a79b0e6` traz o nome antigo da função, e o PR registra isso;
  - `ASSUMPTION:` no ticket → ok, conferido: 3 itens em 2 comentários (issuecomment-7326108466, com o 1 e o 2; issuecomment-7326740392, com o 3), mais 2 `PROPOSTA:` (issuecomment-7326109047, para a `data-layer`, e issuecomment-7326740849, para a `auth-identity`) e nenhum `NEEDS-DECISION:`;
  - todo finding com veredito → ok, conferido: as 14 linhas da tabela do PR têm veredito (2/6/6);
  - PR com `Closes #25` e CI verde → ok, conferido: os 4 checks com SUCCESS no `d0f1ece`, e o PR está CLEAN;
  - linha `Métricas:` → ok, conferida no #25 (issuecomment-7327402890): `modelo=opus · findings=2/6/6 · assumptions=3 · ci-vermelho=0`;
  - escalada → não se aplica: Opus pelo label;
  - os três ajustes da revisão do plano → ok pelo PR: o helper de espera em lock de linha, o papel nulo com teste próprio e a `PROPOSTA:` do lock para a `data-layer`.
- **Decisões da sessão a conferir:**
  - ASSUMPTION 1, a limpeza da A2.14 apaga os links de redefinição pendentes das Contas apagadas → aceita: estava no plano revisado, e sem ela a linha ficaria órfã até vencer;
  - ASSUMPTION 2, a maior janela sem o filtro de janelas inválidas da Better Auth → aceita: os tipos exigem número, e as janelas internas de 10 s e 60 s estão sempre na lista. Só um `NaN` escrito à mão mudaria o corte (achado 4, reject);
  - ASSUMPTION 3, a função nomeada pelo usuário (`deleteUsersWithoutHolderProfile`) → aceita: no código, *account* é a identidade de login, e a Conta é o usuário (`GLOSSARY.md`). Veio do achado 6;
  - fechar a #3 no PR #55 → aceita: é a regra da `/ship-ticket`. A R0.9d ainda edita a nota da #3 e comenta nos tickets, o que vale em issue fechada. O `retro-evidence.mjs` usa o `closedAt` da spec só no cabeçalho da janela, e as transcrições entram até a data da geração (`scripts/retro-evidence.mjs:233-235`), então a R0.9d entra na evidência da retro;
  - accept 7, as três funções sem o portão de sessão → aceita, com a condição que foi para "Levar à spec B e à R1": só o job autenticado as chama. A regra entra na `auth-identity` pela PROPOSTA issuecomment-7326740849, na R0.9d;
  - accept 2 (mais de 65 mil ids no `inArray`) e accept 5 (um pedido de redefinição que cruza a limpeza deixa um link que não abre Conta nenhuma e vence em 30 min) → aceitos: casos remotos, e o heartbeat do job da spec B mostra a falha do primeiro;
  - accept 3, 9 e 11 e os rejects 1, 4, 8 e 12 a 14 → aceitos: escolhas do plano e julgamento de código. Os rejects 12 a 14 viraram o A80.
- **Verificações:** U12 → confirmado em parte, com o trecho no PR, conferido pela sessão acompanhada no pacote instalado. A Better Auth 1.7.15 apaga, num `deleteMany`, todas as linhas mais velhas que a maior janela, mas só quando uma requisição renova um contador vencido, em segundo plano e com a falha só no log. Sem esse tráfego, nada é apagado, e a limpeza da A2.21 é a garantia. O relatório diz "quando uma requisição renova o próprio contador vencido": o gatilho é o contador da requisição, mas a poda alcança a tabela inteira. A linha sai da skill na R0.9d. Com ela e o U6, os 12 itens "Unverified" estão resolvidos, e a seção da `auth-identity` sai inteira (a `data-layer` não tem mais a seção). Nenhuma verificação da seção 10.4.
- **Sinais:**
  - escaladas: nenhuma. Seguem 6 na spec A;
  - nenhum bug de correção nos 14 findings;
  - `ASSUMPTION:`: 3, na camada de dados do `auth`, sem acúmulo;
  - U12 resolvido (ver "Verificações");
  - A54, 2ª ocorrência: o limite de 5 h parou o implementer, com a janela nova na abertura. A retomada pelo `SendMessage` funcionou de novo;
  - A79 novo: o nome do plano contra o `GLOSSARY.md`, que a revisão do plano nesta sessão acompanhada também não pegou;
  - A80 novo: a revisão de spec aponta como falta o que só o plano ou o corpo do PR registram;
  - A72, 3ª ocorrência; A69, mais uma vez o CodeQL como `skipping`; A68, 4ª ocorrência, agora na sessão acompanhada (4984 chamadas restantes);
  - A67, A74 e A76: os contornos do prompt funcionaram (vermelho em todo teste, testes em primeiro plano com 600000 ms e lint sem a `.next`);
  - A14: 2 `PROPOSTA:` do #25 para a R0.9d;
  - para a `testing-stack`: o `waitingOnRowLocks` lê o `pg_locks` (entrou em "Levar à retro da spec A");
  - acumulado na spec A, com o #25: 22 tickets, 419 findings (159 fix, 198 accept, 62 reject), 168 `ASSUMPTION:`, 6 escaladas (mais uma devida no #5) e 4 CI vermelhos, sem contar o instável. A coluna da R0-A em "Métricas por spec" se preenche no F8.
- **Cota (S34):** 5 h: janela nova na abertura → 100% na primeira chamada do implementer; depois da virada, não medido → 37% · semana: 79% (fim da S33) → 87%, 8 pontos, incluindo a conferência da S33, a revisão do plano e a decisão do achado 24 nesta sessão acompanhada. Ficou dentro dos 8 a 10 estimados. Restam 13 pontos até sexta, 04/12, às 12:59. As sincronias `docs/` em Sonnet custaram 2 pontos cada (S23, S26 e S30); a R0.9d tem mais itens, e a estimativa é de 3 a 4. A retro de uma spec ainda não tem medida nesta jornada.
- **Harness:** nenhuma mudança no template. O A79 e o A80 ficam para a retro.
- **Próximo:** a S35, R0.9d em Sonnet, depois do merge do PR #55. Depois, a retro da spec A (R0.r).
- **Pendentes do usuário:** o merge do PR #55; a retro da spec A antes ou depois da virada de 04/12.

### 02/12/2026 · Sessão 35 · R0.9d Sincronia das skills e dos requisitos · R0 (spec A) · PR #56

- **Portão anterior:** o usuário fez o merge do PR #55 (`8e154c6`, 02/12, 00:56 UTC). O merge fechou o #25 e a spec #3. A sessão parou no passo 1 enquanto o PR estava aberto e seguiu só depois do merge.
- **Resumo:** o PR #56 (`8cee2f2`, 10 arquivos, +87/−39), em Sonnet, traz para o projeto o que o #22 ao #25 deixaram:
  - `auth-identity`: os itens das 8 propostas, nas três páginas da skill. O U6 e o U12 viraram fatos no corpo da `CONFIG.md`, e a seção "Unverified" saiu inteira;
  - `data-layer`: o lock na linha mãe (#25) e a seção nova "Failures that carry values" (#24), com a ressalva de que o teste da escrita do convite não lê o `cause`;
  - `next-architecture` igual ao template `7e3b100`, que recebeu nesta sessão acompanhada os três itens do #23 e do #24 (A81);
  - `ship-ticket`, `implementer.md` e `ci.yml` com o typecheck antes do lint (A76) e a contagem de `ASSUMPTION:` (A77);
  - `relatorio-sessao` com uma decisão por item (A72) e o campo "Verificações do R0" citando a seção 10.4;
  - requisitos v2.7: a ressalva do 200 estendida ao "proibido" decidido pelo papel, e o resultado do U12, na seção 1.9 nova e em cada ocorrência.

  Na parada do passo 8, o usuário aprovou com quatro ajustes recomendados pela sessão acompanhada: a `next-architecture` copiada de novo do template, o campo "Verificações do R0", a citação do item 3 do issuecomment-7314105390 no comentário do #24 e os pontos 2 e 3 da sessão como estavam.
- **Portão:** o merge do PR #56 está pendente e é do usuário, antes da retro da spec A. A sessão acompanhada recomenda o merge.
- **Conferência (critério da R0.9d no mapa):**
  - itens das propostas → ok: tabela no PR, uma linha por item, com o destino; os três da `next-architecture` foram pelo template;
  - "Unverified" → ok: o `grep` nas duas skills não acha nada;
  - `next-architecture` → ok, conferido: igual ao template `7e3b100` na branch do PR;
  - `ship-ticket`, `implementer.md` e `ci.yml` → ok pelo diff com o template: só as linhas próprias do projeto;
  - requisitos v2.7 → ok, conferido o diff do `423ffe0`: o "proibido" está no cabeçalho, na seção 1.8 (ponteiros), na 1.9 nova, na tabela e no parágrafo da seção 4 e na autorização da seção 9; o U12, na 1.8, na 1.9 e no parágrafo do IP do cliente;
  - `relatorio-sessao` → ok, conferido o molde na branch;
  - `format:check` → ok, e confere só o `ci.yml`, como o prompt avisou (A33 da S30);
  - nota da #3 e comentários → ok, conferidos: a nota "Instrutor no convite" com o 200; a decisão no #24 (issuecomment-7331890008), com a citação corrigida; as respostas no #22 (issuecomment-7331890358), no #23 (issuecomment-7331890724), no #24 (issuecomment-7331891129) e no #25 (issuecomment-7331891576);
  - CI verde → ok, conferido: os 4 checks com SUCCESS no `8cee2f2`, e o PR está CLEAN.
- **Decisões da sessão a conferir:**
  - a ressalva do teste da escrita do convite, sem afirmar que ele lê o `cause` → aceita: a skill diz o que o teste prova;
  - o ponteiro na linha 136 dos requisitos, com a extensão na seção 1.9 → aceita: segue o padrão de uma seção por versão;
  - as outras são decisões do usuário, no prompt ou na parada.
- **Verificações:** o U6 e o U12 saíram das skills. Os 12 itens "Unverified" estão resolvidos, e a saída do R0 "seções Unverified apagadas das duas skills" se cumpre com o merge. Nenhuma verificação da seção 10.4.
- **Sinais:**
  - A81 novo: o conflito entre os passos 3 e 5 do prompt, que é falha da sessão acompanhada (A33 de novo);
  - A82 novo: um `sed` no corpo do PR e um encadeamento que seguiu depois de uma falha;
  - A68, 5ª ocorrência;
  - a conferência do passo 1, separada das ações, funcionou: a sessão parou com o PR #55 aberto (lição da S30);
  - nenhum review, finding ou escalada: PR de documentação. O acumulado da spec A não muda.
- **Cota (S35):** 5 h: não medido → 61% · semana: 87% (fim da S34) → 91%, 4 pontos, incluindo a conferência da S34, o prompt da R0.9d e o template `7e3b100` nesta sessão acompanhada. Ficou dentro dos 3 a 4 estimados. Restam 9 pontos até sexta, 04/12, às 12:59. A evidência da retro (`retro-evidence.mjs`, gerada nesta sessão acompanhada para medir) tem 260 linhas e 36 KB, cerca de 9 mil tokens.
- **Harness:** `7e3b100` (a `next-architecture` com a página de erro por grupo de rotas, os segmentos da rota tirados da resposta crua e os campos achados pelo papel depois de uma navegação).
- **Próximo:** a S36, retro da spec A (R0.r) em Opus, depois do merge do PR #56. Antes ou depois da virada de 04/12 é decisão do usuário.
- **Pendentes do usuário:** o merge do PR #56; a retro antes ou depois da virada.

### 02/12/2026 · Sessão acompanhada · Lista inicial da retro da spec A

- **Pedido do usuário:** usar a sobra da semana (8%) antes da virada de 04/12 sem arriscar o limite. A retro fica para depois da virada, em duas sessões: a S36 levanta os candidatos e colhe as decisões, e a S37 aplica as do projeto numa branch `chore/retro-3`. As do harness ficam com a sessão acompanhada.
- **Feito:** `retro-spec-a-candidatos.md`, nesta pasta, junta os atritos abertos, os itens de "Levar à retro da spec A" e o que a evidência de 02/12 mostrou, por destino e gravidade, com os corrigidos numa lista à parte e as métricas pelas linhas `Métricas:`. A S36 parte dela e confere cada item na evidência.
- **Achados novos na evidência:**
  - E1: o `retro-evidence.mjs` lê mal a tabela de findings em 12 dos 21 tickets. Até a correção, a linha `Métricas:` é a fonte das contagens. A correção, com teste primeiro, vem antes da S36, depois da virada;
  - P2: em 4 tickets, o agente procurou o código da Better Auth por `require.resolve(better-auth/package.json)`, que o pacote não exporta.
- **Pendentes do usuário:** o merge do PR #56.

### 04/12/2026 · Sessão 36 · F8 Retro · R0 (spec A) · #3

- **Antes da sessão:** com a sobra da semana, a sessão acompanhada corrigiu o E1 (`0d86ae5`): o `retro-evidence.mjs` passou a ler os findings dos 12 PRs que saíam vazios ou parciais.
- **Resumo:** a S36, em Opus, conferiu na evidência as 41 linhas da lista inicial (`retro-spec-a-candidatos.md`) e colheu a decisão do usuário sobre cada uma. As decisões estão no comentário `RETRO:` da #3 (issuecomment-7413790588): 8 itens de projeto e 28 de harness aprovados.
  - A sessão achou a causa do E3 e do E4. Os "`gh issue view` recusados" eram erros de `jq` e de flags, que viraram o N1 (A83). Os "`Edit` com access_denied" eram `old_string` não encontrado, e foram descartados. Os 4 bloqueios do verify-gate foram ruído de duas rodadas no mesmo banco de teste (A74; a trava ficou adiada como A84).
  - O D1 (bloqueio por conta) teve pesquisa (OWASP Authentication Cheat Sheet, ASVS 5.0.0 6.3.8, NIST SP 800-63B-4 3.2.2) e foi para "Levar à spec B e à R1".
  - O custo por papel, medido pela sessão nos metadados dos subagentes: implementer 36,9%, sessão principal 21,5%, fix 21,1%, `/code-review` 12,4%, Standards 4,0% e Spec 4,0%.
- **Portão:** não se aplica. Cada candidato foi decidido pelo usuário.
- **Conferência:** a pré-condição (merge do PR #56) → ok; a evidência regenerada, com a coluna "Findings" igual à linha `Métricas:` nos 21 tickets → ok; o `RETRO:` publicado, com o A21 do projeto levando a lista do `implementer`, como a sessão acompanhada pediu → ok, conferido; nenhum arquivo mudado → ok.
- **Decisões do usuário:**
  - o A20 rejeitado como proposto: o critério do `model:opus` fica, com o Sonnet e a escalada. Aprovado só o A27 (bug de correção é comportamento errado do produto), e a frase do playbook sobre escaladas passa a dizer que o critério muda quando um bug de correção escapa da revisão. A sessão acompanhada recomendou assim, porque a escalada pegou todos os bugs na spec A e o Sonnet com escalada custou de 4 a 7 pontos, contra 8 a 13 em Opus;
  - o D1 na spec B, antes do primeiro deploy de produção;
  - adiados o A62, o A84 (N2), o A30 + A31 e o P6 (vai à R0.s); rejeitado o A16;
  - o R1: apagar a memória do projeto "DB tests: foreground only", que repetia o gotcha do `CLAUDE.md`. Apagada pela sessão acompanhada em 04/12, com o índice.
- **Métricas da spec A:** preenchidas em "Métricas por spec".
- **Sinais:** A85 novo (o `retro-evidence.mjs` rotula os sinais pelo texto, não pela causa).
- **Cota (S36):** 5 h: não medido → 21% · semana: 91% (fim da S35) → 95%, incluindo a lista inicial, a correção do E1 e esta conferência. A semana vira hoje, 04/12, às 12:59.
- **Harness:** `0d86ae5` (E1). Os 28 itens aprovados vão em blocos, numa sessão acompanhada nova depois da virada:
  1. o ciclo da `/ship-ticket` e do `implementer.md`: A27, A46 + A75, A42 (nível `xhigh`), A45 (`PROPOSTA:`, com o `protect-paths` testado primeiro), A67, A74, A21, A80 + A28, A69, A56, A54, A55, A79, A73 e A70;
  2. os scripts: A83 (N1, a linha `Métricas:`), o quadro de custo por papel do A42, o script do A14 (identificadores das skills ausentes do código) e o A25 (`apply-template` parcial);
  3. o template: A1 + A32 + A65 (actions por SHA e relatório do Playwright, com pesquisa antes), A53 + A82 (dois gotchas), A7 e A3 + A2 (bootstrap);
  4. o playbook: A27 (a frase do G4), A12, A57 + L4, L12 + A23, A18, a regra das skills de projeto do A14, e o A4, o A6, o A8, o A11 e o A24.
- **Próximo:** a S37 aplica os itens de projeto do `RETRO:` numa branch `chore/retro-3`; a sessão acompanhada nova faz os blocos do harness; depois, uma sincronia `docs/` leva ao projeto o que os blocos mudarem no template.
- **Pendentes do usuário:** o P1 (auxiliar que captura o console) na S37 ou como critério da spec B.

### 04/12/2026 · Sessão acompanhada · Destino do P1

- **Decisão do usuário:** o P1 (auxiliar de teste que captura o console) vai para a spec B, junto do logger com lista fechada de chaves, como a sessão acompanhada recomendou. A S37 aplica só os itens 3 a 8 da seção "Projeto" do `RETRO:`.
- **Motivo:** é código de teste, que pede teste primeiro e os dois reviews, que a branch `chore/` não tem; mexe nas cerca de 40 suítes e pode dar falso positivo.
- **Próximo:** a S37 começa antes da virada de 12:59, em Sonnet, com a sobra da semana. Se o limite chegar, ela espera a virada e continua.
- **Pendentes do usuário:** nenhum.

### 04/12/2026 · Sessão 37 · F8 Retro, mudanças do projeto · R0 (spec A) · #3, PR #57

- **Resumo:** a S37, em Sonnet, aplicou na branch `chore/retro-3` os itens 3 a 8 da seção "Projeto" do `RETRO:` (`08fade1`, 12 arquivos, +271/−212). O PR #57 está aberto, com os 4 checks verdes.
  - A21: a `CONFIG.md` da `auth-identity` foi fatiada em seis arquivos por assunto (`CONFIG`, `PASSWORD-RESET`, `SIGN-IN`, `EMAIL-LINKS`, `HTTP-HANDLER`, `PRIVATE-AREA`), com a seção "Branches" do `SKILL.md` listando cada um;
  - A65: o E2E que falha passa a enviar a pasta `test-results/`, sem o relatório HTML e sem mudar o `playwright.config.ts`;
  - P4: o texto da trava de linha deixa de dizer "comes in R3", porque ela existe desde o #25;
  - os outros itens tocaram `data-layer`, `relatorio-sessao` e `implementer.md`.
- **Portão:** merge do PR #57, pendente (decisão do usuário).
- **Conferência:** a pré-condição (branch a partir do `main` com o #56) → ok; evidência com comando e saída (`format:check`, `git grep`, links entre os seis arquivos, diff linha a linha da `CONFIG.md`, `gh pr checks`) → ok; texto publicado na #3 igual ao aprovado → ok; reviews → não se aplica (branch `chore/`, como decidido); `ASSUMPTION:` → nenhuma; CI → ok, 4 de 4. Não vi o diff do PR: a conferência é do relatório, e o `gh` mostrou só estado e checks.
- **Pontos a decidir ou acompanhar:**
  - o `PROFILES.md` e a linha 72 do `STAFF.md` descrevem código da R3 e ficaram de fora dos quatro textos da P4. A sessão deixou a decisão ao usuário, e ela não está registrada;
  - o A65 do template (bloco 3 do harness) deve partir do que o projeto já fez (`test-results/` sem HTML) e da pesquisa prevista, em vez de repetir a escolha.
- **Sinais:** nenhum novo. O único atrito foi um `cd` para `node_modules` que mudou o diretório da sessão e foi desfeito na chamada seguinte.
- **Cota (S37):** 5 h: 33% (reseta às 14:50) · semana: 95% (fim da S36) → 96%. A semana vira hoje, 04/12, às 13:00.
- **Próximo:** o usuário revisa e faz o merge do PR #57. Depois, a sessão acompanhada nova faz os 4 blocos do harness, e uma sincronia `docs/` leva ao projeto o que os blocos mudarem no template. O D1 e o P1 entram na spec B.
- **Pendentes do usuário:** o merge do PR #57; o destino do `PROFILES.md` e do `STAFF.md` linha 72.

### 04/12/2026 · Sessão acompanhada · Bloco 1 da retro da spec A (harness)

- **Feito:** `9bf86b7`, com o trailer `Retro-Source`, CI verde. Itens: A27, A46 + A75, A42, A45, A67, A74, A21 (pré-carga por área), A80 + A28, A69, A56, A54, A55, A79, A73 e A70.
  - A45 com teste primeiro: a mensagem do `protect-paths` e a contagem do `retro-evidence.mjs` (coluna nova `PROPOSTA`) passaram a usar `PROPOSTA:`. A suíte foi de 108 verdes, com os 2 vermelhos antes, para 108 verdes;
  - `ship-ticket`: bug de correção definido, `/code-review` com `xhigh`, fontes de padrões, plano aprovado e o que o PR registra passados ao review do Matt, revisão única do diff do fix que cria módulo ou muda contrato, comando de cada tipo de teste do diff, suíte em primeiro plano, Docker, `SendMessage` depois do limite de 5 h, watch só com todos os jobs, fix do CI no modelo atual e fecho com o `/usage` e o `/relatorio-sessao`;
  - `implementer`: pré-carrega só `tdd` e `next-architecture`; `react-state` e `seo` por área; vermelho por mutação; `PROPOSTA:`; suíte em primeiro plano;
  - playbook: a frase das escaladas, o `PROPOSTA:`; o A79 foi para o formato de abertura deste prompt.
- **Não verificado:** a chamada da revisão do fix, `code-review` com `xhigh <sha antes do fix>`, parte do princípio de que a skill aceita um ponto de partida; se não aceitar, o primeiro ticket que a usar mostra, e o texto muda.
- **Efeito no projeto:** o `implementer.md` do projeto tem lista própria de skills e não recebe esta mudança até a sincronia `docs/`.
- **Próximo:** bloco 2 (scripts: N1, quadro de custo por papel, script do A14, A25), depois os blocos 3 e 4 e a sincronia `docs/`. O PR #57 segue aberto.
- **Pendentes do usuário:** o merge do PR #57; o destino do `PROFILES.md` e do `STAFF.md` linha 72 (recomendei deixar).

### 04/12/2026 · Sessão acompanhada · Bloco 2 da retro da spec A (harness, scripts)

- **Feito:** `802e6f4`, com o trailer `Retro-Source`, CI verde, 126 testes (eram 108), teste primeiro em cada item.
  - **N1 (A83):** `.claude/scripts/ticket-state.mjs` no template imprime o preflight e a linha `Métricas:` por regras fixas, e os passos 2 e 10 da `/ship-ticket` o chamam, no lugar do `jq` à mão. O `parseFindings` foi para `.claude/scripts/findings.mjs`, que o `retro-evidence.mjs` reusa. O settings do template ganhou `Bash(node .claude/scripts/*)`;
  - **A42:** o `retro-evidence.mjs` imprime "Custo por papel" (sessão principal, implementer, fix, revisores embutidos, Standards e Spec), pelos metadados dos subagentes. Nos dados reais do projeto, implementer 34%, principal 28%, fix 19%, revisores embutidos 11%, Spec 4% e Standards 4%, perto da medição da S36. Os pesos por modelo são premissa (`MODEL_WEIGHT`): serve para comparar papéis, não é fatura;
  - **A14:** `scripts/skill-identifiers.mjs` lista identificadores e caminhos que as skills do projeto citam e o código não tem, sem ler blocos de código nem seções "Unverified". No projeto, 31 citações, quase todas opções da biblioteca ou itens da R3: a lista é de candidatos, não de erros;
  - **A25:** `apply-template --only <caminho>` copia só o que for indicado; sem `gitignore.append` na lista, não mexe no `.gitignore`. Rodada pelo usuário, por causa do classificador do modo auto.
- **Conferência do N1 contra os 21 tickets da spec A:** findings e modelo batem nos 21; `assumptions` em 18; `ci-vermelho` em 20; os 4 campos juntos, em 17 tickets. As 3 diferenças de `assumptions` (#19, #23 e #24) vêm de comentários cujo item numerado é passo de uma decisão só, e não decisão separada; a contagem à mão tinha julgamento ali. Para a regra ficar estável, o `implementer.md` agora numera só decisões separadas. A diferença de `ci-vermelho` (#10): o vermelho não aparece como run de workflow; o script aceita `--ci-red <n>` para isso.
- **Regra de contagem mudou:** uma `ASSUMPTION (substitui ...)` não soma item (reafirma o que já existia), e um comentário sem itens numerados conta uma linha `ASSUMPTION:` por item. Isso muda o texto antigo da `/ship-ticket`, que dizia "comentário sem itens numerados é um"; as linhas `Métricas:` do projeto não mudam.
- **Efeito no projeto:** o projeto não tem `.claude/scripts/` nem o `settings.json` novo; a sincronia `docs/` leva ambos, e a cópia é passo do usuário (`apply-template --only .claude/scripts --force`). O `settings.json` e a `ship-ticket` do projeto podem ter diferenças locais: a sessão confere o diff antes de sobrescrever.
- **Próximo:** bloco 3 (template: A1 + A32 + A65, com pesquisa antes; A53 + A82; A7; A3 + A2) e bloco 4 (playbook), depois a sincronia `docs/`.
- **Pendentes do usuário:** o merge do PR #57; o destino do `PROFILES.md` e do `STAFF.md` linha 72 (recomendei deixar).

### 04/12/2026 · Sessão acompanhada · Bloco 3 da retro da spec A (harness, template)

- **Feito:** `2154e75`, com o trailer `Retro-Source`, CI verde, 132 testes (eram 126), teste primeiro: o `ci.yml` (todas as actions por SHA com a tag em comentário, e `test-results/` enviado quando o E2E falha), os dois gotchas do `CLAUDE.md` do template (A53 + A82), as duas skills do claude.ai desligadas (A7), e o bootstrap (A3 + A2: `vitest.config.mts`, `playwright.config.ts`, um teste de fumaça de cada tipo, as linhas do Playwright no `gitignore.append`, e a seção "Bootstrap de um projeto novo" no playbook, com o reinício da sessão). O `apply-template` passou a titular o bloco que acrescenta ao `.gitignore` como "Added by the harness template".
- **Pesquisa (A1 + A32 + A65):**
  - os 4 SHAs foram resolvidos pela API do GitHub nos repositórios das próprias actions e batem com os que a S37 pôs no projeto: `actions/checkout` v7, `pnpm/action-setup` v6, `actions/setup-node` v7 e `actions/upload-artifact` v7 (as versões mais novas são v7.0.1, v6.1.1, v7.2.0 e v7.0.2, dentro das mesmas majors);
  - a documentação do GitHub, em [Secure use reference](https://docs.github.com/en/actions/reference/security/secure-use), diz que fixar pelo SHA completo é hoje a única forma de usar uma action como release imutável, e que o SHA deve vir do repositório da action, não de um fork. Ela cita ainda os lockfiles de workflow (`gh actions-lock`) como opção mais forte, e o [roadmap de segurança de 2026](https://github.blog/news-insights/product-news/whats-coming-to-our-github-actions-2026-security-roadmap/) aponta para releases imutáveis; não achei confirmação de que estejam disponíveis, então ficam como alternativa a reavaliar na spec B;
  - o [README do `upload-artifact`](https://raw.githubusercontent.com/actions/upload-artifact/main/README.md) confirma `if-no-files-found` (`warn` por padrão) e `retention-days` de 1 a 90. Não achei fonte sobre o envio só na falha do Playwright: a condição `!cancelled() && steps.e2e.outcome == 'failure'` é a que a S37 já usa e que passou no CI do projeto (PR #57).
- **Não verificado:** os testes de fumaça do template dependem do `<h1>` da página inicial do create-next-app; foram copiados do que passou na S0b do projeto, mas não os rodei num esqueleto novo. O Dependabot para as actions fixadas por SHA segue com a spec B, como o A1 já dizia.
- **Efeito no projeto:** o projeto já tem o `ci.yml` com SHA e o envio de `test-results/` (S37) e os arquivos de teste. Faltam no projeto os dois gotchas e o desligamento das skills no `settings.json` (hoje no `settings.local.json`): vão na sincronia `docs/`.
- **Próximo:** bloco 4 (playbook: A27 já foi no bloco 1; A12, A57 + L4, L12 + A23, A18, a regra das skills de projeto do A14, e o A4, A6, A8, A11 e A24), depois a sincronia `docs/`.
- **Pendentes do usuário:** o merge do PR #57; o destino do `PROFILES.md` e do `STAFF.md` linha 72 (recomendei deixar).

### 04/12/2026 · Sessão acompanhada · Bloco 4 da retro da spec A (harness, playbook) e fecho dos 28 itens

- **Feito:** `188a668`, com o trailer `Retro-Source`, CI verde, 132 testes. Playbook: os plugins conferidos pela lista de skills onde não há `/plugin` (A4), os quatro labels de triagem (A6), o label da `to-spec` que fica para o G2 (A11), a seção "Sincronia `docs/`" com a receita de branch, a tabela item a item, as respostas nos tickets, o `apply-template --only` rodado pelo usuário e o `skill-identifiers.mjs` (A12), a regra das skills de projeto (A14: módulo ou função, nunca arquivo; trecho de código com o teste ou "não verificado"), as duas perguntas e a categoria de capacidade e cotas no prompt F3 (A57 + L4, A18) e os avisos do F5 (L12 + A23). Template: a regra de caminho e código nas issues vale para a implementação (A24), e o `RBAC.md` aponta para "a decisão do projeto" (A8).
- **Os 28 itens do `RETRO:`:** os 27 de harness estão aplicados nos blocos 1 a 4 (`9bf86b7`, `802e6f4`, `2154e75`, `188a668`), e o 28 (E1) foi registrado desde `0d86ae5`. Não conferi o conteúdo de cada item contra o texto do `RETRO:` linha por linha depois de aplicar; a lista dos blocos na entrada da S36 e o mapa dos commits são a referência.
- **Falta no projeto (sincronia `docs/`):** `.claude/scripts/` e o `settings.json` com a permissão `node .claude/scripts/*` e as skills desligadas; `ship-ticket.md` e `implementer.md` com os blocos 1 e 2 (o `implementer.md` tem lista própria de skills: conferir o diff); dois gotchas e a regra das issues no `CLAUDE.md`; `RBAC.md`; o `skill-identifiers.mjs` rodado contra as skills. Passos de hook e de `.claude/` pelo usuário (`apply-template --only`).
- **Próximo:** o merge do PR #57, depois a sessão `docs/` no projeto (prompt de abertura escrito pela sessão acompanhada), e a spec B (D1 e P1 junto do logger).
- **Pendentes do usuário:** o merge do PR #57; o destino do `PROFILES.md` e do `STAFF.md` linha 72 (recomendei deixar).

### 04/12/2026 · Sessão 38 · F8 Retro, sincronia `docs/` · R0 (spec A) · #3, PR #58

- **Resumo:** a S38, em Sonnet, levou ao projeto os 4 blocos de harness da retro da spec A, num PR `docs/` (PR #58, mergeado em 04/12 às 17:23 UTC). Três commits: `4cfaa3b` (hooks, scripts, `settings.json`, `ship-ticket` e `RBAC.md`, por `apply-template --only`, rodado pelo usuário), `7ee3b57` (mescla à mão do `implementer.md` e do `CLAUDE.md`) e `29d7aed` (as regras de catálogo da `data-layer` para "Unverified"). O PR #57 já estava mergeado. A resposta aos itens saiu na #3 (issuecomment-7418854141), com a linha dos 3 hooks que a sessão acompanhada pediu.
- **Portão:** merge do PR #58, feito pelo usuário; os 4 checks verdes. Com ele, a retro da spec A fecha para o projeto.
- **Conferência:** a branch a partir do `main` com o #57 → ok; só os arquivos esperados no diff depois do `--force` (3 hooks, `settings.json`, `RBAC.md`, `ship-ticket`, mais `.claude/scripts/`) → ok; `node --check` nos hooks e nos scripts → ok; `ticket-state.mjs metrics 25 --pr 55` → `modelo=opus · findings=2/6/6 · assumptions=3 · ci-vermelho=0`, como esperado → ok; `format:check` → ok; findings e `ASSUMPTION:` → não se aplica; reviews → não se aplica (`docs/`); comentário da #3 conferido pelo `gh` → ok.
- **Decisões do usuário:** a lista de pré-carga do `implementer` (só `tdd` e `next-architecture` pré-carregadas; `data-layer`, `auth-identity`, `react-state` e `seo` por área no passo 1), o push e a abertura do PR, e o texto do comentário da #3. As 31 citações das skills: 6 foram para "Unverified", 3 corrigidas na `data-layer` e 22 deixadas com o motivo (opção da biblioteca ou item da R3).
- **Sinais:**
  - A86: o primeiro `apply-template --only ... --force` não gravou nada e a árvore ficou limpa; o usuário rodou de novo e funcionou. Causa não identificada, 1 ocorrência. O prompt pedia dois comandos (com e sem `--dry-run`) e trazia só o segundo escrito, o que pode ter confundido; se repetir, o prompt traz os dois comandos escritos;
  - A87: o `cd` do Bash persiste entre chamadas e mudou o diretório de trabalho; 2ª ocorrência (a S37 também). Pela regra do `CLAUDE.md` ("só o que o Claude errou duas vezes"), é candidato a gotcha de uma linha no template: caminhos absolutos, sem `cd` solto;
  - A88: o `skill-identifiers.mjs` só deixa de listar uma citação que fica dentro de uma seção com "Unverified" no título; "marcada como não verificada" não baixava a contagem até o texto ir para dentro da seção. O playbook já diz "seção Unverified", mas o prompt dizia só "não verificada". Corrigir o prompt, e não o script;
  - a sessão acompanhada achou na tabela do PR uma linha que afirmava mais que o diff (os hooks `protect-paths` e `verify-gate`, que só mudavam em comentário); a S38 a corrigiu por `gh pr edit` antes do merge.
- **Cota (S38):** 5 h: 53% (reinicia às 14:50) · semana: 3% (a semana virou em 04/12 às 13:00; a S37 fechou em 96%). A virada trouxe a folga de uma semana inteira.
- **Harness:** nenhuma mudança nesta entrada. A87 e A88 ficam como candidatos para a retro da spec B.
- **Próximo:** R0.B, a spec B (F2 + F3): operação e cadeia de suprimentos, a partir da seção "Vai para a spec B" da #3 e de "Levar à spec B e à R1" desta jornada, com o D1 e o P1 como critérios.
- **Pendentes do usuário:** nenhum. A B1 (contas nos provedores) é só do usuário e corre em paralelo.

### 04/12/2026 · Sessão 39 · F2 Spec · R0 (spec B) · #59

- **Resumo:** a S39, em Opus, escreveu e publicou a spec B (R0 · operação e cadeia de suprimentos) como a #59, filha da #3: 7 histórias (B1 a B7), 72 critérios com seam, comando e executor, 39 fontes datadas de 04/12/2026 e "Perguntas em aberto: Nenhuma". A B7 é nova: configuração validada e login antes da produção (D1, URL base e segredo do Better Auth, TLS do banco e variáveis dos scripts). Nenhum commit no projeto (`main` em `8bfa3b9`).
- **Portão:** o F2 não tem portão próprio. O G2 fica para depois do F3 (S40).
- **Conferência (pela sessão acompanhada, com o `gh`):**
  - labels `type:spec` e `needs-triage`, sem `ready-for-agent` → ok;
  - "Perguntas em aberto: Nenhuma" → ok;
  - critérios em Dado / Quando / Então: 74 "Dado" e 77 "Então" no corpo, compatível com os 72 critérios → ok (pela contagem, sem ler critério por critério);
  - cada linha de "Itens movidos da spec A" e do "Escopo aprovado da spec B" da #3 tem destino na "Rastreabilidade" da #59, inclusive a imagem Docker (B3.10) e as V1 a V8 → ok;
  - cada item de "Levar à spec B e à R1" desta jornada tem destino: os da spec B numa história ou em "Fora de escopo" com o motivo (o backup incremental virou gatilho na 9.13), e os da R1 em "Fora de escopo" → ok;
  - os desvios dos requisitos, da spec A, da skill `auth-identity` e do glossário estão em "Desvios dos requisitos", para um PR `docs/` depois do G2 e antes do F5, como na spec A → ok;
  - o corpo tem 84.917 caracteres (a spec A tem 93.512) → ok;
  - findings, `ASSUMPTION:`, reviews e CI → não se aplicam (spec, sem código).
  - Não li o corpo inteiro: a crítica de conteúdo é o F3.
- **Decisões do usuário (na S39, registradas na #59):** a B7 nova; a regra de rate limit do firewall no login como critério da B3 (B3.9, B3.11), conferida na B1; o job diário pela rota, o Vercel Cron e o `Bearer CRON_SECRET` que os requisitos já fixam (B4.11); o Dependabot no lugar do Renovate, com o formato do lockfile e o grafo de dependências conferidos (B6.3 a B6.5); o `pnpm audit` com corte `high` contando as dependências de desenvolvimento, e as atualizações maiores e as do Better Auth passando por uma sessão do agente antes da revisão do usuário (B6.7, B6.10); sem backup incremental agora, com gatilho de 2,5 GB de egress estimado dos dumps no ciclo (B5.5); só o job diário grava em `job_runs`, a idade do backup fica com o heartbeat e o papel só de leitura passa a ler `job_runs` (B4.12, B5.8); J14 e J15 propostos (B7.8, B1.11); o ensaio de restauração no backup do staging, um par de chaves `age` por ambiente, o agente só com requisições HTTP na produção, o health check com o ambiente e o commit, os fluxos sintéticos completos na R2 e o firewall em 20 requisições por 60 s, provisório. Os alertas abertos do Dependabot ficam fora da spec e de qualquer issue pública, num PR de manutenção do usuário.
- **Verificações da 10.4:** V1, V2, V4 e V5 conferidas só na documentação; o uso da Vercel numa conta Hobby pessoal (V4) segue não verificado. As conferências reais ficam com a B1, a B3 e a B5.
- **Sinais:**
  - A89: o `gh issue create` recusa corpo acima de 65.536 caracteres ("Body is too long"), mas o `gh issue edit --body-file` aceitou os 84.917 e o corpo publicado ficou idêntico ao rascunho. A sessão criou a issue com um corpo enxuto e a editou logo depois. Nada no harness prevê o limite. A spec A também passou do limite, mas cresceu por edições;
  - A90: a `to-spec` do Matt manda aplicar `ready-for-agent` ao publicar. O playbook (F2) e o `CLAUDE.md` do template já dizem o contrário, e a sessão seguiu o harness. Conflito conhecido, sem mudança;
  - A91: o `docs/agents/issue-tracker.md` do projeto, gerado pelo setup das skills do Matt, manda usar heredoc em corpo longo, e o `CLAUDE.md` do template manda Write com `--body-file`. É a origem provável de parte do A19 (heredoc quebrado, 4 ocorrências na spec A).
- **Cota (S39):** 5 h: 28% · semana: 3% (fim da S38) → 7%, 4 pontos.
- **Harness:** nenhuma mudança. A89 a A91 entraram na tabela de atritos, com o A86 a A88 da S38, que só estavam na entrada.
- **Próximo:** S40, F3 da #59 (Opus), com a categoria "capacidade e cotas", o conflito do D1 com a NF-7 (B7.2) e o aviso de bloqueio contra a cota diária do Resend (NF-B3). Depois o G2, o PR `docs/` dos desvios (com a linha do heredoc no `issue-tracker.md`, A91) e o F5.
- **Pendentes do usuário:** o PR de manutenção dos alertas do Dependabot (recomendado antes do primeiro deploy de produção da B3); a B1, que corre em paralelo.

### 05/12/2026 · Sessão 40 · F3 Lacunas + G2 · R0 (spec B) · #59

- **Resumo:** a S40, em Opus, rodou a crítica da #59 com um subagente novo, somente leitura: 9 perguntas, que cobrem os dois pontos obrigatórios (D1 contra a NF-7, e o aviso de bloqueio contra a cota do Resend) e a categoria "capacidade e cotas". As 9 foram respondidas no formato do grilling, com a sessão acompanhada revisando cada resposta antes de o usuário colá-la. O corpo da #59 cresceu de 84.917 para 106.351 caracteres, foi publicado por `gh issue edit` sem recusa, e o publicado é idêntico ao arquivo. Nenhum commit no projeto (`main` em `8bfa3b9`).
- **Portão:** G2 aprovado pelo usuário; a #59 tem `type:spec` e `ready-for-agent`, conferido pelo `gh`.
- **Conferência:**
  - zero lacunas abertas: as 9 perguntas têm resposta registrada na spec, e "Perguntas em aberto: Nenhuma." → ok;
  - o diff inteiro (103 inserções e 36 remoções) lido pela sessão acompanhada antes da publicação; três ajustes pedidos e aplicados (os desvios da pausa do Hobby em 4 linhas do `requisitos.md`, a parada com `NEEDS-DECISION:` se o GitHub recusar a chave `queue`, e o plano de contingência do tamanho do corpo, que não foi preciso) → ok;
  - corpo publicado: 106.351 caracteres pela API, igual ao arquivo; comparação ignorando o `\n` final do `--jq` → ok;
  - labels depois do G2, pelo `gh` → ok;
  - findings, `ASSUMPTION:`, reviews e CI → não se aplicam (spec, sem código).
- **Decisões do usuário (todas na #59):** B7.2 com um hash descartado e o mesmo erro do Better Auth para e-mail sem conta, provado por contagem e não por ms; a CPU durante o bloqueio como limite aceito; a tentativa durante o bloqueio grava `sign_in_failed` com o motivo novo `sign_in_locked`, e o resíduo de tempo que sobra é limite aceito; um aviso por sequência de falhas, na contagem atômica 5; orçamento diário de avisos no banco (30 em produção e 10 no staging, provisórios); um evento do Sentry por dia UTC por código de 429 do Resend e para o orçamento atingido; staging e produção na mesma conta do Resend; aviso com a hora de Brasília da 5ª falha, enviado depois da resposta junto do incremento do orçamento; o termo "Bloqueio de login" no glossário, com o `account_locked` mantido; grupos de `concurrency` por banco (produção com `single`, staging com `queue: max`); só o dump da produção pinga o heartbeat do backup; checagem de divergência das migrations no staging e o workflow manual de recriá-lo; o volume das rotas dinâmicas públicas como limite aceito, com as notificações de uso da Vercel (B1.15) e o runbook de rajada; a prova do transbordo numa branch própria; Hobby ou Pro fica para a R5.
- **Sinais:**
  - a sessão do projeto corrigiu duas respostas prontas da sessão acompanhada: a Q1 levava nomes de código para o texto da spec, contra a regra do `CLAUDE.md` do projeto; e, na Q2, a sessão acompanhada tinha sugerido aceitar o resíduo porque "a diferença já existe na biblioteca", sem conferir o código. A conferência mostrou que o projeto já igualava a senha errada e o e-mail sem conta, e que o bloqueio era o único caminho mais rápido, uma enumeração pelo tempo. A decisão mudou para gravar `sign_in_failed` durante o bloqueio. Registrado como A94;
  - a pesquisa da Q8 achou que a Vercel pode pausar o time Hobby inteiro, sem volta automática, o que os requisitos descreviam como "recurso parado por até 30 dias". Foi para "Desvios" e para "Levar à R5" desta jornada;
  - A92 (o `--comments` sem TTY devolve vazio) e A93 (o `\n` do `--jq` na comparação) entraram na tabela de atritos. O A89 se confirmou: o `gh issue edit` aceitou 106.351 caracteres;
  - a crítica do F3 deu 9 perguntas, contra 12 da spec A, sem rodada de complemento: o A18 (capacidade e cotas no prompt F3) funcionou, porque 3 das 9 perguntas (Q3, Q4 e Q8) eram dessa categoria.
- **Cota (S40):** 5 h: 27% · semana: 7% (fim da S39) → 11%, 4 pontos, incluindo esta sessão acompanhada.
- **Harness:** nenhuma mudança de template. Na jornada: "Levar à R5", os atritos A92 a A94, a linha de cota e a métrica do F3 da R0-B.
- **Próximo:** S41, o PR `docs/` dos desvios da #59 (R0.Bd), com a linha do heredoc do `issue-tracker.md` (A91). Depois o F5 da spec B.
- **Pendentes do usuário:** o PR de manutenção dos alertas do Dependabot, antes do F5; a B1, em paralelo.

### 05/12/2026 · Sessão 41 · R0.Bd, desvios da spec B · R0 (spec B) · #59, PR #60

- **Resumo:** a S41, em Sonnet, levou as 25 linhas de "Desvios dos requisitos" da #59 aos documentos do projeto, mais 3 extras: a linha do heredoc no `issue-tracker.md` (A91), a definição da Suspensão (consequência do termo novo) e a lista de eventos da RNF-SEG-15 (o `account_locked`, que os requisitos nunca listaram desde a A5.1). Um commit (`bad939c`), 10 arquivos: requisitos v2.8 (seção 1.10, com o Status de cada linha), `GLOSSARY.md`, ADR-0008 e ADR-0009 com anotação datada, as skills `auth-identity` e `data-layer` com uma seção "Unverified: decided in #59, not in the code yet", `CLAUDE.md` com uma linha e `docs/agents/dependabot.md` com o procedimento da B6.10. Resposta item a item na #59 (issuecomment-7443374389), com o aviso para o F5.
- **Portão:** o merge do PR #60 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência:**
  - branch `docs/` a partir do `main` atualizado, fora da `/ship-ticket` → ok;
  - a tabela item a item revisada pela sessão acompanhada antes da edição, em duas rodadas (as perguntas 1 a 6 da sessão; depois o Status da 1.10 e o custo do gatilho) → ok;
  - só os arquivos da tabela no commit (10) → ok, conferido no projeto;
  - `format:check`, `lint` e `typecheck` com exit 0 → ok; `pnpm test` local não rodou (Docker desligado, erro do prompt), e o CI do PR rodou a suíte: `ci` em 6m57s, mais `Analyze (actions)`, `Analyze (javascript-typescript)` e `CodeQL`, todos verdes, `mergeStateStatus` CLEAN → ok, conferido pelo `gh`;
  - `skill-identifiers.mjs`: 22 citações, a mesma contagem deixada pela S38, nenhuma nas partes alteradas → ok;
  - comentário da #59 com as 25 linhas, os 3 extras e o aviso do `PROPOSTA:` para os tickets da B7 e da B4.12 → ok, lido pelo `gh`;
  - reviews → não se aplica (documentação); findings e `ASSUMPTION:` → nenhum.
- **Decisões do usuário:** sem ADR novo para o Dependabot e para a opção da Data API, com anotação datada; skills com ponteiro no bullet atual e a seção "Unverified" até o ticket entrar, com o ticket vencendo a skill; dois valores de Status na 1.10 ("a implementar" e "correção do documento"); a Suspensão definida pela ação, sem outro substantivo; a RNF-SEG-15 com os eventos do bloqueio de login e "recusa por rate limit (429)"; o procedimento da B6.10 em `docs/agents/`; seguir sem o `pnpm test` local, com o CI como evidência.
- **Sinais:**
  - A94 subiu para 5 ocorrências: três da S41, todas de prompts ou respostas da sessão acompanhada (o Status igual para todas as linhas, o banco local, a convenção do `CONFIG.md`). Nas duas sessões, a sessão do projeto pegou o erro antes do commit;
  - A95 novo: o passo do `skill-identifiers` não trazia a contagem de referência;
  - o push avisou de alertas abertos do Dependabot na branch padrão. Pela decisão da S39, ficam fora de issues públicas, no PR de manutenção do usuário.
- **Cota (S41):** 5 h: 17% · semana: 11% (fim da S40) → 13%, incluindo esta sessão acompanhada.
- **Harness:** nenhuma mudança de template. Na jornada: A94 atualizado e A95.
- **Próximo:** o merge do PR #60, depois a S42, F5 da spec B (Opus).
- **Pendentes do usuário:** o merge do PR #60; o PR de manutenção dos alertas do Dependabot, antes do primeiro ticket; a B1, em paralelo.

### 05/12/2026 · Sessão 42 · F5 Tickets + G4 · R0 (spec B) · #59, tickets #61 a #91

- **Resumo:** a S42, em Opus, quebrou a #59 em 31 tickets, publicados como sub-issues dela (#61 a #91) com 50 arestas `blocked-by` nativas: 28 `ready-for-agent` (10 com `model:opus`) e 3 `ready-for-human` (#61, contas; #78, projeto da Vercel, variáveis e secrets; #86, bootstrap do primeiro admin em produção). Nenhum commit no projeto (`main` em `d23b72e`, o merge do PR #60).
- **Portão:** G4 aprovado pelo usuário, com seis ajustes aplicados antes da publicação.
- **Conferência:**
  - granularidade e dependências aprovadas no G4 → ok;
  - `model:opus` nos tickets arriscados: bloqueio de login e URL base (#66 a #69), job diário (#73 a #75), migrations no staging, backup e pipeline de produção (#79, #80 e #84) → ok;
  - tickets autocontidos, com os critérios literais e os trechos da spec: o verificador da sessão deu um único dono a cada um dos 82 itens (74 critérios, 5 NF e 3 itens de Segurança), e o corpo da #62, lido pela sessão acompanhada, segue o formato → ok;
  - publicado igual à tabela aprovada: 31 sub-issues, 50 arestas e labels, conferidos pela sessão acompanhada com o `gh api graphql` → ok;
  - a ordem de publicação é a de execução → ok com ressalva: a #61, `ready-for-human`, é o ticket de menor número, e a `/ship-ticket` sem argumento a proporia (A96). Contorno: os prompts passam o número;
  - DoD, reviews, `ASSUMPTION:` e CI → não se aplicam (sem código).
- **Decisões (registradas nos corpos das issues):** o primeiro backup da produção termina com sucesso, sem ping, quando o schema `app` não existe (#80, citado na #84); a #61 fica só com as contas, e o projeto da Vercel, a região gru1, o deploy automático de produção desligado e a regra do firewall (B1.12) vão para a #78; o passo de recriar o staging sai dos tickets com migration, com um `PROPOSTA:` na #79 para as próximas specs; a B7.3 dividida em #67 e #68, e a B4.11 separada da B4.12 (#73 e #74); o auxiliar do console (#64) bloqueia a #66, a #67, a #68, a #73 e a #74; o bootstrap do primeiro admin vira a #86, do usuário; a ordem muda em relação às "Notas" da #59; os heartbeats do Better Stack nascem na #78, e a prova da lista (B4.10) fica na #87.
- **Sinais:**
  - A96 novo: a `/ship-ticket` propõe ticket `ready-for-human`;
  - A97 novo: 81 chamadas para publicar, pela regra "um comando por chamada". A janela de 5 h foi a 37%, contra 20% no F5 da spec A;
  - A98 novo: os verificadores do F5 ficaram na pasta temporária da sessão, como os do A14;
  - a `to-tickets` só abre pelo comando do usuário, como o prompt previa: sem mudança;
  - nenhum `ASSUMPTION:` nem `NEEDS-DECISION:`.
- **Cota (S42):** 5 h: 37% · semana: 13% (fim da S41) → 16%.
- **Harness:** nenhuma mudança de template. Na jornada: A96 a A98, a linha de cota e os tickets da R0-B nas métricas.
- **Próximo:** S43, F6 + F7 da #62 pela `/ship-ticket 62` (Sonnet), depois do PR de manutenção dos alertas do Dependabot. A #61 corre em paralelo, com o usuário.
- **Pendentes do usuário:** o PR de manutenção dos alertas do Dependabot, antes da #62; a #61.

### 05/12/2026 · Sessão 43 · F6 + F7 · R0 (spec B) · #62, PR #92

- **Resumo:** a S43, em Sonnet, entregou a #62 pela `/ship-ticket 62`: `.github/SECURITY.md`, `.github/dependabot.yml` e um teste de checagem dos arquivos do repositório (seam 7) que confere a configuração do Dependabot e o formato do lockfile em todos os documentos do `pnpm-lock.yaml`. Dois commits (`53977f5` feat, `c4a65c6` fix). O usuário ligou as atualizações de segurança no painel. Sem escalada.
- **Portão:** o merge do PR #92 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (DoD):**
  - teste vermelho → verde no seam → ok, pela seção "Vermelhos" do PR, com vermelho antes de cada fix;
  - `format:check`, `typecheck`, `lint` e `test` com comando e saída (709 testes, 39 arquivos) → ok;
  - commit `feat(#62)` → ok;
  - 5 `ASSUMPTION:` na #62 → ok (contagem do script, A100);
  - 14 findings com veredito (3 fix, 10 accept, 1 reject), nenhum bug de correção → ok;
  - PR com `Closes #62`, CI verde (`ci`, CodeQL e as duas análises), `mergeStateStatus` CLEAN → ok, conferido pelo `gh`;
  - linha `Métricas:` na #62 → ok, pelo relatório;
  - B6.1 conferida pelas APIs, e B6.3 com `automated-security-fixes` ligado → ok; B6.2 → falta: a prova só roda depois do merge, e o endpoint do critério não mostra a política (A99). O GraphQL `isSecurityPolicyEnabled` dava `false` antes do merge, como esperado;
  - B6.10 → ok: a regra já estava no `CLAUDE.md` e no `docs/agents/dependabot.md` (PR #60), citada no PR.
- **Decisões:** `better-auth` fora do grupo das menores e das de correção, para abrir PR próprio (B6.10), pelo orquestrador; política em português em `.github/SECURITY.md`; checagem do lockfile dentro do `pnpm test`; `yaml` como dependência de desenvolvimento.
- **Sinais:**
  - A99 novo: a prova da B6.2 aponta um endpoint sem a política;
  - A100 novo: a contagem de `ASSUMPTION:` do script de métricas;
  - A101 novo: o PR de manutenção não veio antes, e o Dependabot abriu o PR #93 ao ligar as atualizações de segurança. O #93 só muda o `pnpm-lock.yaml`, que o #92 também muda;
  - A20: um ticket em Sonnet sem bug de correção e sem escalada, num ticket de configuração.
- **Cota (S43):** 5 h: 12% · semana: 16% (fim da S42) → 18%.
- **Harness:** nenhuma mudança de template. Na jornada: A99 a A101 e a linha de cota.
- **Próximo:** o merge do #92; depois o #93, rebaseado pelo Dependabot e com CI verde, que já passa pela checagem do lockfile; depois a S44, #63 (o `pnpm audit` com corte `high` só passa depois do #93).
- **Pendentes do usuário:** o merge do #92 e o do #93; a #61.

### 06/12/2026 · Sessão 44 · F6 + F7 · R0 (spec B) · #63, PR #99

- **Resumo:** a S44 conferiu as pré-condições (o #92 e o #93 mergeados e nenhum alerta aberto do Dependabot), publicou na #62 a prova da B6.2 pelo GraphQL (`isSecurityPolicyEnabled` true) e entregou a #63 pela `/ship-ticket 63`: gitleaks e `pnpm audit --audit-level high` no job `ci`, e uma checagem dos workflows (`workflows.test.ts`). O usuário tornou o CodeQL obrigatório no ruleset `protect-main` pela regra "Require code scanning results". Cinco commits (`84d7a2d` feat e quatro fix). O PR #100, descartável, provou que o gitleaks falha com um segredo fictício e foi fechado sem merge.
- **Portão:** o merge do PR #99 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (DoD):**
  - teste vermelho → verde → ok, pela seção "Vermelho de cada critério" do PR. A B6.9, a SEG-3 e a SEG-4 passaram de primeira, e o implementer provou a checagem com mutações plantadas;
  - `format:check`, `typecheck`, `lint` e `test` com comando e saída (746 testes) → ok;
  - commit `feat(#63)` → ok;
  - 3 `ASSUMPTION:` na #63 → ok;
  - 24 findings com veredito (13 fix, 7 accept, 4 reject), 3 bugs de correção corrigidos: a checagem de `uses` que falhava aberta, o PR com mais de 30 commits sem varredura completa e um `#` que escondia a credencial de administrador e o bootstrap → ok;
  - PR com `Closes #63`, CI verde (`ci`, CodeQL e as duas análises), `mergeStateStatus` CLEAN → ok, conferido pelo `gh`; 1 CI vermelho no caminho (`results.sarif`);
  - linha `Métricas:` na #63 (`modelo=sonnet→opus · findings=13/7/4 · assumptions=3 · ci-vermelho=1`) → ok;
  - B6.6 a B6.8 provadas nos seams 8 e 9 → ok; B6.2 da #62 → ok.
- **Decisões:** CodeQL obrigatório pela regra de code scanning, sem o check obrigatório como alternativa (usuário); o limite do gitleaks-action no push de merge commit aceito, porque os commits do PR são varridos no evento do PR; guarda que reprova PR com mais de 30 commits; `/results.sarif` no `.prettierignore`; a contagem de alertas `moderate` do audit fora do texto público.
- **Sinais:**
  - escalada pelo review: a 1ª da spec B. O ticket é de configuração de CI e segurança, e o Sonnet deixou 3 bugs de correção que o review pegou (A20);
  - A102 novo: a revisão do diff do fix revisou o commit-base inteiro;
  - A103 novo: diferenças entre o CI e o ambiente local (o `results.sarif` e o `bash` do PATH);
  - verify-gate: 1 bloqueio útil (o teste que dependia do `bash` do PATH);
  - git-guardrails: bloqueou `git branch -D` da branch descartável, como previsto; o usuário apaga a `test/63-gitleaks-seam8` local;
  - `pnpm lint` passou de 120 s uma vez e foi para o segundo plano, com exit 0.
- **Cota (S44):** 5 h: 26% · semana: 18% (fim da S43) → 21%.
- **Harness:** nenhuma mudança de template. Na jornada: A102, A103 e a linha de cota.
- **Próximo:** o merge do #99; depois a S45, #64 (auxiliar do console), que desbloqueia a #66, a #67, a #68, a #73 e a #74.
- **Pendentes do usuário:** o merge do #99; apagar a branch local `test/63-gitleaks-seam8`; a #61.

### 06/12/2026 · Sessão acompanhada · PRs do Dependabot depois da #62

- **Resumo:** com a configuração da #62 no `main`, o Dependabot abriu em 06/12 o #94 (atualização de segurança, já mergeado), o #95 (grupo das menores e das de correção, 12 pacotes, entre eles o `next` 16.4.6 → 16.5.0), o #96 (`better-auth` 1.7.15 → 1.7.29), o #97 (`postgres` 3.4.9 → 4.2.0, maior) e o #98 (`typescript` 5.9.3 → 6.0.3, maior). A sessão acompanhada não os viu nas conferências da S43 e da S44, porque olhou só o #92, o #93 e o #99; o usuário perguntou por eles.
- **Conferência (pelo `gh`):**
  - #95: CI verde. O job `ci` do projeto roda o `pnpm test:e2e`, então a B6.10 se cumpre com a revisão do usuário e o CI verde;
  - #96: CI vermelho, 1 arquivo de 39: `admin-permissions.db.test.ts`, o teste que fixa as permissões do plugin admin na versão do Better Auth. A B6.10 já pedia uma sessão do agente para qualquer atualização do Better Auth;
  - #97 e #98: CI verde, mas são maiores, então passam por uma sessão do agente (B6.10);
  - os quatro foram abertos antes do merge do #99, então o CI deles não rodou o gitleaks nem o `pnpm audit`.
- **Sinais:** o A94 sobe para 6 ocorrências: a sessão acompanhada conferiu os PRs que esperava, e não a lista de PRs abertos do ritual.
- **Próximo:** o merge do #99; `@dependabot rebase` no #95 e o merge dele com o CI novo verde; uma sessão do agente para o #96, o #97 e o #98, pelo `docs/agents/dependabot.md`, antes dos tickets que tocam o Better Auth (#66 a #68).

### 06/12/2026 · Sessão 45 · F6 + F7 · R0 (spec B) · #64, PR #101

- **Resumo:** a S45 entregou a #64 pela `/ship-ticket 64`: um auxiliar de teste (`src/test/console.ts`) que, nas suítes de banco, faz falhar o teste cuja linha de console traga e-mail, IP ou token, ligado no ambiente das suítes de banco. Três commits (`93c0c45` feat, `3f3d87a` e `aca6735` fix). O implementer começou em Sonnet; os fixes foram escalados para Opus.
- **Portão:** o merge do PR #101 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (DoD):**
  - teste vermelho → verde: o vermelho da B4.1 antes do auxiliar (12 de 13 falhando) está no PR → ok;
  - `format:check`, `typecheck`, `lint` e `test` com comando e saída (781 passam e 44 falhas esperadas, de 825) → ok;
  - commit `feat(#64)` → ok;
  - 3 `ASSUMPTION:` na #64; a 2 e a 3 substituem itens da 1, com link → ok;
  - 29 findings com veredito (17 fix, 9 accept, 3 reject). Os bugs de correção, todos corrigidos com vermelho antes: IPv6 e e-mail com `%40` que escapavam, token sem dígito e base64 não detectados, o hash do pnpm lido como token e a checagem pulada quando um cleanup lançava → ok;
  - revisão isolada do diff do fix: 11 achados repetidos separados dos novos, como o prompt pedia pelo A102 → ok; uma segunda rodada de fix para os novos;
  - PR com `Closes #64`, CI verde (`ci`, CodeQL e as duas análises), `mergeStateStatus` CLEAN → ok, conferido pelo `gh`;
  - linha `Métricas:` (`modelo=sonnet→opus · findings=17/9/3 · assumptions=3 · ci-vermelho=0`) → ok.
- **Sinais:**
  - escalada pelo review: a 2ª da spec B, em 3 tickets em Sonnet (#62 sem escalada; #63 e #64 com). A20 segue: o bug de correção aparece no Sonnet e o review o pega;
  - A84 voltou: o verify-gate e o `pnpm test` do implementer em segundo plano disputaram o banco de teste; A74 de novo (a suíte passou de 180 s);
  - A104 novo: os nomes `$label` do Vitest cortados;
  - o contorno do A102 no prompt funcionou.
- **Cota (S45):** 5 h: 0% (a janela virou antes do `/usage`) · semana: 21% (fim da S44) → 27%, incluindo a sessão acompanhada.
- **Harness:** nenhuma mudança de template. Na jornada: A74 e A84 atualizados, A104 e a linha de cota.
- **Próximo:** o merge do #101; `@dependabot rebase` no #95 e o merge dele; a S46, a sessão do Dependabot para o #96 ao #98 (prompt já entregue); depois a S47, #65.
- **Pendentes do usuário:** o merge do #101 e o do #95; a #61.

### 06/12/2026 · Sessão acompanhada · Correção do A84 (harness)

- **Decisão do usuário:** corrigir o A84 agora, antes dos tickets da spec B que usam muito o banco de teste (#66 a #68 e #73 a #75), sem esperar a retro.
- **Pesquisa:** pela referência de hooks (code.claude.com/docs/en/hooks), cada entrada de `background_tasks` traz `type` e, nas tarefas `shell`, o `command`. Nenhum campo diz qual agente lançou a tarefa.
- **Feito:** `3af8844`, teste primeiro (vermelho com `2 !== 0` no `Stop` ao lado de um `CI=true pnpm test` em segundo plano), com o trailer `Retro-Source`. O verify-gate deixa passar o `Stop` sem conferir enquanto um shell em segundo plano roda `vitest`, `playwright`, `pnpm test` ou `pnpm test:*`, e confere o `Stop` seguinte. Um shell com `pnpm dev`, `pnpm build && pnpm start`, `tail` ou `pnpm typecheck` continua conferido. `npm test`: 134 testes, todos verdes.
- **Próximo:** o usuário copia o hook para o projeto (no PC) com `node scripts/apply-template.mjs F:/Projetos/dg-formacao --only .claude/hooks/verify-gate.mjs --force`, numa branch e por PR, porque a `main` é protegida.

### 07/12/2026 · Sessão 46 · Manutenção (hook do A84 + B6.10) · R0 (spec B) · PRs #102, #96, #97 e #98

- **Resumo:** a S46, em Opus, levou o verify-gate corrigido ao projeto no PR #102 (commit `2302206`, igual ao template pelo `git diff --no-index`, CI verde). Também deu ao #96, ao #97 e ao #98 o comentário da B6.10: notas lidas, `typecheck`, `lint`, `test`, `build` e `test:e2e` locais, e uma recomendação. Os três já estavam rebaseados pelo Dependabot, sem conflito.
- **Portão:** os merges são do usuário, um por vez. A sessão acompanhada recomenda o #102, depois o #97 e depois o #98.
- **Conferência:**
  - #102: só o hook no diff, igual ao template; `node --check` ok; CI verde → ok. Sem reviews, como nas sincronias anteriores;
  - #97 (`postgres` 4.2.0): todos os comandos com exit 0 (781 testes e 44 falhas esperadas; 67 e2e). O Drizzle 0.45.4 declara `postgres >=3` como par opcional, e o issue aberto do Drizzle com o v4 só afeta o `sql.reserve()`, que o projeto não usa → ok, recomendação de merge;
  - #98 (`typescript` 6.0.3): todos os comandos com exit 0; `typescript-eslint` e `eslint-config-next` aceitam `>=4.8.4 <6.1.0`. Aviso para depois: a 6.1 ou a 7 dependem de um `typescript-eslint` novo → ok, recomendação de merge;
  - #96 (`better-auth` 1.7.29): 1 teste falha, o que fixa as permissões do plugin admin. A 1.7.16 acrescentou `user:set-phone` (correção do `/admin/update-user`, que mudava o telefone sem permissão). Os outros comandos têm exit 0, e nenhuma outra nota pede mudança → recomendação de merge depois de uma mudança;
  - os scripts de banco com o `postgres` 4 não rodaram no banco de desenvolvimento: precisam de segredos do `.env.local`, e o classificador do modo auto negou a leitura, como deve. Os setups das suítes de banco e do e2e rodam os mesmos scripts num banco do zero e passaram → ok, evidência indireta;
  - reviews → não se aplicam (sincronia do harness e PRs do Dependabot).
- **Decisões pendentes do usuário (no comentário do #96):** se o papel `admin` fica com `user:set-phone` (opção A, pela regra A4.12 de todas as permissões menos as de impersonação) e como a mudança entra (commit na branch do Dependabot ou PR do projeto com `pnpm add better-auth@1.7.29 --save-exact`).
- **Sinais:**
  - A94 sobe para 7 ocorrências: o prompt pediu os scripts de banco sem conferir que eles leem segredos;
  - o Docker Desktop não estava aberto, contra o passo do usuário, e o agente o abriu pelo executável;
  - o `pnpm install --frozen-lockfile` do #96 levou 3 min 3 s;
  - o projeto cita a versão 1.7.15 do Better Auth em cerca de 30 lugares: 15 na skill `auth-identity`, 2 nos requisitos, e os outros em comentários de código e testes. A troca de versão deixa essas citações datadas.
- **Cota (S46):** 5 h: 14% · semana: 27% (fim da S45) → 29%.
- **Harness:** nenhuma mudança. Na jornada: A94 e a linha de cota.
- **Próximo:** os merges do #102, do #97 e do #98; a S47, PR do projeto com o Better Auth 1.7.29 (opção A, se o usuário aprovar); depois a S48, #65. As citações da 1.7.15 vão para a sincronia `docs/` da retro da spec B.

### 07/12/2026 · Sessão 47 · Manutenção (B6.10) · R0 (spec B) · PR #103 (Better Auth 1.7.29)

- **Resumo:** a S47, em Sonnet, atualizou o Better Auth para a 1.7.29 por `pnpm add --save-exact` num PR do projeto (#103), no lugar do #96 do Dependabot. O teste das permissões fixadas do plugin admin ganhou `user:set-phone`, concedida ao `admin`, e o `STAFF.md` registra a permissão como acréscimo da 1.7.16. Dois commits (`0c098b0` e `55d6e21`).
- **Decisões do usuário (pela recomendação da S46):** opção A (o `admin` fica com `user:set-phone`, pela A4.12); a mudança por PR do projeto, sem commit na branch do Dependabot, e o #96 fechado pelo próprio Dependabot; as outras citações da 1.7.15 para a sincronia `docs/` da retro da spec B.
- **Portão:** o merge do #103 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência:**
  - pré-condições (#102, #97 e #98 mergeados; #96 aberto) → ok;
  - só o `package.json` e o `pnpm-lock.yaml` depois do `pnpm add` → ok;
  - vermelho (1 falha, `+ "user:set-phone"`) e verde (20 de 20) no arquivo de teste → ok;
  - `typecheck`, `lint`, `test` (782 passam e 44 falhas esperadas), `build` e `test:e2e` (67), todos com exit 0 → ok;
  - os dois reviews: 8 findings (2 fix, 4 accept, 2 reject), nenhum bug de correção → ok;
  - PR #103 com CI verde (`ci`, CodeQL e as duas análises) e `mergeStateStatus` CLEAN, conferido pelo `gh` → ok; o diff tem só os 4 arquivos esperados.
- **Sinais:**
  - A69 de novo, fora da `/ship-ticket`: o `--watch` logo depois do `gh pr create` saiu com `no checks reported`;
  - o `pnpm build` local avisa do segredo padrão do Better Auth; é o escopo da B7.4 (#65).
- **Cota (S47):** 5 h: 24% · semana: 29% (fim da S46) → 31%.
- **Harness:** nenhuma mudança. Na jornada: A69 e a linha de cota.
- **Próximo:** o merge do #103; a S48, #65. O corpo da #65 cita o Better Auth 1.7.15 (B7.4) e o `postgres` 3.4.9 (B7.5), e o `main` já está na 1.7.29 e no 4.2.0: a sessão confere os dois fatos no código instalado.

### 07/12/2026 · Sessão 48 · F6 + F7 · R0 (spec B) · ticket #65, PR #104

- **Resumo:** a S48, em Sonnet, entregou a #65 no PR #104 (`Closes #65`). O PR cobre o segredo do Better Auth no ambiente hospedado, a URL do banco com `verify-full` e a CA do projeto (`DATABASE_CA_CERT`, em PEM), a URL base sem barra final e a validação das variáveis dos scripts de banco, com a seção dos scripts no inventário. Foram dois commits (`7784db2` e `7bbc95b`), depois da reescrita da branch.
- **Portão:** o merge do #104 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência:**
  - pré-condição (#103 mergeado) e preflight da #65 → ok;
  - fatos do passo 3 conferidos no código instalado: o Better Auth 1.7.29 só avisa no log abaixo de 32 caracteres, e o `sslmode` do `postgres` 4.2.0 foi mapeado. Os critérios valem como estão (ASSUMPTION na #65) → ok;
  - `format:check`, `typecheck`, `lint`, `test` (842 passam e 44 falhas esperadas), `build` e `test:e2e` (67), todos com exit 0 → ok;
  - seção de vermelho por critério e tabela única de findings no corpo do PR → ok;
  - os dois reviews: 17 findings (7 fix, 9 accept, 1 reject), nenhum bug de correção → ok. O fix da validação completa da CA virou accept, porque a `instrumentation` carrega `@/env` também no bundle Edge;
  - PR #104 com CI verde (`ci`, CodeQL e as duas análises), `mergeStateStatus` CLEAN e 15 arquivos, conferido pelo `gh` → ok;
  - linha `Métricas:` na #65 (`findings=7/9/1 · assumptions=7 · ci-vermelho=1`) → ok;
  - o #96 foi fechado pelo Dependabot depois do merge do #103 → ok.
- **Decisões:** 3 comentários ASSUMPTION na #65. O de maior peso limita a B7.5 à URL do banco da aplicação e passa as URLs dos scripts no ambiente hospedado para a #79 e a #84. Os corpos da #79 e da #84 não têm critério de TLS, então essa passagem ainda não está escrita em nenhum ticket.
- **Sinais:**
  - A102 de novo (2 ocorrências): o `code-review xhigh <sha>` revisou o commit, e o diff do fix foi conferido à mão;
  - A105, novo: senha fictícia literal no teste, gitleaks no CI e reescrita da branch;
  - A106, novo: o `parseFindings` para na segunda tabela;
  - fora do harness: a `instrumentation` do projeto carrega `@/env` sem conferir `NEXT_RUNTIME`, o que impede `node:crypto` na validação da configuração;
  - ASSUMPTIONs: 7 neste ticket, pela contagem do `metrics` (3 comentários, ver A100).
- **Cota (S48):** 5 h: 55% · semana: 31% (fim da S47) → 35%.
- **Harness:** nenhuma mudança. Na jornada: A102, A105, A106 e a linha de cota.
- **Próximo:** o merge do #104; a decisão sobre o critério de TLS dos scripts na #79 e na #84; a S49, #66 (`model:opus`, desbloqueada pela #64).

### 07/12/2026 · Sessão 49 · F6 + F7 · R0 (spec B) · ticket #66, PR #105

- **Resumo:** a S49, em Opus (`model:opus`), entregou a #66 no PR #105 (`Closes #66`). Durante o bloqueio de login, a resposta à tentativa é a mesma da senha errada (status, código e texto). Um hash descartado mantém o tempo igual. O bloqueio é decidido na busca da conta do Better Auth (`findUserByEmail`). Foram três commits (`9459822`, `c5b4be7` e `8c3dc17`); o último é vazio, para redisparar o CI depois da queda do GitHub Actions.
- **Portão:** o merge do #105 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência:**
  - pré-condição (#104 mergeado; #65 fechada) e preflight da #66 com `model: opus` → ok;
  - fato do passo 3: o caminho do e-mail sem conta na 1.7.29 é igual ao da 1.7.15, e a B7.2 vale como está (ASSUMPTION na #66) → ok;
  - `format:check`, `typecheck`, `lint`, `test` (850 passam e 44 falhas esperadas), `build` e `test:e2e`, todos com exit 0 → ok;
  - o e2e caiu de 67 para 66 testes: o teste parametrizado das recusas em `sign-in.spec.ts` perdeu o caso do 429 do bloqueio de login, que a B7.2 elimina, e virou um teste só, o da senha da equipe curta. Conferido no diff → ok;
  - o passo e2e reescrito em `password-reset.spec.ts` não tem vermelho, e o PR diz isso → ok com ressalva;
  - os dois reviews: 11 findings (6 fix, 2 accept, 3 reject). 3 bugs de correção foram corrigidos em `c5b4be7`: 401 no lugar do 400 com corpo inválido, 401 no lugar do 403 com origem não confiável, e 500 de corpo vazio no lugar do 401 `SIGN_IN_FAILED` quando o registro de segurança falha. Os 3 surgiram já em Opus → ok;
  - PR #105 com CI verde (`ci`, CodeQL e as duas análises), `mergeStateStatus` CLEAN e 9 arquivos, conferido pelo `gh` → ok;
  - linha `Métricas:` na #66 (`findings=6/2/3 · assumptions=2 · ci-vermelho=0`): a tabela única do contorno do A106 deu a contagem certa → ok.
- **Decisões:** 2 ASSUMPTION na #66. As recusas que o Better Auth faz antes de ler a conta mantêm as próprias respostas durante o bloqueio de login. A falha ao gravar o registro de segurança responde como a senha errada, e a falha ao ler o bloqueio responde 500. O usuário aprovou o commit vazio. Há também uma PROPOSTA na #66 para a skill `auth-identity`.
- **Sinais:**
  - A102 de novo (3 ocorrências);
  - A69 de novo, agravado por uma queda do GitHub Actions: 30 min de monitor sem eventos;
  - A107, novo: o implementer gravou por cima de um arquivo do orquestrador no scratchpad;
  - os contornos do A105 e do A106 no prompt funcionaram: sem gitleaks vermelho e métricas certas;
  - o relatório saiu sem número de sessão nem fase, porque o prompt da S49 não os trazia. Os próximos prompts trazem os dois.
- **Cota (S49):** 5 h: 45% · semana: 35% (fim da S48) → 41%.
- **Harness:** nenhuma mudança. Na jornada: A69, A102, A107 e a linha de cota.
- **Próximo:** o merge do #105; a S50, #67 (`model:opus`, desbloqueada pela #66). Seguem pendentes do usuário o critério de TLS dos scripts na #79 e na #84 e a #61.

### 07/12/2026 · Sessão acompanhada · Critério de TLS dos scripts e correção do A102 (harness)

- **Pedido do usuário:** publicar o critério de TLS dos scripts na #79 e na #84 (decisão 2 da S48 e da S49) e corrigir o A102 no harness. A S50 (#67) começou em paralelo no projeto.
- **Feito:**
  - comentário na #79: as conexões dos scripts de banco nas execuções contra o staging usam `verify-full` com a CA do projeto, a regra da B7.5, com prova no seam 7 e no seam 8;
  - comentário na #84: o "com certificado verificado" do item 2 da B3.3 vale para toda conexão de banco do pipeline (backup, migrations e parte 2);
  - os dois citam a ASSUMPTION da #65 e valem como critério ao lado do corpo;
  - A102: a documentação do `/code-review` (code.claude.com/docs/en/code-review-local.md) aceita como alvo um intervalo de revisões (`HEAD~15..HEAD`, `abc1234^..abc1234`) e não documenta o sha sozinho, que foi lido como aquele commit. O passo 6 da `/ship-ticket` passa `xhigh <sha antes do fix>..HEAD` (commit `917c413`, `npm test` com 134 testes passando). A forma `<sha>..HEAD` cai na regra geral do intervalo, mas não aparece entre os exemplos da documentação: a primeira revisão do fix depois da sincronia confirma.
- **Pendente do usuário:** a sincronia da skill no projeto (no PC), depois do fim da S50, para não mudar a skill no meio do ciclo: `node scripts/apply-template.mjs F:/Projetos/dg-formacao --only .claude/skills/ship-ticket --force`, num PR do projeto.

### 07/12/2026 · Sessão 50 · F6 + F7 · R0 (spec B) · ticket #67, PR #106

- **Resumo:** a S50, em Opus (`model:opus`), entregou a #67 no PR #106 (`Closes #67`): um aviso de segurança por e-mail ao titular por sequência de falhas, na 5ª falha seguida, enviado depois da resposta. Foram dois commits (`38a387a` e `5495da3`).
- **Portão:** o merge do #106 está pendente e é do usuário. A sessão acompanhada recomenda o merge e o aceite da ASSUMPTION 1.
- **Conferência:**
  - pré-condição (#105 mergeado) e preflight da #67 com `model: opus` → ok;
  - `format:check`, `typecheck`, `lint` e `test` (860 passam e 44 falhas esperadas) locais, com exit 0. O `build` e o `test:e2e` não rodaram localmente nesta sessão, mas o job `ci` roda os dois, e ele passou → ok;
  - os dois reviews: 14 findings (5 fix, 4 accept, 5 reject). O bug de correção (URL base vazia fazia a 5ª falha responder 500 cru, sem gravar os registros de segurança) foi corrigido em `5495da3` → ok;
  - PR #106 com CI verde (`ci`, CodeQL e as duas análises), `mergeStateStatus` CLEAN e 11 arquivos, conferido pelo `gh` → ok;
  - linha `Métricas:` na #67 (`findings=5/4/5 · assumptions=2 · ci-vermelho=0`) → ok;
  - o PR não fecha a spec #59, que ainda tem tickets abertos → ok.
- **Decisões:** 2 ASSUMPTION na #67. A 1 diverge da linha Prova: com a gravação do registro de segurança falhando na 5ª falha, o login responde 401 `SIGN_IN_FAILED`, e não 500. É a mesma regra da ASSUMPTION da #66 para a senha errada cuja gravação falha. A 2 fixa o texto do aviso.
- **Sinais:**
  - A74 de novo: as rodadas do `pnpm test` do implementer foram para segundo plano depois de 180 s, e as do orquestrador, com a saída num arquivo, não;
  - A102 de novo (4ª ocorrência), esperada: a correção (`917c413`) ainda não estava no projeto. 5 dos 8 achados da revisão do fix repetiam os da primeira;
  - os contornos do A105, A106, A107 e A69 no prompt não geraram atrito;
  - a janela de 5 h chegou a 85%, a mais alta da spec B; a #67 teve dois ciclos de `pnpm test` de mais de 220 s cada.
- **Cota (S50):** 5 h: 85% · semana: 41% (fim da S49) → 46%.
- **Harness:** nenhuma mudança. Na jornada: A74 e a linha de cota.
- **Próximo:** o merge do #106 e a decisão da ASSUMPTION 1; a S51, que abre com a sincronia da `/ship-ticket` (A102) e segue para a #68 (`model:opus`, desbloqueada pela #67).

### 07/12/2026 · Sessão 51 · Manutenção (sincronia do A102) + F6 + F7 · R0 (spec B) · ticket #68, PRs #107 e #108

- **Resumo:** a S51 levou ao projeto a correção do A102 na `/ship-ticket` (PR #107, mergeado em `aba0c78`, sem reviews, como nas sincronias anteriores). Depois, em Opus (`model:opus`), entregou a #68 no PR #108 (`Closes #68`): o orçamento diário de avisos do bloqueio de login, contado no banco por dia UTC numa tabela única de contagens (`drizzle/0008_create-daily-counts.sql`). Foram três commits (`a08e15b`, `c6b9399` e `7ea9e4d`).
- **Portão:** o merge do #108 está pendente e é do usuário. A sessão acompanhada recomenda o merge e o aceite das 5 ASSUMPTION.
- **Conferência:**
  - passo 1: `diff --no-index` do SKILL.md (template × projeto) sem saída, e PR #107 mergeado com CI verde → ok;
  - preflight da #68 com `model: opus` e `spec: #59` → ok;
  - `format:check`, `typecheck`, `lint` e `test` (893 passam e 44 falhas esperadas, em `7ea9e4d`), todos com exit 0. O `build` e o `test:e2e` rodam no job `ci`, que passou (8m29s) → ok;
  - os dois reviews: 21 findings (7 fix, 11 accept, 3 reject), sem bug de correção. Os 3 nits de isolamento de testes da revisão do fix foram corrigidos numa 2ª chamada, sem nova revisão, como manda a skill → ok;
  - PR #108 com CI verde (`ci`, CodeQL e as duas análises), `mergeStateStatus` CLEAN e 30 arquivos (+1631 −95), conferido pelo `gh` → ok;
  - comentários ASSUMPTION, PROPOSTA e `Métricas:` (`findings=7/11/3 · assumptions=5 · ci-vermelho=0`) na #68, conferidos pelo `gh` → ok;
  - o PR não fecha a spec #59 → ok.
- **Decisões:** 5 ASSUMPTION na #68:
  1. o orçamento é uma variável de 1 a 100, com padrão de 30 em produção e 10 nos demais ambientes;
  2. o aviso gasta o dia UTC da 5ª falha;
  3. uma tabela única de contagens por nome e dia UTC, que também guarda as marcas diárias de evento;
  4. o evento de orçamento atingido é um aviso da telemetria, só com o dia, e sai pelo console até a B4;
  5. a condição `onlyIf` do envio fica na mesma tarefa adiada.

  A PROPOSTA na #68 pede levar ao corpo da `auth-identity` as regras de login do grupo B7 (#66, #67 e #68), hoje na seção "Unverified" da skill. É a 2ª PROPOSTA para essa skill na spec B (a outra foi na #66).
- **Sinais:**
  - A102 resolvido: a revisão do fix como intervalo revisou só o fix;
  - A74: o contorno do redirecionamento falhou. Sobra a hipótese do subagente, e o atrito não custou nada;
  - A86, possível 2ª ocorrência: a sincronia não estava aplicada no início da sessão. O passo 1 verificável (contorno do A101) pegou o problema;
  - o maior PR da spec B até agora (30 arquivos, contra 9 do #105 e 11 do #106): migration, tabela genérica, dia UTC compartilhado e refatoração do mailer. É candidato para a retro da spec B (tamanho do ticket no F5);
  - a ASSUMPTION 4 deixa o evento no console até a B4. A #70 e a #71 devem levá-lo à telemetria, e o prompt delas precisa citar a ASSUMPTION;
  - os contornos do A105, A106, A107 e A69 não geraram atrito.
- **Cota (S51):** 5 h: 33% · semana: 46% (fim da S50) → 52%.
- **Harness:** nenhuma mudança de template. Na jornada: A74, A86, A102 e a linha de cota.
- **Próximo:** o merge do #108; a S52, #69 (`model:opus`, desbloqueada desde a #65).

### 08/12/2026 · Sessão 52 · F6 + F7 · R0 (spec B) · ticket #69, PR #109

- **Decisões do usuário antes da S52:** merge do #108 (`b74e695`, a #68 fechou) e aceite das 5 ASSUMPTION da #68 e da ASSUMPTION 1 da #67, que estava pendente.
- **Resumo:** a S52, em Opus (`model:opus`), entregou a #69 no PR #109 (`Closes #69`). Num deploy de preview da Vercel, a URL base do Better Auth é dinâmica, com `allowedHosts` igual aos dois endereços do próprio deploy (sem curinga) e a `BETTER_AUTH_URL` como fallback; fora do preview nada muda. Foram três commits (`516dcab`, `c38db0f` e `3bcbc8f`).
- **Portão:** o merge do #109 está pendente e é do usuário. A sessão acompanhada recomenda o merge e o aceite das 2 ASSUMPTION.
- **Conferência:**
  - pré-condição (#108 mergeado) → ok;
  - fato do passo 2: `allowedHosts` existe na 1.7.29 (`@better-auth/core/dist/types/init-options.d.mts:124`, `DynamicBaseURLConfig`) → ok;
  - `format:check`, `typecheck`, `lint`, `test` (906 passam e 44 falhas esperadas), `build` e `test:e2e` (66), todos com exit 0 → ok;
  - os dois reviews: 12 findings (8 fix, 3 accept, 1 reject). Dois bugs de correção foram corrigidos: um `allowedHosts` vazio num preview impedia o Better Auth de iniciar e derrubava toda a autenticação, e um preview sem `BETTER_AUTH_URL` dava 500 em outro host e deixava o convite sem e-mail → ok;
  - PR #109 com CI verde (`ci`, CodeQL e as duas análises), `mergeStateStatus` CLEAN e 10 arquivos (+373 −4), conferido pelo `gh` → ok;
  - 2 ASSUMPTION, PROPOSTA e `Métricas:` (`findings=8/3/1 · assumptions=2 · ci-vermelho=0`) na #69, conferidos pelo `gh` → ok;
  - a limpeza das variáveis da Vercel no setup dos testes não tem teste próprio; o vermelho foi mostrado por mutação → ok com ressalva (A109).
- **Decisões:** 2 ASSUMPTION na #69: o mecanismo (`allowedHosts` só no preview, `protocol: "https"` e cabeçalhos de proxy desligados) e a guarda (a configuração dinâmica só vale com ao menos um endereço da Vercel e com a `BETTER_AUTH_URL`). O orquestrador aceitou 3 findings: `VERCEL_ENV` como string, o convite com link relativo num preview sem `BETTER_AUTH_URL` (que já acontecia no `main`) e a falta de aviso no log quando o preview cai na URL fixa.
- **Sinais:**
  - a 3ª PROPOSTA da spec B para a `auth-identity` (#66, #68 e #69). A da #69 corrige uma regra que deixou de valer: a skill diz que a URL base fica fora da configuração, e nos previews isso mudou. A sincronia de `docs/` deve vir antes do próximo ticket de autenticação (#83);
  - A74 de novo, sem custo, e coerente com a hipótese do subagente;
  - A108 e A109 novos;
  - a revisão pegou 2 bugs de correção que derrubariam o login num preview, os dois já em Opus.
- **Cota (S52):** 5 h: 51% · semana: 52% (fim da S51) → 59%.
- **Harness:** nenhuma mudança de template. Na jornada: A74, A108, A109 e a linha de cota.
- **Próximo:** o merge do #109; a S53, #70 (sem `model:opus`, sem bloqueio). A #71 depende da #70, e a #72 da #71.

### 08/12/2026 · Sessão 53 · F6 + F7 · R0 (spec B) · ticket #70, PR #110

- **Decisões do usuário antes da S53:** merge do #109 (`e602f57`, a #69 fechou) e aceite das 2 ASSUMPTION da #69.
- **Plano liberado pela sessão acompanhada (passo 3), com 3 ajustes:**
  1. D1 estrita: o texto das linhas do Better Auth é descartado e a chave `message` sai, e a lista fica com 8 chaves. O motivo: o Better Auth 1.7.29 tem 56 mensagens com valores interpolados, entre elas `Sign-up attempt for existing email: ${email}`;
  2. a release é obrigatória em staging e produção;
  3. a falha de validação dos cabeçalhos OTLP nomeia a variável sem o valor.

  D2, D3 e D4 foram aceitas. Na D3, a premissa foi corrigida: o `@vercel/otel` 2.x exporta logs (`logRecordProcessors`, CHANGELOG 2.0.0), mas só com a linha 0.2xx do OpenTelemetry, e o envio pendente pelo `waitUntil` está documentado só para spans (CHANGELOG 2.2.0). A D2 vira um compromisso da #83: tornar obrigatórias em staging e produção as variáveis do export.
- **Resumo:** a S53 começou em Sonnet e escalou para Opus depois da revisão. Ela entregou a #70 no PR #110 (`Closes #70`), com dez commits, de `59314bf` a `85a53f0`:
  - o logger da aplicação, em JSON com uma lista fechada de 8 chaves, por onde passam todos os pontos de log da aplicação;
  - o export de logs e traces por OTLP/HTTP, à mão, na linha 3.1.2 / 0.302.0;
  - o `forceFlush` no `after()`;
  - os termos "Log da aplicação" e "Release" no `GLOSSARY.md`.
- **Portão:** o merge do #110 está pendente e é do usuário. A sessão acompanhada recomenda o merge e o aceite das 11 ASSUMPTION.
- **Conferência:**
  - pré-condição (#109 mergeado) e preflight da #70 (`model: default`) → ok;
  - `format:check`, `typecheck`, `lint`, `test` (967 passam e 44 falhas esperadas) e `build`, todos com exit 0 no `85a53f0`. O `test:e2e` não rodou localmente, e o job `ci` roda e passou → ok;
  - teste instável: os testes do export passavam de 5 s sob a carga da suíte inteira (2 de 3 rodadas). O implementer relatou verde, a verificação do orquestrador pegou a falha, e ela foi corrigida no finding 1, com o vermelho mostrado por mutação. Depois da correção, 5 rodadas verdes → ok;
  - os dois reviews: 33 findings (20 fix, 8 accept, 5 reject) e 10 bugs de correção corrigidos, 2 deles vazamentos de dado pessoal (a mensagem de query nos spans e o token de redefinição no `http.target`) → ok;
  - PR #110 com CI verde (`ci`, CodeQL e as duas análises), `mergeStateStatus` CLEAN e 52 arquivos (+2370 −254), conferido pelo `gh` → ok;
  - ASSUMPTION, PROPOSTA, escalada e `Métricas:` (`modelo=sonnet→opus · findings=20/8/5 · assumptions=11 · ci-vermelho=0`) na #70 → ok.
- **Decisões:** 11 ASSUMPTION na #70. Os itens 1 a 4 vêm da liberação. Os itens 5 a 8 e os três finais saíram da implementação e dos findings (A110):
  - o `http.target` vira um marcador fixo em todo span;
  - o registro do erro 500 de autenticação não tem rota nem status, que ficam no trace;
  - o "fora de uma requisição" é reconhecido pelo texto da mensagem do Next.js. Uma troca desse texto numa atualização registra `telemetry-flush-not-held` uma vez, sem quebrar;
  - a fila de flushes pendentes tem um teto de 1.000.

  Por veredito de finding, o `db:bootstrap-admin` usa o commit do próprio checkout quando falta o release.
- **Sinais:**
  - A112 novo, e o mais importante: um ticket sem `model:opus` que escreve logs deixou passar 2 vazamentos de dado pessoal em Sonnet. A #71 (Sentry) está no mesmo caso;
  - a 4ª PROPOSTA da spec B para as skills (#66, #68, #69 e #70). A da #70 também atinge a `data-layer`, que descreve o `loggable` no lugar antigo, e as duas skills ainda ensinam o log em texto. A sincronia de `docs/` vem antes do próximo ticket;
  - o maior PR da spec B (52 arquivos), depois do #108 (30): é a 2ª vez que um ticket da B4 ou da B7 atravessa o código todo;
  - a cota da semana subiu 9 pontos num ticket e chegou a 68%;
  - A94 (8ª), A110 e A111;
  - o Context7 pede autorização pelo `/mcp`, que é um passo do usuário.
- **Cota (S53):** 5 h: 56% · semana: 59% (fim da S52) → 68%, incluindo esta sessão acompanhada.
- **Harness:** nenhuma mudança de template. Na jornada: A94, A110, A111, A112 e a linha de cota.
- **Próximo:** o merge do #110; a S54, a sincronia de `docs/` com as 4 PROPOSTAs (#66, #68, #69 e #70); depois a S55, #71.

### 08/12/2026 · Sessão acompanhada · ASSUMPTIONs da #70 contra a escala e o planejamento

- **Pedido do usuário:** analisar se as 11 ASSUMPTION da #70 se alinham com a escalabilidade do projeto e com o planejamento do sistema.
- **Base:** o diff do PR #110, o ADR-0009, as seções 8.3, 8.9 e 9.13 dos requisitos, a #83 e a #88. Fontes externas consultadas em 08/12: vercel.com/docs/functions/usage-and-pricing, vercel.com/docs/plans/hobby, vercel.com/docs/limits, axiom.co/docs/reference/limits e o CHANGELOG do `@vercel/otel`.
- **Conclusão:** as 11 se alinham com o ADR-0009 e com a P-01, e nenhuma pede reversão. A D3 (OpenTelemetry à mão) segue o item 5 do ADR-0009 (só `after()`, sem o `waitUntil` da Vercel no MVP) melhor que o `@vercel/otel`. O estado em memória do envio (o teto de 1.000 e os envios encadeados) é encanamento da telemetria, não estado de negócio, e o item 6 do ADR-0009 continua cumprido.
- **Achados:**
  - risco de cota: o envio depois da resposta (D4) gasta a memória provisionada da Vercel Hobby (360 GB-hora por mês, cobrada "until the last in-flight request completes"). A métrica falta no inventário da seção 9.13 e na #88. Pela estimativa da sessão acompanhada, não medida, são cerca de 14% da cota por mês com 10 mil invocações por dia e cerca de 23% numa queda de 3 dias do Axiom, com o prazo padrão de 10 s do exportador;
  - desvio dos requisitos: a seção 9.12.8 e a tabela de stack da seção 9 citam o `@vercel/otel`, e a D3 configura à mão;
  - lacunas da spec B, sem relação com as ASSUMPTION: sem amostragem de traces (a RNF-OBS-04 pede "com amostragem"; hoje 100%, e cada trace gasta CPU ativa, a cota com margem desconhecida); sem spans das consultas ao banco (RNF-OBS-04); sem identificador pseudonimizado do perfil na lista fechada (RNF-OBS-01).
- **Feito, com a aprovação do usuário:**
  - comentário na #88 (issuecomment-7534041467): a métrica de memória provisionada da Vercel Hobby (360 GB-hora) entra no inventário como extensão da B5.1. Se o `vercel billing usage --json` não trouxer o número, ela vai para a revisão mensal;
  - comentário na #83 (issuecomment-7534041843): as variáveis do export ficam obrigatórias em staging e produção (o compromisso da D2), e o envio depois da resposta ganha um prazo de no máximo 3 s (provisório), provado no seam 6 e medido no seam 9.
- **Levar à retro da spec B e à R1:**
  - o desvio do `@vercel/otel` na seção 9.12.8, para a sincronia `docs/` da retro;
  - a amostragem de traces e o identificador pseudonimizado do perfil (uma chave a mais, com o HMAC do analytics), para a spec do R1;
  - os spans do banco, a decidir no R1 pelo custo em CPU ativa.

### 08/12/2026 · Sessão 54 · Sincronia `docs/` · R0 (spec B) · PROPOSTAs da #66, #68, #69 e #70, PR #111

- **Decisões do usuário antes da S54:** merge do #110 (`4b18401`, a #70 fechou).
- **Tabela liberada pela sessão acompanhada (passo 4):** 24 linhas, e cada item dos 4 comentários tem ao menos uma linha. As 4 regras da seção "Unverified: decided in #59" da SIGN-IN.md vão para o corpo (linhas 1, 2, 3, 9 e 10), então a seção sai. Respostas às 3 perguntas da sessão:
  1. o GLOSSARY.md entra, com "Orçamento diário de avisos" definido pelo código (1 a 100, padrão 30 em produção e 10 nos outros ambientes, conferido no `env` do `main`), e não pela proposta ("10 no staging");
  2. entram os dois casos de reserva do preview e o caso dos pedidos de outra origem, que vão além do texto das PROPOSTAs e têm teste;
  3. o que o trace de um erro 500 de autenticação nomeia vai para uma seção "Unverified" nova da HTTP-HANDLER.md; o kebab-case dos eventos fica no corpo da data-layer, como convenção que nenhum teste confere.

  Ajuste: a regra movida não cita a versão 1.7.15 do Better Auth.
- **Resumo:** a S54, em Sonnet, levou as 4 PROPOSTAs às skills `auth-identity` (SIGN-IN, CONFIG, EMAIL-LINKS e HTTP-HANDLER) e `data-layer` (seção "Logs" nova e o `loggable` no logger da aplicação) e ao GLOSSARY.md, num commit (`8e2bdb6`), no PR #111.
- **Portão:** o merge do #111 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (playbook, "Sincronia `docs/`"):**
  - branch `docs/skills-spec-b-proposals` a partir do `main` atualizado → ok;
  - tabela item a item revisada antes do commit → ok;
  - `skill-identifiers.mjs`: 23 antes e 21 depois. Saíram `ACCOUNT_LOCKED` e o caminho do `loggable`; o `trustedProxyHeaders` entrou e foi reescrito sem o nome (A113) → ok;
  - `pnpm format:check` com exit 0, e o diff só com os 6 arquivos da tabela (+104 −48), conferido pelo `gh` → ok;
  - PR #111 sem reviews (é documentação), com CI verde (`ci`, CodeQL e as duas análises) e `mergeStateStatus` CLEAN, conferido pelo `gh` → ok;
  - respostas item a item nas 4 issues (7535184650, 7535185537, 7535186455 e 7535187331), conferidas pelo `gh` → ok.
- **Decisões:** as 5 da tabela liberada, mais 2 do agente: remover a seção "Unverified" da SIGN-IN.md (a B7.3 já está no código, pela #67 e a #68) e citar a confiança nos cabeçalhos do proxy sem o identificador.
- **Sinais:**
  - A113 novo: o script trata como citação sem par a opção de biblioteca que fica sem valor de propósito;
  - erro da sessão acompanhada: o texto da liberação falava em "27 eventos em src", e o agente contou 26. O `git grep` contou também os eventos de teste (`every-field`, `some-detail`, `some-failure` e outros), e a liberação não dizia isso. O agente deixou o número fora da skill, o que foi a decisão certa. Lição, a mesma do A33: um número que entra num prompt traz o comando e o escopo que o produziram;
  - o rótulo `model:opus` entrou na #71 em 08/12 (23:11 UTC), o que segue o candidato do A112. O corpo da #71 ainda diz "Sonnet", mas a `/ship-ticket` lê o rótulo (`ticket-state.mjs`);
  - na R1, a CSP (ADR-010, linha R1 da seção 10.4) vai precisar liberar o endereço de envio do Sentry no front, que a #71 traz.
- **Cota (S54):** 5 h: 5% · semana: 68% (fim da S53) → 70%.
- **Harness:** nenhuma mudança de template. Na jornada: A113 e a linha de cota.
- **Próximo:** o merge do #111; a S55, #71 (Sentry, `model:opus`), com o plano conferido pela sessão acompanhada antes da `/ship-ticket`.

### 09/12/2026 · Sessão 55 · F6 + F7 · R0 (spec B) · ticket #71, PR #112

- **Decisões do usuário antes da S55:** merge do #111 (`5a79619`).
- **Plano liberado pela sessão acompanhada, com 4 ajustes:**
  1. D5 restrita no servidor: do erro saem só o nome, o código e a pilha. No navegador a mensagem fica, mascarada;
  2. o `telemetry.error` só acrescenta um destino, e os registros de log da #70 ficam iguais;
  3. D10: `@sentry/*` recusado em tudo fora de `src/infra/**`, com teste de lint;
  4. D9: o DSN falso só no build do job de E2E.

  As outras decisões foram aceitas: `@sentry/nextjs` 11.23.0 fixada (D1), sem `withSentryConfig` (D2), `SENTRY_DSN` escrita no `<html>` e fixada no build (D3), `allowUrls` com a origem da página (D7), só erro sem `digest` no navegador (D8) e `openTelemetryIntegration()` (D12).
- **Resumo:** a S55, em Opus (`model:opus`), entregou a #71 no PR #112 (`Closes #71`), com três commits (`c15e99a`, `5b0c894` e `1c1339a`).
- **Portão:** o merge do #112 está pendente e é do usuário. A sessão acompanhada recomenda o merge e o aceite das ASSUMPTION.
- **Conferência:**
  - pré-condição (#111 mergeado, #70 fechada) → ok;
  - `format:check`, `typecheck`, `lint`, `test` (1.020 passam e 44 falhas esperadas), `build` e `test:e2e` (72), todos com exit 0 no `1c1339a` → ok;
  - 31 findings com veredito (21 fix, 9 accept, 1 reject), contados na tabela do PR → ok;
  - PR #112 com CI verde (`ci`, CodeQL e as duas análises), `mergeStateStatus` CLEAN e 43 arquivos (+2890 −59), conferido pelo `gh` → ok;
  - ASSUMPTION, PROPOSTAs e `Métricas:` (`modelo=opus · findings=21/9/1 · assumptions=9 · ci-vermelho=0`) na #71 → ok;
  - os 4 ajustes, conferidos no diff → ok;
  - a segunda correção (`1c1339a`) não teve review, pela regra da skill. A sessão acompanhada leu o filtro de dados pessoais nesse commit e não achou problema → ok;
  - lacuna da evidência: os servidores do E2E rodam sem DSN, e nenhum teste sobe o build de produção com o Sentry do servidor. A sessão acompanhada subiu o build do `1c1339a` com um Sentry falso local e o banco inalcançável: um login com 500 e um erro de página geraram um evento cada, sem e-mail, senha, IP, cookie, token nem query → ok;
  - "erros inesperados do back chegam ao Sentry" → ok com ressalva: 7 falhas engolidas vão só ao log (A115).
- **Decisões:** 9 ASSUMPTION contadas na #71, uma delas substituída por outra. Uma decisão do agente fora do plano: `SENTRY_DSN` em https obrigatório em staging e produção.
- **Sinais:**
  - A115 novo, erro da sessão acompanhada. Falhas que o código engole e que não chegam ao Sentry: `password-reset-sessions-revoke-failed`, `password-reset-failed-sign-ins-clear-failed`, `password-reset-email-verify-failed`, `password-reset-record-failed`, `password-reset-request-record-failed`, `staff-invite-link-send-failed` e `staff-gate-refusal-record-failed`. A proposta é levá-las à #72;
  - a ASSUMPTION 2 deixa para a #61 a opção de não guardar IP e os filtros do painel do Sentry, mas o corpo da #61 não os cita. A D3 deixa a obrigatoriedade do `SENTRY_DSN` para depois, e nenhum ticket a tem. As duas pedem um comentário;
  - 2 PROPOSTAs na #71: as skills `auth-identity` e `data-layer`, e a linha do `test:e2e` no `CLAUDE.md`. Até a segunda entrar, um build local sem o DSN falso faz `e2e/error-reporting.spec.ts` falhar;
  - a revisão pegou 9 bugs de correção em Opus, quase todos na máscara de dado pessoal ou nas integrações que o SDK liga sozinho. Confirma o A112;
  - A74 de novo nas duas rodadas de correção, sem custo. A114 novo;
  - o ticket mais caro da spec B até aqui: 15 pontos da semana e uma janela de 5 h inteira;
  - um ponto da revisão, anterior à #71, ficou fora dos registros públicos pela RNF-SEG-13 e está com o usuário.
- **Cota (S55):** 5 h: 100% na primeira janela e 5% na seguinte · semana: 70% (fim da S54) → 85%; a semana vira em 11/12, às 13h.
- **Harness:** nenhuma mudança de template. Na jornada: A114, A115 e a linha de cota.
- **Próximo:** o merge do #112; a S56, a sincronia `docs/` com as 2 PROPOSTAs; depois da virada da semana, a S57, #72. A #61, do usuário, não gasta cota e bloqueia a #78.

### 09/12/2026 · Sessão acompanhada · Comentários da conferência da #71

- **Publicado, com a aprovação do usuário:**
  - #72 (issuecomment-7564914046): as 7 falhas engolidas do A115 passam pelo `telemetry.error`, com 1 evento cada, e a sessão refaz a busca no código antes de implementar;
  - #61 (issuecomment-7564914615): no painel do Sentry, a opção de não guardar IP, a regra que remove a localização e a conferência dos filtros de entrada (ASSUMPTION 2 da #71);
  - #83 (issuecomment-7564915228): `SENTRY_DSN` obrigatório em staging e produção, e os atributos do `<html>` conferidos num preview (D3 da #71).
- **Próximo:** o merge do #112, que o usuário vai fazer; depois a S56, a sincronia `docs/` com as 2 PROPOSTAs da #71.

### 09/12/2026 · Sessão acompanhada · Template de conteúdo para a equipe dos cursos

- **Pedido do usuário:** adiantar, em paralelo ao desenvolvimento, a preparação do conteúdo dos cursos, com um template base que nivele as equipes. As colunas e as validações definitivas ficam para as specs das próximas fatias.
- **Feito:** `conteudo/dg-formacao-template-conteudo-v0.xlsx`, com as abas Leia-me, Guia dos campos, Autores, Cursos, Aulas, Materiais e Listas. Cada aba de dados tem o cabeçalho na primeira linha, para sair como CSV. A coluna Situação diz o que falta em cada linha.
- **Fontes:** RN-02 e RN-16 (campos obrigatórios), RF-CUR-01 a 08, RF-APR-01, 02 e 05, RF-ADM-02, 03 e 17, o modelo v3 (seção 9.5) e as telas `curso.html`, `assistir.html` e `cursos.html` do protótipo.
- **Escolhas da sessão acompanhada, fora dos requisitos:** os tamanhos sugeridos dos textos (tirados dos textos do protótipo), as medidas das imagens (1920 × 1080 e 800 × 800), os nomes dos arquivos e a aula numerada no curso inteiro.
- **Conferência:** planilha recalculada no LibreOffice com linhas de teste (curso completo, incompleto e repetido; aula sem curso, com número repetido e com link de fora do YouTube; material de aula inexistente); a Situação saiu como esperado, sem erro de fórmula. Não foi aberta no Excel nem no Google Sheets.
- **Estimativa pedida pelo usuário (R1 a R5, sem specs):** 74 a 106 tickets e, com o resto da R0-B, 9 a 13 semanas no ritmo medido (31 tickets em 17 dias). Margem de erro de até 50%; a spec da R1 traz a primeira correção.
- **Próximo:** o mesmo da entrada anterior, a S56. O #112 já foi mergeado (`eda55c3`).

### 11/12/2026 · Sessão 56 · Sincronia `docs/` · R0 (spec B) · PROPOSTAs da #71, PR #113

- **Decisões do usuário antes da S56:** merge do #112 (`eda55c3`, a #71 fechou), com o aceite das ASSUMPTION da #71.
- **Tabela liberada pela sessão acompanhada (passo 4), com 5 ajustes:**
  1. o Sentry recebe nome, código e pilha, nunca a mensagem;
  2. uma falha de limpeza numa requisição que já termina em 500 fica só no log, para a requisição gerar um evento só;
  3. a skill não copia a lista das falhas engolidas e aponta para a #72;
  4. `sign-in-record-failed` e `sign-in-failed-sign-ins-update-failed` só terminam em 500 quando a sessão foi criada. Num login recusado a resposta é 401, e o Sentry não recebe nada;
  5. as linhas do próprio Better Auth vão só ao log, em qualquer nível, com o logout como exemplo.
- **Resumo:** a S56, em Sonnet, levou as 2 PROPOSTAs à `auth-identity` (HTTP-HANDLER.md), à `data-layer` (SKILL.md, "Logs") e ao `CLAUDE.md`, num commit (`8ca27e4`), no PR #113.
- **Portão:** o merge do #113 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (playbook, "Sincronia `docs/`"):**
  - tabela item a item revisada antes do commit → ok;
  - os 5 ajustes, conferidos no diff → ok;
  - `skill-identifiers.mjs`: 21 antes e 21 depois, nenhuma nova → ok;
  - `pnpm format:check` com exit 0 e o diff só com os 3 arquivos da tabela (+30 −12) → ok;
  - PR #113 sem reviews (é documentação), com CI verde (`ci`, CodeQL e as duas análises) e `mergeStateStatus` CLEAN, conferido pelo `gh` → ok;
  - uma resposta para cada PROPOSTA na #71 (7620042035 e 7620043260), conferidas pelo `gh` → ok.
- **Sinais:**
  - A115, 2ª ocorrência: a lista da sessão acompanhada na #72 está incompleta e pede um complemento;
  - a B4.7 conta com o evento da B4.8 para o alerta de falha de envio de e-mail, mas a B4.8 só cobre o 429. Uma chave inválida do Resend pararia os e-mails sem aviso;
  - uma falha que o Better Auth captura e registra sozinho (o logout, por exemplo) fica só no log. Candidato para a #87: um monitor do Axiom para `better-auth-log` em nível `error`.
- **Cota (S56):** 5 h: 9% · semana: 85% (fim da S55) → 90%; a semana vira em 11/12, às 12h59.
- **Harness:** nenhuma mudança de template. Na jornada: A115 e a linha de cota.
- **Pendentes do usuário:** o merge do #113; os complementos na #72 e na #87; o modelo da #72; a #61.
- **Próximo:** a S57, #72, depois da virada da semana, com o plano conferido pela sessão acompanhada antes da `/ship-ticket`.

### 11/12/2026 · Sessão acompanhada · Complementos da #72 e da #87

- **Feito, com a aprovação do usuário:**
  - #72 (issuecomment-7620261121): as duas falhas do login recusado entram na lista, as duas falhas de limpeza ficam de fora com o motivo, e uma falha de envio que não é 429 gera no máximo um evento por dia;
  - #72: rótulo `model:opus`, porque o ticket passou a mexer no login e na redefinição de senha. O corpo ainda diz "Sonnet", e o rótulo vale;
  - #87 (issuecomment-7620261580): decidir se um monitor do Axiom avisa dos registros `better-auth-log` em nível `error`, dentro do limite de 3 monitores.
- **Próximo:** o merge do #113, do usuário; a S57, #72, em Opus, depois da virada da semana.

### 11/12/2026 · Sessão 57 · F6 · R0 (spec B) · ticket #61, critério B1.1

- **Decisões do usuário antes da S57:** merge do #113 (`2734c09`); adiantar a preparação da #61 antes da #72. A jornada previa a S57 para a #72, que passa a ser a S58.
- **Resumo:** a S57, em Sonnet, publicou na #61 o inventário e o roteiro das contas (issuecomment-7622564756). A pedido do usuário, gravou também uma versão de trabalho fora do repositório. Nenhuma conta foi criada, e não houve código nem PR.
- **Portão:** a B1.1 pede a leitura e a aprovação do usuário, pendentes. A sessão acompanhada recomenda aprovar depois das correções abaixo. A #61 segue aberta.
- **Conferência (B1.1):**
  - as 9 contas, com plano, região, quem cria e o que não muda depois → ok;
  - variáveis e segredos com nome, lugar, escopo, validade e rotação, comparados com o `.env.example` e o `script-env.ts` → ok;
  - a nota da cota do Resend e a dos 2 projetos do Supabase → ok;
  - os itens do comentário do Sentry de 09/12 → ok;
  - nenhum valor de segredo no comentário → ok;
  - o comentário manda colar "o checklist abaixo", mas o checklist só está na versão de trabalho → falta;
  - o comando da parte 1 do script de papéis → falta: sem `sslmode`, a conexão sai sem criptografia (A116). Medido com um servidor falso local: a URL do roteiro abre em texto claro; com `sslmode=verify-full&sslrootcert=<CA>` abre em TLS, e recusa a CA errada e o nome de host errado;
  - reviews, CI e `Métricas:` → não se aplica (sem código).
- **Pesquisa da sessão acompanhada (11/12):**
  - a Vercel tem 2FA próprio e o exige de todos os usuários até 20/01/2027 (vercel.com/docs/two-factor-authentication);
  - o Resend tem MFA (resend.com/changelog/multi-factor-authentication), e o plano gratuito aceita domínio em qualquer região (resend.com/changelog/three-domains-on-the-free-tier);
  - o Better Stack tem 2FA (betterstack.com/docs/uptime/two-factor-authentication);
  - o Supabase aceita conexão sem SSL por padrão e tem a opção de exigir (supabase.com/docs/guides/platform/ssl-enforcement);
  - não confirmados: 2FA próprio no Axiom, cartão na assinatura do R2 e se a CA do Supabase é a mesma em todos os projetos.
- **Sinais:**
  - A116 e A117 novos;
  - se a CA do Supabase for a mesma nos dois projetos, o caso negativo da B3.7 (#82, "com a CA de outro projeto, a conexão falha") não se prova com ela e pede uma CA estranha. O usuário compara os dois arquivos baixados;
  - se o Axiom não tiver 2FA, a B1.2 não se cumpre ao pé da letra nessa conta;
  - o exemplo `https://api.axiom.co` do `.env.example` contraria a documentação do Axiom, segundo o relatório. A #83 confere.
- **Cota (S57):** 5 h: 20% · semana: 90% (fim da S56) → 91%; a semana vira em 11/12, às 12h59.
- **Harness:** nenhuma mudança de template. Na jornada: A116, A117 e a linha de cota.
- **Pendentes do usuário:** as decisões D1 a D5 da #61; a correção do roteiro e o complemento na #61; a criação das contas.
- **Próximo:** a S58, #72, em Opus, depois da virada da semana. A #61 corre em paralelo, com o usuário, e bloqueia a #78.

### 11/12/2026 · Sessão acompanhada · Correções do roteiro da #61

- **Feito, com a aprovação do usuário:**
  - #61 (issuecomment-7622972573): a URL da parte 1 com TLS verificado, a verificação em duas etapas da Vercel, do Resend e do Better Stack, a base da D2 e da D5, a instalação do `age` e o checklist que faltava. Vale sobre o comentário da S57;
  - a versão de trabalho do roteiro, fora do repositório, com as mesmas correções;
  - #79 (issuecomment-7622973160): a parte 1 do script de papéis recusa conexão sem `verify-full` e a CA quando o host não é local (candidato do A116).
- **Pendentes do usuário:** as decisões D1 a D5, a aprovação da B1.1 e a criação das contas.
- **Próximo:** a S58, #72, em Opus, depois da virada da semana.

### 11/12/2026 · Sessão acompanhada · Plano da #72 liberado e complemento da #87

- **Plano da S58 (#72), feito antes da virada da semana:** liberado com 4 ajustes: um 429 de código desconhecido conta como falha inesperada, e não como rate limit; o e-mail falso também executa a ação de falha; uma falha nessa ação não muda o envio; a tabela cobre o envio pedido fora de uma requisição. As falhas que o Better Auth engole ficam fora da #72, com a #87. A falha da marca diária gera um evento por falha, sem limite.
- **Conferência:** a busca das falhas engolidas foi refeita no código, e a tabela cobre todas. O comentário ASSUMPTION da #72 (issuecomment-7623617407) traz os 4 ajustes, as 2 respostas e a tabela final → ok.
- **Publicado, com a aprovação do usuário:** #87 (issuecomment-7623626366): um alerta por evento para os avisos diários, porque a regra de issue nova dispara só na primeira vez, e os três casos do Better Auth que servem de base para a decisão do monitor do Axiom.
- **Próximo:** o usuário digita `/ship-ticket 72` depois das 12h59.

### 11/12/2026 · Sessão 58 · F6 + F7 · R0 (spec B) · ticket #72, PR #114

- **Decisões do usuário antes da S58:** começar o plano antes da virada da semana e a `/ship-ticket 72` depois dela, na mesma sessão; o plano liberado com 4 ajustes (entrada anterior).
- **Resumo:** a S58, em Opus (`model:opus`), entregou a #72 no PR #114 (`Closes #72`), com dois commits (`54d0087` e `01ace74`), 16 arquivos (+1369 −79) e sem migration.
- **Portão:** o merge do #114 está pendente e é do usuário. A sessão acompanhada recomenda o merge e o aceite das ASSUMPTION.
- **Conferência (DoD):**
  - `format:check`, `typecheck`, `lint` e `test` (1.067 passam e 44 falhas esperadas) com exit 0 no `01ace74`, com o comando e a saída no PR → ok;
  - vermelho antes do verde em cada critério, na tabela do PR, com as mutações marcadas → ok;
  - 8 findings com veredito (4 fix, 4 accept, 0 reject) → ok;
  - ASSUMPTION com os 7 itens e a tabela final das falhas engolidas (issuecomment-7623617407), e os 4 ajustes do plano no código (`attempt.ts`, `resend.ts`, `emails.ts`) → ok;
  - PR #114 com CI verde (`ci`, CodeQL e as duas análises) no `01ace74` e `mergeStateStatus` CLEAN, conferido pelo `gh` → ok;
  - `Métricas:` (`modelo=opus · findings=4/4/0 · assumptions=7 · ci-vermelho=0`) e PROPOSTA (issuecomment-7629756872) na #72 → ok;
  - `build` e `test:e2e` não rodaram localmente: o ticket não os pede, e o CI os roda → não se aplica.
- **Sinais:**
  - nenhum bug de correção nos reviews em Opus, com o plano conferido antes; nenhuma ASSUMPTION fora do plano (contraste com o A110 e o A112);
  - A114, 2ª ocorrência; A118 e A119 novos;
  - a PROPOSTA tira da `data-layer` a seção "Unverified: swallowed failures that still go only to the log", que a #72 resolveu. Até a sincronia, a skill pré-carregada pelo implementer descreve um estado que não vale mais;
  - o `MaxListenersExceededWarning` do `pnpm test` segue desde a #71, sem efeito no resultado;
  - o aviso do PR sobre o agrupamento dos eventos diários já está na #87 (issuecomment-7623626366).
- **Cota (S58):** 5 h: 48% · semana: 7% na semana nova, que virou em 11/12, às 12h59.
- **Harness:** nenhuma mudança de template. Na jornada: A114, A118, A119 e a linha de cota.
- **Pendentes do usuário:** o merge do #114; a #61.
- **Próximo:** a S59, sincronia `docs/` com a PROPOSTA da #72, depois do merge; em seguida a S60, #73 (`model:opus`, desbloqueada).

### 11/12/2026 · Sessão 59 · Sincronia `docs/` · R0 (spec B) · PROPOSTA da #72, PR #115

- **Decisões do usuário antes da S59:** merge do #114 (`2b69112`, a #72 fechou), com o aceite das ASSUMPTION da #72.
- **Tabela liberada pela sessão acompanhada (passo 4), com ajustes:** os itens 1 a 7 como propostos; o registro de `sign-in-session-delete-failed` como "não verificado por teste"; E1 a E3 aceitos, o E3 com a remissão à regra do `onFailure`; E4 (`passwordResetRequest`) e E5 (staff gate) achados pela sessão acompanhada; a busca de cada nome de evento da ASSUMPTION nas skills, no `CLAUDE.md` e em `docs/`; a linha `_No código_` no verbete.
- **Resumo:** a S59, em Sonnet, levou a PROPOSTA e os E1 a E5 a 5 arquivos de skill e ao `GLOSSARY.md`, num commit (`b30f626`), no PR #115.
- **Portão:** o merge do #115 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (playbook, "Sincronia `docs/`"):**
  - tabela revisada antes do commit, e os ajustes no diff → ok;
  - a busca dos nomes de evento não achou nada além do E1 a E5 → ok;
  - `skill-identifiers.mjs`: 21 antes e 21 depois, a mesma lista → ok;
  - `pnpm format:check` com exit 0 e o diff só com os 6 arquivos da tabela (+48 −18) → ok;
  - PR #115 sem reviews (é documentação), com CI verde (`ci`, CodeQL e as duas análises) e `mergeStateStatus` CLEAN, conferido pelo `gh` → ok;
  - resposta item a item à PROPOSTA na #72 (issuecomment-7631877772) → ok.
- **Sinais:**
  - A115, mesma família: a primeira lista de textos defasados da S59 tinha 3 dos 5. A busca pelos nomes de evento, pedida na liberação, fechou a lista;
  - A120 novo;
  - atritos sem custo: o hook bloqueou um `sleep` (a `/ship-ticket` já usa `gh pr checks --watch`), o `gh pr checks` não viu os checks logo depois de criar o PR, e o Grep omitiu linhas longas das skills.
- **Pesquisa para a #73 (11/12):** a Vercel trata o Cron Jobs como legado e documenta a migração para Schedules. O `Authorization: Bearer <CRON_SECRET>` não muda, mas Schedules chama por POST, e o Cron Jobs por GET. Manter os dois agendamentos roda a rota duas vezes. No Hobby, Schedules permite até uma execução a cada 15 min (https://vercel.com/docs/schedules/migrate-from-cron-jobs, https://vercel.com/docs/schedules).
- **Cota (S59):** 5 h: 61% (a janela da S58 continuou) · semana: 7% → 8%; a semana vira em 18/12, às 12h59.
- **Harness:** nenhuma mudança de template. Na jornada: A120 e a linha de cota.
- **Pendentes do usuário:** o merge do #115; a #61.
- **Próximo:** a S60, #73, em Opus, com o plano conferido pela sessão acompanhada antes da `/ship-ticket`.

### 11/12/2026 · Sessão acompanhada · Passagem para uma sessão acompanhada nova

- **Motivo:** o contexto desta sessão acompanhada pesou. O usuário abre uma nova com `prompt-sessao-acompanhada.md`, e o ritual retoma daqui.
- **Estado:** o #115 foi mergeado (`deeb49b`). Nenhum PR aberto. A S60 (#73, Opus) recebeu o prompt de abertura e vai parar no passo 3, com o plano, sem código.
- **O que conferir no plano da S60, pedido no prompt:**
  1. Cron Jobs (`crons`, GET) ou Schedules (`schedules`, POST por padrão), com as fontes e a recomendação da sessão. O critério B4.11 diz "Vercel Cron", e a escolha é do usuário. Os fatos da Vercel estão na entrada da S59;
  2. a comparação do segredo em tempo constante, inclusive com tamanhos diferentes, e o `CRON_SECRET` em cada ambiente (validação da configuração e inventário de variáveis, B7.8);
  3. a rota dinâmica com Cache Components, e fora do rate limit e do proxy, se for o caso;
  4. a ordem das três limpezas (A2.14, A2.21 e A5.7), o que a #73 faz quando uma falha, e a fronteira com a #74 (`job_runs`, falha por limpeza e heartbeat) e com a #75 (volume);
  5. a prova de que as limpezas não ficam expostas por nenhuma outra rota;
  6. o seam 5 (401 sem o cabeçalho, 200 com ele), com o segredo do E2E e o build;
  7. os nomes públicos novos, com o termo do `GLOSSARY.md` de cada um (A79).
- **Depois do plano liberado:** a S60 publica a ASSUMPTION na #73, e o usuário digita `/ship-ticket 73` na mesma sessão, sem `/clear` (A114).
- **Pendentes do usuário:** a decisão de Cron Jobs ou Schedules, no plano da S60; a #61 (contas, com o roteiro corrigido).

### 11/12/2026 · Sessão acompanhada · Plano da S60 (#73) conferido

- **Conferência dos 7 pontos pedidos:** todos cobertos. Fatos do plano conferidos no `deeb49b`: o `matcher` do proxy cobre só `/conta` e `/backoffice`; as três limpezas existem em `src/data/auth` e `src/data/audit`; `telemetry.error` leva a falha ao log só por `loggable()`; `src/jobs/` é a camada de jobs da 9.12.1 (tabela de camadas dos requisitos); o termo "Job diário" existe no `GLOSSARY.md`; `vercel.json` ainda não existe; a `auth-identity` ainda diz "The job's route does not exist yet".
- **Ajustes pedidos:**
  1. a regra nova de `no-restricted-imports` não pode sobrescrever as atuais: o `eslint.base.mjs` avisa que a regra troca as opções em cada bloco que casa, e cada bloco lista o conjunto completo. O `boundaries.test.ts` prova que um arquivo coberto pelos dois blocos (a rota e `src/jobs`) ainda recusa um pacote de provedor e um arquivo interno de outro módulo;
  2. a rota lê o cabeçalho antes de qualquer desvio pelo segredo. Sem isso, o build sem `CRON_SECRET` (o do CI) poderia pré-renderizar um 401 estático. A linha `ƒ /api/jobs/daily` vem desse build;
  3. o `CRON_SECRET` obrigatório em staging pede o valor também no Preview da Vercel, diferente do de produção. A ASSUMPTION cita a #78 e o inventário da B1.1;
  4. o teste do seam 7 confere só a chave `crons` do `vercel.json`, porque a #78 e a #84 podem acrescentar outras;
  5. se o Context7 mostrar que o `importNames` não pega `import * as` ou um `export … from`, a regra cobre esses casos, ou a ASSUMPTION registra o limite junto do `import()`.
- **Decisão do usuário:** `crons` com GET ou `schedules`. A sessão acompanhada recomenda `crons` com GET (fontes do plano e da entrada da S59).
- **Próximo:** a S60 publica a ASSUMPTION na #73 com os ajustes, e o usuário digita `/ship-ticket 73` na mesma sessão, sem `/clear` (A114).
- **Publicado, com a aprovação do usuário:** #78 (issuecomment-7632558022): o `CRON_SECRET` também no Preview, com um valor diferente do de produção, e as regras do valor que o plano da #73 fixou. A regra vale no `main` com o merge do PR da #73.

### 11/12/2026 · Sessão 60 · F6 + F7 · R0 (spec B) · ticket #73, PR #116

- **Decisões do usuário antes da S60:** `crons` com GET, e não `schedules`; o plano liberado com os ajustes 3 a 7 (entrada "Plano da S60 (#73) conferido"); as ASSUMPTION 2 a 5 aceitas.
- **Resumo:** a S60, em Opus (`model:opus`), entregou a #73 no PR #116 (`Closes #73`), com dois commits (`78d2618` e `b22019e`), 38 arquivos (+986 −16) e sem migration.
- **Portão:** o merge do #116 está pendente e é do usuário. A sessão acompanhada recomenda o merge e o aceite das duas ASSUMPTION.
- **Conferência (DoD):**
  - `format:check`, `typecheck`, `lint` e `test` (1.119 passam e 44 falhas esperadas) com exit 0 no `b22019e` → ok;
  - seam 5: `CRON_SECRET= pnpm build` com `ƒ /api/jobs/daily` (ajuste 4) e `pnpm test:e2e` com 76 passando, no `78d2618`. O `b22019e` mexe só no lint e nos testes de fronteira, e o CI roda o build e o E2E nele → ok;
  - 18 findings com veredito (5 fix, 8 accept, 5 reject). Os 5 reject conferidos no PR: dois cobertos pelo plano (#1 e #17), dois são skill atrasada e viraram PROPOSTA (#5 e #9), e o #8 (`src/infra/scheduler`) se apoia na ADR-0009 → ok;
  - ASSUMPTION do plano (issuecomment-7632584715) e do implementer (issuecomment-7633401412), esta com os nomes das contagens e os arquivos de teste isentos → ok;
  - PR #116 com CI verde (`ci`, CodeQL e as duas análises) e `mergeStateStatus` CLEAN no `b22019e`, conferido pelo `gh` → ok;
  - `Métricas:` (`modelo=opus · findings=5/8/5 · assumptions=5 · ci-vermelho=0`) e duas PROPOSTAs (issuecomment-7633403098 e issuecomment-7637674634) → ok.
- **Sinais:**
  - nenhum bug de correção nos reviews em Opus com o plano conferido antes, como na S58;
  - o ajuste 3 (a regra de imports sobrescrevendo as atuais) foi achado na conferência do plano, não nos reviews;
  - A92, 2ª ocorrência; A121, A122 e A123 novos. O A121 é o que mais pesa: um teste de 3 min com timeouts aleatórios pode deixar o CI instável;
  - a ASSUMPTION 1 do implementer nomeia a contagem `securityEvents`, e o plano dizia `purgedSecurityEvents`. Sem efeito: a #74 pode renomear ao levar ao `job_runs`.
- **Cota (S60):** 5 h: 15% (a janela virou durante os reviews) · semana: 8% → 16%.
- **Harness:** nenhuma mudança de template. Na jornada: A92 (2ª ocorrência), A121 a A123.
- **Pendentes do usuário:** o merge do #116; a #61.
- **Próximo:** a S61, sincronia `docs/` com as duas PROPOSTAs da #73, depois do merge; em seguida a S62, #74 (`model:opus`), com o plano conferido antes da `/ship-ticket`.

### 12/12/2026 · Sessão acompanhada · Tabela da S61 liberada

- **Decisões do usuário antes da S61:** merge do #116 (`f1b6299`, a #73 fechou), com o aceite das duas ASSUMPTION da #73.
- **Conferência da tabela:** os fatos conferidos na branch `docs/skills-daily-job`: o texto da `auth-identity`, a tabela de camadas da `next-architecture`, a `data-layer` (Unverified do `job_runs`), os nomes dos testes citados e a regra do `_No código_` no cabeçalho do `GLOSSARY.md`.
- **Liberada, com ajustes:**
  - itens 1 a 3 como propostos. O "só GET" e o tempo constante ficam como "não verificado por teste", com o motivo; o item 2 cita também o E2E (`e2e/daily-job.spec.ts`, seam 5);
  - item 4 entra: é a regra do cabeçalho do glossário, não um termo novo;
  - candidato da `data-layer` vira item 5: a seção cita a #74 pelo número, porque o implementer da #74 pré-carrega a skill;
  - candidato da camada de infraestrutura vira item 6, com a prova em `boundaries.test.ts` ("provider SDKs stay in the infrastructure layer (A6.1)"). A #74 põe o ping de heartbeat atrás de uma interface dessa camada;
  - Interface, Ações e Composição ficam como candidatos, sem item.
- **Próximo:** a S61 aplica a tabela, abre o PR e responde na #73.

### 12/12/2026 · Sessão 61 · Sincronia `docs/` · R0 (spec B) · PROPOSTAs da #73, PR #117

- **Decisões do usuário antes da S61:** merge do #116 (`f1b6299`); tabela liberada com os itens 1 a 6 (entrada anterior).
- **Resumo:** a S61, em Sonnet, levou as duas PROPOSTAs da #73 e os itens 5 e 6 a três skills e ao `GLOSSARY.md`, num commit (`c77157f`), no PR #117 (4 arquivos, +27 −10).
- **Portão:** o merge do #117 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (playbook, "Sincronia `docs/`"):**
  - tabela revisada antes do commit, com os ajustes no diff → ok;
  - `skill-identifiers.mjs`: 20 antes e 20 depois, os mesmos itens → ok;
  - cada nome de teste citado existe no código, conferido por busca (fecha o risco do A120 nesta sincronia) → ok;
  - `pnpm format:check` com exit 0, e o diff só com os 4 arquivos da tabela, conferido pelo `gh` → ok;
  - PR #117 sem reviews (é documentação), com CI verde e `mergeStateStatus` CLEAN no `c77157f` → ok;
  - resposta item a item na #73 (issuecomment-7653033753) → ok.
- **Sinais:**
  - a S61 trocou também a terceira menção ("until then the ticket wins") por #74, sem ordem. O pedido citava "as duas menções", e a intenção cobria as três. Aceito; a sessão registrou a mudança no PR e na #73;
  - A124 e A125 novos;
  - o prompt da S61 citou "Sincronia docs/" sem a crase do título da seção, e a busca pelo título falhou. Os prompts da sessão acompanhada citam o título como o arquivo o escreve.
- **Cota (S61):** 5 h: 6% · semana: 16% → 17%.
- **Harness:** nenhuma mudança de template. Na jornada: A124 e A125.
- **Pendentes do usuário:** o merge do #117; a #61.
- **Próximo:** a S62, #74 (`model:opus`), com o plano conferido pela sessão acompanhada antes da `/ship-ticket`.

### 12/12/2026 · Sessão acompanhada · Plano da S62 (#74) conferido

- **Decisões do usuário antes da S62:** merge do #117 (`7c383dd`).
- **Conferência dos pontos a a g:** todos cobertos. Conferido no `main`:
  - a parte 2 do roles script é o lugar das exceções de privilégio (MIGRATIONS.md);
  - a lista `cleanups` do `eslint.base.mjs` é o mecanismo da B4.11;
  - as tabelas ficam no schema `app`, fora da Data API do Supabase;
  - a #78 cria os heartbeats do Better Stack antes da produção, então a variável obrigatória em production não trava o primeiro deploy;
  - a #85 já espera que uma execução no staging não pingue o heartbeat (mesmo desenho do backup);
  - a seção 9.5 dos requisitos descreve `job_runs` com as colunas do plano.
- **Ajustes pedidos:**
  1. o `e2eEnvironment` e o `src/test/db/environment.ts` limpam `DAILY_JOB_HEARTBEAT_URL`, como já fazem com as variáveis da Vercel e o `SENTRY_DSN` (A109);
  2. a decisão 5 muda: `recordJobRun` entra na lista `cleanups` do lint, porque a spec decide que só o job grava. A prova estende o exemplo ruim que existe; se precisar de caso novo, um só (A121);
  3. o padrão de 30 s do `connect_timeout` do postgres.js é conferido no Context7 e registrado na ASSUMPTION;
  4. o "cron só roda na produção" vem da leitura da S60 (tabela do plano da #73, "Preview: só roda na produção").
- **Decisão do usuário:** heartbeat na opção A (critério literal) ou B (`/fail` do Better Stack). A sessão acompanhada recomenda a A agora; a B entra na #87 depois de testada num heartbeat de teste.
- **Próximo:** a S62 publica a ASSUMPTION na #74, e o usuário digita `/ship-ticket 74` na mesma sessão, sem `/clear` (A114).

### 12/12/2026 · Sessão 62 · F6 + F7 · R0 (spec B) · ticket #74, PR #118

- **Decisões do usuário antes da S62:** heartbeat na opção A; o plano liberado com os ajustes 3 a 6 e a decisão 5 trocada (entrada "Plano da S62 (#74) conferido").
- **Resumo:** a S62, em Opus (`model:opus`), entregou a #74 no PR #118 (`Closes #74`), com dois commits (`fa35474` e `cebb9e8`), 40 arquivos (+2053 −82) e a migration `0009_create-job-runs.sql`.
- **Portão:** o merge do #118 está pendente e é do usuário. A sessão acompanhada recomenda o merge e o aceite das duas ASSUMPTION.
- **Conferência (DoD):**
  - `format:check`, `typecheck`, `lint` e `test` (1.144 passam e 44 falhas esperadas) com exit 0 → ok;
  - `pnpm build` com `ƒ /api/jobs/daily` e `CI=true pnpm test:e2e` com 76 passando → ok;
  - 17 findings com veredito (7 fix, 9 accept, 1 reject). O reject (#12, `measureDatabaseSize` no `audit`) segue o plano liberado → ok;
  - ASSUMPTION do plano (issuecomment-7653388707) e do implementer (issuecomment-7653935885) → ok;
  - PR #118 com CI verde (`ci`, CodeQL e as duas análises) e `mergeStateStatus` CLEAN no `cebb9e8`, conferido pelo `gh` → ok;
  - `Métricas:` (`modelo=opus · findings=7/9/1 · assumptions=6 · ci-vermelho=0`) e duas PROPOSTAs (issuecomment-7653936724 e issuecomment-7654663200) → ok.
- **Sinais:**
  - **bug de privacidade pego no review:** a URL do heartbeat, que é segredo, vazava pelo span do fetch e pelo breadcrumb do Sentry. A correção vale para toda URL absoluta: span e breadcrumb levam só a origem. A conferência do plano não pegou (A126);
  - a ASSUMPTION 1 do implementer faz o bootstrap do primeiro admin (#86, no PC do usuário) pedir a configuração inteira da produção, inclusive `CRON_SECRET` e `DAILY_JOB_HEARTBEAT_URL`, que ele não usa. É mais segredo de produção no PC. Candidato para a retro da spec B: os scripts validam só as variáveis que usam;
  - A92 (3ª), A118 (2ª) e A122 (2ª, agora com custo e com o sintoma oposto ao da S60); A126 novo;
  - cota da S62 mais alta que a da S60 (semana +9 pontos, contra +8), com o dobro de linhas.
- **Cota (S62):** 5 h: 67% · semana: 17% → 25%.
- **Harness:** nenhuma mudança de template. Na jornada: A92, A118 e A122 atualizados; A126.
- **Pendentes do usuário:** o merge do #118; a #61; o comentário na #86 (proposto).
- **Próximo:** a S63, sincronia `docs/` com as duas PROPOSTAs da #74 e o A122, depois do merge; em seguida a S64, #75 (`model:opus`).
- **Publicado, com a aprovação do usuário:** #86 (issuecomment-7656108915): o bootstrap pede também `CRON_SECRET` e `DAILY_JOB_HEARTBEAT_URL` (esta a partir do merge do #118), com os valores só na sessão do terminal; validar só o que cada script usa fica como candidato da retro da spec B.

### 12/12/2026 · Sessão acompanhada · Tabela da S63 liberada

- **Decisões do usuário antes da S63:** merge do #118 (`e6440ff`, a #74 fechou), com o aceite das duas ASSUMPTION da #74.
- **Conferência:** a tabela cobre os 4 itens da PROPOSTA C1 e os 2 da C2. As skills não tinham regra de telemetria para spans e breadcrumbs (busca por Sentry, trace, span e breadcrumb no `main`), então o item 5 é texto novo onde a PROPOSTA o pôs. A explicação do A122 vem do código (`e2e/support/environment.ts`, `src/app/layout.tsx` e `e2e/error-reporting.spec.ts`) e fecha o sintoma da S60; o da S62 fica sem causa isolada, e a linha nova o cobre ao exportar tudo o que o build lê.
- **Liberada, com ajustes:**
  - 1a a 1e, 2, 3, 4a, 4b e A122 como propostos;
  - 4c: a skill descreve a regra e não cita o texto da mensagem do lint, que nenhum teste confere. Some a ressalva de "não verificado";
  - 5: entra onde está. A regra geral é citada pelas funções (`originsOnly`, `attributesWithOriginsOnly` e `originOf`), e o texto diz que os testes provam o caso do ping do heartbeat;
  - E1 entra: a "Second exception" da `auth-identity` lista as funções que pulam o portão, e a #74 criou duas.
- **Próximo:** a S63 aplica a tabela, abre o PR e responde na #74.

### 12/12/2026 · Sessão 63 · Sincronia `docs/` · R0 (spec B) · PROPOSTAs da #74 e A122, PR #119

- **Decisões do usuário antes da S63:** merge do #118 (`e6440ff`); tabela liberada com 4c e 5 ajustados e o E1 aceito (entrada anterior).
- **Resumo:** a S63, em Sonnet, levou as duas PROPOSTAs da #74 e o E1 a três skills e corrigiu a linha do E2E no `CLAUDE.md` do projeto, num commit (`9c1fb10`), no PR #119 (5 arquivos, +42 −29).
- **Portão:** o merge do #119 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (playbook, "Sincronia `docs/`"):**
  - tabela revisada antes do commit, com os ajustes no diff → ok;
  - `skill-identifiers.mjs`: 20 antes e 20 depois, a mesma lista → ok;
  - os 45 nomes de teste citados nas skills existem no código → ok;
  - a linha nova do E2E foi rodada como está escrita: build com exit 0 e 76 passando → ok;
  - `pnpm format:check` com exit 0, e o diff só com os 5 arquivos da tabela, conferido pelo `gh` → ok;
  - PR #119 sem reviews (é documentação), com CI verde e `mergeStateStatus` CLEAN no `9c1fb10` → ok;
  - resposta item a item na #74 (issuecomment-7656642065) → ok.
- **Sinais:**
  - a S63 trocou "counts alone" por "numbers alone … or nothing" na "Second exception", dentro da liberação do E1, porque o tamanho do banco é em bytes. Aceito;
  - A92 (4ª, evitada), A120 (2ª); A122 fechado;
  - o bloqueio do `.env.local` pelo modo auto funcionou como deve. Não vale abrir exceção só para isolar a causa da S62, que a linha nova já cobre.
- **Cota (S63):** 5 h: 77% (a janela da S62 continuou) · semana: 25% → 26%.
- **Harness:** nenhuma mudança de template. Na jornada: A92, A120 e A122 atualizados.
- **Pendentes do usuário:** o merge do #119; a #61.
- **Próximo:** a S64, #75 (`model:opus`), com o plano conferido pela sessão acompanhada antes da `/ship-ticket`.

### 12/12/2026 · Sessão acompanhada · Plano da S64 (#75) conferido

- **Decisões do usuário antes da S64:** merge do #119 (`a8fa834`).
- **Conferência dos pontos a a f:** todos cobertos, com fontes atuais (Postgres 17 e Vercel). O raciocínio da corrida confere com o comentário do módulo:
  - a trava fica na instrução 1, que espera o insert do perfil;
  - a releitura fica na instrução 2, com snapshot novo;
  - o `now()` é fixo na transação, então a instrução 2 não alcança conta que a 1 não travou, salvo o resíduo da conta de equipe que perde o papel entre as duas, que o sign-up não alcança;
  - o snapshot único do CTE vale só dentro da instrução 2.
- **Conferido no `main`:** as 5 tabelas com chave para a conta têm índice na coluna, e o helper `statementsSentDuring` existe (NF-6). As versões instaladas são `next` 16.5.0 e `better-auth` 1.7.29. As linhas "Next.js 16.4" e "Better Auth 1.7" do prompt da sessão acompanhada ficaram para trás; vale o `package.json`.
- **Ajuste pedido:** a ASSUMPTION 1 (`maxDuration = 300`) registra que depende do fluid compute ligado no projeto da Vercel (#78), com a fonte. Sem ele, o máximo do Hobby é menor.
- **Decisão do usuário:** as 3 ASSUMPTION. A sessão acompanhada recomenda aceitar.
- **Próximo:** a S64 publica a ASSUMPTION na #75, e o usuário digita `/ship-ticket 75` na mesma sessão, sem `/clear` (A114).

### 12/12/2026 · Sessão 64 · F6 + F7 · R0 (spec B) · ticket #75, PR #120

- **Decisões do usuário antes da S64:** as 3 ASSUMPTION do plano aceitas, com o ajuste do fluid compute (entrada "Plano da S64 (#75) conferido").
- **Resumo:** a S64, em Opus (`model:opus`), entregou a #75 no PR #120 (`Closes #75`), com dois commits (`efd6adb` e `1119433`), 7 arquivos (+280 −35) e sem migration.
- **Portão:** o merge do #120 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (DoD):**
  - `format:check`, `typecheck`, `lint` e `test` (1.147 passam e 44 falhas esperadas, 300 s) com exit 0 → ok;
  - 9 findings com veredito (6 fix, 1 accept, 2 reject). Os 2 reject conferidos no PR: um segue a doc do Postgres 17, o outro a convenção dos helpers de teste locais → ok;
  - ASSUMPTION do plano (issuecomment-7660130954), com o máximo do Hobby sem fluid compute marcado como não verificado → ok;
  - PR #120 com CI verde (`ci`, CodeQL e as duas análises) e `mergeStateStatus` CLEAN no `1119433`, conferido pelo `gh` → ok;
  - `Métricas:` (issuecomment-7661484276) e PROPOSTA (issuecomment-7660440688) → ok, com a contagem de ASSUMPTION inflada (A127: são 3, e não 5);
  - tempo do passo `pnpm test` no CI antes e depois, pedido na liberação → ok (+61 s).
- **Sinais:**
  - nenhum bug de correção nos reviews em Opus com o plano conferido; o fix mais sério foi um limite oculto de 60 s no teste dos 70 mil, que o faria falhar num CI mais lento;
  - o helper `statementsSentDuring` passou a ignorar a leitura de `pg_type` do driver, que dependia do número de conexões;
  - A127 e A128 novos;
  - o `pnpm db:up` num pipe escondeu o Docker parado. O `CLAUDE.md` do projeto já avisa; foi erro da sessão, sem custo relatado.
- **Cota (S64):** 5 h: 29% · semana: 26% → 31%.
- **Harness:** nenhuma mudança de template. Na jornada: A127 e A128.
- **Pendentes do usuário:** o merge do #120; a #61; o comentário do fluid compute na #78 (proposto).
- **Próximo:** a S65, #76 (health check), com o plano antes da `/ship-ticket`. A PROPOSTA da #75 espera a próxima sincronia `docs/`, junto da que a #76 gerar.
- **Publicado, com a aprovação do usuário:** #78 (issuecomment-7661748582): o fluid compute fica ligado no projeto da Vercel, e o primeiro deploy confirma os 300 s da rota do job diário.

### 12/12/2026 · Sessão acompanhada · Plano da S65 (#76) conferido

- **Decisões do usuário antes da S65:** merge do #120 (a #75 fechou).
- **Conferência dos pontos a a g:** todos cobertos, com fontes. O ponto de risco do prompt (rota pré-renderizada no build) tem a defesa e a prova: `connection()` e o 503 no servidor de banco desligado, que usa o mesmo build. Conferido no `main`:
  - `postgres` ^4.2.0 no `package.json`;
  - o `.env.example` põe o `dg_app` no pooler de transação nos ambientes hospedados;
  - o verbete "Release" existe e "Health check" não.
- **Ajustes pedidos:**
  1. o teste do servidor mudo não pode somar 10 s ao `pnpm test` (A128): `checkDatabase` recebe o prazo, com 5 s de padrão, e o servidor falso fecha na hora a conexão de cancelamento. A ASSUMPTION diz o pior caso real (cerca de 10 s);
  2. a ASSUMPTION cita o arquivo de tipos do `postgres` instalado onde está o `.signal()`;
  3. o timeout de 30 s do monitor do Better Stack, lido de um resumo, fica como não verificado na ASSUMPTION; a #87 o confere.
- **Achado do plano fora do escopo:** o README do postgres.js 4.2.0 diz que o Supavisor anterior à 2.10 trava consultas em pipeline no modo transação, e o cliente usa `max_pipeline` 100. A busca da sessão acompanhada não confirmou a versão do Supavisor do Supabase. A KB do Supabase descreve consultas penduradas do postgres-js em funções serverless (https://supabase.com/kb/troubleshooting/troubleshooting-connect_timeout-or-hanging-queries-in-vercel-serverless-functions-775f92). Candidato a conferência na #82 (staging).
- **Decisões do usuário:** as três do plano (sem Sentry no health check, prazo de 5 s, chave `release`). A sessão acompanhada recomenda aceitar as três.
- **Próximo:** a S65 publica a ASSUMPTION na #76, e o usuário digita `/ship-ticket 76` na mesma sessão, sem `/clear` (A114).
- **Publicado, com a aprovação do usuário:** #82 (issuecomment-7662406224): o staging confere o cliente do banco no pooler de transação (versão do Supavisor, `max_pipeline` 100 do cliente e consultas penduradas), e uma correção, se preciso, sai num ticket de código.
- **Pausa da S65 na `/ship-ticket 76`:** correções da revisão prontas e não commitadas: o `checkDatabase` passou a só parar de esperar no prazo, sem cancelar a consulta (pior caso da rota: 5 s), com teste de regressão de ~1 s para o pool ocupado. A suíte local parou no `boundaries.test.ts` (A121, 2ª ocorrência). A sessão pediu aval para seguir e deixar o CI julgar. A sessão acompanhada recomenda primeiro encerrar os processos que a própria sessão deixou rodando e repetir só o arquivo; se ainda falhar, seguir pelo CI, com a saída da falha no PR. A sessão também achou o nome da classe de erro minificado no log de produção (`d (3D000)`), candidato a ticket próprio.

### 13/12/2026 · Sessão 65 · F6 + F7 · R0 (spec B) · ticket #76, PR #121

- **Decisões do usuário antes da S65:** merge do #120 e as 3 decisões do plano aceitas (entrada "Plano da S65 (#76) conferido"). Durante a S65: seguir com o teste de lint falhando localmente, depois de encerrar os processos da sessão e repetir o arquivo. Não havia processo a encerrar, o arquivo passou e o fluxo seguiu sem exceção.
- **Resumo:** a S65 começou em Sonnet e escalou para Opus (issuecomment-7663128266). Entregou a #76 no PR #121 (`Closes #76`), com dois commits (`764cb0c` e `5735cad`), 10 arquivos (+336 −3) e sem migration. O verbete "Health check" entrou no `GLOSSARY.md`.
- **Portão:** o merge do #121 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (DoD):**
  - `format:check`, `typecheck`, `lint` e `test` (1.156 passam e 44 falhas esperadas, 67 arquivos) com exit 0, com `CI=true`, depois dos dois commits → ok;
  - `pnpm build` com `ƒ /api/health` (rota dinâmica, o risco do plano) e `pnpm test:e2e` com 78 passando → ok;
  - 5 findings com veredito (4 fix, 1 accept, 0 reject). O accept é o `vi.mock` repetido em dois arquivos, que o Vitest exige → ok;
  - ASSUMPTION do plano (issuecomment-7662406682) e a que troca o mecanismo do prazo (issuecomment-7663129476, `ASSUMPTION (substitui ...)`) → ok;
  - PR #121 com CI verde (`ci`, CodeQL e as duas análises) e `mergeStateStatus` CLEAN no `5735cad`, conferido pelo `gh` → ok;
  - `Métricas:` (issuecomment-7664918310: `sonnet→opus`, 4/1/0, `assumptions=3`, sem CI vermelho) e PROPOSTA (issuecomment-7662604922) → ok. A contagem bate com as 3 ASSUMPTION; o A127 não apareceu.
- **Sinais:**
  - escalada Sonnet → Opus por um bug de correção que veio do plano liberado pela sessão acompanhada (A129): o cancelamento do prazo na pool compartilhada. Passa a 2 os furos de correção na conferência de plano da spec B (A126 e A129), e as revisões pegaram os dois;
  - sem segunda rodada de revisão sobre o fix, e o PR diz por quê. O fix troca o mecanismo do prazo sem mudar assinatura, rota nem schema, e tem teste de regressão contra o Postgres local. Aceito;
  - A121 (6 estouros locais, `stuck` do Opus no passo 7): o de maior custo da spec B, e cada ticket que falta roda o arquivo. Vale um ticket do projeto antes da retro (decisão do usuário);
  - A118 (3ª ocorrência), A130 novo;
  - as skills `next-architecture` e `seo` dizem Next.js 16.4, e o instalado é 16.5.0, com a 16.5.1 no #122 do Dependabot. Vai à próxima sincronia `docs/`. As ADR-0006 e 0010 citam a 16.4 como registro da época e não mudam;
  - o nome de classe minificado no log de produção (`d (3D000)`): o `loggable` do `src/infra/telemetry/logger.ts` usa `error.name`, que perde o nome no build. Candidato a ticket próprio (decisão do usuário);
  - o `max_pipeline` e o Supavisor já estão na #82 (issuecomment-7662406224), e o "próximo passo" do relatório os repete.
- **Cota (S65):** 5 h: 0% (a janela virou) · semana: 31% → 36%.
- **Harness:** nenhuma mudança de template. Na jornada: A118 (3ª), A121 (fecho da S65), A129 e A130; linhas S60 a S65 na tabela de cota. No `prompt-sessao-acompanhada.md`, a versão do Next.js e das bibliotecas passa a vir do `package.json` do projeto.
- **Pendentes do usuário:** o merge do #121; os PRs #122, #123 e #124 do Dependabot; os tickets do A121 e do nome minificado (propostos); a #61, a #78 e a #86.
- **Próximo:** a S66, sincronia `docs/` com as PROPOSTAs da #75 e da #76 e a versão do Next.js nas skills, depois do merge do #121. Em seguida, a #77.

### 13/12/2026 · Sessão acompanhada · Tickets #125 e #126 abertos

- **Decisão do usuário:** abrir os dois tickets propostos na entrada da S65, fora das specs, como o #48.
- **Publicado, com a aprovação do usuário:**
  - #125, "Teste de lint das fronteiras estável e mais rápido" (A121): os casos e as expectativas ficam, o limite de 30 s não sobe, 5 rodadas locais seguidas sem timeout e o tempo no CI abaixo dos 62,8 s do merge da #75. O plano mede o tempo por caso antes de escolher o mecanismo;
  - #126, "Nome legível da classe do erro no log de produção": o `PostgresError` tira o nome de `this.constructor.name` (conferido em `node_modules/postgres/src/errors.js`), e o build minifica esse nome. O plano compara duas saídas com fontes atuais.
- **Rótulos:** `ready-for-agent` e `type:ticket`, em Sonnet, sem `model:opus`.
- **Próximo:** a S66 (sincronia `docs/`) continua a próxima sessão. Recomendação: a #125 vem antes da #77, porque cada ticket da spec B roda o arquivo de lint; a #126 vem antes da #87.

### 13/12/2026 · Sessão acompanhada · Merge do #121 e conflitos do Dependabot

- **Decisões do usuário:** merge do #121 (`39a1465`, a #76 fechou) e do #124 (`b529c28`, `better-auth` 1.7.30), as duas pela recomendação da entrada da S65.
- **Erro da sessão acompanhada (A131):** o #124 é atualização do Better Auth e devia ter passado antes por uma sessão do agente (B6.10, `docs/agents/dependabot.md`). O CI do PR rodou `pnpm test` e o E2E, mas faltou ler as notas da versão e comentar no PR. Remédio: a S66 faz a conferência depois do merge e comenta no #124.
- **Conflitos:** o merge do #124 mudou o `pnpm-lock.yaml`, e o #122 ficou com conflito (`DIRTY`); o #123 está sendo recalculado. O Dependabot refaz o rebase sozinho de um PR em conflito, ou com o comentário `@dependabot rebase`.
- **Recomendações:**
  - #122 (minor e patch, nenhuma do Better Auth): esperar o rebase do Dependabot ou pedi-lo, e fazer o merge com o CI verde, sem sessão do agente;
  - #123 (`@types/node` 26, major): fechar. O CI roda em Node 24, e a B6.10 pediria uma sessão do agente para um major que não serve ao runtime. O comentário `@dependabot ignore this major version` fecha o PR e não reabre o 26.
- **A tabela da S66 não chegou colada;** a liberação espera.

### 13/12/2026 · Sessão acompanhada · Comentários do Dependabot no #122 e no #123

- **Publicado, com a aprovação do usuário:**
  - #123 (issuecomment-7672833053): `@dependabot ignore this major version`. O Dependabot fechou o PR e não volta a propor o `@types/node` 26;
  - #122 (issuecomment-7672832700): `@dependabot rebase`, sem efeito. Às 13h05, antes do comentário, o Dependabot já tinha fechado o #122 e aberto o #127 no lugar, com 6 atualizações (as 5 do #122 mais o `jsdom` 31.1.0).
- **Recomendação:** merge do #127 com o CI verde, sem sessão do agente (nenhuma atualização é major nem do Better Auth).
- **Paralelo:** o usuário leva à S66 o passo extra da B6.10 do #124 (entrada anterior).

### 13/12/2026 · Sessão 66 (passo extra) · B6.10 do #124, feita depois do merge

- **Resumo:** a S66 leu as notas da 1.7.30 e conferiu o lockfile. Na `main` em `b529c28` rodou `CI=true pnpm test` (67 arquivos; 1.156 passam e 44 falhas esperadas) e `CI=true pnpm test:e2e` (78 passam), e comentou no #124 (issuecomment-7673219311).
- **Conferência (B6.10, `docs/agents/dependabot.md`):** notas lidas, com fonte e veredito por item → ok; `pnpm test` e `pnpm test:e2e` com a saída → ok; comentário no PR → ok, depois do merge (A131).
- **Achado fora das notas:** o `@better-auth/utils` sobe de 0.5.1 para 0.5.2, e a verificação de senha passa a comparar os hashes em tempo constante. O hash gerado não muda, então as senhas gravadas continuam valendo. Sem mudança de código.
- **Sinais:** A121, 3ª ocorrência, agora com dois casos. O ticket já existe (#125), e a S66 não abre outro.
- **Estado do Dependabot:** o #127 está CLEAN; o merge é do usuário, e a sessão acompanhada o recomenda.
- **Próximo:** a tabela da S66 para liberação.

### 13/12/2026 · Sessão acompanhada · Tabela da S66 liberada

- **Conferência:** a tabela cobre os 2 itens da PROPOSTA da #75, a regra e o teste da PROPOSTA da #76, e as 2 ocorrências de "16.4" em `.claude/skills/`. Conferido no `main`:
  - nenhum `.for('update')` sobrou em `src/` (A1); a trava da limpeza de contas está em SQL, em `deleteUsersWithoutHolderProfile`, com o motivo no comentário do módulo;
  - os 6 nomes de teste citados existem, com o texto exato;
  - A2: a B4.13 cita o limite de parâmetros, e o NF-6 da spec A é o número fixo de instruções;
  - A3: o teste do rate limit compara as instruções e os valores com 2 e com 20 linhas, e o do registro de segurança só as instruções;
  - o monitor a cada 3 min vem da #87.
- **Liberada, com ajustes:**
  - 1: a nota da trava de uma tabela vira subitem de "A parent row that exists…", onde a limpeza de contas já é o exemplo, e não de "Rows that exist", que fica sem exemplo no código. O exemplo cita a função `deleteUsersWithoutHolderProfile`, e não o arquivo (regra do playbook: cite módulo ou função). A ressalva usa a forma da skill: "no code calls it yet";
  - 3: "a database that fails it" vira "when the database fails the check";
  - 2, 4, 5, 6 e A1 a A6 como propostos.
- **Próximo:** a S66 aplica a tabela, confere as citações, abre o PR e responde na #75 e na #76.

### 13/12/2026 · Sessão 66 · Sincronia `docs/` · R0 (spec B) · PROPOSTAs da #75 e da #76, PR #128

- **Decisões do usuário antes da S66:** merge do #121 e do #124; comentários do Dependabot no #122 e no #123; tabela liberada com 2 ajustes (entradas anteriores).
- **Resumo:** a S66, em Sonnet, levou as PROPOSTAs da #75 e da #76 à `data-layer` e trocou "Next.js 16.4" por "Next.js 16" na `next-architecture` e na `seo`, num commit (`8b346cd`), no PR #128 (3 arquivos, +9 −6). Antes, fez a B6.10 do #124 (entrada "Sessão 66 (passo extra)").
- **Portão:** o merge do #128 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (playbook, "Sincronia `docs/`"):**
  - tabela revisada antes do commit, e os 2 ajustes estão no diff: a nota da trava fica sob "A parent row that exists…" e cita `deleteUsersWithoutHolderProfile`, e a exceção do health check tem o texto pedido. Conferido no `8b346cd` → ok;
  - `skill-identifiers.mjs`: 20 antes e 20 depois, a mesma lista → ok;
  - os 9 nomes citados nas linhas novas existem → ok;
  - `pnpm format:check` com exit 0 → ok;
  - PR #128 sem reviews (é documentação), com CI verde e `mergeStateStatus` CLEAN no `8b346cd`, conferido pelo `gh` → ok;
  - respostas na #75 (issuecomment-7673493287) e na #76 (issuecomment-7673494052) → ok.
- **Sinais:**
  - A121, 3ª ocorrência (já na entrada da B6.10); o ticket é a #125;
  - A132 e A133 novos. O A133 mostra a sincronia pegando imprecisões da PROPOSTA, como deve;
  - o "próximo passo" do relatório pede para abrir o ticket do nome minificado, que já é a #126.
- **Cota (S66):** 5 h: 19% · semana: 36% → 38%.
- **Harness:** nenhuma mudança de template. Na jornada: A132, A133 e a linha da S66 na cota.
- **Pendentes do usuário:** o merge do #128 e do #127 (Dependabot, minor e patch); a #61, a #78 e a #86.
- **Próximo:** a S67, #125 (teste de lint), com o plano conferido pela sessão acompanhada antes da `/ship-ticket`. Depois, a #77.

### 13/12/2026 · Sessão acompanhada · Plano da S67 (#125) conferido, com pesquisa

- **Decisões do usuário antes da S67:** merge do #128 e do #127 (`22048a1`).
- **Conferência do plano:** o diagnóstico confere com o código. O `eslint-config-next` 16.5.1 registra os resolvedores pela chave do caminho absoluto (`dist/index.js`, `require.resolve('eslint-import-resolver-typescript')`, só com `alwaysTryTypes`), e a chave `typescript` do `eslint.base.mjs:232` vem depois. Os 20 destinos `@/…` dos exemplos existem em `lint-examples/src`, então a correção do alias não deixa nenhum exemplo bom passar por import não resolvido.
- **Pesquisa e medição da sessão acompanhada** (script no scratchpad; ESLint 9.39.5, `eslint-plugin-import` 2.32.0, processo novo por variante):
  - o pré-cálculo de SCC do `import/no-cycle` (ligado por padrão; opção `disableScc`, documentada no `docs/rules/no-cycle.md` do pacote instalado) percorre o grafo de imports de valor pelo `ExportMapBuilder`, inclusive o `node_modules`. O `ignoreExternal` só vale para a busca depois dele;
  - `invite-staff.ts` e `instrumentation.ts`: 25,9 s de base; 25,4 s com `ignoreExternal`; 5,5 s com `ignoreExternal` e `disableScc`; 5,3 s com `settings["import/ignore"] = ["node_modules"]`. Sem mensagem em nenhuma variante;
  - lint do repositório (272 arquivos, a configuração real): 136,5 s de base; 27,8 s com `ignoreExternal` e `disableScc`; 14,9 s com `import/ignore`. Sem mensagem em nenhuma variante. No CI do `22048a1`, o passo `pnpm lint` levou 88 s;
  - os exemplos de ciclo (`analytics` e `home`) continuam com `import/no-cycle` nas três variantes, e o `editorial` passa;
  - só duas regras `import/*` estão ativas (`no-cycle` e `no-anonymous-default-export`), e só a primeira usa o mapa de exports. O `import/ignore` tira dela só o caminho pelo `node_modules`, onde um ciclo com o código do projeto não existe;
  - Vitest: o `beforeAll` aceita o limite como segundo argumento, e o padrão dos hooks é 10 s.
- **Ajustes pedidos:** ver o prompt de liberação na resposta desta entrada. Medir primeiro com `import/ignore` mais a correção do alias; o `beforeAll` e os aquecimentos só entram se a medição pedir; um caso novo prova o `import/ignore` na configuração real; o PR traz o tempo do `pnpm lint` antes e depois.
- **Decisão do usuário:** o `import/ignore` muda a configuração do `pnpm lint` (sem tirar regra). A sessão acompanhada recomenda aceitar, como ASSUMPTION.
- **Sinal:** a medição da sessão acompanhada achou um ganho de cerca de 9 vezes no lint do repositório, fora do que o ticket mirava. Candidato para a retro da spec B: o plano de um ticket de desempenho mede a ferramenta inteira, e não só o arquivo do sintoma.

### 13/12/2026 · Sessão acompanhada · Decisão do `import/ignore` (#125)

- **Decisão do usuário:** aceito o `settings["import/ignore"] = ["node_modules"]` no `eslint.base.mjs` como ASSUMPTION da #125, pela recomendação da entrada anterior.
- **Próximo:** a S67 publica o plano com os ajustes na #125, e o usuário digita `/ship-ticket 125` na mesma sessão, sem `/clear`.

### 13/12/2026 · Sessão 67 · F6 + F7 · R0 (fora das specs) · ticket #125, PR #129

- **Decisões do usuário antes da S67:** merge do #128 e do #127; o `import/ignore` aceito como ASSUMPTION (entradas anteriores). Durante a S67: seguir com a `/ship-ticket` apesar do preflight sem spec-pai (A134).
- **Resumo:** a S67, em Sonnet, entregou a #125 no PR #129 (`Closes #125`), com dois commits (`f4f3b04` e `0b2d05b`), 2 arquivos (+99 −20): o `import/ignore` de `node_modules` no `eslint.base.mjs`, a chave do resolvedor do TypeScript achada na configuração do Next (`nextTypescriptResolverKey`, interna) e 2 casos novos, escritos vermelhos antes. O `beforeAll` ficou de fora, pela regra do plano liberado: o caso mais lento ficou em 2,93 s.
- **Portão:** o merge do #129 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (DoD):**
  - `format:check`, `typecheck`, `lint` e `test` (1.158 passam e 44 falhas esperadas) com exit 0 → ok;
  - critérios da #125: casos e expectativas mantidos (71 com os 2 novos); limite de 30 s sem subir; 5 rodadas locais com 71 de 71, de 10,36 a 10,48 s; no CI, 12.857 ms contra 62.783 ms → ok;
  - vermelho antes do verde dos 2 casos novos e do caso da revisão, com a linha da falha no PR → ok;
  - 6 findings com veredito (3 fix, 3 accept, 0 reject). Os 2 accept de lacunas antigas (ciclo por `.jsx` e globs sem `.cts`) são anteriores ao PR, e o projeto não tem esses arquivos → ok;
  - ASSUMPTION (issuecomment-7674403025) e `Métricas:` (issuecomment-7675166213, com `assumptions=3` inflado: A127) → ok;
  - PR #129 com CI verde (`ci`, CodeQL e as duas análises) e `mergeStateStatus` CLEAN no `0b2d05b`, conferido pelo `gh` → ok.
- **Sinais:**
  - o A121 fecha com o merge: passo `pnpm lint` do CI de 88 s para 16 s, e lint local de 130,4 s para 13,5 s. O passo `pnpm test` quase não mudou (206 s → 204 s), porque o arquivo de lint corre em paralelo com a suíte do banco, que é o caminho crítico;
  - A118 (4ª), A127 (2ª), A134 e A135 novos;
  - nenhuma PROPOSTA: nenhuma skill cita o `import/no-cycle` nem o resolvedor.
- **Cota (S67):** 5 h: 49% · semana: 38% → 42%.
- **Harness:** nenhuma mudança de template. Na jornada: A118, A121, A127, A134, A135 e a linha da S67 na cota.
- **Pendentes do usuário:** o merge do #129; a #61, a #78 e a #86.
- **Próximo:** a S68, #77 (imagem Docker standalone), com o plano conferido pela sessão acompanhada antes da `/ship-ticket`. A #126 fica antes da #87.

### 13/12/2026 · Sessão acompanhada · Passagem para a conferência do plano da S68 (#77)

- **Motivo:** o contexto desta sessão acompanhada pesou; o usuário abre uma nova, com o `prompt-sessao-acompanhada.md`, para conferir o plano da S68.
- **Estado:** a S68 (#77, imagem Docker standalone com smoke test, Sonnet) recebeu o prompt de abertura e vai mostrar o plano antes da `/ship-ticket`. Pré-condição do prompt: o merge do #129 (#125). Fluxo: plano no chat → conferência da sessão acompanhada → ASSUMPTION na #77 com os ajustes → o usuário digita `/ship-ticket 77` na mesma sessão, sem `/clear` (A114).
- **O que o plano deve responder** (pontos a a g do prompt), com fonte atual para cada fato de ferramenta:
  - a. onde vale o `output: "standalone"`. Conferido no Context7 (Next.js, `packages/next/src/server/next.ts`): com ele, o `next start` registra o aviso `"next start" does not work with "output: standalone" configuration`. O E2E sobe o servidor com `pnpm start` (`playwright.config.ts`, `webServer`), e o projeto tem guarda de linhas do console nos testes. O plano diz como ficam o E2E, o build da Vercel (#84) e o da imagem, por exemplo com a opção ligada só no build da imagem;
  - b. o job em paralelo num push na `main`, e como o PR prova o critério antes do merge (`docker build` e `docker run` locais, a Prova da #77);
  - c. o Postgres 17 de serviço, as migrations antes do smoke test e o papel do banco usado;
  - d. as variáveis do build e do container (`APP_ENV=ci`, valores fictícios), sem segredo no workflow nem na imagem, e a imagem não publicada;
  - e. a cópia de `public` e `.next/static` (o `server.js` standalone não as copia; documentação do `output` do Next) e o `.dockerignore` (sem `.env*`, `.git` e `node_modules` do host);
  - f. o tempo do job novo e o caminho crítico do `ci` (hoje: `pnpm test` 204 s, `pnpm lint` 16 s no PR #129);
  - g. os nomes públicos novos com o termo do `GLOSSARY.md` (A79).
- **Fatos conferidos no `main` (`22048a1`):** não há `Dockerfile` nem `.dockerignore`; o `next.config.ts` não tem `output`; o único workflow é o `ci.yml`, com Node 24; os scripts `db:migrate` (`drizzle-kit migrate`) e `db:roles` existem; o `protect-paths` não bloqueia `.github/`.
- **Pendentes do usuário:** o merge do #129; a #61, a #78 e a #86.
- **Depois da S68:** a #126 fica antes da #87; a retro da spec B tem na fila o A118 (4 ocorrências), o A127 (2), o A129, o A130, o A132, o A133 e o A134.

### 13/12/2026 · Sessão acompanhada · Plano da S68 (#77) conferido, com pesquisa

- **Decisões do usuário antes da S68:** merge do #129 (`9dd6d54`).
- **Conferência do plano:** os pontos a a g da entrada anterior estão respondidos. Conferido no `main` (`9dd6d54`):
  - o `setUpDatabase(database)` existe em `src/test/db/setup.ts` e é o mesmo caminho do E2E (`e2e/database.setup.ts`);
  - o `setup.ts` importa `./test-database` sem extensão, que o Node não resolve. Os scripts que carregam código do app chamam o `registerSourceHooks` do `scripts/source-hooks.mts` antes de importar;
  - o teste de workflows (seam 7) reprova o nome `DATABASE_ADMIN_URL` em qualquer valor do workflow (SEG-3: a credencial real nunca chega a um pipeline). O `pnpm test` e o E2E do job `ci` já passam a credencial fictícia do container pelo `setup.ts`, fora do texto do workflow;
  - o `ci.yml` não tem `workflow_dispatch`, e o ruleset exige só o check `ci`;
  - a home usa `next/image`, e o `proxy.ts` só cobre `/conta` e `/backoffice`.
- **Pesquisa:** o exemplo oficial `with-docker` do Next (canary) usa `node:24.13.0-slim` com `corepack enable pnpm`, `ENV NODE_ENV=production`, `HOSTNAME="0.0.0.0"`, `PORT=3000`, cria `.next` com `chown node:node` ("permission for prerender cache") e copia `public`, `.next/standalone` e `.next/static` com `--chown=node:node`, antes do `USER node`. O plano não tinha a posse dos arquivos. O guia de Next.js da documentação do Docker deu 404 nas duas URLs tentadas.
- **Ajustes pedidos:** posse dos arquivos e `NODE_ENV` como no exemplo; o script segue o padrão do `db-seed.mts` (hooks antes do import); `timeout-minutes` no job novo; a falta do `workflow_dispatch` registrada na ASSUMPTION (a execução do PR faz o papel do seam 8); a execução do push na `main` conferida depois do merge.
- **SEG-3:** a sessão acompanhada considera que o script respeita a intenção da regra, porque usa só a credencial fictícia do container de serviço, como o `pnpm test`, e não lê `DATABASE_ADMIN_URL` do ambiente.
- **Sinal:** o plano deixou de fora a posse dos arquivos para o `USER node`, que o exemplo oficial traz. O smoke test (dois `GET`) não pegaria essa falha, que só aparece quando o servidor grava o cache de prerender. Candidato para a retro da spec B: num artefato com receita oficial (Dockerfile, workflow), o plano compara linha a linha com o exemplo do mantenedor.

### 13/12/2026 · Sessão 68 · F6 + F7 · R0 (spec B) · ticket #77, PR #130

- **Resumo:** a S68 entregou a #77 no PR #130 (`Closes #77`), com dois commits (`d135616` e `0f18d94`), 12 arquivos (+477 −5): o `Dockerfile`, o `.dockerignore`, o job `docker` no `ci.yml`, o `output: "standalone"` só no build da imagem e o script do banco do smoke test. Começou em Sonnet e escalou para Opus na correção: a imagem não gravava nenhum e-mail com o adaptador por arquivo, e o cadastro parecia dar certo.
- **Portão:** o merge do #130 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (DoD), contra a #77 e o PR #130:**
  - `format:check`, `typecheck`, `lint` e `test` (1.187 passam e 44 falhas esperadas), com comando e saída no PR → ok;
  - B3.10: `docker build` e `docker run` locais, e o job `docker` verde no PR com 200 no health check e na home → ok; a execução do push na `main` → falta, conferida depois do merge;
  - vermelho antes do verde por critério e por finding de código, na tabela do PR; os ajustes só de comentário sem teste, ditos no PR → ok;
  - findings com veredito (10 no PR: 7 fix, 2 accept, 1 reject) → ok; um achado a mais fica fora do registro público (RNF-SEG-13), com o registro privado pendente de decisão do usuário;
  - ASSUMPTION (issuecomment-7676017849 e 7676716596), escalada (7676529676) e `Métricas:` (7677136518, com `assumptions=11` inflado: A127) → ok;
  - CI verde (`ci`, `docker`, CodeQL e as duas análises) e `mergeStateStatus` CLEAN no `0f18d94`, conferido pelo `gh` → ok.
- **Sinais:**
  - escalada Sonnet → Opus por um bug de correção que o smoke test não pegaria. A conferência do plano também deixou passar: pediu a posse de `.next`, do exemplo oficial, e não perguntou o que mais o servidor grava em disco, com o adaptador por arquivo já no plano. Candidato para a retro da spec B, junto do sinal da entrada anterior: o plano de um container lista todo caminho que o processo grava em execução;
  - A118 (5ª), A127 (3ª), A136 e A137 novos;
  - o job `docker` não é check obrigatório do ruleset (decisão do plano): um `docker` vermelho não bloqueia merge.
- **Para a próxima sincronia `docs/`:** a skill `data-layer` (SKILL e MIGRATIONS) diz que o catálogo chega no R3; a seção 10.4 dos requisitos o põe no R1, e o R3 é Família.
- **Cota (S68):** 5 h: 83% · semana: 42% → 47%.
- **Harness:** nenhuma mudança de template. Na jornada: A118, A127, A136, A137 e a linha da S68 na cota.
- **Pendentes do usuário:** o merge do #130; o registro privado do achado, na própria sessão da S68 antes do `/clear`; a #61, a #78 e a #86.
- **Próximo:** a S69, #88 (inventário de cotas), com o plano conferido antes da `/ship-ticket`; depois dela, a #126. Com as duas feitas, não sobra ticket de agente desbloqueado: o caminho passa pela #61 e pela #78, que são do usuário.


### 13/12/2026 · Sessão acompanhada · Prazo do MVP, ordem do R0 e modelo desta sessão

- **S68 (#77):** o PR #130 foi mergeado (`3577f5c`). O push na `main` rodou o job `docker` verde em 1 min 15 s, em paralelo ao `ci` (4 min 47 s), na execução 49145022928: é o "Dado um push na `main`" do B3.10, conferido pelo `gh`. O relatório da S68 ainda não chegou a esta sessão.
- **Estimativa:** a sessão acompanhada estimou o MVP completo (R0 a R5) entre 14/02 e 15/03/2027 no ritmo do Pro: cerca de 7,5 pontos da semana por ticket, com as sessões em volta, e a cota semanal como gargalo. O usuário quer o MVP funcionando no fim de janeiro.
- **Pesquisa de planos** (claude.com/pricing e dois artigos de suporte, 13/12/2026): Max a US$ 100 por mês, com 5x o Pro na janela de 5 h e na semana; Ultra a US$ 200, com 10x na semana e sem janela de 5 h. Os dois só têm cobrança mensal, e os preços não incluem impostos. Sem decisão do usuário.
- **Decisões do usuário:**
  - esta sessão continua em Opus, com as conferências e os reviews. A troca de modelo fica dentro dela (subagente Sonnet para leitura mecânica), e não com o `/model` do usuário, que perde o cache do prompt. A regra entrou no `prompt-sessao-acompanhada.md`;
  - prioridade do R0: primeiro os tickets de fundação e os que as próximas fatias vão usar. Os tickets que esperam uma conta de provedor entram na fila assim que o usuário cria a conta, à frente das funcionalidades. O resto da operação vem depois das funcionalidades e antes do lançamento. A lista de cada grupo está pendente de confirmação do usuário.
- **S69:** aberta pelo usuário para a #88 (inventário de cotas), já com o plano pronto, antes desta reorganização.

### 13/12/2026 · Sessão acompanhada · Milestones da ordem do R0

- **Decisão do usuário:** confirmada a divisão da entrada anterior, com os milestones no GitHub do projeto. Nenhuma label mudou.
  - **Fundação** (milestone 1): #61, #78, #79, #82, #83 e #88. Um ticket que espera conta de provedor entra na fila quando o usuário cria a conta, à frente das funcionalidades.
  - **Antes do lançamento** (milestone 2): #80, #81, #84 a #87, #89 a #91 e #126. Vêm depois das funcionalidades e antes do primeiro usuário real. Um deles pode subir se a conta já existir e sobrar folga na semana.
- **Requisitos:** a seção 10.4 põe a operação na primeira fatia. A mudança é só de ordem: todo o R0 continua no MVP (seção 10.1), e nenhum usuário real entra antes do milestone 2.
- **Próximo:** a conferência do plano da S69 (#88) e o relatório da S68.
- **Comentário na #59** (issuecomment-7678151454), publicado com o sim do usuário: a ordem, os dois milestones, o desvio da seção 10.4 e a retro da spec depois do milestone "Antes do lançamento".

### 13/12/2026 · Sessão acompanhada · Plano da S69 (#88) conferido, com pesquisa

- **Conferência do plano:** os pontos a a e do prompt foram respondidos. O plano foi escrito antes do merge do #130, que já está na `main` (`3577f5c`).
- **Pesquisa e conferência da sessão acompanhada:**
  - **Supabase, tamanho do banco:** a página `database-size` diz "evaluated per organization, summing the database size across all of your projects", e a restrição (402) vem pela média diária do ciclo. A página de cobrança diz "500 MB per project" na tabela, mas "applied to your entire organization" no texto. A de preços diz "per project". Nenhuma tem data. A leitura que não deixa o aviso chegar tarde é por organização, o que diverge da B5.1 e da linha da 9.13 ("por projeto");
  - **consequência para a #89:** só o job diário de produção grava em `job_runs` (decisão de 04/12), então a soma com o staging precisa de outra fonte;
  - **contagens fixas:** a #87 diz "O inventário de cotas conta os 6 usados" (Better Stack). A B4.3 (#83) diz que o staging e a produção dividem os 2 datasets do Axiom. Nenhum ticket cria monitor do Axiom;
  - **a 9.13** não define o upgrade do R2, do Axiom e do Better Stack.
- **Recomendações à decisão do usuário:** banco por organização; janela `none` nas contagens do Axiom; memória provisionada como `manual`, com ponteiro na #90; upgrades confirmados na página de preços de cada provedor na data; contagens 6, 2 e 0.
- **Sinal:** a pergunta 1 é uma divergência entre as páginas do mesmo provedor. Candidato para a retro da spec B: a fonte de uma cota registra a página que descreve a restrição, e não só a de preços.
- **Levar à R2:** o `/media/{id}` passa pela Vercel? Se passar, conta na transferência e no Fast Origin Transfer do Hobby (10 GB pela página do Hobby, segundo a S69), que o inventário ainda não tem.

### 13/12/2026 · Sessão 69 · F6 + F7 · R0 (spec B, milestone Fundação) · ticket #88, PR #131

- **Decisões do usuário antes da S69:** as 5 respostas do plano (entrada anterior), com o banco do Supabase por organização.
- **Resumo:** a S69, em Sonnet e sem escalada, entregou a #88 no PR #131 (`Closes #88`), com dois commits (`0bb7327` e `a375b88`): o `ops/capacity.json` com 20 métricas, o teste do seam 7 e o termo "Inventário de cotas" no `GLOSSARY.md`. O relatório da S68 foi conferido em outra sessão acompanhada (`b820567`).
- **Portão:** o merge do #131 está pendente e é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (DoD):**
  - `format:check`, `typecheck`, `lint` e `test` (1.200 passam e 44 falhas esperadas) com exit 0 → ok;
  - vermelho antes do verde por critério e por mutação, numa tabela do PR com a contagem de cada falha → ok;
  - 11 findings com veredito (5 fix, 5 accept, 1 reject). Os accept que cabem a outro ticket têm ponteiro na #89 (issuecomment-7678271691 e 7678554005) e na #90 (7678554251) → ok;
  - ASSUMPTION (issuecomment-7678269557), avisos na #89 e na #90 e `Métricas:` (7679449694, `assumptions=5`, igual aos 5 itens) → ok;
  - PR #131 com `ci`, `docker`, CodeQL e as duas análises verdes, e `mergeStateStatus` CLEAN no `a375b88`, conferido pelo `gh` → ok.
- **Verificações do R0:** nenhuma. A V4 (`vercel billing usage`) é da #90 e espera a conta.
- **Sinais:** A118 (6ª) e A138 novo. O review achou que R2, Resend e Sentry também somam staging e produção numa conta só, e o `scope` só marca o Supabase. Ficou como accept, com ponteiro na #90.
- **Cota (S69):** 5 h: 26% · semana: 47% → 51%.
- **Harness:** nenhuma mudança de template. Na jornada: A118, A138 e a linha da S69 na cota.
- **Pendentes do usuário:** o merge do #131; a #61 e a #78, que destravam o resto do milestone Fundação (#79, #82 e #83).
- **Próximo:** com a #88 feita, o milestone Fundação só tem tickets que esperam conta. O caminho para as funcionalidades é: S70, grilling da #2 (cursos por liberação), antes da spec da R1; depois, uma sincronia `docs/` com a nota da `data-layer` (o catálogo é da R1, não da R3) e a linha da 9.13 (banco por organização); depois, a skill `ui-design-system` e o F2 da R1.

### 13/12/2026 · Sessão 70 · F1 (grilling da #2) · antes da R1 · issue #2, PR #132

- **Resumo:** a S70, em Opus, fez o grilling da #2 (cursos por liberação). Foram 13 perguntas: as 6 da issue e 7 derivadas. As decisões foram ao comentário da #2 (issuecomment-7682286912) e ao PR #132 (`Refs #2`, commit `41c574b`), que leva os requisitos à v2.9 e atualiza o glossário. O PR é só documentação.
- **Decisões do usuário:**
  - a liberação é da conta, e não do perfil;
  - o curso restrito fica invisível para quem não tem liberação ("não encontrado");
  - a restrição fica na política de acesso (D-01), com o valor `by_grant`, porque `restricted` já nomeia o grupo de rotas do backoffice;
  - só o admin libera, com a permissão `course:grant` e a auditoria;
  - liberar e revogar são ações sensíveis da 9.12.3;
  - a liberação é individual e sem prazo;
  - a revogação é imediata e oculta a matrícula e o progresso, sem apagá-los;
  - o pedido é feito fora do sistema, e não há aviso no MVP;
  - a funcionalidade entra no MVP, dividida da R1 à R5;
  - não há ADR.
- **Decisão na Q13:** a sessão propôs a opção B (pseudonimizar as linhas de auditoria na exclusão da conta, com um papel próprio e uma exceção à regra de só inserção). A sessão acompanhada recomendou uma opção D, mais barata para o prazo, e o usuário a escolheu. Pela D, o diff de uma ação sobre uma conta nunca guarda os dados que identificam a pessoa, e a exclusão da conta apaga as liberações e mantém o registro de auditoria. As outras ligações vencem sozinhas (backups em 30 dias, registro de segurança em 6 meses). A retenção vai ao jurídico na DP-11. A B continua possível depois, sem retrabalho. Base no código: o diff do convite de equipe já guarda só o papel (`staff-invite.ts`). Base na pesquisa: a ANPD ainda não publicou o guia final de anonimização e pseudonimização, e o tema está "em andamento" na agenda regulatória.
- **Portão:** o merge do #132 e a label da #2 são do usuário.
- **Conferência:**
  - `format:check` verde. O diff tem só `GLOSSARY.md` e os requisitos, e `restricted` sobra apenas no grupo de rotas, no lint e no "Evitar" do glossário → ok;
  - PR #132 com `ci`, `docker`, CodeQL e as duas análises verdes, e `mergeStateStatus` CLEAN, conferido pelo `gh` → ok;
  - sem reviews, como nas sincronias `docs/` → ok para um PR só de documentação;
  - as 3 ASSUMPTION ficaram só no PR, o que é aceitável numa sessão F1 (o DoD de ticket não se aplica). As três são coerentes com as decisões:
    - o "Perfil padrão" vê o catálogo sem a restrição de público-alvo;
    - a liberação em lista, com validade, pendente e pelo editor fica na 10.3, sem data;
    - o RF-CAT-15 fica como Futuro e o RF-ADM-19 como Pós-MVP.
- **CI do `main`:** o merge do #131 (`14d7123`) passou na `ci` e no CodeQL.
- **Sinais:** A139 e A140 novos.
- **Cota (S70):** 5 h: 10% · semana: 51% → 54%.
- **Harness:** nenhuma mudança de template. Na jornada: A139, A140 e a linha da S70 na cota.
- **Pendentes do usuário:** o merge do #132 e a label da #2; a #61 e a #78 (contas).
- **Próximo:** a sincronia `docs/` (a nota da `data-layer` de que o catálogo é da R1, a linha da 9.13 e a v2.9 nas skills que citam a política de acesso), depois a skill `ui-design-system` e o F2 da R1, lendo a v2.9.

### 14/12/2026 · Sessão 71 · Sincronia `docs/` · antes da R1 · requisitos v2.9, PR #133

- **Resumo:** a S71, em Sonnet, levou a v2.9 às skills do projeto e corrigiu a linha da 9.13, num commit (`1da2532`) no PR #133:
  - a `data-layer` ganhou a subseção "Course access" (Unverified), com a política, a regra única, o cache, a recusa, o SEO e as liberações por fatia;
  - os "R3" da `data-layer` foram conferidos um a um contra a 10.4: o catálogo e o arquivamento foram para a R1, e o `tx.rollback()` ficou sem fatia;
  - a `auth-identity` (`PROFILES.md` e `STAFF.md`) ganhou o `course:grant`, liberar e revogar entre as ações sensíveis, o diff de auditoria sem dados que identificam a pessoa e a revogação que oculta, além da troca de "restricted course" por "course outside the child scope";
  - a 9.13 passou a contar o banco por organização, com uma frase na 1.11 e sem versão nova.
- **Revisão da tabela:** a sessão acompanhada pediu 4 ajustes, e os 4 estão no diff:
  - c3 e c4 saíram da `next-architecture` e da `seo` e foram para a `data-layer`;
  - c1 ganhou duas precisões: a checagem de acesso lê só a liberação da conta da sessão, e a página da conta liberada tem `noindex`;
  - c10 deixa para a spec da R4 decidir onde a regra do diff é aplicada;
  - b1 ganhou a frase na 1.11.
- **Portão:** o merge do #133 é do usuário. A sessão acompanhada recomenda o merge.
- **Conferência (playbook, "Sincronia `docs/`"):**
  - branch a partir do `main` atualizado (`14d7123..ce7d042`) → ok;
  - tabela revisada antes do commit → ok;
  - `skill-identifiers.mjs`: 20 antes e 20 depois, a mesma lista → ok;
  - `pnpm format:check` verde → ok;
  - PR #133 sem reviews (é documentação), com `ci`, `docker`, CodeQL e as duas análises verdes e `mergeStateStatus` CLEAN → ok;
  - respostas nos tickets: não se aplica, porque a #2 está fechada e a origem de cada item está no corpo do PR → ok.
- **Lacunas encontradas, fora do PR:**
  - o job diário mede só o banco em que roda, e a cota do Supabase soma a organização: o staging ficaria fora da conta. O destino é a #89 (relatório diário do Supabase), comentada com o ok do usuário (issuecomment-7705432935). Como medir (somar os dois bancos ou ler o uso da organização) é decisão do plano da #89, com pesquisa na hora;
  - o papel só de leitura lê o registro de auditoria, que na R4 terá os ids de curso e conta de cada liberação, e a seção 7.2 diz que a lista é lida só pelo admin. Levar à spec da R4 e ao RIPD.
- **Sinais:**
  - A141 novo (as skills do template já têm conteúdo do projeto);
  - o terceiro atrito do relatório (um ticket que carrega só a `seo` não vê as regras do curso restrito) vai para a spec da R1: os tickets de páginas públicas citam a subseção "Course access" da `data-layer`.
- **Cota (S71):** 5 h: 12% · semana: 54% → 55%.
- **Harness:** nenhuma mudança de template. Na jornada: A141 e a linha da S71 na cota.
- **Pendentes do usuário:** o merge do #133; a #61 e a #78 (contas).
- **Próximo:** a skill `ui-design-system` e o F2 da R1 (spec), lendo a v2.9 e citando a "Course access" nos tickets de páginas públicas.

### 14/12/2026 · Sessão 72 · Skill de projeto · antes da R1 · skill `ui-design-system`, PR #134

- **Resumo:** a S72, em Opus, escreveu a skill `ui-design-system` (`SKILL.md` e `TOKENS.md`) e 3 evals, e trouxe o `DESIGN.md` do protótipo para `docs/`, idêntico ao original e listado na `.prettierignore`. Tudo foi num commit (`3b1a630`) no PR #134. O PR também liga a skill ao `implementer.md`, ao `CODING_STANDARDS.md` e ao placar das evals. O que depende de código fica na subseção Unverified, marcado como R1.
- **Revisão da proposta (passo 4):** a sessão acompanhada recalculou uma amostra dos contrastes (D5, D8, D10, D15, D18, N9 e N12), e os números bateram. Recomendou:
  - a paleta da prosa do DESIGN.md, que é a das páginas do protótipo;
  - a classe `dark` por seção;
  - os valores novos, com o foco afastado do controle (o vermelho encostado no botão vermelho dá 1:1);
  - a escala de raio padrão;
  - os componentes em `src/ui/primitives/`;
  - a integração no mesmo PR;
  - o TOKENS.md valendo sobre o DESIGN.md quando os dois divergem;
  - a regra sem blur prevalecendo sobre a dica da `seo`.
  O usuário aprovou os ajustes.
- **Três decisões da sessão, além da proposta:**
  - o foco desenhado com `outline` e uma faixa na cor do fundo, no lugar do `ring-offset`. A sessão acompanhada recomenda aceitar: o `expectLabelsAndVisibleFocus` (E2E) confere o `outline`, e as cores forçadas zeram o `box-shadow`, que é o que o `ring` usa;
  - o realce `bg-primary` nos itens de menu, select e command, porque o realce do shadcn mede de 1,00:1 a 1,36:1. A sessão acompanhada recomenda aceitar e dá o motivo: a escolha fica num lugar só e se reverte fácil;
  - sobre foto: moldura com `dark`, pílula `bg-background/70` e ícone de play `text-primary`, com os pares G1 a G4 conferidos.
- **Portão:** o merge do #134 e as três decisões acima são do usuário. A sessão acompanhada recomenda o merge.
- **Conferência:**
  - `DESIGN.md` idêntico ao do protótipo (`cmp` e SHA-256) → ok;
  - `skill-identifiers.mjs`: 20 antes e 20 depois, nenhuma da skill nova. Uma citação falsa plantada fora de Unverified apareceu na lista, o que prova que o script lê a skill nova → ok;
  - contrastes dos 50 pares e as 8 classes do TOKENS.md geradas pelo Tailwind 4.3.5, por scripts no scratchpad → ok;
  - `format:check` verde; PR #134 com `ci`, `docker`, CodeQL e as duas análises verdes, e CLEAN no `3b1a630` → ok;
  - 8 arquivos no PR: a skill, as evals, o README das evals, o `DESIGN.md`, a `.prettierignore`, o `implementer.md` e o `CODING_STANDARDS.md` → ok, todos dentro dos ajustes aprovados.
- **Levar à spec da R1 (revisão de lacunas, F3):**
  - o DESIGN.md não tem cor de erro no dia nem borda de input com 3:1. O TOKENS.md já resolve as duas, e a spec cita a solução;
  - a `img-src` da ADR-010, sem `data:`, bloqueia o `placeholder="blur"`. A skill proíbe o blur;
  - a RNF-UX-02 fixa 360 px, e a WCAG 2.1 AA pede reflow a 320 px CSS (1.4.10). O candidato é a RNF-UX-02 passar a 320 px;
  - o axe da seção 9.1 não está instalado (`@axe-core/playwright`). O candidato é um critério no ticket da R1 que instala o design system;
  - a decisão adiada desde 26/11: se as telas de autenticação do R0 entram na R1.
- **Sinais:**
  - o prompt da S72, escrito pela sessão acompanhada, chamou a RNF-SEG-11 de CSP, quando a CSP é a RNF-SEG-02 com a ADR-010. A sessão corrigiu. É uma ocorrência isolada, sem custo, e por isso não ganhou número;
  - o `verify-gate` pegou o Prettier na cópia literal, como deve;
  - a compactação tirou do contexto a tabela de fontes, e a sessão a recuperou da transcrição.
- **Cota (S72):** 5 h: 61% · semana: 55% → 62%. Faltam 38% até sexta, 18/12. A spec da R1 é o próximo trabalho grande.
- **Harness:** nenhuma mudança de template. Na jornada: a linha da S72 na cota e a linha da `ui-design-system` nas avaliações de skill.
- **Pendentes do usuário:** o merge do #134 e as três decisões da sessão; a #61 e a #78 (contas).
- **Próximo:** a spec da R1 (F2), lendo a v2.9, a `ui-design-system` e a "Course access", com os itens de "Levar à spec da R1" acima.

### 14/12/2026 · Sessão acompanhada · Prazo do MVP no fim de fevereiro e prompt da S73 (F2 da R1)

- **Decisão do usuário:** o prazo do MVP passa do fim de janeiro para o fim de fevereiro de 2027. A ordem do R0 decidida em 13/12 continua: as contas (#61 e #78) correm em paralelo à R1, a #79, a #82 e a #83 entram intercaladas nos tickets da R1, e o grupo "Antes do lançamento" fica depois da R5.
- **Prompt da S73 (F2 da R1), com o prazo novo:** acrescenta quatro pontos de detalhe:
  - as páginas do protótipo como fonte de cada tela, com cada seção rastreada até um RF;
  - uma tabela de estados por tela (vazio, carregando, erro, "não encontrado", texto longo, 320 px, teclado e tom);
  - um critério de conferência visual do usuário por capturas em 320, 768 e 1280 px;
  - uma parada no mapa de histórias para a sessão acompanhada revisar antes da `to-spec`, com a proposta de dividir a R1 em duas specs se passar de 15 tickets.
- **Recomendações da sessão acompanhada para as decisões do passo 3:**
  - as telas de autenticação do R0 entram na R1;
  - cursos fictícios no seed da R1, e os reais na R4;
  - 320 px na RNF-UX-02;
  - o axe como critério do ticket que instala o design system.
- **Cota:** a semana está em 62% e vira na sexta, 18/12. O F3 da R1 fica para depois da virada.
- **Revisão do passo 4 da S73 (mapa de histórias), pela sessão acompanhada:**
  - cada item de "Levar à spec B e à R1" e do bloco "Levar à spec da R1" da S72 tem destino;
  - cada seção das páginas do protótipo tem RF, ou virou pergunta ou desvio;
  - cada tela tem a linha de estados;
  - os critérios de tela citam a `ui-design-system`, e os de página pública, a "Course access";
  - o Lighthouse e o Rich Results ficam presos à #78;
  - acima de 15 tickets, a divisão em duas specs, com o corte.
- **Prompt da S73, texto integral (para a sessão acompanhada que revisar os passos 3 a 5):**

```
Antes de colar (no PC): faça o merge do #134 no GitHub. Depois escolha o Opus e digite /clear (ou abra uma sessão nova). Não precisa do Docker.

Sessão 73 · F2 Spec · Fatia R1 (Vitrine) · spec nova
Objetivo: escrever e publicar a spec da R1 como issue type:spec, com cada item da R1, cada tela do protótipo e cada pendência que chegou até ela com destino, e "Perguntas em aberto: Nenhuma". O prazo do MVP passou para o fim de fevereiro: prefira detalhe a pressa.
Leia primeiro: nos requisitos v2.9, a linha da R1 na seção 10.4 e os RFs e RNFs que ela cobre (home, catálogo, página do curso, institucionais, carga por CSV, SEO, CSP pela RNF-SEG-02 e ADR-010, cabeçalhos pela RNF-SEG-11, RPV-15, RNF-UX-01 a 05); as skills ui-design-system (com TOKENS.md) e data-layer (subseção Course access); na jornada do harness (F:/Projetos/IA/docs/pilots/dg-formacao/jornada.md), a seção "Levar à spec B e à R1" e o bloco "Levar à spec da R1" da entrada da Sessão 72; a spec B (#59) só como modelo de formato.
Passos:
1. Rode git switch main e git pull --ff-only: pronto quando o git log mostra o merge do #134. Se não mostrar, pare e avise o usuário.
2. Leia as fontes de tela e de conteúdo, sem instalar nada no projeto:
   (a) as páginas do protótipo em F:/Projetos/Frontend/ibav-sorocaba/ibav-sorocaba/ (index, cursos, curso, quem-somos, nossa-fe, login, cadastro e perfil, mais a pasta design-reference), só leitura;
   (b) a planilha F:/Projetos/IA/docs/pilots/dg-formacao/conteudo/dg-formacao-template-conteudo-v0.xlsx (o .xlsx é um zip de XML; extraia no scratchpad).
   Pronto quando você tem, por página, a lista das seções com o conteúdo de cada uma, e as abas e colunas da planilha.
3. Monte duas tabelas, sem escrever a spec ainda:
   (a) Rastreabilidade: cada item da linha da R1 na 10.4, cada item da R1 nas duas fontes da jornada e cada seção de cada página do protótipo, com o destino (história, "Fora de escopo" com o motivo, ou outra fatia). Uma seção do protótipo sem RF, ou um RF sem seção, vira pergunta ou desvio.
   (b) Estados por tela: para cada tela da R1, uma linha por estado (vazio, carregando, erro, "não encontrado", texto longo, 320 px, teclado, tom dia ou noite), com o comportamento esperado ou o motivo de não se aplicar.
   Junto, liste as decisões que só o usuário pode tomar. Entre elas, no mínimo:
   (a) se as telas de autenticação do R0 (cadastro, login, conta, senha, confirmação e equipe) entram na R1 com o design system;
   (b) se os cursos da R1 são fictícios (seed) e os reais entram na R4, ou se a R1 antecipa uma aprovação mínima;
   (c) os dois textos sem coluna no modelo (chamada do "Sobre o curso" e "Sobre esta aula"), a duração em minutos contra duration_seconds e o nome do arquivo na planilha;
   (d) RNF-UX-02 em 360 px contra o reflow em 320 px da WCAG 1.4.10;
   (e) o axe (@axe-core/playwright) como critério do ticket que instala o design system;
   (f) os limites do search_misses (tamanho do termo e teto por dia).
   Pesquise na doc atual, e cite com data, cada fato de versão ou de biblioteca que uma decisão usar. Pergunte em rodadas, como a mattpocock-skills:grilling manda: todas as perguntas já desbloqueadas de uma vez, numeradas, cada uma com a sua recomendação. Pronto quando as duas tabelas estão no chat e cada decisão tem a resposta do usuário.
4. Proponha o mapa de histórias: cada história com uma frase, os RFs, as telas e uma estimativa de quantos tickets ela vira. Se o total passar de 15 tickets, proponha também a divisão da R1 em duas specs, com o corte. Pronto quando o mapa está no chat e a sessão para e espera. O usuário leva o mapa à sessão acompanhada e cola de volta os ajustes.
5. O usuário digita /mattpocock-skills:to-spec. A spec segue o formato da #59:
   - histórias com critérios em Dado / Quando / Então, cada um com seam, comando e executor;
   - requisitos não funcionais;
   - Rastreabilidade e Estados por tela (as tabelas do passo 3);
   - Desvios dos requisitos, para um PR docs/ depois do G2;
   - fontes com data;
   - "Perguntas em aberto: Nenhuma".
   Cada história de tela tem um critério cujo executor é o usuário: a tela confere com a página do protótipo em capturas de 320, 768 e 1280 px, nos tons que ela usa, antes do merge. As conferências que precisam de uma URL publicada (Lighthouse e Rich Results Test) ficam marcadas como dependentes da #78, sem bloquear ticket. Os critérios de páginas públicas citam a subseção Course access da data-layer, e os de tela citam a ui-design-system.
   Pronto quando a issue está publicada com os labels type:spec e needs-triage, sem ready-for-agent. Escreva o corpo com Write num arquivo do scratchpad e publique com gh issue edit --body-file. Se passar de 65.536 caracteres, crie a issue com um corpo curto e edite logo depois.
Já decidido e vale aqui: o prazo do MVP é o fim de fevereiro de 2027; as decisões da #2 como estão na v2.9 (a R1 só libera free, e o ramo da liberação é da R4); a ui-design-system e o TOKENS.md, com a paleta da prosa do DESIGN.md e a classe dark por seção; componentes em src/ui/primitives/; CSP sem nonce (ADR-010), sem placeholder="blur"; o grupo "Antes do lançamento" fica depois da R5; a #79, a #82 e a #83 não entram nesta spec (são do milestone Fundação e entram intercaladas nos tickets da R1 quando as contas existirem).
Fora de escopo: o F3 (lacunas) e o G2, que vêm noutra sessão; os tickets (F5); qualquer código; mudar requisitos ou skills (um desvio vai para a seção Desvios da spec).
Ao terminar: o usuário cola na sessão a saída do /usage e depois digita /relatorio-sessao (a skill só abre pelo comando, e sem o /usage colado o campo Cota volta vazio).
```

### 14/12/2026 · Sessão acompanhada · Revisão do passo 3 da S73 (rastreabilidade, estados e rodada 1)

- **O que a S73 entregou:** as duas tabelas do passo 3 (rastreabilidade em cinco blocos e estados de 13 telas), 23 perguntas com recomendação e 23 suposições, sem escrever a spec. O `main` do projeto está em `ed7f91f`, com o merge do #134, e o passo 1 passou.
- **Conferência da sessão acompanhada:**
  - a linha da R1 na 10.4, os itens da R1 em "Levar à spec B e à R1" e o bloco da S72 têm destino → ok;
  - toda RF das seções 5.3, 5.4, 5.7 e 5.9 tem destino. A A2 cabe na RF-CAT-08 ("paginação ou carregar mais") e não é desvio → ok;
  - as versões citadas conferem no npm em 14/12: read-excel-file 9.3.28 (MIT), @axe-core/playwright 4.14.1 (MPL-2.0), embla-carousel-react 8.6.0, exceljs 4.4.0, xlsx 0.18.5 e csv-parse 7.0.3. O limite de 1 MB do corpo da Server Action e o status do "não encontrado" (200 com `noindex` depois do shell) conferem na doc que vem no pacote do Next 16.5.1 → ok;
  - a planilha v0 foi lida no scratchpad: abas, Guia dos campos e capacidade (60 autores, 60 cursos, 800 aulas e 400 materiais; o modelo vazio descomprime para cerca de 3,2 MB).
- **Lacunas que a S73 não marcou:**
  1. o JSON-LD da RF-CUR-06 contra a RNF-SEG-12: o guia de JSON-LD do Next usa `dangerouslySetInnerHTML`, que o lint proíbe, e com `'unsafe-inline'` no `script-src` (ADR-010) o escape do `<` é a única barreira. Virou a Q24;
  2. a skill `seo` pede um 404 real (`notFound()` antes do streaming, mais o teste de exemplo "unknown course returns a real 404") e também 404 para a combinação de filtros sem resultado. A Q20, a Course access e a RF-CAT-08 pedem 200 com `noindex`. O desvio entra na cópia da skill no projeto (A141);
  3. a Q6 apaga módulos e aulas do rascunho, e a `data-layer` manda arquivar. Além disso, o Leia-me da planilha fala em "todas as equipes", com códigos C01, C02…, e duas equipes trocariam o rascunho uma da outra em silêncio. A proposta é uma pré-visualização antes de gravar;
  4. os nomes de arquivo: `attachments` exige `storage_key`, `mime` e tamanho, então a R1 só valida e lista os nomes;
  5. o build vai ler o banco, e a CI não está pronta para isso: o `pnpm build` da CI roda antes de o E2E preparar o banco, e o `docker build` recebe a URL do banco com `localhost`, que dentro do build não é o Postgres do runner;
  6. a 9.12.2 manda guardar em cache "o resultado de cada combinação", e o termo livre torna as chaves ilimitadas. Fica como pergunta para o F3.
- **Recomendações da sessão acompanhada (as decisões são do usuário):**
  - Q1, Q2, Q10, Q12, Q14, Q15, Q18, Q21 e Q23: como a S73 recomendou;
  - (c) Q4 e Q5: sim. A aula em vídeo sem link fica sem duração guardada, e o relatório avisa. O extrator do ID do YouTube é o mesmo que o backoffice da R4 vai usar. Os nomes de arquivo são só validados e listados;
  - (f) Q11:
    - 60 buscas por minuto por IP, porque o Wi-Fi da igreja divide o IP entre a turma inteira;
    - os dígitos são contados no termo inteiro;
    - o termo passa pela mesma normalização do `search_text`;
    - só conta o zero do catálogo inteiro;
    - o contador é genérico e serve também à escrita de progresso da R2;
    - se o contador falhar, a busca segue;
  - ajustes:
    - Q3: limites medidos e versão exata;
    - Q6: pré-visualização, a exceção ao arquivamento, e os autores;
    - Q7: lista de mudanças do modelo v1;
    - Q8: chave nomeada e registro de segurança;
    - Q9: o desvio acrescenta o reflow a 320 px e mantém os 360 px, como a `ui-design-system`;
    - Q13: cabeçalho fixo só a partir de 768 px, com `scroll-padding-top`;
    - Q16: contato provisório sem endereço pessoal, porque o repositório é público;
    - Q17: as WebP do Stitch entram só com o direito de uso confirmado;
    - Q19: a CSP só com as origens que a R1 usa;
    - Q20 e Q22: os desvios da `seo`;
  - Q24 nova (exceção única para o componente de JSON-LD);
  - suposições novas: carrossel sem rolagem automática, favicon a partir do símbolo e "Acesso gratuito" mantido;
  - estados novos: busca limitada, categoria vazia, "Copiar link" sem área de transferência e arquivo acima de 1 MB.

  O bloco de respostas foi entregue ao usuário para colar na S73.
- **Sinais (candidatos à retro):**
  - a skill `seo` do template dá o 404 real como regra geral, sem o caso em que a decisão depende da requisição, que é o da seção 4 dos requisitos e da Course access. Candidato a mudança no template na retro da R1, com o trailer `Retro-Source`;
  - a `read-excel-file` tem um só mantenedor, que publica também 2 das 4 dependências dela (`unzipper-esm` e `worker-f`), e saiu 6 vezes de 06 a 14/12. O pnpm 12.18 do projeto já espera 1 dia antes de instalar uma versão nova (padrão desde o pnpm 11, não estrito; pnpm.io, "Settings"), e a versão entra exata.
- **Pendentes do usuário:**
  - as respostas da rodada 1 e da Q24;
  - o direito de uso das WebP do Stitch;
  - os dados reais (endereço, contato e declaração de fé), se já os tiver;
  - o modelo v1 da planilha, depois do G2;
  - as três decisões da S72;
  - a #61 e a #78. Na #61, nada muda: o bucket `public` passa para a R4, e a issue já deixava os buckets `public` e `private` para as fatias que os usam.
- **Próximo:** a S73 segue para a rodada 2 e o passo 4 (mapa de histórias), que volta para esta sessão.

### 15/12/2026 · Sessão acompanhada · Decisões do usuário na rodada 1 da S73 e modelo de conteúdo v1

- **Decisão do usuário:** as respostas recomendadas na entrada anterior valem, inclusive a Q24 (uma exceção só para o componente de JSON-LD), com seis mudanças:
  - **Q7:** o modelo da planilha é atualizado aqui, e não pelo usuário depois do G2. A entrada anterior dizia que ele dependia do usuário, e a S73, que ele morava fora do repositório: ele está em `conteudo/`.
  - **Q9:** 320 px passa a ser a largura mínima da RNF-UX-02, no lugar dos 360 px. Regra geral: toda adaptação por uma diretriz, como a WCAG, cumpre o padrão sem distorcer o layout esperado.
  - **Q13:** o cabeçalho acompanha as seções, como no protótipo: noite sobre a primeira seção, dia nas seguintes. As telas de exceção continuam, com o mecanismo refeito para a arquitetura do projeto.
  - **Q16:** contato provisório e não pessoal. O usuário troca os dados com a equipe interna antes do lançamento.
  - **Q17:** as imagens do protótipo têm direito de uso, e nenhuma capa nova é gerada. As reais entram com os cursos.
  - **Q19:** o trailer vai inteiro para a R2 e reaproveita o player da aula. Na R1, a página do curso mostra só a capa.
- **O cabeçalho no protótipo (lido em `src/scripts/header.js`, `vite/html-partials.js` e nas 9 páginas):**
  - na home, ele troca quando o hero sai da tela; nas outras páginas, depois de 80 px de rolagem;
  - `assistir.html` e `perfil.html` usam a variante `static`, sempre noite;
  - só `cursos.html` começa com uma seção clara. O bloco de respostas segue o protótipo, e o usuário confirma.
- **Direção dada à S73 para o cabeçalho:**
  - uma regra só de troca, o fim da primeira seção, no lugar das duas do protótipo;
  - a variante (adaptável ou sempre noite) declarada pelo layout do grupo de rotas, sem lista de endereços;
  - a primeira seção marcada por um componente, e não por um id;
  - `IntersectionObserver` com `rootMargin` negativo. As consultas CSS `scroll-state` ficam de fora, porque faltam no Firefox e no Safari (caniuse, 15/12/2026) e a RNF-UX-02 pede os dois;
  - a técnica C34 da W3C (consultiva) para soltar o cabeçalho só em janelas muito baixas, como no zoom de 400%.
- **Feito:** `conteudo/dg-formacao-template-conteudo-v1.xlsx`, com a coluna Acesso e a lista dela, o Leia-me, o Guia dos campos, as notas dos cabeçalhos e o código com a sigla da equipe. A versão 0 fica como estava.
- **Conferência:**
  - a read-excel-file 9.3.27 abriu as 7 abas, com 28 colunas em Cursos e "Acesso" na última → ok;
  - as abas Aulas e Materiais têm o mesmo XML da versão 0, e a fórmula da Situação não mudou → ok;
  - não foi aberta no Excel, no LibreOffice nem no Google Sheets → falta, e é do usuário, antes de publicar para as equipes.
- **Levar à spec da R2:** o trailer usa a mesma fachada e o mesmo `VideoPlayer` da aula, no lugar da capa, sem diálogo, sem um segundo player e sem progresso. As origens do YouTube entram na CSP com o player.
- **Pendentes do usuário:** abrir e publicar o modelo v1; confirmar o tom da primeira seção do catálogo; as três decisões da S72; a #61 e a #78.
- **Próximo:** a S73 recebe o bloco de respostas e segue para o passo 4 (mapa de histórias), que volta para esta sessão.

### 15/12/2026 · Sessão acompanhada · Correção da Q13: quais telas trocam a cor do cabeçalho

- **Decisão do usuário:** a troca de cor não é a regra do sistema. Ela vale para as telas que abrem com um hero noturno e seguem em seções claras, como as do primeiro nível da navegação. As outras têm o cabeçalho de cor fixa. O catálogo começa claro e fica entre as de cor fixa, embora no protótipo ele troque depois de 80 px.
- **Conferência no protótipo:** a tela toda noturna em que se assiste à aula é a `assistir.html`. A `curso.html` é a página do curso, com hero noturno e corpo claro (`#f8fafc`), e troca a cor.
- **Direção dada à S73, no lugar da registrada na entrada anterior:**
  - o padrão é o cabeçalho fixo em noite, e a página adota a troca ao usar o componente de hero noturno. Não há variante por grupo de rotas nem lista de telas;
  - trocam: home, Quem Somos, Nossa Fé e página do curso;
  - cor fixa na R1: catálogo e categorias, Termos, Privacidade, não encontrado, erro, manutenção, telas de autenticação, conta e backoffice. Depois, a aula (R2) e o perfil (R3);
  - Termos, Privacidade e as páginas de erro voltam a ser claras, sem a faixa noturna que a entrada anterior pedia.
- **A cor fixa é noite:** é a da variante `static` do protótipo e a do topo da `cursos.html`. É uma leitura da sessão acompanhada, porque o usuário não disse a cor do catálogo.
- **Pendentes do usuário:** abrir e publicar o modelo v1; as três decisões da S72; a #61 e a #78. O tom do catálogo sai da lista.

### 15/12/2026 · Sessão acompanhada · Revisão do passo 4 da S73 (mapa de histórias)

- **Mapa da S73:** 27 tickets, em duas specs: C, base visual e institucional (13), e D, catálogo (14).
- **Recomendação da sessão acompanhada, pendente do usuário:**
  - aceitar o corte. A C não usa tabela nova nem curso, e a D traz o banco, o catálogo e a importação;
  - publicar as duas nesta sessão, uma por vez: a C, uma parada e a D. Um só PR de `docs/` cobre depois os desvios das duas;
  - F3 da C depois da virada da cota (18/12), e F3 da D com o código da C já no `main`. Por isso a D1 não é adiantada.
- **Conferência pela lista do passo 4:**
  - a linha da R1 na 10.4, os itens da R1 em "Levar à spec B e à R1" e o bloco da S72 têm história → ok;
  - cada seção do protótipo tem RF, suposição, desvio ou motivo para sair → ok;
  - cada tela tem a linha de estados → ok, com dois ajustes (manutenção e categoria inexistente);
  - Lighthouse preso à #78 → ok na D6; o Rich Results não aparece nas tabelas → ajuste;
  - conferência visual por capturas em 320, 768 e 1280 px → não aparece no mapa nem nas tabelas → ajuste.
- **Ajustes devolvidos:**
  1. categorias e públicos entram por migration, e não pelo seed. O seed recusa staging e produção (resposta "Seed no staging: não", desta sessão), e sem eles a home e a importação não funcionam nesses ambientes;
  2. buscadores fechados até o lançamento, por configuração. A produção fica no ar antes da R5, e a Standard Protection não cobre o domínio de produção (B1.10, #78);
  3. um PR de `docs/` com os desvios antes do primeiro ticket da C. As skills do projeto ainda pedem 360 px, cabeçalho só em noite e 404 para filtro vazio, e o `protect-paths` barra a correção numa branch `feat/`;
  4. categoria inexistente com a mesma resposta do curso (200 com `noindex`). Com Cache Components não há `dynamicParams`, e a documentação do Next diz que o 404 decidido na requisição só sai pelo Proxy (guia "Streaming", consultado em 15/12/2026);
  5. Termos e Privacidade mostram a versão gravada no aceite do cadastro, lida da mesma constante;
  6. a CSP aceita o endpoint do Sentry em `connect-src` (ADR-010), e entra logo depois do design system;
  7. manutenção sem menu nem leitura da sessão;
  8. troca de tom testada em Quem Somos, a primeira página com hero; a home e o curso levam os seus critérios na D;
  9. teste de links internos, com o catálogo como única exceção até a D2;
  10. limpeza do `search_misses` e do contador genérico no job diário;
  11. cabeçalho, reflow e carrossel testados também em Firefox e WebKit, porque a RNF-UX-02 cobre os quatro navegadores e a CI só instala o Chromium.
- **Suposições:** A29 aceita. A27 com ajuste: só negrito, itálico e link nos itens de "O que você vai aprender", quebra de linha simples mantida, e links só `https:` ou relativos (RNF-SEG-12). A28 com ajuste: confirmar com outro arquivo também volta à prévia. A30 com ajuste: a marca é o `published_at`, que a volta a rascunho não limpa.
- **Ritmo, para o prazo:** 40 PRs `feat/` e `fix/` entraram no `main` entre 23/11 e 13/12, cerca de 2 por dia. Nesse ritmo, 27 tickets pedem umas duas semanas, fora F3 a F5, o PR de `docs/` e as festas.
- **Sinal:** o ajuste 1 nasceu de uma resposta desta sessão, que recusou o seed no staging sem separar a taxonomia dos cursos fictícios. Uma ocorrência, sem custo: o mapa ainda não virou spec.
- **Próximo:** o usuário cola o bloco na S73 e digita `/mattpocock-skills:to-spec` para a C.

### 15/12/2026 · Sessão acompanhada · Revisão das specs da R1 (#135 e #136), publicadas pela S73

- **Resultado da S73:** as duas specs publicadas, com `type:spec` e `needs-triage`: a C na #135 (13 tickets) e a D na #136 (102 critérios, 14 tickets). "Perguntas em aberto: Nenhuma" nas duas. Nada mudou no repositório do projeto.
- **Conferência, com as duas lidas inteiras:**
  - os 11 ajustes do passo 4 e os das suposições A27, A28 e A30 estão nos critérios → ok;
  - 102 critérios na D, e as contas do teto diário (201 linhas por dia, 36.180 em 180 dias) → ok;
  - os limites de texto da D7.4 contra o guia da planilha v1 → iguais;
  - ordem dos tickets contra o teste de links internos → **três ajustes**, abaixo.
- **Ajustes devolvidos, pendentes do usuário:**
  1. #135, C3.8: o primeiro ticket do cabeçalho já liga Quem Somos e Nossa Fé, que só nascem nos tickets 6 e 8, e a lista de exceções só tem o catálogo. O teste falharia no ticket 5. A lista começa com as três páginas, e cada ticket apaga a sua;
  2. #135, C3.8: o teste só reprova 404, mas curso e categoria inexistentes respondem 200. Ele passa a reprovar a página de não encontrado, seja qual for o status;
  3. #136, D2.19: a lista de exceções fica vazia no ticket 4, e os cards levam à página do curso, que só nasce no 7. A exceção passa a ser a página do curso, até esse ticket;
  4. #136, D4: os critérios de acesso e de não encontrado (D4.12 a D4.14 e D4.17) vão para o ticket que cria a página do curso, e não para o seguinte;
  5. #136, D3.7: com a pausa de 300 ms na digitação, cada pedaço de palavra sem resultado viraria uma linha e gastaria o teto de 200 termos. Só conta o termo em que a pessoa parou;
  6. #136, nota do F3: conferir o limite de 60 buscas por minuto por IP, porque cada pausa conta e a turma divide o Wi-Fi;
  7. #135, nota do F3: o HSTS de 2 anos com `includeSubDomains` (RNF-SEG-11) vale para todos os subdomínios do endereço da produção. Conferir antes de a produção usar um domínio da igreja;
  8. #79: o workflow de recriar o staging roda o seed, que só aceita o local e a CI. O passo sai do texto antes de alguém pegar o ticket.
- **Recomendação para as 8 escolhas da S73:** aceitar todas. Os destinos das trilhas são provisórios e mudam na configuração.
- **Modelo da planilha:** a D pede três textos novos e nenhuma coluna nova: texto acima do limite é recusado, as marcas de negrito, itálico e link valem em alguns campos, e WebP é aceito. Quem altera é a sessão acompanhada, depois do aceite do usuário e antes de o modelo ir para as equipes.
- **Levar à spec da R2:** nenhum RF cita o "Sobre esta aula"; o contador genérico serve à escrita de progresso; o passo da popularidade entra no job diário e invalida a tag `popular`; as origens do YouTube e das URLs assinadas do R2 entram na CSP.
- **Levar à spec da R4:** a data da primeira publicação nunca é apagada; os totais são calculados na aprovação; o nível entra na conferência do envio para a revisão; o bucket `public` e o subdomínio de mídia entram com o envio de imagens.
- **Sem fatia:** os eventos de visualização da seção 8.4.
- **Ordem daqui em diante:** ajustes nas duas issues → F3 da C (depois da virada da cota, 18/12) → G2 da C → PR de `docs/` com os desvios → F5 e tickets da C → F3 da D, com o código da C no `main`.
- **Pendentes do usuário:** o aceite das 8 escolhas e do bloco; as contas (#61 e #78); as três decisões da S72; abrir o modelo v1 e as issues do grupo "Antes do lançamento".

### 15/12/2026 · Sessão acompanhada · Telas do R0 sem protótipo e visual dos e-mails

- **Pergunta do usuário:** se as fatias seguintes cobrem, com o design system, o que o R0 criou e o protótipo não tem.
- **Conferência do código do R0 contra a #135:** as oito telas, o aceite, as páginas de erro e a recusa têm história (C4, C6 e C8) → ok. Faltavam dois pontos:
  - a C6.7 não lista todos os estados das telas, e a C6.8 só pede a captura das oito telas e de "Entrar" com erro. O usuário não veria antes do merge, por exemplo, o link vencido e o pedido enviado. O ajuste foi devolvido num bloco para a S73;
  - nenhuma spec trata do visual dos e-mails.
- **Decisão do usuário:** o visual dos e-mails fica para antes do lançamento, fora da R1. O item está em "Levar à R5".
- **Pendentes do usuário:** colar na S73 os dois blocos de hoje (a revisão das specs e os estados da C6) e autorizar a issue dos e-mails.

### 15/12/2026 · Sessão acompanhada · Modelo de conteúdo v2 e issue dos e-mails

- **Issue #137, "Visual dos e-mails"**, criada com a autorização do usuário: `type:ticket`, `needs-triage`, milestone "Antes do lançamento". Depende da #83 e do ticket dos tokens da #135.
- **Modelo v2 da planilha:** a v1 já foi para a equipe, então ela fica intocada, e os textos novos saem na v2. Mudam só orientações:
  - texto acima do tamanho máximo é recusado, e não mais "encurte, se puder";
  - as marcas de negrito, itálico e link em Descrição, Apresentação e "Vai aprender";
  - WebP aceito em capa, miniatura e foto;
  - "Tamanho ideal" vira "Tamanho máximo" no Guia dos campos, e a orientação a quem começou a versão 0 passa a citar a 1.
- **Conferência da v2:**
  - só dois arquivos internos diferem da v1, os textos e a altura de duas linhas da aba Leia-me; abas de preenchimento, fórmulas e listas são idênticas → ok;
  - a read-excel-file 9.3.27 abre as 7 abas, e a Cursos tem as 28 colunas → ok;
  - aberta no Excel → não conferido por aqui, fica com o usuário.
- **Pendentes do usuário:** abrir a v2 no Excel e avisar a equipe; colar na S73 os ajustes das specs. As #135 e #136 não mudaram desde a publicação.

### 15/12/2026 · Sessão 73 · F2 Spec · R1 (specs C e D) · #135 e #136, ajustes aplicados

- **Resumo:** a S73 aplicou nas duas specs os ajustes da sessão acompanhada e os estados da C6, e corrigiu a #79. Nenhum commit no projeto (`main` em `ed7f91f`).
- **Conferência, pelo diff das issues contra a versão revisada antes:**
  - #135: C3.8 com as três exceções e a reprovação pelo conteúdo da página; C6.7 com os estados tela por tela; C6.8 com as capturas; nota 10 do HSTS → ok;
  - #136: D2.19, divisão da D4, D3.7 com os 2 segundos, nota 10 das 60 buscas → ok;
  - #79: o seed saiu da B3.5, com o comentário do motivo (issuecomment-7739232773) → ok;
  - labels e `main` sem mudança → ok.
- **Escolhas da S73, recomendadas pela sessão acompanhada:** o link "Onde Estamos" só no ticket 7; as falhas gerais e o envio em andamento capturados só em "Entrar"; abrir um endereço que já traz o termo não conta como busca sem resultado.
- **Ficou para as próximas sessões:** a #135 ainda não cita a #137 (entra na S74), e a #136 ainda fala da planilha v1 e não da v2 (entra no F3 da D). As colunas são as mesmas, então nenhum critério muda.
- **A #59 fica como está:** a frase do seed na B3.5 dela é a origem, e o comentário na #79 diz que vale o corpo do ticket.
- **Cota (S73):** semana em 79%, informada pelo usuário.
- **Próximo:** S74, F3 da #135. Prompt:

```
Antes de colar (no PC): escolha o Opus e digite /clear, ou abra uma sessão nova. Não precisa do Docker.

Sessão 74 · F3 Lacunas + G2 · Fatia R1 (Vitrine) · spec C, #135
Objetivo: achar o que um agente teria de adivinhar ao implementar a #135, fechar cada ponto com o usuário e deixar a spec pronta para o G2.
Leia primeiro: a #135 inteira (gh issue view 135 --json body,comments; o --comments sem terminal volta vazio); as skills ui-design-system (com o TOKENS.md), seo e next-architecture; a ADR-010. Da #136, só "Dependências e ordem" e "Desvios dos requisitos".
Passos:
1. Rode git switch main e git pull --ff-only: pronto quando o git status estiver limpo e sincronizado.
2. Lance um subagente general-purpose NOVO (não um fork), somente leitura, para criticar a #135. Ele lê a issue, o GLOSSARY.md, docs/adr/ e o código atual, e procura: termos vagos ou em conflito com o glossário; atores, estados e erros que faltam; casos de borda e concorrência; critérios que não dá para testar; para cada critério, que interface pública do seam mostra o comportamento; requisitos não funcionais ausentes; capacidade e cotas (o que cresce sem limite, quem controla o volume e qual cota consome); conflitos com ADRs e com o código do R0; escopo que vazou entre a C e a D; a ordem dos 13 tickets (algum critério depende do que só nasce num ticket posterior?); e as decisões que um LLM teria de inferir sozinho. Formato: perguntas numeradas, cada uma com uma resposta recomendada, até 400 palavras, sem estilo nem redação. Pronto quando a lista voltar.
3. Confira cada pergunta no código e na documentação atual antes de repassá-la, e descarte a que já tem resposta. Trate também as 10 notas "Para o F3" da #135. Cada nota termina com um destes destinos: fechada com fonte, pergunta para o usuário, ou conferência com dono, isto é, o ticket que a prova e o que fazer se ela falhar. Pronto quando nenhuma nota ficar sem destino.
4. Poste numa rodada só as perguntas que sobraram, cada uma com a resposta recomendada, o motivo e a fonte, mais a tabela de destino das 10 notas. Pare. O usuário leva à sessão acompanhada e volta com as respostas.
5. Com as respostas, escreva o corpo novo num arquivo fora do repositório e mostre o diff contra o publicado. Junte dois acertos pequenos: em "Fora de escopo", o visual dos e-mails é a #137; e, se uma resposta mudar um desvio, a linha dele muda também. Pare para a revisão do diff.
6. Com o diff aprovado, publique por gh issue edit e confira que o publicado é igual ao arquivo, ignorando a quebra de linha final. Pronto quando a comparação passar e "Perguntas em aberto" disser "Nenhuma".
7. G2: pergunte ao usuário se a spec está aprovada. Só com o sim dele, troque needs-triage por ready-for-agent na #135.
Já decidido e vale aqui: a divisão da R1 em C e D e a ordem dos tickets da C, salvo erro de dependência; 320 px como largura mínima; cabeçalho em noite fixa, com a troca de tom só nas páginas com hero noturno; CSP sem nonce e sem YouTube; indexação fechada até o lançamento; textos, contato e endereço provisórios; fotos do protótipo com direito de uso; visual dos e-mails fora da R1 (#137). Os requisitos são base, não verdade absoluta: aponte conflito quando achar, com fonte.
Fora de escopo: código; a #136, cujo F3 roda com o código da C já na main; o PR de docs/ com os desvios, que é a próxima sessão; criar tickets.
Ao terminar: o usuário cola na sessão a saída do /usage e depois digita /relatorio-sessao (a skill só abre pelo comando, e sem o /usage colado o campo Cota volta vazio).
```

### 15/12/2026 · Sessão acompanhada · Uso dos 21% que restam da semana

- **Decisão do usuário:** não esperar a virada de 18/12. Com o prazo no fim de fevereiro, a cota que sobra na semana é usada. Isso troca a ordem anterior, que deixava o F3 da C para depois da virada. O usuário cuida das contas (#61 e #78) em paralelo.
- **Ordem até sexta, 18/12, às 12:59, com o custo das fases iguais da spec B:**
  1. S74, F3 + G2 da #135, em Opus: a S40 gastou 4 pontos;
  2. S75, PR de `docs/` com os desvios da C e da D, em Sonnet: de 1 a 5 pontos (S35, S41, S54 e S71);
  3. S76, F5 da C, em Opus: a S42 gastou 3 pontos;
  4. com o que sobrar, o primeiro ticket da C: de 2 a 8 pontos num ticket comum. O plano pode ficar antes da virada e a implementação depois, como na S58.
- **Antes do passo 4:** o aceite do usuário para as três decisões da S72, porque o ticket 1 da C as põe no código.

### 15/12/2026 · Sessão acompanhada · Decisões da S72 aceitas

- **Decisão do usuário:** aceitas as três decisões que a S72 tomou além da proposta, como estão na `ui-design-system` e no TOKENS.md: o contorno do foco, o realce `bg-primary` nos itens de menu, select e command, e os elementos sobre foto em tom noturno.
- **Efeito:** nada muda na skill nem nas specs, que já partem delas. O primeiro ticket da C fica sem decisão pendente.
- **Pendentes do usuário:** as contas (#61 e #78), em paralelo; abrir a planilha v2 no Excel e avisar a equipe.
- **Próximo:** S74, F3 da #135, com o prompt da entrada da S73.

### 17/12/2026 · Sessão acompanhada · Revisão das perguntas da S74 (F3 da #135)

- **Recebido:** 7 perguntas (P1 a P7), 11 ajustes (A1 a A11) e o destino das 10 notas da spec C. A S74 está parada à espera das respostas.
- **Recomendação ao usuário:** aceitar tudo, com cinco mudanças:
  - **P2 e P6 (sessão no prefetch):** a S74 propôs `prefetch={false}` e até duas leituras de sessão. A documentação do Next 16.5.1 instalada traz o mesmo caso, um carrinho lido do cookie no layout, resolvido com `ensureStatic = 'shell'` (`guides/keeping-pages-static.md`). Assim o link continua com prefetch, só que de um shell estático. A S74 mede isso no app descartável antes de escrever os critérios, e a proposta original fica como reserva;
  - **P4 (véu de 70%):** o mínimo vale atrás do texto. No resto da foto fica o degradê do protótipo;
  - **P1 (protótipo como fonte):** com o commit `515a7ca` fixado;
  - **P7 (ordem dos tickets):** o ticket 5 ficou grande e se divide em dois, estrutura e sessão. A spec C passa de 13 para 14 tickets;
  - **A1 (tokens):** as variáveis de cor continuam em `@theme inline`, como a `ui-design-system` exige. O `static` vale só para texto, sombra e largura.
- **Para o F3 da #136:** o catálogo mostra até 24 cartões com link por página, então o custo do prefetch se repete lá e depende do resultado desta medição.
- **Próximo:** o usuário cola as respostas na S74, e o diff do corpo novo volta para revisão antes de publicar.

### 17/12/2026 · Sessão acompanhada · Código do protótipo como fonte, com mapa de leitura

- **Pedido do usuário:** a referência visual é o código-fonte do protótipo (HTML, CSS e JS), reescrito na arquitetura do projeto, com leitura indexada para economizar tokens. O protótipo não muda mais.
- **Feito:** [PROTOTYPE.md](PROTOTYPE.md), um mapa de 74 trechos por nome e descrição, com as linhas de cada um no commit `515a7ca`. Traz também a ordem de leitura, o que o protótipo decide e o que não decide, e como reescrever cada padrão dele. Um script conferiu o início de cada trecho contra o código: 74 de 74.
- **Medido, em KB lidos:**
  - mapa: 11; as nove páginas HTML: 350;
  - busca e filtros do Catálogo, com um card: 17 de 55; home sem os itens repetidos: 18 de 52;
  - Quem Somos sem os itens repetidos: 23 de 38, o menor ganho, porque quase tudo ali é texto único.
- **Achados que o mapa avisa:** "Cursos recomendados" da `index.html` está comentada, então não existe na tela; 20 das 98 entradas de tema têm valor diferente conforme a página.
- **Sem servidor de busca semântica (embeddings):** são nove páginas congeladas, e o mapa já responde por significado. Os ganhos anunciados por essas ferramentas comparam com a leitura de arquivos inteiros, e não com a busca por trecho. Reavaliar se o mapa falhar em achar um trecho em mais de um ticket.
- **Regra para specs e tickets:** citar o protótipo por página e seção ("Nossa Fé › Doutrinas"), nunca por linha.
- **Próximo:** a S74 usa o mapa a partir daqui; a S75 o leva para a skill `ui-design-system` do projeto, com o link no SKILL.md. O usuário libera a pasta do protótipo no `settings.local.json` do projeto.

### 17/12/2026 · Sessão acompanhada · Protótipo é a base do visual, e não um limite

- **Decisão do usuário:** o protótipo é o fundamento do visual, mas a referência não pode bloquear correções, melhorias nem adaptações à arquitetura e ao R0 achadas em qualquer fase do ciclo.
- **Lacuna achada:** a "Regra geral de layout" da #135 só prevê mudança visível pedida por uma diretriz. Melhoria e adaptação ao R0 não tinham caminho.
- **Regra nova, no [PROTOTYPE.md](PROTOTYPE.md):**
  - mudança na tela do ticket, fácil de desfazer: faz, e registra no PR o antes, o depois e o motivo; o usuário aprova na conferência visual;
  - mudança maior que o ticket: vira issue com `needs-triage`, e o ticket segue;
  - conflito com segurança, dados ou comportamento do R0: vale o que já existe, e o visual se adapta;
  - tela já na `main` passa a ser a referência dela mesma, e a mudança aprovada fica registrada em "Accepted changes".
- **Sem comparação automática com o protótipo no CI:** a conferência é do usuário, pelas capturas do PR.
- **Próximo:** a S74 leva a regra para a #135. O F3 da #136 faz o mesmo na spec D, e a S75 leva o mapa, já com a regra, para a skill.

### 17/12/2026 · Sessão acompanhada · Diff da #135 revisado (F3, S74)

- **Resultado:** recomendado para publicar, com um acréscimo. Os 85 critérios continuam, agora em 14 tickets, sem pergunta em aberto, e as 10 notas têm destino.
- **Medição do prefetch, no app descartável da S74:** `ensureStatic = 'shell'` no layout raiz zera o prefetch dinâmico, que era de 8 por página aberta, e baixa as leituras de sessão de 6 para 2. Com 24 cartões na página, o prefetch dinâmico cai de 9 para 0. A cobrança na Vercel segue inferida da documentação.
- **Conferido aqui:**
  - a base do diff é igual ao publicado → ok;
  - nenhuma sobra da ordem antiga dos tickets, e a #136 não cita número de ticket da C → ok;
  - o Next 16.5.1 deixa configurar o cache longo das fotos (`headers.md`, "Cache-Control") → ok;
  - só `/conta` e `/backoffice` passam pelo Proxy, então tirar o prefetch desses dois links basta → ok.
- **Escolhas da S74 recomendadas:** "Minha conta" e "Backoffice" sem prefetch; até duas leituras por página montada no servidor, como número registrado e sem teste; a permissão da C6.6 a partir do ticket 5.
- **Acréscimo pedido:** a C5.8 confere também, no preview, o cache de 1 ano das fotos, porque o E2E só prova o servidor local.
- **Correção no [PROTOTYPE.md](PROTOTYPE.md), apontada pela S74:** a linha de "Accepted changes" não pode entrar no PR do ticket, porque o `protect-paths` deixa `.claude/` só leitura nas branches `feat/` e `fix/`. Ela entra na retro ou num PR de `docs/`, e até lá vale o comentário do PR, que começa com "Mudança visual:".
- **Para a S75:** três linhas de Desvios falam de algo que ainda não está no código (axe instalado, os três motores e a `SEARCH_INDEXING_ENABLED`), e a da `data-layer` é para depois do merge. Elas não podem entrar nas skills como fato.
- **Pendente do usuário:** o G2 da #135.
- **Próximo:** S75, o PR de `docs/`, depois do G2. Prompt:

```
Antes de colar: escolha o Sonnet e digite /clear, ou abra uma sessão nova. Não precisa do Docker.

Sessão 75 · Sincronia docs/ · Fatia R1 (Vitrine) · desvios das specs C (#135) e D (#136)
Objetivo: levar aos requisitos, ao glossário, às skills e ao CLAUDE.md o que as duas specs decidiram, e pôr o mapa do protótipo na skill ui-design-system, antes do primeiro ticket.
Leia primeiro: a seção "Desvios dos requisitos" da #135 e a da #136 (gh issue view <n> --json body para um arquivo, e só o trecho da seção). Um critério citado numa linha, como C1.6, leia pelo número, e não a spec inteira.
Passos:
1. Rode git switch main, git pull --ff-only e git switch -c docs/r1-desvios: pronto quando a branch existir a partir do main atualizado.
2. Aplique cada linha das duas tabelas "Documento | Hoje diz | Esta spec decide". Busque todas as ocorrências do que muda, e não só a seção citada. Nos requisitos, siga o padrão do documento para a versão nova. Pronto quando cada linha tiver o destino numa tabela: aplicada (arquivo e seção), adiada (motivo) ou comentário de issue (passo 5).
3. Separe decisão de fato. O que ainda não está no código entra como decidido para a R1, e nunca como instalado ou testado: axe, Firefox e WebKit, SEARCH_INDEXING_ENABLED, ensureStatic, @theme static, o JSON-LD. A linha "Unverified e Course access" da data-layer fica adiada para depois do merge da D. Pronto quando nenhuma frase nova afirmar algo que o código do main não tem.
4. Copie F:\Projetos\IA\docs\pilots\dg-formacao\PROTOTYPE.md para .claude/skills/ui-design-system/PROTOTYPE.md e acrescente no SKILL.md um link com a hora de usar: ao construir ou mudar uma tela que existe no protótipo. Não mude as linhas do mapa. Pronto quando os links do arquivo abrirem e a leitura de uma seção pelo mapa, com offset e limit, trouxer a seção certa.
5. As linhas que citam issues (#59, #61 e a NF-1 da #3) não são arquivo: escreva o texto de um comentário curto para cada issue e pare para o sim do usuário antes de publicar.
6. Rode pnpm format:check e pnpm lint, faça o commit e abra o PR, com a tabela do passo 2 no corpo. Pronto quando o CI estiver verde. Pare: o usuário leva o PR à sessão acompanhada antes do merge.
Já decidido e vale aqui: as decisões das duas specs; o protótipo é a base do visual, e não um limite; a precedência é spec e ADRs, ui-design-system e TOKENS.md, tela já na main, código do protótipo. Se uma linha contradisser o código do main, aponte em vez de escolher.
Fora de escopo: código; mudar o corpo da #135 ou da #136; criar tickets, que é a próxima sessão.
Ao terminar: o usuário cola na sessão a saída do /usage e depois digita /relatorio-sessao (a skill só abre pelo comando, e sem o /usage colado o campo Cota volta vazio).
```

### 17/12/2026 · Sessão 74 · F3 + G2 · R1 (spec C) · #135

- **Resumo:** 7 perguntas e 11 acertos fechados, as 10 notas com destino, e o corpo novo publicado. Nenhum commit no projeto (`main` em `ed7f91f`).
- **G2:** aberto. O usuário aprovou a spec C, e a #135 está com `ready-for-agent`.
- **Conferido aqui:** o publicado é igual ao arquivo revisado mais o acréscimo da C5.8 e o começo "Mudança visual:" → ok; 85 critérios, "Perguntas em aberto" com "Nenhuma" → ok; labels `ready-for-agent` e `type:spec` → ok.
- **Sinais:** A142 e A143 novos.
- **Cota:** janela em 45%, semana em 85%. Restam 15 pontos até sexta, 18/12, às 12:59.
- **Plano para os 15 pontos, com o custo das fases iguais da spec B:** S75, `docs/` em Sonnet (1 a 5); S76, F5 da C em Opus (3 a 4); com o que sobrar, 6 pontos ou mais, o ticket 1 da C (2 a 8 num ticket comum).
- **Próximo:** S75, com o prompt da entrada anterior.

### 17/12/2026 · Sessão acompanhada · PR #138 (S75) revisado

- **Resultado:** merge recomendado, com um acerto de rótulo antes. CI verde, só documentação, 12 arquivos. Das 38 linhas de Desvios: 36 aplicadas, a NF-1 da #3 só por comentário, e a da `data-layer` ("Unverified e Course access") adiada para depois do merge da spec D. A dos buckets foi aplicada e também pede comentário.
- **Conferido aqui:**
  - o `PROTOTYPE.md` do projeto é igual ao do piloto → ok;
  - os contrastes N16 a N21 e G6 do TOKENS.md, recalculados → ok;
  - nenhuma regra futura aparece como fato: as do CLAUDE.md e das skills dizem "not in the code yet", e a seção 1.12 dos requisitos diz "a implementar" → ok;
  - "único registro que guarda o IP": a sessão grava o IP como nulo (`src/data/auth/auth.ts:127`) → ok.
- **Acerto pedido:** N17, N19 e N21 chamam #142035 de fim do degradê, e ele é o meio: o protótipo vai de #0E1726 a #142035 e volta a #0E1726. Os valores não mudam.
- **Comentários na #59, #61 e #3:** recomendado publicar. Os textos estão corretos.
- **Para o RIPD e o F3 da D:** o IP na chave do contador da busca vale por um minuto, mas a linha só sai no job diário, então o IP fica guardado por até cerca de um dia. A #136 diz só "por um minuto", e o F3 dela corrige a frase.
- **Próximo:** S76, F5 + G4 da spec C, depois do merge do #138. Prompt:

```
Antes de colar: faça o merge do PR #138, escolha o Opus e digite /clear, ou abra uma sessão nova. Não precisa do Docker.

Sessão 76 · F5 Tickets + G4 · Fatia R1 (Vitrine) · spec C, #135
Objetivo: quebrar a #135 em tickets autocontidos, na ordem que a spec já fixa, e publicá-los depois do sim do usuário no G4.
Leia primeiro: a #135 inteira (gh issue view 135 --json body para um arquivo); docs/agents/issue-tracker.md; um ticket da spec B como modelo de formato (gh issue view 63 --json body). Não leia o protótipo nem o código, salvo para tirar uma dúvida de dependência.
Passos:
1. Rode git switch main e git pull --ff-only: pronto quando o merge do #138 estiver no main local.
2. Pare e peça ao usuário para digitar /mattpocock-skills:to-tickets 135 (a skill só abre pelo comando dele). Siga o método dela, com as regras abaixo.
3. Parta da tabela "Ordem dos 14 tickets" da #135. Só mude a divisão se achar erro de dependência ou um ticket grande demais para uma sessão, e diga o motivo. Cada critério, cada NF e cada conferência das "Notas" tem um único dono; um critério dividido diz qual parte é de cada ticket. C5.8 e C9.10 são da #78, e não de um ticket desta spec. Pronto quando um script de conferência não achar item sem dono nem com dois donos.
4. Mostre uma tabela para o G4: ordem, título, critérios, bloqueado por, labels, e o motivo de cada model:opus. Pare para o sim do usuário, que leva a tabela à sessão acompanhada.
5. Com o sim, publique como sub-issues da #135, com type:ticket e ready-for-agent, na ordem de execução, e com as arestas blocked-by nativas. Use um script Node que lê os corpos de arquivos, publica e para no primeiro erro: ele conta como um comando só. Pronto quando a conferência do publicado contra a tabela aprovada passar: quantidade, labels, arestas e corpo igual ao arquivo.
6. Tire da seção "Notas" da #135 a frase "Labels: type:spec e needs-triage. O ready-for-agent entra só no G2, depois do F3.", que ficou velha. Nada mais muda no corpo dela.
Regras dos tickets:
- corpo autocontido, com o texto literal dos critérios e os trechos da spec de que o ticket precisa; sem caminho de arquivo nem código da implementação;
- nos tickets de tela, leve a "Regra geral de layout" com a parte das mudanças por outro motivo, e cite o protótipo por página e seção, com os nomes do PROTOTYPE.md da skill ui-design-system;
- model:opus só onde há sessão, cache, concorrência ou permissões. O ticket da sessão no cabeçalho é candidato.
Já decidido e vale aqui: a ordem e a divisão em 14; entre os tickets 5 e 6, a pessoa logada vê "Entrar"; a spec não espera a #78; os valores provisórios.
Fora de escopo: código; mudar critério da #135; tickets da #136.
Ao terminar: o usuário cola na sessão a saída do /usage e depois digita /relatorio-sessao (a skill só abre pelo comando, e sem o /usage colado o campo Cota volta vazio).
```

### 17/12/2026 · Sessão 75 · Sincronia `docs/` · R1 (specs C e D) · #135 e #136, PR #138

- **Resumo:** os desvios das duas specs estão nos requisitos (v2.10), no glossário, nas ADR-0001 e 0010, no CLAUDE.md e em quatro skills, e o mapa do protótipo está na `ui-design-system`. Merge feito pelo usuário.
- **Conferido aqui:** PR #138 com merge, no commit `7de983e`, com o acerto do meio do degradê → ok; comentários publicados na #59, #61 e #3 → ok.
- **Erro que sobrou:** a C7.7 da #135 ainda chama #142035 de ponta do degradê. A S76 corrige a frase antes de copiar o critério para um ticket.
- **Sinais:** A144 novo.
- **Cota:** janela em 60%, semana em 87%. A S75 custou 2 pontos. Restam 13 até sexta, 18/12, às 12:59.
- **Próximo:** S76, com o prompt da entrada anterior e o acréscimo da C7.7.

### 18/12/2026 · Sessão 76 · F5 Tickets + G4 · R1 (spec C) · #135, tickets #139 a #152

- **Resumo:** a #135 virou 14 tickets, publicados como sub-issues dela, na ordem da spec: #139 a #152, todos `type:ticket` e `ready-for-agent`, e só a #144 com `model:opus`. A #135 foi corrigida na C7.7 e nas Notas, numa edição só. Nenhum commit no projeto (`main` em `5511ccf`).
- **Portão:** G4 aprovado pelo usuário, com a aresta 5 ← 4 e o comentário na #78.
- **Conferido aqui, pelo `gh api graphql`:** 14 sub-issues na ordem, com as labels e as arestas da tabela aprovada, incluindo #143 ← #142 → ok; comentário na #78 com C5.8, C9.10 e a Nota 6 → ok; o corpo da #139 é autocontido, com os critérios literais → ok.
- **Pares sem aresta, que podem andar em paralelo:** #142 e #143 não, pela aresta nova; #146 e #147, #148 e #149 sim. A `/ship-ticket` segue a ordem dos números.
- **Sinais:** A145 novo.
- **Cota:** semana em 89%. Restam 11 pontos até as 12:59 de hoje, e a janela virou, em 5%.
- **Próximo:** S77, ticket 1, #139. Prompt:

```
Antes de colar (no PC): abra o Docker Desktop, escolha o Sonnet e digite /clear, ou abra uma sessão nova.

Sessão 77 · F6 + F7 · Fatia R1 (Vitrine) · ticket #139 (spec C, ticket 1 de 14)
Objetivo: trocar o tema de exemplo pelo design system do TOKENS.md, com as fontes, as quatro primitivas, os ícones e o favicon, sem mudar o que o R0 faz.
Leia primeiro: a #139 inteira (gh issue view 139 --json body); a skill ui-design-system, com o TOKENS.md e a parte Unverified, que é o roteiro deste ticket. O PROTOTYPE.md só para o símbolo da marca, pela linha "Cabeçalho (desktop)".
Passos:
1. Rode git switch main e git pull --ff-only, depois pnpm db:up: pronto quando o main local estiver em 5511ccf ou depois, e o Postgres no ar.
2. Mostre o plano e pare: os arquivos que nascem e os que mudam; os comandos do shadcn e do pnpm, com as versões; como o teste da C1.1 lê os valores escritos do TOKENS.md nos dois tons; o que acontece com cada teste do R0 que o tema pode tocar; e os nomes públicos novos (funções, arquivos, constantes), cada um com o termo do GLOSSARY.md. Pronto quando o plano estiver na tela. O usuário o leva à sessão acompanhada e volta com o sim.
3. Com o sim, o usuário digita /ship-ticket 139. Siga a skill até o PR aberto, com o CI verde.
4. No PR, marque os passos do usuário: o favicon na aba do navegador (C1.8). Pronto quando o PR disser onde olhar.
Já decidido e vale aqui: os valores do TOKENS.md, que vencem o DESIGN.md; as cores em @theme inline e o @theme static só para texto, sombra e largura; o shadcn com -b radix e o estilo radix-nova; só o botão, o campo, o rótulo e o painel do menu; as caixas de seleção nativas; a home de exemplo fica até o ticket 5, só sem a fonte, a descrição e as imagens de exemplo; o símbolo é o SVG ativo do cabeçalho do protótipo, e não o comentado.
Fora de escopo: o axe, o reflow, os três motores e as capturas, que são o ticket 2 (#140); o cabeçalho e o rodapé; qualquer tela nova.
Ao terminar: o usuário cola na sessão a saída do /usage e depois digita /relatorio-sessao (a skill só abre pelo comando, e sem o /usage colado o campo Cota volta vazio).
```

### 18/12/2026 · Sessão 77 · F6 + F7 · R1 (spec C) · ticket #139, PR #153

- **Resumo:** o tema de exemplo deu lugar ao design system: as cores dos dois tons e os tokens de texto, sombra e largura do TOKENS.md, a Epilogue e a Plus Jakarta Sans pelo next/font, o botão, o campo, o rótulo e o popover do shadcn, o lucide e o favicon com o símbolo da IBAV. Três commits (`0a01602` feat, `2d78ddf` e `2def8d3` fix). Escalada para o Opus nas correções da revisão.
- **Portão:** o merge do PR #153 é do usuário, depois de conferir o favicon na aba (C1.8). Recomendado.
- **Conferência:**
  - as cores de `:root` e `.dark` do `globals.css` são as do TOKENS.md, linha a linha → ok;
  - a ordem do `globals.css` é a da skill, com as cores em `@theme inline` e o `@theme static` só para texto, sombra e largura → ok;
  - o pacote novo `cn` é do próprio shadcn (`shadcn-ui/cn`), e entra pelo CLI → ok;
  - CI verde nos 5 checks; 1.220 testes de unidade e 90 do E2E; 27 findings com veredito (11 fix, 15 accept, 1 reject) → ok;
  - os testes de checagem de arquivos estão em `repository-files.test.ts`, como pedido → ok;
  - o popover com `modal` está no ASSUMPTION. A prova de que ele prende o foco fica com a C3.9, no ticket 5 → ok.
- **Bugs que a revisão pegou:** o `COPY /app/public` do `Dockerfile` quebraria o job `docker` sem a pasta `public/`, que agora tem um `.gitkeep`; o `cn` descartava a cor do texto ao lado de um token de texto; o diálogo do popover não tinha nome.
- **Sinais:** A146, corrigido no template, e A147, novos. A S77 também relatou o `pnpm test` indo para segundo plano depois de 180 s e um classificador sem veredito numa leitura, sem custo.
- **Cota:** a semana virou na sexta, às 13:00, e está em 2%. A janela está em 48%.
- **Pendentes do usuário:** o favicon na aba e o merge do #153; sincronizar a `ship-ticket` no projeto.
- **Próximo:** S78, ticket 2, #140. Prompt:

```
Antes de colar (no PC): faça o merge do PR #153; rode node scripts/apply-template.mjs F:\Projetos\dg-formacao --only .claude/skills/ship-ticket --force na pasta do harness (F:\Projetos\IA) e faça o commit dele num PR docs/ do projeto, ou peça à sessão; abra o Docker Desktop, escolha o Sonnet e digite /clear, ou abra uma sessão nova.

Sessão 78 · F6 + F7 · Fatia R1 (Vitrine) · ticket #140 (spec C, ticket 2 de 14)
Objetivo: pôr no E2E o axe, o reflow a 320 px, os três motores e as capturas que as telas seguintes usam.
Leia primeiro: a #140 inteira (gh issue view 140 --json body); a skill ui-design-system, partes Accessibility e Verify; o workflow de CI e a configuração do Playwright.
Passos:
1. Rode git switch main e git pull --ff-only, depois pnpm db:up: pronto quando o main local tiver o merge do #153 e o Postgres estiver no ar.
2. Mostre o plano e pare: os auxiliares novos e onde ficam; como um teste se marca para os três motores; o que muda no CI (navegadores instalados, tempo do job hoje e o previsto, artefato das capturas com 7 dias); os testes do R0 que ganham axe e reflow nesta etapa, e os que só ganham no ticket da tela; os nomes públicos novos, cada um com o termo do GLOSSARY.md. Pronto quando o plano estiver na tela. O usuário o leva à sessão acompanhada e volta com o sim.
3. Com o sim, o usuário digita /ship-ticket 140. Siga a skill até o PR aberto, com o CI verde.
4. No PR, traga o tempo do job do CI antes e depois, para a Nota 5 (se passar de 15 minutos, o E2E vai para um job separado), e o link do artefato das capturas.
Já decidido e vale aqui: as tags do axe (wcag2a, wcag2aa, wcag21a, wcag21aa); o reflow pela largura do html; Firefox e WebKit só nos testes marcados; nenhuma comparação de captura pixel a pixel; o primeiro conjunto de capturas é o da tela Entrar.
Fora de escopo: o cabeçalho, o rodapé e qualquer tela nova; a CSP, que é o ticket 3 (#141).
Ao terminar: o usuário cola na sessão a saída do /usage e depois digita /relatorio-sessao (a skill só abre pelo comando, e sem o /usage colado o campo Cota volta vazio).
```

### 18/12/2026 · Sessão acompanhada · Sincronia da `ship-ticket` adiada

- **Troca no prompt da S78:** sincronizar a `ship-ticket` pede uma branch `docs/` e um PR só para uma linha, e a `protect-paths` bloqueia `.claude/` na branch do ticket. A sincronia fica para o próximo PR de `docs/` do projeto. Até lá, cada prompt de ticket diz para rodar o `code-review` com `xhigh main..HEAD` (A146).

### 18/12/2026 · Sessão acompanhada · Plano do #140 (S78) conferido

- **Veredito:** aprovado com seis ajustes, antes da `/ship-ticket 140`.
- **Conferido aqui:** o C1.5, o C1.6, o C1.7, o C1.10 e a Nota 5 do corpo da #140 têm passo no plano → ok; o `@axe-core/playwright` 4.14.1 existe no npm, MPL-2.0, com peer `playwright-core >= 1.0.0` → ok; a lista de nomes públicos com o termo do `GLOSSARY.md` (A79) → ok, sem termo novo.
- **Ajustes pedidos:**
  1. A troca na `ui-design-system` e no `CLAUDE.md` vira `PROPOSTA:` na #140, porque a `protect-paths` deixa os arquivos de regra só para leitura na `feat/*`. Vai ao próximo PR `docs/`, com a sincronia da `ship-ticket` e o A147.
  2. O teste de Entrar se divide em dois: o do reflow, marcado para os três motores, e o do axe com as capturas, só no Chromium. Senão a marcação contradiz o "axe e capturas só no Chromium".
  3. Os projetos `firefox` e `webkit` também ignoram os testes que rodam por último (`testIgnore: testsThatRunLast`), além do `grep`.
  4. Marcar a prova do auxiliar não pede `ASSUMPTION`: o C1.7 marca "os do reflow (C1.6)", e a prova é do C1.6.
  5. Uma violação do axe que venha do tema ou das primitivas do #139 se corrige aqui, porque toca toda tela. Só a que vem do layout do R0, que o #151 refaz, pode sair do teste com `ASSUMPTION`.
  6. O PR marca o passo do usuário do seam 10: conferir as capturas antes do merge.
- **Também:** o `AGENTS.md` que o `next dev` reescreve fica fora do commit.

### 20/12/2026 · Sessão 78 · F6 + F7 · R1 (spec C) · ticket #140, PR #154

- **Resumo:** o E2E ganhou os auxiliares do axe, do reflow a 320 px e das capturas, e o CI passou a instalar e rodar os três motores, com as capturas como artefato por 7 dias. Dois commits (`4278397` feat, `4968a73` fix). Escalada para o Opus na correção da revisão. A sessão foi em 18/12; a conferência, em 20/12.
- **Portão:** o merge do PR #154 é do usuário. Recomendado.
- **Conferência (Definition of Done):**
  - C1.5, C1.6, C1.7 e C1.10 no diff, cada um com o vermelho ou a mutação no PR → ok;
  - os seis ajustes do plano: `PROPOSTA:` na #140, teste de Entrar dividido, `testIgnore` nos dois motores novos, seam 10 marcado no PR → ok; o `ASSUMPTION` da prova do auxiliar e a violação herdada do #139 → não se aplicaram;
  - CI verde nos checks do `4968a73`; "103 passed (46.7s)" no log, sem teste repetido → ok;
  - 18 findings com veredito (8 fix, 7 accept, 3 reject) → ok;
  - Nota 5: o job `ci` ficou em 328 s, longe dos 15 minutos. O E2E não precisa de job separado → ok;
  - as capturas de Entrar, abertas aqui: 1280 e 320 px, fontes do tema nos títulos e no texto, sem corte → ok. O layout ainda é o do R0, que o #151 refaz. A conferência do seam 10 continua do usuário.
- **Bug que a revisão pegou:** o axe rodava antes das capturas, e uma violação deixaria a execução sem artefato, contra o C1.10.
- **Sinais:** A148, A149 e A150, novos. A escalada do Sonnet para o Opus na correção da revisão se repetiu (S77 e S78).
- **Dependabot (abertos em 20/12, CI verde nos dois):**
  - #155 (13 pacotes, minor e patch): leva o Next de 16.5.1 para 16.5.3. A 16.5.2 corrige 8 falhas de segurança, 5 delas altas (notas da versão no GitHub, 15/12). Recomendado logo depois do #154, com o rebase e o CI verde nos três motores;
  - #156 (`@types/node` 25, major): recomendado fechar com `@dependabot ignore this major version`, como o #123. O CI e o Docker usam Node 24.
- **Cota:** janela em 23% e semana em 6%, no fim da S78.
- **Pendentes do usuário:** conferir as capturas e fazer o merge do #154; o merge do #155; o destino do #156.
- **Próximo:** S79, ticket 3, #141. Depois dela, um PR `docs/` antes do #143, o primeiro ticket de tela: as `PROPOSTA:` da #139 e da #140, a `ship-ticket` (A146), o A147 e o `AGENTS.md` (A148). Prompt:

```
Antes de colar (no PC): faça o merge do PR #154 e depois o do #155, quando o Dependabot refizer o rebase e o CI ficar verde; abra o Docker Desktop, escolha o Sonnet e digite /clear, ou abra uma sessão nova.

Sessão 79 · F6 + F7 · Fatia R1 (Vitrine) · ticket #141 (spec C, ticket 3 de 14)
Objetivo: pôr a CSP e os cabeçalhos de segurança em todas as respostas, com o E2E falhando em qualquer violação.
Leia primeiro: a #141 inteira (gh issue view 141 --json body,comments); a ADR-0010; o next.config.ts e o next-config.test.ts; e2e/support/test.ts e e2e/error-reporting.spec.ts; o guia de CSP do Next na versão instalada.
Passos:
1. Rode git switch main e git pull --ff-only, depois pnpm install --frozen-lockfile, pnpm exec playwright install chromium firefox webkit e pnpm db:up: pronto quando o git log tiver os merges do #154 e do #155, o Next instalado for o 16.5.3 e o Postgres estiver no ar. Se um dos merges faltar, pare e avise o usuário.
2. Mostre o plano e pare. Ele responde:
   a. de onde o teste da C5.3 tira a lista das páginas que o build gerou, e como uma rota com parâmetro ganha o exemplo;
   b. como o teste comum escuta as violações também nas páginas que um teste abre fora da fixture page (context.newPage, browser.newPage e browser.newContext), e quais ficam de fora, com o motivo;
   c. a busca de todos os arquivos do E2E que importam o test do @playwright/test direto, e o que muda em cada um (C5.6);
   d. como só os dois testes do script de outro site, no error-reporting.spec.ts, desligam a política (C5.4), e como o da C5.5 declara a exceção;
   e. como o next.config.ts valida o DSN sem exigir as outras variáveis, com o typecheck do CI e o build do Docker passando sem DSN;
   f. se o expectNoAxeViolations segue funcionando na tela Entrar com a política ligada;
   g. os nomes públicos novos (funções, arquivos e constantes), cada um com o termo do GLOSSARY.md.
   Pronto quando o plano estiver na tela. O usuário o leva à sessão acompanhada e volta com o sim.
3. Com o sim, o usuário digita /ship-ticket 141. Siga a skill até o PR aberto, com o CI verde. O code-review da skill roda com xhigh main..HEAD.
Já decidido e vale aqui: a CSP sem nonce, nos cabeçalhos da configuração do Next (ADR-0010); a política exata é a da C5.1; mudança na skill ui-design-system, em outra skill ou no CLAUDE.md vira comentário PROPOSTA: na #141, porque a feat/* não os edita; o AGENTS.md que o next dev reescreve não impede o preflight e fica fora dos commits.
Fora de escopo: a variável da indexação, que é do #150; a C5.8, que é da #78; as origens do YouTube, do R2 e da mídia; qualquer tela nova.
Ao terminar: o usuário cola na sessão a saída do /usage e depois digita /relatorio-sessao (a skill só abre pelo comando, e sem o /usage colado o campo Cota volta vazio).
```

### 20/12/2026 · Sessão acompanhada · Merges do #154 e do #155

- **Merges do usuário:** #154 (`9616ac4`) e #155 (`801b992`). A `main` está no Next 16.5.3, e a S79 pode começar.
- **Conflito do #155:** veio do `@axe-core/playwright`, que o #154 pôs na linha vizinha à do `@playwright/test`. O `@dependabot rebase`, autorizado pelo usuário, resolveu em minutos, com o mesmo número de PR. O CI do commit refeito (`baf22fe`) passou, já com os três motores no Playwright 1.66. O `@sentry/nextjs` foi para a 11.28.0.
- **#156:** `@dependabot ignore this major version` comentado, com a autorização do usuário. O Dependabot ainda não o fechou.

### 20/12/2026 · Sessão acompanhada · #156 mergeado por engano e reversão (PR #157)

- **O que houve:** o `@dependabot ignore this major version` não fechou o #156 em mais de 30 minutos. O usuário foi fechá-lo à mão, e o PR saiu mergeado (`b2e52f5`), com o `@types/node` 25 na `main`. A conferência do estado no GitHub pegou a diferença.
- **Efeito:** baixo. São só tipos, mas o CI e o Docker rodam em Node 24, e o `typecheck` aceitaria uma API que só existe no 25.
- **Reversão:** PR #157, aberto com a autorização do usuário. A árvore dele é igual à do `801b992`. O merge é do usuário, com o CI verde, antes da S79.
- **Próximo PR `docs/`:** uma regra no `.github/dependabot.yml` que ignora as versões major do `@types/node` enquanto o projeto estiver no Node 24 (A151).

### 20/12/2026 · Sessão acompanhada · Capturas só nos PRs de ticket

- **Decisão do usuário:** o CI sobe o artefato `playwright-captures` só nos PRs de ticket. A `main`, o Dependabot e os PRs de `docs/` deixam de subir. O prazo de 7 dias fica.
- **Motivo:** as capturas existem para a conferência do seam 10, antes do merge, e o usuário a faz também pelo celular. Das 7 execuções com artefato até hoje (155 KB), só a do #154 serviu a uma conferência. O custo não pesou: o GitHub mede o armazenamento só em repositório privado (documentação de cobrança do Actions, lida hoje), e o projeto é público.
- **Como:** a condição do passo no `ci.yml` passa a exigir uma branch `feat/` (`startsWith(github.head_ref, 'feat/')`), com o teste do `workflows.test.ts` mudado antes, e o C1.10 da #135 ganha a frase.
- **Lista do PR antes do #143:** as `PROPOSTA:` da #139, da #140 e da #141, se houver; a `ship-ticket` (A146); o A147; o `AGENTS.md` (A148); a regra do `dependabot.yml` (A151); as capturas só em `feat/`.

### 20/12/2026 · Sessão acompanhada · Plano do #141 (S79) conferido

- **Veredito:** aprovado com sete ajustes, antes da `/ship-ticket 141`. O merge do #157 (`b971524`) foi feito pelo usuário; o plano partiu do `801b992`, com o mesmo código.
- **Conferido aqui, com uma página descartável sob a política exata da C5.1, no Playwright 1.66 do projeto:** nos três motores, o axe roda com a política ligada, o ouvinte com `addInitScript` e `exposeBinding` recebe a violação, e o script de outro site não roda. O Chromium, o Firefox e o WebKit relatam o mesmo par, `script-src-elem` e o endereço completo. O WebKit abre neste PC, apesar do aviso da `libcurl.dll`.
- **Ajustes pedidos:**
  1. O teste dos cabeçalhos HTTP, o da C5.5 e o do axe ficam só no Chromium. O "cabeçalho" dos três motores na C1.7 é o do site (C3), e o resto segue no Chromium.
  2. Nenhum termo novo no `GLOSSARY.md`, que é o vocabulário do domínio. CSP é nome de padrão. Os nomes levam `csp`, e não `policy`, que se confundiria com a Política de Privacidade do #149.
  3. Sem trocar o `browser.newContext` na instância: os dois usos de hoje não abrem tela sob a política que outro teste já não cubra. A checagem dos imports também recusa usos novos.
  4. A verificação fica no fim do `context` do teste comum, e não num fixture automático, que terminaria depois de o contexto fechar.
  5. Uma prova de que o teste comum falha com uma violação não declarada, com a diretiva e o endereço.
  6. As páginas privadas entram também com sessão, e toda requisição da lista usa `maxRedirects: 0`.
  7. `hstsMaxAgeSeconds` não é exportada, e os testes escrevem os valores esperados por extenso.
- **Sinal:** A152, novo.

### 22/12/2026 · Sessão 79 · F6 + F7 · R1 (spec C) · ticket #141, PR #158

- **Resumo:** toda resposta do app sai com a CSP da ADR-0010 e com os cabeçalhos da RNF-SEG-11. O teste comum do E2E escuta as violações e falha o teste em qualquer uma não declarada. Três commits (`3ab33ad` feat, `58f461a` e `34fc1dd` fix). O Sonnet foi até o fim, sem escalada. A sessão foi em 20/12; a conferência, em 22/12.
- **Portão:** o merge do PR #158 é do usuário. Recomendado.
- **Conferência (Definition of Done):**
  - C5.1 a C5.7 no diff, cada um com o vermelho ou a mutação no PR. A C5.4 não tem par vermelho e verde, porque os testes já existiam e passam sob a política → ok;
  - os sete ajustes do plano: só os testes com a tag dos três motores rodam no Firefox e no WebKit; nenhum termo novo no `GLOSSARY.md`; sem troca no `browser.newContext`; a verificação no fim do `context`; a prova da violação não declarada em `content-security-policy.spec.ts`; `maxRedirects: 0` em toda requisição e as páginas também com sessão de titular e de equipe; o `max-age=63072000` por extenso, sem `hstsMaxAgeSeconds` → ok;
  - CI verde no `34fc1dd`: ci, docker, CodeQL e os dois Analyze; `mergeStateStatus` CLEAN → ok;
  - evidência com comando e saída: "1274 passed | 44 expected fail", "141 passed (28.9s)" nos três motores, e o build com e sem DSN → ok;
  - 25 findings com veredito (15 fix, 9 accept, 1 reject), nenhum bug de correção → ok;
  - 3 `ASSUMPTION` e 1 `PROPOSTA:` na #141, mais o comentário de métricas → ok.
- **O que o plano não previa:** o zod 4 testa o `eval` com `new Function`, e a C5.6 pegou a violação no setup do titular. A correção ficou no recurso (`zod-jitless.ts`), sem afrouxar a política (A153). O `configuration.ts` saiu do `env.ts` para tirar um ciclo de imports.
- **Sinais:**
  - A153 e A154, novos;
  - A146 de novo: o `code-review` com alvo `main` voltou `[]`, e o `main..HEAD` do prompt revisou o diff. É a segunda sessão, e a sincronia da `ship-ticket` segue no próximo PR `docs/`;
  - A148 de novo (o `AGENTS.md`) e A152 de novo (o `pnpm install` no Windows, na mesma sessão do plano);
  - sem escalada do Sonnet para o Opus, depois da S77 e da S78. Nenhum fix era bug de correção.
- **Cota:** janela em 5% e semana em 13%, no fim da S79.
- **Lista do PR `docs/` antes do #143:** a mesma de 20/12, mais a `PROPOSTA:` da #141 (o `SEO-TESTS.md` e a regra do teste comum nos Gotchas) e a regra do `zod-jitless` (A153).
- **Pendente do usuário:** o merge do #158.
- **Próximo:** S80, ticket 4, #142, que não é ticket de tela. Depois dela, o PR `docs/`, antes do #143. Prompt:

```
Antes de colar (no PC): faça o merge do PR #158; abra o Docker Desktop, escolha o Sonnet e digite /clear, ou abra uma sessão nova.

Sessão 80 · F6 + F7 · Fatia R1 (Vitrine) · ticket #142 (spec C, ticket 4 de 14)
Objetivo: pôr as nove fotos do protótipo no projeto, com as variantes AVIF e WebP, o carregador próprio e o componente de imagem, sem nenhuma página que as use.
Leia primeiro: a #142 inteira (gh issue view 142 --json body,comments); o PROTOTYPE.md da skill ui-design-system, nas seções que o ticket cita; o next.config.ts e src/domain/config/security-headers.ts; e2e/security-headers.spec.ts; a referência do componente de imagem do Next na versão instalada (node_modules/next/dist/docs/app/api-reference/components/image.md, seções loaderFile, deviceSizes, imageSizes, placeholder e getImageProps).
Passos:
1. Rode git switch main e git pull --ff-only, depois pnpm install --frozen-lockfile e pnpm db:up: pronto quando o git log tiver o merge do #158 e o Postgres estiver no ar. Se o merge faltar, pare e avise o usuário.
2. Mostre o plano e pare. Ele responde:
   a. de onde vem cada uma das nove fotos (a linha do protótipo), como se pede a versão maior que o endereço do Google oferece, e a largura e a altura de cada original;
   b. onde ficam os originais e as variantes, como o hash entra no nome, o que o carregador lê para achar o arquivo de uma largura, e como o script prova que funciona com sharp: false em allowBuilds (C2.2);
   c. como o srcset fica só nas larguras que existem (480, 960 e 1376, ou a do original), já que o deviceSizes e o imageSizes do Next valem para toda imagem; como o elemento oferece a AVIF e a WebP ao navegador; e como a moldura fica sem endereço data:, sabendo que o placeholder blur do Next usa um (C2.4);
   d. como o Cache-Control de 1 ano, imutável, vale só para as variantes, sem tirar delas nenhum cabeçalho do #141, e se o teste da C5.3 passa a percorrê-las;
   e. onde nasce a configuração do site, só com a URL base do carregador (C2.3), e o que muda nela na R4;
   f. o que o teste do seam 7 confere em cada variante (C2.1, C2.2 e NF-C3) e o que o E2E do cabeçalho de cache confere;
   g. os nomes públicos novos (funções, arquivos e constantes), cada um com o termo do GLOSSARY.md.
   Pronto quando o plano estiver na tela. O usuário o leva à sessão acompanhada e volta com o sim.
3. Com o sim, o usuário digita /ship-ticket 142. Siga a skill até o PR aberto, com o CI verde. O code-review da skill roda com xhigh main..HEAD, e não com xhigh main, que compara a main com ela mesma (A146).
Já decidido e vale aqui: as fotos do protótipo têm direito de uso, confirmado pelo usuário (Q17 do F3); as larguras e o limite de 300 KB são os provisórios da #135; a CSP do #141 não muda, e a img-src continua só no próprio app; um módulo com schema do zod que o navegador carrega importa src/domain/zod-jitless.ts antes do schema (A153); mudança numa skill ou no CLAUDE.md vira comentário PROPOSTA: na #142, porque a feat/* não os edita; o AGENTS.md que o next dev reescreve não impede o preflight e fica fora dos commits.
Fora de escopo: qualquer página com foto e a prova no navegador da variante a 320 e a 1280 px, que são do ticket 7 (#145); as capas da spec D; o subdomínio de mídia da R4; os itens do próximo PR docs/.
Ao terminar: o usuário cola na sessão a saída do /usage e depois digita /relatorio-sessao (a skill só abre pelo comando, e sem o /usage colado o campo Cota volta vazio).
```

### 22/12/2026 · Sessão acompanhada · Plano do #142 (S80) conferido

- **Veredito:** aprovado com cinco ajustes, antes da `/ship-ticket 142`. O preflight partiu do merge do #158 (`6a25f0e`), feito pelo usuário.
- **Conferido aqui, no Next 16.5.3 instalado:**
  - o `getImageProps` tira as larguras do `deviceSizes` e do `imageSizes`, que são globais (`image.md`, seção `sizes`);
  - o `?dpl=` só entra com `unoptimized` e um id de deploy (`get-img-props.js`, `generateImgAttrs`). Com o carregador próprio, ele não se aplica e não serve de motivo;
  - a referência de `headers()` proíbe o `Cache-Control` só nos arquivos imutáveis do próprio Next, e a da pasta `public` dá `max-age=0`. A regra nova é permitida, e o E2E a prova no `next start`;
  - o `priority` está obsoleto desde o Next 16 (`image.md`, seção `priority`);
  - o glossário já usa "variantes" para o escopo do catálogo, e o Arquivo de mídia é "guardado no storage, referenciado por chave";
  - o Dockerfile copia para a imagem final só `public`, `.next/standalone` e `.next/static`.
- **Desvio da #135 (decisão do usuário):** o componente monta o `srcset` pelo carregador, nas larguras do manifesto, sem o `getImageProps` que o texto da C2 cita. Recomendado o sim: com as larguras globais, a foto de 720 px levaria descritores falsos, e o carregador segue sendo a única fonte do endereço (C2.3).
- **Ajustes pedidos:**
  1. Com o sim, um comentário na #142 registra o desvio e o motivo. O texto da #135 é corrigido no próximo PR `docs/`.
  2. Nenhum termo novo no `GLOSSARY.md`, como no #141: os nomes são de implementação, e "Variante da foto" encostaria nas variantes do catálogo.
  3. A regra de cache casa só com o padrão do nome com hash, desde já. O E2E confere que um 404 fora do padrão não sai imutável. O 404 de um nome dentro do padrão vira `ASSUMPTION`.
  4. Sem o ramo da R4 na regra: a base é um caminho, o teste exige isso, e a R4 decide o resto.
  5. O componente não usa o nome `priority`. Ele recebe o `loading` e o `fetchPriority` do HTML.
- **Para a conferência hospedada (#85, depois da #78):** o `Cache-Control` das fotos na CDN da Vercel, que o E2E não cobre.
- **Lista do PR `docs/` antes do #143:** ganha a correção do texto da C2 na #135.

### 22/12/2026 · Sessão 80 · F6 + F7 · R1 (spec C) · ticket #142, PR #159

- **Resumo:** as nove fotos do protótipo estão em `assets/photos/`, com 52 variantes AVIF e WebP em `public/photos/`, o manifesto, o carregador próprio, o componente `Photo` e o cache de 1 ano só nos nomes com hash. Dois commits (`1968852` feat, `76c99f2` fix). O Sonnet foi até o fim, sem escalada.
- **Portão:** o merge do PR #159 é do usuário. Recomendado.
- **Conferência (Definition of Done):**
  - C2.1, C2.2 (arquivos e cache), C2.3, NF-C3 e a parte da C2.4 no diff, cada um com o vermelho ou a mutação no PR → ok. O 404 fora do padrão não tem vermelho possível, porque o Next responde todo 404 com `private, no-cache, no-store`. Ficou como guarda;
  - os cinco ajustes do plano: o comentário DESVIO na #142; o `GLOSSARY.md` fora do diff; o `source` restrito ao nome com hash; a base como caminho, sem ramo da R4; o `loading` e o `fetchPriority`, sem `priority` → ok;
  - CI verde no `76c99f2` nos cinco checks, com "197 passed (1.2m)" no log do E2E, inclusive o WebKit e o `password-reset` → ok;
  - evidência local com comando e saída. O E2E local teve 3 falhas, todas de WebKit, que não abriu no PC (A156). O CI cobre → ok;
  - 24 findings com veredito (10 fix, 11 accept, 3 reject), nenhum bug de correção → ok;
  - 7 `ASSUMPTION`, 1 `PROPOSTA:` e o comentário de métricas na #142 → ok.
- **Nota para a R4:** o comentário do `site.ts` diz que na R4 "só esse valor muda", e o plano mostrou que a `img-src` e a regra de cache também mudam. A frase vem da C2.3 da #135. Fica para o F2 da R4.
- **Sinais:**
  - A155 e A156, novos. O A155 foi corrigido no template (`f6c7329`);
  - sem escalada pela segunda vez seguida (S79 e S80);
  - o A148 de novo (o `AGENTS.md`).
- **Cota:** janela em 18%; a semana não foi medida.
- **Pendente do usuário:** o merge do #159.
- **Próximo:** S81, o PR `docs/` antes do #143, que é o primeiro ticket de tela. O implementer do projeto tem a lista própria de skills, então a linha do A155 entra à mão, e não pelo `apply-template`. A `ship-ticket` difere do template só nos dois acertos (A146 e A155) e pode ser sincronizada pelo script. A pesquisa do A153 (um ponto de entrada único para o `z.config`) fica fora: se der certo, é mudança de código. Prompt:

```
Antes de colar (no PC): faça o merge do PR #159; abra o Docker Desktop, escolha o Sonnet e digite /clear, ou abra uma sessão nova.

Sessão 81 · Sincronia docs/ · Fatia R1 (Vitrine) · regras dos tickets 1 a 4 da spec C (#139 a #142)
Objetivo: levar às skills, ao CLAUDE.md, ao AGENTS.md, ao dependabot.yml e ao ci.yml o que os quatro primeiros tickets da #135 deixaram como PROPOSTA ou atrito, antes do #143.
Leia primeiro: os cinco comentários PROPOSTA abaixo, cada um inteiro; o CLAUDE.md; .github/dependabot.yml, .github/workflows/ci.yml e os testes que os leem (src/domain/config/repository-files.test.ts e o workflows.test.ts).
- https://github.com/JeanBauch/dg-formacao/issues/139#issuecomment-7844706582
- https://github.com/JeanBauch/dg-formacao/issues/139#issuecomment-7846384611
- https://github.com/JeanBauch/dg-formacao/issues/140#issuecomment-7855854293
- https://github.com/JeanBauch/dg-formacao/issues/141#issuecomment-7894139199
- https://github.com/JeanBauch/dg-formacao/issues/142#issuecomment-7955139100
Passos:
1. Rode git switch main, git pull --ff-only e git switch -c docs/r1-c-regras: pronto quando a branch partir do main com o merge do #159.
2. Pare e peça ao usuário (no PC): node F:/Projetos/IA/scripts/apply-template.mjs F:/Projetos/dg-formacao --only .claude/skills/ship-ticket/SKILL.md --force. Pronto quando o git diff da skill mostrar só duas mudanças: o code-review com xhigh main..HEAD, no passo 5, e o "Approved plan:" no prompt do implementer, no passo 4.
3. Em .claude/agents/implementer.md, na lista de "Load context", acrescente à mão, depois do item do ticket, a linha: - the `Approved plan:` in your prompt, when there is one: the human approved it, adjustments included, so follow it; where it departs from the ticket, it records a deviation the human accepted. Não use o apply-template aqui, porque o arquivo do projeto tem a lista própria de skills. Pronto quando o diff do arquivo for só essa linha.
4. Trate todos os itens de cada um dos cinco comentários PROPOSTA, inclusive o fim do texto. Confira cada fato contra o main: versões no package.json e no lockfile, que o Dependabot pode ter mudado, e testes que existem. Pronto quando cada item tiver o destino numa tabela: aplicado (arquivo e seção), ajustado (o que mudou e por quê) ou recusado (motivo). Nenhuma frase nova afirma algo que o código do main não tem.
5. No CLAUDE.md, em Gotchas, acrescente: um módulo com schema do zod que o navegador carrega importa "@/domain/zod-jitless" antes de criar o schema, porque o zod 4 testa o eval com new Function, a CSP bloqueia, e o E2E falha a tela. Pronto quando a regra estiver lá e a busca por zod-jitless no src bater com os módulos que ela descreve.
6. Faça o commit do bloco que o next dev escreve no AGENTS.md (A148). Pronto quando git status não mostrar o AGENTS.md depois do commit e de um pnpm dev aberto e fechado.
7. No .github/dependabot.yml, ignore as versões major do @types/node enquanto o projeto estiver no Node 24 (A151), com um comentário dizendo isso. Antes, um teste no repository-files.test.ts que falha sem a regra. Pronto quando o teste passar de vermelho a verde.
8. No ci.yml, o passo que sobe o artefato playwright-captures passa a exigir startsWith(github.head_ref, 'feat/'), com os 7 dias mantidos. Antes, o teste do workflows.test.ts que falha sem a condição. Pronto quando o teste passar de vermelho a verde.
9. Escreva o texto de duas mudanças no corpo da #135 e pare para o sim do usuário antes de editar: (a) na C1.10, a frase de que as capturas sobem só nos PRs de ticket (branch feat/); (b) na decisão "Fotos" da C2, que o srcset sai do carregador próprio, nas larguras de cada foto, sem o getImageProps, com o link do comentário DESVIO da #142. Pronto quando o usuário aprovar e o corpo publicado tiver as duas frases, e mais nada mudado.
10. Rode pnpm format:check, pnpm typecheck, pnpm lint e pnpm test, cada um separado, e faça o commit. Rode o /code-review com xhigh main..HEAD e o /mattpocock-skills:code-review com main, e dê um veredito a cada achado. Abra o PR com a tabela do passo 4, a lista dos passos 2, 3 e 5 a 8, e os vermelhos dos passos 7 e 8. Pronto quando o CI estiver verde. Pare: o usuário leva o PR à sessão acompanhada antes do merge.
Já decidido e vale aqui: as PROPOSTA entram agora, e não no /retro; as capturas sobem só nos PRs de ticket, com 7 dias; o @types/node fica no major do Node do projeto; o bloco do AGENTS.md entra como o Next 16.5.3 o escreve; o desvio da C2 foi aprovado pelo usuário na S80. Se um item contradisser o código do main, aponte em vez de escolher.
Fora de escopo: código do app, inclusive mover o z.config para um ponto de entrada único (A153); os itens "Unverified" que nenhum dos cinco comentários cita; a frase da R4 na C2.3; criar tickets.
Ao terminar: o usuário cola na sessão a saída do /usage e depois digita /relatorio-sessao (a skill só abre pelo comando, e sem o /usage colado o campo Cota volta vazio).
```

### 22/12/2026 · Sessão 81 · Sincronia `docs/` · R1 (spec C) · regras dos tickets #139 a #142, PR #160

- **Resumo:** as `PROPOSTA:` da #139 (duas), da #140, da #141 e da #142 estão nas skills `ui-design-system` e `seo` e no `CLAUDE.md`. A `ship-ticket` foi sincronizada com o template (A146 e A155), e o implementer ganhou a linha do `Approved plan:`. O `AGENTS.md` ganhou o bloco do Next (A148), o `dependabot.yml` ignora o major do `@types/node` (A151) e o CI sobe as capturas só de `feat/`. A #135 teve duas frases editadas, com o sim do usuário. Cinco commits, Sonnet, sem escalada.
- **Portão:** o merge do PR #160 é do usuário. Recomendado.
- **Conferência:**
  - a `ship-ticket` difere do `main` só nas duas linhas do template, e o implementer só na linha à mão → ok;
  - os itens dos cinco comentários têm destino na tabela do PR: nenhum recusado e quatro ajustados ao `main` → ok;
  - o Gotcha do `zod-jitless` cita a lista do teste que o prova, e os Gotchas do teste comum citam a lista `apartFromTheCommonTest` → ok;
  - os passos 7 e 8 têm vermelho e verde ("1 failed", depois "41 passed"; "1 failed | 60 passed", depois "61 passed") → ok;
  - o `dependabot.yml` ignora só o `semver-major` do `@types/node`, e a condição do `ci.yml` acrescenta `startsWith(github.head_ref, 'feat/')` sem mudar o resto → ok;
  - o corpo da #135 tem as duas frases, a da C1.10 e a das Fotos, com o link do DESVIO → ok;
  - CI verde no `06a58ae` nos cinco checks, `mergeStateStatus` CLEAN → ok;
  - 17 findings com veredito, nenhum bug de correção → ok.
- **Erro do prompt da S81:** o passo 2 chamou de "passo 5" a revisão da `ship-ticket`, que é a seção 6. É o tipo do A33: um fato do arquivo citado sem conferir.
- **Sinais:**
  - A157 e A158, novos;
  - o CI do `main` no `97d114a`, o merge do #159, ficou cancelado. O `main` volta a ter CI verde com o merge do #160;
  - o `pnpm test` precisa do Postgres no ar, e a sessão o subiu. O prompt pediu o Docker, mas não o `pnpm db:up`;
  - o "Unverified" e o cabeçalho do `TOKENS.md` ainda dizem que nenhum código cobre o que o R1 já testou. Fica para o `/retro` da C.
- **Cota:** janela em 10%; a semana não foi medida.
- **Pendentes do usuário:** o merge do #160 e a regra do A158.
- **Próximo:** S82, ticket 5, #143, o primeiro de tela. Prompt:

```
Antes de colar (no PC): faça o merge do PR #160; abra o Docker Desktop, escolha o Sonnet e digite /clear, ou abra uma sessão nova.

Sessão 82 · F6 + F7 · Fatia R1 (Vitrine) · ticket #143 (spec C, ticket 5 de 14)
Objetivo: dar a toda página o cabeçalho e o rodapé únicos, a home provisória e a página de não encontrado, com o teste que percorre os links internos.
Leia primeiro: a #143 inteira (gh issue view 143 --json body,comments); a skill ui-design-system, com o PROTOTYPE.md nas seções que o ticket cita; src/domain/config/site.ts e o next.config.ts; e2e/support/test.ts e e2e/support/csp-violations.ts; o layout raiz e os layouts das telas de autenticação, da conta e do backoffice; o teste do R0 que compara o não encontrado do backoffice com o de um endereço qualquer.
Passos:
1. Rode git switch main e git pull --ff-only, depois pnpm install --frozen-lockfile, pnpm exec playwright install chromium firefox webkit e pnpm db:up: pronto quando o git log tiver o merge do #160 e o Postgres estiver no ar. Se o merge faltar, pare e avise o usuário.
2. Mostre o plano e pare. Ele responde:
   a. quais layouts ganham o cabeçalho e o rodapé, e como ficam de fora a manutenção, o erro global e o rodapé das telas de dois painéis, com o não encontrado do backoffice igual ao de um endereço qualquer (C4.2);
   b. o que é Server Component e o que é Client Component no cabeçalho, e como a página atual ganha o aria-current sem tirar o cabeçalho do shell estático;
   c. de onde vem o menu abaixo de 768 px (componente do shadcn ou próprio) e como ele cumpre o foco preso, o Esc e o link que fecha (C3.9), nos três motores, com o que a Nota 3 pede se o Tab do WebKit não alcançar os links;
   d. como o cabeçalho fixo deixa o alvo do foco e da âncora à vista, e como ele passa a rolar com a página abaixo de 320 px de altura (C3.11);
   e. como a validação do contato (C3.6) convive com o site.ts sem imports, que o next.config.ts carrega pelo caminho, e se algum schema chega ao navegador (Gotcha do zod-jitless);
   f. como o teste comum se comporta num contexto com o JavaScript desligado (C3.12), em que o addInitScript e o exposeBinding da escuta da CSP não rodam;
   g. como o teste da C3.8 percorre os links, reconhece o não encontrado pelo conteúdo, confere as âncoras e guarda a lista de exceções;
   h. a lista dos testes do R0 cujo ponto de partida muda com o cabeçalho, e o motivo de cada um (C6.6);
   i. de onde vem o símbolo da IBAV e em que formato, sob a img-src do #141;
   j. as capturas da C3.19 e da C4.10: páginas, larguras e o menu aberto;
   k. os nomes públicos novos (funções, arquivos e constantes), cada um com o termo do GLOSSARY.md.
   Pronto quando o plano estiver na tela. O usuário o leva à sessão acompanhada e volta com o sim.
3. Com o sim, o usuário digita /ship-ticket 143. A skill leva o plano aprovado ao implementer depois de "Approved plan:". Siga a skill até o PR aberto, com o CI verde.
Já decidido e vale aqui: o cabeçalho em noite fixa, com a troca de tom só nas páginas com hero noturno, que é do #145; 320 px como largura mínima; os textos, o contato e o endereço provisórios, com o contato num domínio reservado; a CSP do #141 não muda; um lembrete de upgrade do Next na saída do next dev ou do next build vira nota no relatório, e nunca upgrade neste ticket (A158); mudança numa skill ou no CLAUDE.md vira comentário PROPOSTA: na #143.
Fora de escopo: o estado da sessão no cabeçalho e o prefetch, que são do #144; a troca de tom e Quem Somos, do #145; as páginas de erro, recusa e manutenção, do #148; Termos e Privacidade, do #149.
Ao terminar: o usuário cola na sessão a saída do /usage e depois digita /relatorio-sessao (a skill só abre pelo comando, e sem o /usage colado o campo Cota volta vazio).
```

### 22/12/2026 · Sessão acompanhada · E2E só no que precisa do navegador

- **Orientação do usuário:** os E2E dos tickets devem ser escolhidos com cuidado. Volume não é qualidade nem cobertura. O E2E cobre as funcionalidades, os scripts e as implementações centrais que precisam dele, para evitar testes instáveis e um CI pesado.
- **Medido no CI do `main` no `6a25f0e`, antes do #142:** o E2E levou 48 s, a instalação dos três motores 29 s e o `pnpm test` 160 s, num job de cerca de 5 min. O E2E ainda não pesa. O risco é a tendência: cada ticket de tela multiplica motores, larguras, páginas e sessões. O #141 já percorre todas as rotas do build em três sessões, e o #142, as 52 variantes. O tempo que estourou o job (A157) foi o do apt, e não o dos testes.
- **No template:** quatro regras na seção Tests do `CODING_STANDARDS.md`. O E2E prova só o que precisa do navegador e do servidor. Texto, links e atributos vão ao teste de componente. Cada E2E nomeia o critério que prova, e a matriz não é mais larga que o critério pede. A espera é por algo que a página mostra, nunca por tempo. O projeto recebe as regras no próximo PR `docs/`.
- **Nos planos de ticket:** a lista dos E2E novos, cada um com o critério que prova, o motivo de não bastar um seam mais baixo, os motores e as larguras. Quando a spec diz seam 5 e um seam mais baixo basta, a troca é um desvio que o usuário aprova, como o da C2.
- **Para o F3 da spec D (#136):** a coluna Prova de cada critério passa pelo mesmo filtro.
- **Prompt da S82, que substitui o da entrada anterior:** igual, com um item novo no plano, o "l", e uma linha a mais em "Já decidido":

```
   l. a lista dos testes E2E novos: o critério que cada um prova, por que um teste de componente ou de unidade não basta, os motores e as larguras. Onde a #143 pede seam 5 e um seam mais baixo prova o mesmo (por exemplo, o texto e os links do rodapé na C3.5), proponha a troca como desvio para o usuário aprovar.
```

Linha a mais em "Já decidido": o E2E prova só o que precisa do navegador e do servidor; volume não é cobertura, e cada E2E custa tempo de CI e uma chance de falhar sem motivo.

### 23/12/2026 · Sessão acompanhada · Plano do #143 (S82) conferido

- **Merges do usuário antes da S82:** #160 (`f8b2c81`), com o CI do `main` verde. O #161 e o #162 (Dependabot, só versões de correção, CI verde) seguem abertos, com o merge recomendado. O `@types/node` do #161 ficou no 24, então a regra do A151 funciona.
- **Veredito:** aprovado com oito ajustes. Os quatro desvios para teste de componente (C3.5, C3.1, C3.6 e C3.7) são decisão do usuário, com o sim recomendado.
- **Conferido aqui, no projeto:**
  - o `usePathname` resolve no prerender em rota estática e suspende em parâmetro desconhecido, então o `Suspense` do plano é o que a referência pede (`use-pathname.md`, seção sobre `cacheComponents`);
  - o `GLOSSARY.md` não está entre os arquivos de regra do `protect-paths`, então a branch `feat/` pode editá-lo.
- **Ajustes pedidos:**
  1. O `SkipLink` entra no `SiteHeader`, e não só no layout `(site)`. Assim o não encontrado, que fica fora do grupo, também o tem (C3.10).
  2. O E2E 1, o HTML do servidor por `request.get`, roda só no Chromium, porque a requisição não passa pelo motor. Os três motores ficam para o foco, o menu, o cabeçalho fixo e o reflow.
  3. A troca de 767 para 768 px é uma media query e fica no Chromium. Os três motores rodam o menu a 320 px.
  4. O E2E 6 (C3.14) e o 7 (C3.5) viram um teste só, com uma página por layout: a home, a `/conta`, o `/backoffice` com sessão de equipe, o não encontrado e uma tela de dois painéis. Em cada uma, ele confere o rodapé e o cabeçalho noturno depois de rolar. O plano deixava de fora o backoffice com rodapé, e o "`/backoffice` como titular" era o não encontrado repetido.
  5. O reflow roda só a 320 px, nos três motores. As larguras de 768 e 1280 px são das capturas, no Chromium.
  6. O teste sem JavaScript não ganha o ouvinte de console. Sem JavaScript nada roda, e as mesmas páginas passam pela escuta nos testes com JavaScript. O comentário basta.
  7. A sonda `keyToReachLinks` roda uma vez por motor, num fixture de worker, e não a cada teste.
  8. No `GLOSSARY.md`, entra só o "Contato do site", que a spec D reusa e que tem regra própria (um só, e-mail ou `https:`). Cabeçalho, Rodapé e Página não encontrada são palavras comuns, sem sentido próprio no projeto. Ficam fora, como no #141 e no #142.
- **Sinal:** a Nota 3 se confirmou no WebKit local, onde o Tab não alcança links. Falta ver como se comporta o WebKit do Linux, no CI.

### 23/12/2026 · Sessão 82 · F6 + F7 · R1 (spec C) · ticket #143, PR #163

- **Resumo:** o cabeçalho, o menu, o rodapé, a home provisória e o não encontrado, em dois commits: a implementação e as correções da revisão. Sonnet → Opus: a revisão achou dois bugs de correção. O painel do menu não rolava a 320 × 256, e sem JavaScript, a 320 px, o "Entrar" ficava fora do alcance (C3.12). São 27 findings (8 fix, 11 accept, 8 reject), 8 ASSUMPTION e uma PROPOSTA com quatro itens. O CI passou de primeira.
- **Portão:** o merge do #163 é do usuário, depois de ver as capturas da C3.19 e da C4.10 e os quatro comentários "Mudança visual:". Recomendado.
- **Conferência:**
  - os oito ajustes estão no código → ok:
    - o `SkipLink` é renderizado pelo `SiteHeader`;
    - o HTML do servidor e a troca de 767 para 768 px rodam só no Chromium;
    - o rodapé e o cabeçalho noturno são um teste só, que inclui o backoffice com sessão de equipe;
    - o reflow roda nos três motores só a 320 px. O cabeçalho fixo roda a 1280 e a 320 px, porque são dois cabeçalhos;
    - o teste sem JavaScript tem só o comentário;
    - a sonda da tecla é um fixture de worker;
    - o glossário ganhou só o "Contato do site";
  - um desvio pequeno do ajuste 4: as telas de dois painéis são cinco endereços num teste só, no Chromium, e não uma tela. Custa cinco navegações e nenhum motor a mais → aceito, sem mudança;
  - o passo 5 tem a saída de cada comando: o `pnpm test` deu 1447 passed e 44 expected fail, e o `pnpm test:e2e` deu 248 passed em 44,4 s → ok;
  - o CI está verde no `0543fde` nos cinco checks, com `mergeStateStatus` CLEAN → ok;
  - a escalada seguiu a seção 7 da skill e está comentada na #143 → ok;
  - a linha de métricas está na #143 → ok.
- **E2E:** o total passou de 197 (S80) para 248.
  - O aumento vem dos critérios que pedem os três motores: o foco (C3.10), o menu (C3.9) e o cabeçalho fixo (C3.11).
  - As duas correções da revisão trouxeram um teste cada (320 × 256 e o "Entrar" sem JavaScript), e cada uma cobre um bug real.
  - O job `ci` levou 6 min 47 s, contra cerca de 5 min no `6a25f0e`. Continua longe do limite de 20 min.
- **Sinais:**
  - A159, A160 e A161, novos;
  - a correção do A155 funcionou: o implementer recebeu o plano depois do "Approved plan:" e seguiu os oito ajustes;
  - a #143 não tem comentário de desvio: os quatro desvios aprovados estão só no plano, e o registro deles fica no corpo do PR e nesta entrada. O A159 corrige isso dos próximos tickets em diante;
  - a Nota 3 se confirmou no WebKit do Windows, onde nenhuma tecla leva o foco a links. O teste põe o foco nas pontas por script e prova o laço da armadilha de foco com Tab e Shift+Tab. No CI, que roda em Linux, ele passou;
  - o "dois hoje" do `CLAUDE.md` já são três (item 1 da PROPOSTA);
  - a semana do `/usage` não veio pela terceira sessão seguida.
- **Cota:** janela em 28%; a semana não foi medida.
- **Pendentes do usuário:**
  - o merge do #163;
  - os merges do #161 e do #162. O #163 não toca o lockfile, então a ordem é livre;
  - a regra do A158;
  - a ordem da S83.
- **Próximo:** S83, ticket 6, #144, o primeiro ticket com `model:opus`. A sincronia `docs/` vem depois dele, com:
  - a PROPOSTA da #143 e a da #144;
  - o A158 e o A159;
  - as regras de E2E do `CODING_STANDARDS.md`.

  Até lá, o prompt faz à mão o que o A159 pôs no template. Prompt:

```
Antes de colar (no PC): faça o merge do PR #163, e o do #161 e do #162 se ainda não fez; abra o Docker Desktop, escolha o Opus e digite /clear, ou abra uma sessão nova. O Opus é porque a #144 tem model:opus: sessão, cache e prefetch, e o plano é onde o erro começa.

Sessão 83 · F6 + F7 · Fatia R1 (Vitrine) · ticket #144 (spec C, ticket 6 de 14)
Objetivo: pôr o estado da sessão no cabeçalho e no menu sem tirar o cabeçalho do shell estático, com o prefetch só do shell.
Leia primeiro: a #144 inteira (gh issue view 144 --json body,comments); os comentários da #143 (os dois ASSUMPTION e a PROPOSTA, que descrevem o cabeçalho como ficou e o não encontrado montado no layout mais próximo); as skills auth-identity, next-architecture e ui-design-system; src/ui/site/; src/ui/auth/sign-out-button.tsx e use-sign-out.ts; e2e/support/staff.ts, e2e/support/test.ts e o projeto database do playwright.config.ts, que é o servidor com o banco fora.
Passos:
1. Rode, cada um na sua chamada e sem pipe (Gotcha do CLAUDE.md): git switch main, git pull --ff-only, pnpm install --frozen-lockfile, pnpm exec playwright install chromium firefox webkit e pnpm db:up. Pronto quando o git log tiver o merge do #163 e o Postgres estiver no ar. Se o merge faltar, pare e avise o usuário.
2. Mostre o plano e pare. Ele responde:
   a. onde a sessão é lida para o cabeçalho, com o Suspense e o fallback que reserva o lugar (C3.3), e como o resto do cabeçalho fica no shell estático;
   b. como o visitante sem cookie não chega ao banco (NF-C1), e como o cabeçalho e o conteúdo da mesma renderização fazem uma leitura só da sessão (NF-C2, como a NF-1 da #3);
   c. o que acontece com o banco fora e um cookie de sessão (C3.4): a resposta 200, o estado de visitante e o registro do erro, com o teste de cada parte;
   d. como o "Sair" do cabeçalho e do menu reusa o do R0 com a mesma mensagem de falha (C3.2), e o estado da sessão dentro do menu, como pessoa logada e como equipe (C3.9);
   e. como o "Entrar" sem JavaScript fica no espaço reservado e aparece só com o JavaScript desligado (C3.12), junto do ASSUMPTION da #143 sobre o "Entrar" abaixo de 768 px;
   f. como o teste do prefetch (NF-C5) vê as respostas de prefetch, o no-store e as páginas privadas, como visitante e como pessoa logada, com a lista de exceções da C3.8 fora da conta;
   g. a conferência da Nota 4: se o WebKit aceita o cookie sem Secure em http://localhost, e o que fica só no Chromium se não aceitar;
   h. a lista dos testes E2E novos: o critério que cada um prova, por que um teste de componente ou de unidade não basta, os motores, as larguras e as contas do seed. A matriz de contas e motores não é mais larga que o critério pede. Onde a #144 pede seam 5 e um seam mais baixo prova o mesmo, proponha a troca como desvio para o usuário aprovar;
   i. as capturas da C3.19 como pessoa logada;
   j. os nomes públicos novos (funções, arquivos e constantes), cada um com o termo do GLOSSARY.md.
   Pronto quando o plano estiver na tela. O usuário o leva à sessão acompanhada e volta com o sim.
3. Com o sim, comente na #144 cada ponto em que o plano aprovado se afasta do ticket, um comentário por ponto: "Desvio aprovado: <o que muda e por quê>". Na revisão do passo 6 da ship-ticket, um achado que pede o que um desses comentários mudou é reject, citando o comentário. Pronto quando os comentários estiverem na #144.
4. O usuário digita /ship-ticket 144. A skill leva o plano aprovado ao implementer depois de "Approved plan:". Siga a skill até o PR aberto, com o CI verde.
Já decidido e vale aqui: o cabeçalho como o #143 o deixou, com os ASSUMPTION da #143 (fixo, 5rem, menu com o sheet do shadcn); o perfil ativo e "Meu perfil" são da R3, e "Meus cursos", da R2; a CSP do #141 não muda; o E2E prova só o que precisa do navegador e do servidor, porque volume não é cobertura e cada E2E custa tempo de CI e uma chance de falhar sem motivo; um lembrete de upgrade do Next na saída do next dev ou do next build vira nota no relatório, e nunca upgrade neste ticket (A158); mudança numa skill ou no CLAUDE.md vira comentário PROPOSTA: na #144.
Fora de escopo: a troca de tom e Quem Somos, que são do #145; as páginas de erro, recusa e manutenção, do #148; Termos e Privacidade, do #149.
Ao terminar: o usuário cola na sessão a saída do /usage e depois digita /relatorio-sessao (a skill só abre pelo comando, e sem o /usage colado o campo Cota volta vazio).
```

### 24/12/2026 · Sessão acompanhada · Plano do #144 (S83) conferido

- **Merges do usuário antes da S83:** #163 (`01716f9`), #162 e #161. O #161 entrou em conflito no lockfile depois do #162. Com o sim do usuário, a sessão acompanhada comentou `@dependabot rebase`, e o CI voltou verde. O erro foi meu: na entrada da S82 escrevi que a ordem era livre, olhando só o #163. O #161 e o #162 mexem os dois no lockfile.
- **Veredito:** aprovado com dois ajustes. Os cinco desvios e as capturas de equipe são decisão do usuário, com o sim recomendado.
- **Conferido aqui, no projeto:**
  - o `ensureStatic` existe no Next 16.5.3 e aceita `'shell'` (`route-segment-config/ensureStatic.md`). O "Good to know" dele diz que um `<Link prefetch={true}>` ainda pode renderizar no servidor com `'shell'`;
  - passar a promessa sem `await` e lê-la atrás do `Suspense` é o padrão do `optimizing-the-static-shell.md`. O plano lê a promessa num Server Component com `use()`, para o teste de componente continuar funcionando. O plano B cobre o caso de o build recusar;
  - o `networkidle` está marcado **DISCOURAGED** nos tipos do Playwright 1.66.1 (`playwright-core/types/types.d.ts`). Ele é uma espera por tempo, de 500 ms sem rede.
- **Ajustes pedidos:**
  1. O teste do prefetch (NF-C5) não usa o `networkidle`. O sinal de pronto é a chegada da resposta de prefetch de cada link da página que mantém o prefetch padrão. Essa lista fica escrita no teste, para cada conta.
  2. O plano registra que nenhum `<Link>` de `src/` usa `prefetch={true}`, porque com `'shell'` ele ainda renderiza no servidor. A revisão confere isso no diff.
- **E2E:** 12 testes novos.
  - Só três rodam nos três motores: entrar e sair (o `Set-Cookie`, Nota 4), o "Entrar" que não aparece durante a carga (o `scripting` de cada motor) e o menu com a sessão (a C3.9 pede os três motores).
  - Os outros rodam no Chromium, e dois são só requisição, sem navegador.
  - O instrutor, a equipe com mais de 12 h, a falha do "Sair" e o menu de equipe descem para o seam 2 ou para o teste de componente. A lista segue a regra de 22/12.
- **Nota 4:** a sessão conferiu num servidor HTTP em `localhost` que os três motores guardam o cookie sem `Secure`, no Windows. O teste de entrar e sair nos três motores confirma o mesmo no Linux do CI.

### 24/12/2026 · Sessão 83 · F6 + F7 · R1 (spec C) · ticket #144, PR #164

- **Resumo:** o estado da sessão no cabeçalho e no menu, com o `ensureStatic = "shell"` no layout raiz e sem prefetch nas páginas privadas. O PR tem três commits: a implementação e duas rodadas de correção. Opus do começo ao fim, porque o ticket tem `model:opus`.
  - A revisão achou quatro bugs de correção:
    - o cabeçalho com uma sessão já recusada, depois de um redirect na navegação no cliente, deixava o "Backoffice" à vista da equipe com mais de 12 h;
    - o redirect do proxy com o caminho de volta não atualizava o cabeçalho;
    - o link para a `/conta` na confirmação de e-mail tinha prefetch;
    - o Ctrl+clique e o clique do meio fechavam o menu.
  - São 13 findings (9 fix, 3 accept, 1 reject), 3 ASSUMPTION, 2 PROPOSTA e 5 "Desvio aprovado:". O CI passou de primeira.
- **Portão:** o merge do #164 é do usuário, depois de ver as capturas da C3.19 e os quatro comentários "Mudança visual:". Recomendado.
- **Conferência:**
  - os cinco desvios estão comentados na #144 antes do implementer, como o prompt pedia → ok. O único reject (S7, o `unstable_rethrow`) cita o plano aprovado, porque não é um desvio do ticket;
  - os dois ajustes estão no código → ok:
    - o teste do prefetch espera as respostas dos links com o prefetch padrão, sem o `networkidle`;
    - o `git grep "prefetch={true}" -- src` acha só um comentário e uma string de teste;
  - o passo 5 tem a saída de cada comando: o `pnpm test` deu 1485 passed e 44 expected fail, e o `pnpm test:e2e` deu 276 passed → ok;
  - o CI está verde no `221c1a3` nos cinco checks, com `mergeStateStatus` CLEAN → ok;
  - a linha de métricas está na #144 → ok.
- **Um furo que é meu (A162):** a 768 px, a linha do cabeçalho passava 35 px da janela desde o #143. O ajuste 5 da conferência do #143 deixou o reflow só a 320 px, e as larguras de 768 e 1280 px só nas capturas. Nem o teste nem a conferência visual viram o problema. O #144 o achou ao medir o espaço reservado da equipe e o corrigiu como ASSUMPTION: menos espaço e sem os ícones decorativos entre 768 e 1023 px, e o "Minha conta" só com o avatar abaixo de 1280 px. Agora o teste 7 confere a rolagem horizontal a 768 px. A regra de E2E enxuto continua, mas cortar larguras precisa manter a mais estreita de cada layout.
- **Sinais:**
  - A162 e A163, novos;
  - a correção do A159, feita à mão pelo prompt, funcionou: nenhum achado repetiu um desvio aprovado;
  - o `TOKENS.md` fica em `.claude/` e não pode ser editado na branch do ticket, então as linhas de contraste do avatar viraram PROPOSTA. É o `protect-paths` funcionando como foi feito, e não um atrito;
  - a semana do `/usage` veio, pela primeira vez desde a S79.
- **Cota:** janela em 0% (virou); semana em 28%.
- **Pendentes do usuário:**
  - o merge do #164;
  - a regra do A158, que entra na S84 se o usuário disser sim.
- **Próximo:** S84, sincronia `docs/`. Ela leva ao projeto:
  - as PROPOSTA da #143 e da #144;
  - o A158, o A159 e o A163;
  - as regras de E2E do `CODING_STANDARDS.md`, com a do A162.

  O ticket 7, o #145, vem depois. Prompt:

```
Antes de colar (no PC): faça o merge do PR #164; abra o Docker Desktop, escolha o Sonnet e digite /clear, ou abra uma sessão nova.

Sessão 84 · Sincronia docs/ · Fatia R1 (Vitrine) · regras dos tickets 5 e 6 da spec C (#143 e #144)
Objetivo: levar às skills, ao TOKENS.md, ao CLAUDE.md, ao CODING_STANDARDS.md e à ship-ticket o que o #143 e o #144 deixaram como PROPOSTA ou atrito, antes do #145.
Leia primeiro: os três comentários PROPOSTA abaixo, cada um inteiro; o CLAUDE.md; o CODING_STANDARDS.md.
- https://github.com/JeanBauch/dg-formacao/issues/143#issuecomment-8013099155
- https://github.com/JeanBauch/dg-formacao/issues/144#issuecomment-8040526315
- https://github.com/JeanBauch/dg-formacao/issues/144#issuecomment-8041606132
Passos:
1. Rode git switch main, git pull --ff-only e git switch -c docs/r1-c-regras-2, cada um na sua chamada. Pronto quando a branch partir do main com o merge do #164.
2. Pare e peça ao usuário (no PC): node F:/Projetos/IA/scripts/apply-template.mjs F:/Projetos/dg-formacao --only .claude/skills/ship-ticket/SKILL.md --force. Pronto quando o git diff da skill mostrar só duas mudanças: no passo 4, o comentário "Desvio aprovado:" no ticket antes do implementer; no passo 6, o reject de um achado que pede o que um desses comentários mudou.
3. No CODING_STANDARDS.md, na seção Tests, acrescente à mão, depois de "A bug fix starts with a failing regression test.", as três linhas abaixo. Não use o apply-template, porque o arquivo do projeto tem seções próprias. Pronto quando o diff do arquivo for só essas linhas.
   - An E2E test proves only what needs a real browser and server: navigation, focus and keyboard, layout, response headers and status, a real request. What a component or unit test can see, such as text, links and attributes, is tested there. More E2E tests are not more coverage: each one adds CI time and a chance to flake.
   - Each E2E test names the criterion it proves. A matrix of engines, widths, pages or sessions is only as wide as that criterion asks. A layout check, such as no horizontal scroll, still runs at the narrowest width of each layout (the lower edge of each breakpoint): that is where a layout breaks first.
   - An E2E test waits for something the page shows (a role, a URL, a response), never for a fixed time.
4. Trate todos os itens de cada um dos três comentários PROPOSTA, até o fim do texto. Isso inclui o "dois hoje" do CLAUDE.md, que já são três, e as linhas N22 a N24 do TOKENS.md. Confira cada fato contra o main: os nomes, os testes e os valores que o comentário cita. Pronto quando cada item tiver o destino numa tabela: aplicado (arquivo e seção), ajustado (o que mudou e por quê) ou recusado (motivo). Nenhuma frase nova afirma algo que o código do main não tem.
5. No CLAUDE.md, em Gotchas, acrescente duas linhas:
   (a) A Next.js upgrade reminder in the output of next dev or next build becomes a note in the session report and a PR of its own, never an upgrade inside a ticket.
   (b) pnpm build without BETTER_AUTH_SECRET prints Better Auth's default-secret warning, because the header loads the auth module during the prerender. It is expected in the build. At runtime, under NODE_ENV=production, Better Auth refuses to sign without the secret (see the Dockerfile).
   Antes de escrever o (b), confira no main que o aviso sai num pnpm build sem o segredo e que o comentário do Dockerfile diz isso. Se um dos dois não bater, aponte em vez de escrever. Pronto quando as duas linhas estiverem lá.
6. Rode pnpm format:check, pnpm typecheck, pnpm lint e pnpm test, cada um na sua chamada, e faça o commit. Rode o /code-review com xhigh main..HEAD e o /mattpocock-skills:code-review com main, e dê um veredito a cada achado. Abra o PR com a tabela do passo 4 e a lista dos passos 2, 3 e 5. Pronto quando o CI estiver verde. Pare: o usuário leva o PR à sessão acompanhada antes do merge.
Já decidido e vale aqui: as PROPOSTA entram agora, e não no /retro; o ícone do avatar fica branco no hover, como o ASSUMPTION da #144 diz; a linha N23, que não passa, fica na tabela porque explica essa escolha; o bloco do Next no AGENTS.md fica como o Next o escreve, com a política security. Se um item contradisser o código do main, aponte em vez de escolher.
Fora de escopo: código do app; o "Unverified" e o cabeçalho do TOKENS.md, que são do /retro da C; a frase da R4 na C2.3; criar tickets; editar o corpo da #135.
Ao terminar: o usuário cola na sessão a saída do /usage e depois digita /relatorio-sessao (a skill só abre pelo comando, e sem o /usage colado o campo Cota volta vazio).
```

### 26/12/2026 · Sessão 84 · Sincronia `docs/` · R1 (spec C) · regras dos tickets #143 e #144, PR #165

- **Resumo:** as três PROPOSTA da #143 e da #144 estão nas skills e no `TOKENS.md`, nas linhas N22 a N24. A `ship-ticket` foi sincronizada com o template (A159). O `CODING_STANDARDS.md` ganhou as três regras de E2E, já com a ressalva do A162. O `CLAUDE.md` ganhou as duas linhas de Gotchas: a do A158 e a do aviso do segredo (A163). Dois commits, Sonnet, sem escalada.
- **Portão:** o merge do #165 é do usuário. Recomendado depois de sincronizar a `ship-ticket` mais uma vez (abaixo).
- **Conferência:**
  - a `ship-ticket` difere do `main` só nas duas frases do A159 → ok;
  - o `CODING_STANDARDS.md` ganhou só as três linhas, e o `CLAUDE.md` só o "três hoje" e as duas linhas de Gotchas → ok;
  - as linhas N22 a N24 têm os valores do ASSUMPTION da #144 → ok;
  - o CI está verde no `021498d` nos cinco checks, com `mergeStateStatus` CLEAN → ok;
  - 23 findings com veredito, nenhum bug de correção no diff → ok. Os 9 achados no código do app vieram do alvo errado (abaixo). São do #144, que já foi revisado, e ficaram fora de escopo.
- **O erro do meu prompt na linha (b):** a causa do aviso vinha do relatório da S83 ("o cabeçalho carrega o módulo de auth no prerender"), e eu a passei adiante sem conferir. A sessão conferiu, como o prompt pedia: o aviso já saía no `fbaa57e`, antes do #144. A causa é o build, que carrega o módulo de cada rota e, com eles, o de auth. A linha do `CLAUDE.md` saiu com a causa certa, e a causa escrita no A163 está errada. É o tipo do A33, e a cláusula "confira antes de escrever" funcionou.
- **O template, de novo:** a sessão achou dois furos na frase que pus no A159.
  - O passo 4 dizia que as revisões não recebem o plano, mas o passo 6 o passa ao `mattpocock-skills:code-review`. Só o `code-review` fica sem ele.
  - Num repositório público, qualquer pessoa pode comentar `Desvio aprovado:` e transformar um achado em reject.

  Corrigido no template (`f60649b`): a frase do passo 4 fala só do `code-review`, e conta só o comentário da conta em que o `gh` roda (`gh api user --jq .login`). O `ticket-state.mjs metrics` também conta os ASSUMPTION de qualquer autor, mas isso só mexe na métrica. Fica como sinal.
- **Sinais:**
  - A164 e A165, novos;
  - o passo 1 da S84 dependia do merge do #164, e o prompt não dizia para parar se ele faltasse. A sessão parou mesmo assim. Os prompts de ticket já têm essa frase, e o de sincronia passa a tê-la também;
  - o `git worktree remove --force` falhou com "Directory not empty" e deixou uma pasta no scratchpad. Não volta a acontecer se a sessão não abrir worktree num passo que não pede isso;
  - a cota não foi medida.
- **Cota:** não medida.
- **Pendentes do usuário:**
  - a sincronia da `ship-ticket` no PR #165, com o `f60649b`;
  - o merge do #165.
- **Próximo:** S85, ticket 7, #145, sem `model:opus`. Antes dela, a sincronia da `ship-ticket` no #165:

```
Na branch docs/r1-c-regras-2 (git switch docs/r1-c-regras-2, depois git pull --ff-only): pare e peça ao usuário (no PC): node F:/Projetos/IA/scripts/apply-template.mjs F:/Projetos/dg-formacao --only .claude/skills/ship-ticket/SKILL.md --force. Pronto quando o git diff da skill mostrar só duas mudanças: no passo 4, a frase que diz que o code-review não recebe o plano; no passo 6, que só conta o comentário "Desvio aprovado:" da conta em que o gh roda. Faça o commit (docs: count only the owner's approved-deviation comments), o push e espere o CI verde. Pare: o usuário faz o merge.
```

Prompt da S85:

```
Antes de colar (no PC): faça o merge do PR #165; abra o Docker Desktop, escolha o Sonnet e digite /clear, ou abra uma sessão nova.

Sessão 85 · F6 + F7 · Fatia R1 (Vitrine) · ticket #145 (spec C, ticket 7 de 14)
Objetivo: dar a Quem Somos o hero noturno com a foto, e ao cabeçalho a troca de tom sobre o hero, sem tirar o cabeçalho do shell estático.
Leia primeiro: a #145 inteira (gh issue view 145 --json body,comments); a skill ui-design-system, com o TOKENS.md (os pares D1, D3, D12, N1 e N3) e as seções do PROTOTYPE.md que o ticket cita; o CODING_STANDARDS.md, seção Tests; src/ui/site/, como o #144 deixou; src/ui/photos/photo.tsx e src/domain/photos/; e2e/site-links.spec.ts e e2e/support/links.ts (a lista de exceções da C3.8).
Passos:
1. Rode, cada um na sua chamada e sem pipe: git switch main, git pull --ff-only, pnpm install --frozen-lockfile, pnpm exec playwright install chromium firefox webkit e pnpm db:up. Pronto quando o git log tiver o merge do #165 e o Postgres estiver no ar. Se o merge faltar, pare e avise o usuário.
2. Mostre o plano e pare. Ele responde:
   a. como o cabeçalho sabe que está sobre um hero noturno e troca de tom quando o fim do hero passa por baixo dele, sem que uma seção noturna no meio da página o escureça de novo (C3.13), e o que disso é Server Component e o que é Client Component;
   b. como o tom volta a noite ao seguir um link para uma página de cor fixa e como ele fica certo ao voltar pelo botão do navegador (C3.15);
   c. como o menu aberto a 320 px recebe o tom do cabeçalho, já que o painel fica num portal (C3.17);
   d. como a troca fica sem transição com menos movimento (C3.16), e como os dois tons ficam opacos e só com os pares que a C3.18 lista;
   e. o que Quem Somos tem agora: o hero com a foto do #142, a moldura com a cor do token e o tamanho final (C2.4), o texto alternativo vazio da foto decorativa (C2.5) e o texto na resposta, com o banco fora (NF-C4). O texto inteiro é do ticket 8;
   f. como o teste vê a variante recebida a 320 e a 1280 px e o tamanho dela (C2.2 e NF-C3);
   g. a exceção de Quem Somos que sai da lista da C3.8;
   h. a lista dos testes E2E novos: o critério que cada um prova, por que um teste de componente ou de unidade não basta, os motores e as larguras. Junte num teste os critérios que a mesma página e o mesmo estado provam. Onde a #145 pede seam 5 e um seam mais baixo prova o mesmo (por exemplo, o texto alternativo da C2.5), proponha a troca como desvio para o usuário aprovar;
   i. as capturas da C3.19 que este ticket acrescenta, com os dois tons e o menu aberto;
   j. os nomes públicos novos (funções, arquivos e constantes), cada um com o termo do GLOSSARY.md.
   Pronto quando o plano estiver na tela. O usuário o leva à sessão acompanhada e volta com o sim.
3. Com o sim, o usuário digita /ship-ticket 145. A skill comenta na #145 cada desvio aprovado, leva o plano ao implementer depois de "Approved plan:" e segue até o PR aberto, com o CI verde.
Já decidido e vale aqui: o cabeçalho como o #144 o deixou, com a sessão atrás do Suspense e o ensureStatic = "shell"; o tom noturno é o padrão em toda página sem hero noturno; a CSP do #141 não muda, e a img-src bloqueia o data:; as regras de E2E do CODING_STANDARDS.md, inclusive a checagem de layout na largura mais estreita de cada layout; um lembrete de upgrade do Next vira nota no relatório (Gotcha do CLAUDE.md); mudança numa skill, no TOKENS.md ou no CLAUDE.md vira comentário PROPOSTA: na #145.
Fora de escopo: o resto do texto de Quem Somos, que é do ticket 8; Nossa Fé, do ticket 9; as telas de dois painéis, do ticket 13.
Ao terminar: o usuário cola na sessão a saída do /usage e depois digita /relatorio-sessao (a skill só abre pelo comando, e sem o /usage colado o campo Cota volta vazio).
```

### 26/12/2026 · Sessão acompanhada · PR #165 completo e os 9 achados no código do #144

- **PR #165:** o commit `2348156` trouxe a correção do A165. A `ship-ticket` da branch é igual à do template, e o CI está verde nos cinco checks, com `mergeStateStatus` CLEAN. O merge é do usuário e está recomendado.
- **Um conflito de regra, para o `/retro` da C:** a regra de largura por breakpoint do `CODING_STANDARDS.md` (A162) vai além do "one limit" de 320 px da `ui-design-system`. O PR aceitou isso e deixou a skill para depois.
- **Os 9 achados que o `/code-review` deu no código do #144:** eles vieram do alvo errado (A164), e a sessão não os conferiu. Conferi aqui, no `main`:
  - **Falso positivo:** o `HeaderSessionRefresh` não entra em laço. O `router.refresh()` não remonta o Client Component, e o efeito depende só do `router`, que é estável.
  - **Do desenho que o usuário aprovou:**
    - o erro do "Sair" numa faixa que não empurra nada é o plano do #144;
    - o `/entrar` sem parâmetros sem atualizar o cabeçalho é o ASSUMPTION da #144, porque o "Entrar" do próprio cabeçalho só aparece no estado de visitante.
  - **Menores:** o `onClickCapture` que recarrega sem a animação de saída, e um comentário do layout que aponta o arquivo errado.
  - **Reais, nos testes:**
    - (1) o teste da C3.3 mede 768 e 1280 px, mas o cabeçalho tem um terceiro layout, de 1024 a 1279 px, sem a largura mais estreita dele (a regra do A162);
    - (2) o teste da NF-C5 confere a ausência do prefetch privado depois das respostas esperadas, e um prefetch que viesse depois delas passaria. Fui eu que pedi esse sinal de pronto, no ajuste 1 do plano do #144, no lugar do `networkidle`. Falta uma prova determinística num seam mais baixo: os links de "Minha conta" e "Backoffice" saem com `prefetch={false}`;
    - (3) o `layoutShiftOf` junta os deslocamentos numa janela fixa de 100 ms. Um deslocamento depois dela passaria, contra a regra de não esperar por tempo.
  - **A conferir:** o painel do menu tem `motion-reduce:animate-none`, mas o véu não foi visto. Isso vai ao plano do #145, que trata a C3.16 e o menu (C3.17).
- **Recomendação:** os itens (1) a (3) viram um ticket de correção depois do #145, na mesma spec. Abrir a issue é decisão do usuário. O prompt da S85 ganha uma frase no item d.
- **Prompt da S85, que substitui o da entrada da S84:** igual, com o item d assim:

```
   d. como a troca fica sem transição com menos movimento (C3.16), incluindo o painel e o véu do menu, que um achado da revisão do PR #165 diz que ainda animam; e como os dois tons ficam opacos e só com os pares que a C3.18 lista;
```

### 26/12/2026 · Sessão acompanhada · Ticket de correção #166

- **Com o sim do usuário:** abri a #166, sub-issue da #135, com `type:ticket` e `ready-for-agent`, bloqueada pela #145. Ela traz os três achados reais da triagem anterior:
  - a C3.3 nos três layouts do cabeçalho, com 1024 px;
  - a NF-C5 com um teste de componente que prova os links privados sem prefetch;
  - a medida de deslocamento sem a janela fixa de 100 ms.

  Ela muda só testes, roda no Sonnet e fica fora dos 14 tickets do G4.
- **Ordem:** S85 com o #145, depois o #166, depois o ticket 8. O véu do menu com menos movimento vai ao plano do #145.

### 26/12/2026 · Sessão acompanhada · Plano do #145 (S85) conferido

- **Merge do usuário antes da S85:** #165.
- **Veredito:** aprovado com quatro ajustes. Ficam com o usuário, com o sim recomendado: os desvios da C2.5 e da C7.1, um terceiro desvio (os pares da C3.18) e o avatar sem círculo no tom dia.
- **Conferido aqui, no projeto:**
  - o `cacheComponents.md` do Next instalado diz que, na navegação, a rota que sai fica `"hidden"` num `<Activity>`, com os efeitos limpos e recriados na volta, como o item b do plano;
  - a altura do cabeçalho é a variável `--site-header-height` (5rem) do CSS global, que a rolagem também usa;
  - a sessão confirmou o achado do véu do menu: o `animate-in` vence o `motion-reduce:animate-none`, e o véu não tem classe nenhuma para menos movimento. A correção vai na primitiva do painel.
- **Ajustes pedidos:**
  1. O E2E 3 (C3.16) e o 4 (C3.17 e C3.18) rodam só no Chromium. CSS calculado e axe não mudam com o motor, e a prova dessas linhas não pede os três. Os três motores ficam no 1 e no 2, onde a #145 os pede.
  2. O reflow (E2E 9) roda nos três motores só a 320 px. As larguras de 768, 1024 e 1280 px rodam no Chromium. O 1280 entra porque é a largura mais estreita do layout em que "Minha conta" mostra o texto (regra do A162).
  3. A primeira leitura do tom é feita antes de pintar, num efeito de layout que compara a base do hero com a altura do cabeçalho. O observador cuida só das mudanças. Assim, a volta pelo navegador não pinta um quadro em noite antes do dia (C3.15). O `rootMargin` sai da altura medida do cabeçalho (`--site-header-height`), mais 1 px, e não de um número escrito no código.
  4. Os pares fora da lista da C3.18 (D8 no "Criar conta", D14 e N10 no erro do "Sair") viram um terceiro desvio. A linha da C3.18 lista só D1, D3 e D12 em dia e N1 e N3 em noite. Os botões vieram depois, com o #143 e o #144, e usam pares conferidos.
- **O avatar em dia:** recomendo tirar o círculo, o que dá o D12. Fica dentro da C3.18 e não depende de uma linha nova no `TOKENS.md`, que a branch do ticket não pode editar. Vai num comentário "Mudança visual:".
- **E2E:** com os ajustes, os três motores rodam em três testes: a troca de tom, a volta pelo navegador e o reflow a 320 px. Os outros rodam no Chromium, e o da NF-C4 é só requisição.
