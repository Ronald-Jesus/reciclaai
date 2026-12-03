# Ficha 9 · Acordo de equipe e iterações

> Acordo respondido por Ronald em 02/12/2026. As tarefas de Amanda vêm de
> [A06](../gestao/A06-RACI.md) e ela confirma a parte dela.

Referência: SOMMERVILLE (2018), cap. 22 (gerenciamento de projetos: riscos, pessoas e trabalho em
equipe) e cap. 23 (planejamento de projetos).

## Equipe

O projeto foi individual até 22/11/2026, feito por Ronald dos Santos de Jesus com apoio de um
assistente de IA no desenvolvimento. Amanda Reis Mendes entrou na equipe em 23/11/2026, com
atividades a partir de 25/11 (mudança M09 em [A10](../gestao/A10-mudancas.md)). O trabalho
anterior a essa data é de Ronald. As contribuições de Amanda são as que têm o nome dela em
commits, issues, revisões e decisões.

| Integrante | Papel | Tarefas |
|---|---|---|
| Ronald dos Santos de Jesus | Autor; decide as mudanças ([A10](../gestao/A10-mudancas.md)) e responde pelo que já estava feito | Confirmado em 02/12/2026: publicação (#28, feita), release (#29, feita), indicadores (#31, feitos) e Caderno (#8, #27). O teste de retomada (#30) fica com Amanda |
| Amanda Reis Mendes | Integrante desde 23/11/2026 | Já feito: dúvidas frequentes (#48, `e9cbd8a`), silhueta e "Role para montar" (#42, `188d825`), decisão do encaixe da máquina (comentário de 25/11 na issue #42) e imagem Docker (#28, `164b906`, `846dd20`). Propostas, a confirmar: testar o site e registrar defeitos (#25); avaliar as heurísticas de Nielsen (#46); autoavaliação na Ficha 2 e acordo na Ficha 9 (#27); parte dos slides e do ensaio (#32, #34); estudo do projeto inteiro para a arguição (#33) |

## Iterações

| Iteração | Objetivo | Entrega mínima | Data |
|---|---|---|---|
| Iteração 1 · Jornada e planejamento (I1) | Problema, processo, requisitos e projeto fechados | A01 a A12, BPMN, histórias com MoSCoW, arquitetura, UML, ADR-001, esqueleto React | 13/11/2026 (concluída; PR #54) |
| Iteração 2 · Construção e qualidade (I2) | IA treinada, servidor e lixeira pessoal funcionando, com testes | Modelo de 8 classes, IA em 2 etapas, lixeira pessoal com foto, sacola e mapa, testes no pipeline | 20/11/2026 na linha de base; o grosso ficou pronto até 14/11 (PRs #56 a #58) |
| Iteração 3 · Entrega e sustentação (I3) | Sistema publicado, versionado e retomável | Link HTTPS, release v1.0, roteiro de retomada, aceite e lições | 27/11/2026 na linha de base; previsão de 04/12/2026 ([A04](../gestao/A04-cronograma.md), "Previsão em 25/11/2026 (M09)") |

Entrega no AVA e defesa: 07/12/2026. O dia 30/11 é feriado e fica sem tarefa.

**Diferença em relação ao caderno.** O caderno espera, já na Iteração 1, o sistema implantado e
acessível. No projeto, a implantação ficou na Iteração 3 e ainda não aconteceu. A proposta de
antecipar a publicação está na [Ficha 8](ficha-08-release.md).

## Acordo

| Tema | Acordo (Ronald, 02/12/2026) |
|---|---|
| Ritual de acompanhamento | Pelo WhatsApp. O status com valor agregado fica em [A09](../gestao/A09-status-EVM.md) |
| Onde as decisões ficam | "Ficam no Git e nas nossas discussões." O que for decidido na conversa vai para o Git: mudanças de escopo, prazo e equipe em [A10](../gestao/A10-mudancas.md); decisões de arquitetura em ADR ([docs/adr/](../adr/)); decisões de tarefa em comentário na issue, como o do encaixe da máquina (#42) |
| Atrasos e riscos | Avisar no mesmo dia e cortar o menos importante.  Gatilhos e respostas em [A07](../gestao/A07-riscos.md); corte de escopo na ordem de [A05](../gestao/A05-estimativas.md) (o #52 foi cortado na M10, em 02/12/2026); risco alto ou gatilho disparado é comunicado ao professor na hora ([A08](../gestao/A08-comunicacao.md)) |
| Comunicação interna | Duas vias internas: issue e revisão de PR ([A06](../gestao/A06-RACI.md)) |
| Autoria | Cada um explica o próprio trabalho e o do outro nos ensaios (#33, #34), para tratar o risco R15 (integrante nova perto da defesa) |

**Atraso registrado.** Não houve atividade registrada no repositório de 15 a 24/11/2026: o
`git log` vai de `28d8816` (14/11) a `bd8c417` (25/11). O ritual semanal não deixou registro
nesse período. O atraso está no risco R1 e na mudança M09.
