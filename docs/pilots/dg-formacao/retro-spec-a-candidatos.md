# Retro da spec A (#3): lista inicial de candidatos

Preparada pela sessão acompanhada em 02/12/2026, a partir de três fontes: as seções "Atritos do harness" e "Levar à retro da spec A" de `jornada.md`, e a evidência do `retro-evidence.mjs` gerada em 02/12, depois da S35.

A lista é o ponto de partida da S36, não o veredito. A S36 confere cada item na evidência e nas transcrições, junta ou separa itens, acrescenta o que a evidência mostrar e colhe a decisão do usuário sobre cada linha. O detalhe de cada item está na linha dele em `jornada.md`, pelo número.

Os candidatos estão agrupados por destino. Dentro de cada grupo, a ordem é de gravidade. "Isolado" quer dizer um só ticket ou uma só sessão.

## 1. Harness: scripts, template e playbook

| # | Candidato | Ocorrências | Proposta |
| --- | --- | --- | --- |
| E1 | O `retro-evidence.mjs` lê mal a tabela de findings dos PRs. Em 12 dos 21 tickets, a coluna "Findings" da evidência diverge da linha `Métricas:` (11 saem 0/0/0; o #18 dá 4/6/4 contra 8/9/6, e o #25 dá 0/3/2 contra 2/6/6). A seção "Findings aceitos ou rejeitados" fica incompleta | 12 tickets: #8, #10, #13 a #16, #18, #19, #22 a #25 | Corrigido em 04/12, antes da S36 (`0d86ae5`): o parser lê o veredito em negrito ou com complemento, a barra escapada e a coluna do achado, e os 12 PRs batem com a linha `Métricas:`. A evidência da S36 já sai certa; aprovar só como registro |
| A20 + A27 | O critério do `model:opus` no G4. Dos 8 tickets em Sonnet (#5, #6, #10, #13, #14, #15, #22 e #23), 6 escalaram no fix, e o #5 devia ter escalado. Custo: Opus de 8 a 13 pontos da semana por ticket; Sonnet com escalada, de 4 a 7. A skill não define "bug de correção" (A27) | 8 tickets | Numa spec de autenticação e dados, Opus é o padrão, e Sonnet fica para o ticket sem credencial, sessão, transação nem SQL. Definir bug de correção como comportamento errado do produto. Decisão do usuário, com o custo à vista |
| A46 + A75 | O fix da revisão não passa por nova revisão, nem quando cria um módulo ou muda um contrato | 5 tickets: #13, #14, #15, #23, #24 | Uma revisão curta só do diff do fix quando ele muda o desenho; o que ela devolver entra na tabela com veredito. Pesar contra o A42 |
| A67 | O teste que passa de primeira fica sem vermelho. O contorno pelo prompt (mutação plantada e desfeita, marcada no PR) funcionou em todos os tickets desde o #22 | #16, #20, #21; contorno em #22 a #25 | Passar o contorno ao `implementer.md`, seção 2: vermelho por mutação, com a linha `Red:` marcada como mutação; teste que só descreve a biblioteca fica como guarda, nomeado no PR |
| A45 | `NEEDS-DECISION:` com dois sentidos. O rótulo `PROPOSTA:`, levado pelo prompt desde o #15, separa a proposta que não bloqueia | #7, #8, #13 e todos desde o #15 | `PROPOSTA:` no `implementer.md`, na mensagem do `protect-paths` (teste primeiro), no playbook e na contagem do `retro-evidence.mjs` |
| A14 | As skills do projeto ficam atrás do código e citam o que não existe: 18 de 44 linhas da `CONFIG.md` sem correspondente no `main` (S20); a `CONFIG.md` atrás do `auth.ts` um ticket depois da sincronia (#16); textos sem correspondente (S30); um exemplo de skill que levou ao bug do #13 | S11, S20, S21, S30; #13, #16 | Regra para as skills de projeto: cita módulo ou função, nunca arquivo; todo trecho de código vem com o teste que o prova ou marcado como não verificado. Avaliar um script barato que liste os identificadores citados nas skills e ausentes do código |
| A42 | Custo dos reviews: os revisores rodam no modelo da sessão, sem modelo pedido (S17). O `/usage` atribui de 19% a 22% aos dois reviews | 3 medições (24/11 e 25/11) | Medir pelo quadro "Sessões" da evidência e decidir um nível ou modelo explícito no passo 6. Os reviews pegaram bugs de correção em quase todos os tickets: baixar o nível tem custo de qualidade |
| A21 | O implementer lê cerca de 91 mil caracteres de regras antes do primeiro código. A evidência mostra 67 leituras com mais de 20 mil caracteres e a `CONFIG.md` da `auth-identity` lida inteira por `cat` 7 vezes | S5 (proposta), #17; evidência, "Resultados de ferramenta grandes" | Pré-carregar só as skills da área do ticket, e os arquivos de referência sob demanda. Avaliar dividir a `CONFIG.md` (ver P2) |
| A69 | Logo depois do push, a lista de checks vem parcial, e um `--watch` iniciado aí pode terminar sem o `ci`. O contorno do prompt funcionou | #22 a #25 | O passo 9 da `/ship-ticket` só inicia o `--watch` com todos os checks do workflow na lista |
| A56 | O passo 5 não roda o tipo de teste que o fix acrescenta (um E2E pede o build e o `test:e2e`) | #18, #19 | O passo 5 roda o comando de cada tipo de teste que o diff acrescenta ou muda |
| A54 | O limite de 5 h parou o implementer em Opus duas vezes, mesmo com a janela nova na abertura. A retomada pelo `SendMessage` funcionou nas duas | #16, #25 | A `/ship-ticket` diz que, depois de um limite, a sessão retoma o mesmo implementer pelo `SendMessage` |
| A74 | O `pnpm test` do implementer foi para segundo plano (a suíte leva cerca de 170 s, mais que os 120 s padrão do shell). O contorno do prompt funcionou | #23; contorno em #24 e #25 | O `implementer.md` roda a suíte em primeiro plano com o tempo máximo do shell |
| A62 | Teste instável sem regra de nova rodada | #19; PRs #46 e #47 (1 no template) | O passo 9 tenta uma nova rodada e só chama de instável o teste que também falha num commit sem relação |
| A65 | O CI não guarda o relatório do Playwright quando o E2E falha | isolado (S28) | O `ci.yml` envia o relatório na falha, com a action fixada por SHA (junto do A1 e A32) |
| A1 + A32 | O `ci.yml` do template fixa as actions por tag | template; projeto (P5) | Fixar por SHA, com a tag em comentário |
| A30 + A31 | O verify-gate roda `vitest related`, que não vê arquivos fora do grafo de imports (script de papéis, SQL); com o banco desligado, a saída engana | isolado (S9, #7) | Pesquisar antes; mudança de hook, com teste primeiro |
| A3 + A2 | O playbook não tem fase de bootstrap, e não avisa que a primeira sessão de um projeto novo precisa reiniciar para carregar os hooks | S0, S0b | Seção de bootstrap no playbook; `vitest.config.mts`, `playwright.config.ts`, testes de fumaça e as linhas do Playwright no template |
| A12 | O playbook não tem receita para a sincronia `docs/` de skills e requisitos (R0.1d a R0.9d) | 9 sincronias | Passo no playbook: branch `docs/` a partir do `main` atualizado, tabela item a item, respostas nos tickets, sem os dois reviews |
| A18 | O prompt F3 não pergunta por capacidade e cotas | isolado (spec A) | Categoria nova no prompt F3 |
| A57 + L4 | O F3 não pergunta, por critério, que interface pública do seam mostra o comportamento (A2.18), nem pelos campos que a biblioteca grava sem validar (`name` e `image` do cadastro, #8) | #18; #8 | Duas perguntas novas no prompt F3 |
| L12 + A23 | No F5, um critério dividido entre tickets não diz que parte cada um tem (A4.9, #19 e #24); e a ordem de publicação define a ordem de execução | #19, #24; S5 | O F5 do playbook pede as duas coisas |
| A16 | O corpo da spec A tem cerca de 92 mil caracteres. O ticket autocontido resolveu a leitura no implementer | S4, S5 | Orçamento de tamanho para a spec, ou caso encerrado |
| A79 | O plano não confere os nomes novos contra o `GLOSSARY.md` | isolado (#25) | O passo do plano lista os nomes públicos novos com o termo do glossário |
| A80 | A revisão de spec aponta como falta o que só o plano ou o corpo do PR registram | isolado (#25) | A `/ship-ticket` passa ao revisor de spec o plano aprovado e o que o PR vai registrar |
| A28 | O `mattpocock-skills:code-review` exige montar à mão as fontes de padrões | isolado (#6) | A `/ship-ticket` lista as fontes na chamada do review |
| A73 | O fix do CI volta ao modelo do passo 4 depois da escalada | isolado (#23) | Dizer se o fix do CI segue o modelo da escalada |
| A70 | O fecho do passo 10 não cita o relatório de sessão | isolado (S31) | Citar o relatório quando o projeto tiver um |
| A55 | Com o Docker fechado, o preflight procura o executável em vez de pedir ao usuário | S22, S23 | O passo 2 pede ao usuário para abrir o Docker |
| A25 | No modo auto, o classificador nega ao agente copiar um hook do template | S6, S15 | `apply-template` com opção para copiar só os caminhos indicados, rodada pelo usuário |
| A53 + A82 + A19 | Shell: `git show rev:caminho` precisa de `MSYS_NO_PATHCONV=1` no Git Bash; um `sed` apagou barras do corpo do PR; um encadeamento seguiu depois de uma falha; heredocs quebraram até o gotcha do texto longo | S20; S35; #13, #14 | Dois gotchas de uma linha no `CLAUDE.md` do template: o `MSYS_NO_PATHCONV` e "num passo que publica, um comando por chamada" |
| A7 | As skills sincronizadas do claude.ai (`supabase`) aparecem no projeto | S3 | O template as desliga no `settings.json` |
| A4, A6, A8, A11, A24 | Pequenos ajustes do playbook e de skill: conferir plugins pela lista de skills; criar os labels de triagem; o `RBAC.md` aponta "decisão do projeto (ADR ou requisitos)"; o label do `to-spec` fica para o G2; a regra "sem código nas issues" não vale para o texto citado da spec | isolados (S0 a S5) | Um commit de playbook com os cinco, se aprovados |
| A58 | A sessão sugere tirar do "Unverified" um item que já saiu | S23, S24 | Conferir a seção atual antes de sugerir. Hoje sem efeito: a seção saiu das duas skills; vale para as skills futuras |

## 2. Projeto: skills, CI e testes

| # | Candidato | Ocorrências | Proposta |
| --- | --- | --- | --- |
| P1 (L5) | Dados sensíveis no log, a mesma categoria em 5 tickets. Os reviews pegaram todos, menos o CR3 do #12 no #11 | #8, #10, #11, #12, #24 | Um auxiliar de teste que capture o console nas suítes de banco e falhe ao achar e-mail, IP ou token; ou trazer da spec B o logger com lista fechada de chaves. A seção "Failures that carry values" da `data-layer` (R0.9d) cobre parte |
| P2 (E2) | O agente procura o código da Better Auth com `require.resolve('better-auth/package.json')`, que o pacote não exporta, e erra antes de achar o caminho | #9, #12, #20, #25 | Ponteiro de navegação na `auth-identity`: onde fica o `dist` instalado e como abrir um arquivo dele |
| P3 (L1, L2) | `data-layer` contra o #7: o guia de migrations (decisão do usuário) e as divergências sobre o `DATABASE_URL_DIRECT` e as migrations "uma vez por execução" | #7 | Conferir o que já entrou e corrigir a skill ou o código |
| P4 (L13) | Textos das skills sem correspondente no `main` (`requireActiveProfile()`, "Quem está assistindo?", `.for('update')`, `tx.rollback()`, `archived_at`) | S30 | Para cada um: regra do que vem (marcada assim) ou sai da skill |
| P5 (L3) | O `ci.yml` do projeto fixa as actions por tag, contra a RNF-SEG-13 | projeto | PR próprio, ou a cadeia de suprimentos da spec B |
| P6 (L8, A78) | Para a skill `testing-stack` (R0.s): `synchronous_commit = off` no banco de teste; o `waitingOnRowLocks` pelo `pg_locks`; o projeto dependente do Playwright, o cookie salvo invalidado e o bfcache nos testes do "Voltar" | #9, #25, #24 | Vão à R0.s, sem mudança agora |
| P7 (A61) | O molde da cota na `relatorio-sessao` pede "antes → depois", e o "antes" vem sempre não medido | S22 a S35 | O molde pede só o "depois"; o "antes" sai do registro anterior |

## 3. Decisão de produto e segurança

| # | Candidato | Ocorrências | Proposta |
| --- | --- | --- | --- |
| D1 (L10) | Bloqueio por conta (#18, dois accept): tentativas simultâneas passam juntas antes de o contador subir; e o bloqueio revela se o e-mail tem conta quando o cadastro fecha em produção (A2.20) | #18 | Com pesquisa em fontes atuais: contar também os e-mails sem conta, ou registrar o aceite |

## 4. Fora do template: observar, sem mudança

| # | O quê | Ocorrências |
| --- | --- | --- |
| A39 + A68 | Aviso falso de limite da API do GitHub (o `gh api rate_limit` mostra sobra) | mais de 15, no projeto e na sessão acompanhada |
| A44 | O modo auto orienta o Bash em vez do Edit e do Write, contra o gotcha do `CLAUDE.md` | 5 sessões |
| A71 | Os subagentes do `mattpocock-skills:code-review` rodaram em segundo plano | isolado (S31) |
| A63 | O classificador negou ler os nomes das variáveis do `.env.local` | isolado (S27) |
| E3 | `gh issue view` recusado 11 vezes (#8, #11, #13, #18, #19), `Edit` com `access_denied` 5 vezes (#9, #19 a #21, #23) e `node` fora de um repositório git 5 vezes (#13, #23, #24) | evidência, "Sinais recorrentes" |
| E4 | O verify-gate bloqueou 4 vezes, no #10 e no #13 | evidência, "Sinais recorrentes" |

E3 e E4 pedem uma olhada nos ponteiros da evidência antes de virar candidato: a causa não está registrada.

## 5. Corrigidos: só voltam se a evidência mostrar que a correção falhou

A5, A9, A10, A13, A15, A19 (gotcha do texto longo), A22, A26, A29, A33, A34, A35, A36, A37, A38, A40, A41, A43, A47, A48, A49, A50, A51, A52, A59, A60, A64, A66, A72, A76, A77 e A81.

## 6. Métricas da spec A, pelas linhas `Métricas:`

Pelos 21 tickets do #5 ao #25 (o #48, de fora da spec, fica de fora):

- findings: 158 fix, 195 accept e 61 reject (414);
- `ASSUMPTION:`: 167 itens;
- `NEEDS-DECISION:`: 8 comentários (#7, #8 com 2, #11, #12, #13 com 2, #16);
- escaladas: 6 (#10, #13, #14, #15, #22, #23), mais uma devida no #5;
- CI vermelho: 4 (#9, #10, #19, #23), sem contar o instável;
- bloqueios do verify-gate: 4 (#10 e #13); úteis ou ruído, a conferir (E4).

A jornada soma 22 tickets, 419 findings e 168 `ASSUMPTION:` porque conta o #48.
