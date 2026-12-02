# Fluxo de branches e pull requests

> Issue #24 · Situação conferida em 02/12/2026 com `git log` e `gh pr list --state all`.
> Horários convertidos para Brasília (UTC−3). Regra do fluxo também em
> [modelo-de-desenvolvimento.md](modelo-de-desenvolvimento.md).

## Como funciona

```mermaid
flowchart LR
    T["Trabalho do dia<br/>commits na develop"] --> P["Pull request<br/>develop → main<br/>com Closes #N"]
    P --> C{"CI verde?<br/>jobs testes e frontend"}
    C -- não --> T
    C -- sim --> M["Merge na main<br/>(quem abriu o PR)"]
    M --> F["Issue fechada<br/>pelo Closes #N"]
```

1. Todo o trabalho vai para a branch `develop`.
2. Ao fim de uma issue (ou de um bloco de issues), abre-se um pull request `develop` → `main`. A
   descrição traz `Closes #N` para cada issue entregue.
3. O GitHub Actions roda o workflow `Testes` ([testes.yml](../../.github/workflows/testes.yml)) no
   push e no pull request. São dois jobs: `testes` (pytest com cobertura mínima de 70% em
   `rvm.py`) e `frontend` (Vitest e build).
4. O merge só acontece com os dois jobs verdes. É uma regra da equipe: a `main` não tem proteção
   de branch nem ruleset no GitHub (consulta à API em 02/12/2026: proteção não encontrada e lista
   de rulesets vazia). Nenhum PR foi mergeado com CI vermelho.
5. Quem abre o PR também faz o merge. Nenhum PR teve revisão formal registrada no GitHub
   (0 reviews e 0 comentários em todos). A revisão aconteceu fora do GitHub, antes de abrir o PR.
6. Mensagens de commit seguem o padrão `tipo: descrição (#N)`, com `feat`, `fix`, `docs`, `test`,
   `ci`, `build` e `chore`.

Os defeitos (#61 a #65) foram registrados como issues com o rótulo `bug`, já corrigidos e
fechados, sem PR próprio. Cada um aponta o commit da correção em
[defeitos-encontrados.md](../qualidade/defeitos-encontrados.md).

## Antes do fluxo pela develop

De 06 a 07/11 o trabalho usou branches por assunto, mergeadas direto na `main`, ainda sem CI:

| PR | Branch | Aberto | Mergeado | Quem abriu e mergeou |
|---|---|---|---|---|
| #1 | `feat/rvm-simulacao` | 06/11 | 06/11 | Ronald-Jesus |
| #35 | `feat/rvm-simulacao` | 06/11 | 07/11 | Ronald-Jesus |
| #36 | `docs/visao-do-produto` | 07/11 | 07/11 | Ronald-Jesus |
| #37 | `docs/plano-de-construcao` | 07/11 | 07/11 | Ronald-Jesus |

O pipeline entrou no PR #51 (07/11), junto com o commit "docs: fluxo de trabalho pela branch
develop". Daí em diante todo PR é `develop` → `main`.

## PRs de #51 a #66

Os números que faltam (#52 e #61 a #65) são issues, porque issues e PRs dividem a numeração.

| PR | Título | Aberto | Mergeado | Abriu | Mergeou | Commits por autor | CI | Fecha |
|---|---|---|---|---|---|---|---|---|
| #51 | Parte 1: ambiente reproduzível, testes e pipeline | 07/11 12:14 | 07/11 12:14 | Ronald-Jesus | Ronald-Jesus | Ronald 4 | `testes` verde (o job `frontend` ainda não existia) | #21, #22, #23 |
| #53 | Protótipo de interface do site e do app | 07/11 12:57 | 07/11 12:58 | Ronald-Jesus | Ronald-Jesus | Ronald 3 | `testes` verde | #13 |
| #54 | Iteração 1 completa, esqueleto React e preparação da IA | 08/11 10:49 | 08/11 11:28 | Ronald-Jesus | Ronald-Jesus | Ronald 8 | `testes` e `frontend` verdes | #4 a #7, #9 a #12, #38 |
| #55 | IA treinada com 8 classes (93,5% no teste) | 08/11 11:53 | 08/11 11:54 | Ronald-Jesus | Ronald-Jesus | Ronald 1 | verdes | #15, #16 |
| #56 | Semana 1: servidor da IA, identidade visual, abertura do site e rastreabilidade | 09/11 19:58 | 13/11 19:19 | Ronald-Jesus | Ronald-Jesus | Ronald 7 | verdes | #14, #20, #39, #40 |
| #57 | Semana 2: lixeira pessoal com IA, resultado e sacola, máquina em 9 camadas | 13/11 19:32 | 13/11 19:54 | Ronald-Jesus | Ronald-Jesus | Ronald 8 | verdes | #41, #43, #44 |
| #58 | IA em 2 etapas (ADR-002), teste com fotos reais e mapa do mercado | 13/11 22:34 | 14/11 00:01 | Ronald-Jesus | Ronald-Jesus | Ronald 10 | verdes | #17, #45 |
| #59 | Máquina animada (#42), dúvidas e painel do operador (#48), Docker e entrada da Amanda (M09) | 25/11 21:02 | 25/11 21:04 | amandareissmendes-cmd | amandareissmendes-cmd | Ronald 4, Amanda 5 | verdes | #42 |
| #60 | Depósito na máquina com conferência item a item e voucher (#47) | 25/11 22:18 | 25/11 22:19 | Ronald-Jesus | Ronald-Jesus | Amanda 2 | verdes | #47 |
| #66 | Simulador e Para quem (#48), cancelamento de sessão, testes e correções | 25/11 23:12 | 25/11 23:14 | amandareissmendes-cmd | amandareissmendes-cmd | Amanda 7 | verdes | #48 |

"Ronald" é a conta `Ronald-Jesus`; "Amanda" é a conta `amandareissmendes-cmd` (nome nos commits:
Amanda Reis Mendes). No PR #56 houve um merge da `main` na `develop` (commit `5a4ce1b`, 13/11)
antes do merge final.

## Exemplo real: PR #66

1. Em 25/11, Amanda fez 7 commits na `develop`, entre eles
   `feat: seções Simulador e Para quem no lugar do conteúdo provisório (#48)` e
   `fix: depósito cancela a sessão no servidor ao cancelar ou falhar (#47)`.
2. Às 23:12 abriu o PR #66, `develop` → `main`, com `Closes #48`.
3. Os jobs `testes` e `frontend` passaram.
4. Às 23:14 ela fez o merge. A issue #48 fechou no mesmo minuto.

## Autoria por pessoa

Commits na `main` até 02/12/2026 (`git shortlog -sn origin/main`):

| Pessoa | Commits de trabalho | Merges de PR | Período | PRs abertos e mergeados |
|---|---|---|---|---|
| Ronald dos Santos de Jesus (`Ronald-Jesus`) | 56 (54 pelo Git, 2 edições pela web do GitHub em 12/11) | 13 (12 pela web, 1 local) | 06/11 a 25/11 | #1, #35 a #37, #51, #53 a #58, #60 |
| Amanda Reis Mendes (`amandareissmendes-cmd`) | 14 | 2 | 25/11 | #59, #66 |

Os commits de 25/11 de Amanda tratam de Docker (#28), da montagem da máquina (#42), do depósito
(#47), das seções Simulador, Para quem, Dúvidas e Painel (#48), do README e de correções. Ela
também abriu os registros de defeito #61 a #65 (26/11 em UTC, noite de 25/11 em Brasília).
