# Ficha 1 · Jornada (U1 a U7)

A história completa de cada etapa, com artefatos, issues, PRs e datas, está em
[jornada.md](../jornada.md) (issue #8). Esta ficha resume o caminho no formato do caderno e
atualiza a situação para 05/12/2026. Referência: SOMMERVILLE (2018), cap. 1 a 8; a U7 usa
também os cap. 9 e 25.

As unidades seguem o slide do professor: U1 Visão geral, U2 Processos, U3 Requisitos, U4 Projeto,
U5 Implementação, U6 Testes e U7 Sustentação.

## Tabela por unidade

| Unidade | Conceito-chave (Sommerville) | Evidência no projeto | Ponto a reforçar |
|---|---|---|---|
| U1 · Visão geral | Software profissional tem cliente, requisitos e qualidade, não só código (cap. 1) | [Visão do produto](../visao-do-produto.md) (PR #36, `2a7ea7b`, 07/11); [A01 · TAP](../gestao/A01-TAP.md) com objetivo SMART | A visão nunca foi validada com um operador de supermercado real |
| U2 · Processos | Modelos de processo e como lidar com mudança (cap. 2 e 3) | [Modelo híbrido](../gestao/modelo-de-desenvolvimento.md) (#11); BPMN [atual e com a máquina](../processo/README.md) (#9); mudanças M01 a M09 em [A10](../gestao/A10-mudancas.md) | O quadro Kanban e o limite de WIP não deixaram registro datado; de 15 a 24/11 não houve atividade registrada |
| U3 · Requisitos | Requisitos funcionais e não funcionais, validação e rastreabilidade (cap. 4) | [15 histórias com MoSCoW](../requisitos/historias-de-usuario.md), [18 RF e 14 RNF](../requisitos/requisitos.md), [matriz](../requisitos/matriz-de-rastreabilidade.md) (#14) | A matriz está na versão de 12/11 e não mostra as entregas de #43, #44 e #45 ([Ficha 3](ficha-03-matriz.md)) |
| U4 · Projeto | Modelos do sistema e projeto de arquitetura (cap. 5 e 6) | [Arquitetura](../arquitetura/arquitetura.md), [modelo de dados](../arquitetura/modelo-de-dados.md), [UML](../arquitetura/uml.md) (#12); [ADR-001](../adr/ADR-001-react-servido-pelo-flask.md) e [ADR-002](../adr/ADR-002-ia-em-duas-etapas.md); [protótipo](../prototipo/README.md) (#13) | O [ADR-003](../adr/ADR-003-banco-sqlite.md) registra o corte do Neon (#52, M10); a forma de levar o modelo ao servidor só ganhou resposta no `Dockerfile` |
| U5 · Implementação | Reúso, gerência de configuração e desenvolvimento host-target (cap. 7) | Fluxo `develop` → `main` por PR (#51 a #58); `requirements.txt` com versões fixas (#23); IA em 2 etapas (`f77775e`); lixeira pessoal (#43, #44, #45); montagem da máquina (#42, `bd8c417`, `82baf25`, `188d825`); `Dockerfile` (`164b906`) | O modelo treinado (`model/reciclaai.pth`) não está no Git; sem ele não há build nem IA |
| U6 · Testes | Testes de desenvolvimento, de release e de usuário (cap. 8) | 105 testes pytest e testes Vitest no pipeline [`testes.yml`](../../.github/workflows/testes.yml); [casos de teste](../qualidade/casos-de-teste.md); [defeitos](../qualidade/defeitos-encontrados.md); teste do mundo real em [resultados.md](../modelo/resultados.md) (#17) | Painel e esvaziamento (RF-14, RF-15) sem teste; nenhum teste com usuário fora da equipe; defeitos ainda não viraram issues (#25) |
| U7 · Sustentação | Evolução, manutenção e gerenciamento de configuração e de releases (cap. 9 e 25) | `Dockerfile` com o site, o Flask e a IA, sem debug (`164b906`, `846dd20`); [Fichas 4, 8 e 10](README.md) | Site publicado na AWS (#28, M11), [release v1.0](https://github.com/Ronald-Jesus/reciclaai/releases/tag/v1.0) (#29) e [roteiro de retomada](../retomada.md) testado num notebook limpo (#30). Ninguém de fora testou a retomada |

## Situação em 05/12/2026

- U1 a U5: concluídas. O banco Neon (#52) foi cortado na M10 ([ADR-003](../adr/ADR-003-banco-sqlite.md)).
- U6: concluída. 121 testes pytest e 177 Vitest no pipeline; defeitos #61 a #65 registrados (#25);
  avaliação pelas [heurísticas de Nielsen](../heuristicas-nielsen.md) (#46).
- U7: concluída. Site publicado na AWS em 02/12 (M11), release v1.0 em 02/12 e retomada testada
  num notebook limpo em 05/12 ([Ficha 4](ficha-04-sustentacao.md)).

A linha da U6 na tabela mostra o ponto a reforçar de 25/11; os itens dela foram resolvidos depois.

## Síntese

**Principal evolução técnica.** A passagem de um classificador único para a IA em duas etapas
([ADR-002](../adr/ADR-002-ia-em-duas-etapas.md)). O projeto deixou de confiar na acurácia do teste
interno (93,51%) e passou a medir no mundo real. Nas 16 fotos do autor, o acerto subiu de 8/16
para 12/16, e as 4 selfies deixaram de virar material ([resultados.md](../modelo/resultados.md)).

**Evidência mais forte.** O pipeline `Testes` roda pytest com cobertura mínima de 70% do `rvm.py`
e Vitest a cada push na `develop` e na `main` e a cada PR
([testes.yml](../../.github/workflows/testes.yml)). As execuções recentes estão verdes no GitHub
Actions. Os defeitos DEF-01 e DEF-02 têm teste que impede a volta
([defeitos](../qualidade/defeitos-encontrados.md)).

**Maior lacuna.** Em 25/11 era a sustentação (U7): sem publicação, sem release e sem roteiro de
retomada. Em 05/12 os três existem. O que sobra é que ninguém de fora do projeto testou a retomada,
e a acurácia em fotos reais (12 de 16) ficou abaixo da meta de 80%. A
[Ficha 4](ficha-04-sustentacao.md) detalha a sustentação.
