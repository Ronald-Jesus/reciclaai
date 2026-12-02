# A11 · Termo de aceite e encerramento

> Referência: SOMMERVILLE, Ian. *Engenharia de software*. 10. ed. São Paulo: Pearson, 2018.
> Seção 25.4, p. 714–720 (lançamento: executável, configuração, dados, instalação e documentação).
> Encerrar é aceitar formalmente, transferir e aprender. Modelo inicializado em 08/11/2026;
> situação atualizada em 02/12/2026.

## Checklist de encerramento

| Item | Evidência | Situação em 02/12/2026 | Responsável |
|---|---|---|---|
| Critérios de aceitação atendidos | Critérios do [A01](A01-TAP.md) e checklist das histórias | **Parcial.** Funções entregues (tabela abaixo); faltam HTTPS público e release v1.0 | Autores |
| Acurácia de pelo menos 80% em fotos reais | [resultados.md](../modelo/resultados.md); #16 e #17 fechadas | **Parcial.** Teste interno: 93,51%. Fotos reais do autor com a IA em 2 etapas: 12 de 16 (75%); 13 de 16 (81,3%) contando "não reconhecido" como resposta segura | Autores |
| Site e subpágina publicados em HTTPS | URL pública (#28) | **Pendente, sem decisão.** O Docker roda em `http://localhost:7860`; falta escolher onde publicar | Autores |
| Release final publicado | Tag v1.0, URL e notas de versão (#29) | **Parcial.** Existe a pré-release [`modelo-v1`](https://github.com/Ronald-Jesus/reciclaai/releases/tag/modelo-v1) (25/11), só com o modelo e o SHA-256. A v1.0 do sistema não existe | Autores |
| Arquivos de configuração e instalação | [README](../../README.md), `requirements.txt` com versões fixas, `Dockerfile` | **Entregue.** `DATABASE_URL` não existe porque o banco Neon (#52) foi cortado na M10 e não foi feito | Autores |
| Testes automatizados no pipeline | `.github/workflows/testes.yml`; PRs #51 a #66 com CI verde | **Entregue.** 119 testes pytest (cobertura de 97% em `app.py` e `rvm.py`) e 175 Vitest, todos passando em 02/12/2026 | Autores |
| Defeitos registrados | Issues #61 a #65 e [defeitos-encontrados.md](../qualidade/defeitos-encontrados.md) | **Entregue.** A issue #25 segue aberta | Amanda Reis Mendes |
| Roteiro de retomada | [retomada.md](../retomada.md) | **Entregue** em 02/12/2026 | Autores |
| Retomada executada por outra pessoa | Registro do teste de retomada (#30) | **Pendente.** Sem registro de execução | Autores |
| Heurísticas de Nielsen documentadas | `docs/heuristicas-nielsen.md` (#46) | **Pendente.** O arquivo não existe | Autores |
| Lições aprendidas registradas | [A12](A12-licoes.md) | **Entregue** em 02/12/2026, para revisão dos autores | Autores |
| Fluxo de branches documentado | [fluxo-git.md](fluxo-git.md) (#24) | **Entregue** em 02/12/2026 | Autores |
| Indicadores finais | [A09](A09-status-EVM.md) (#26, #31) | **Parcial.** S1 a S3 e burndown preenchidos; S4 fica para 07/12 | Autores |
| Aceite do patrocinador | Nome, data e assinatura | Pendente (defesa em 07/12/2026) | Professor |

## O que está entregue

| Entrega | Issues | Evidência |
|---|---|---|
| Plano e artefatos de gestão A01 a A12 | #4 a #7 | `docs/gestao/` |
| Requisitos, histórias, BPMN, arquitetura e UML | #9 a #12, #14 | `docs/requisitos/`, `docs/processo/`, `docs/arquitetura/` |
| Protótipo de interface | #13 | `docs/prototipo/` |
| Dataset, treino e IA em 2 etapas | #15, #16, #17 | PRs #55 e #58; [ADR-002](../adr/ADR-002-ia-em-duas-etapas.md) |
| Servidor da lixeira pessoal | #20 | PR #56; `tests/test_api.py` |
| Site: identidade visual, problema e contraste, máquina em 9 camadas e montagem ao rolar | #38 a #42 | PRs #54, #56, #57 e #59 |
| Lixeira pessoal: foto e análise, resultado e sacola, mapa com busca real | #43, #44, #45, #49 | PRs #57 e #58 |
| Extras: depósito com voucher; seções simulador, para quem, painel e dúvidas | #47, #48 | PRs #60 e #66 |
| Imagem Docker com o site e a IA | #28 (parte) | `Dockerfile`; PR #59 |
| Testes, pipeline e ambiente reproduzível | #21, #22, #23 | PR #51 |

## O que fica pendente

- Publicação em HTTPS (#28): Hugging Face com Docker no plano PRO (US$ 9 por mês) ou PC do autor
  com túnel da Cloudflare. Decisão dos autores.
- Banco Neon (#52): cortado na M10, em 02/12/2026 ([ADR-003](../adr/ADR-003-banco-sqlite.md)).
- Release v1.0 (#29), heurísticas de Nielsen (#46), linha do tempo e fichas (#8, #27).
- Teste de retomada por outra pessoa (#30).
- Slides, estudo e ensaio (#32, #33, #34).
- Fechar as issues #24, #25, #26, #30 e #31 depois da revisão dos documentos.

Datas previstas: artefatos entregues no AVA até 07/12/2026, às 23:59; aceite do patrocinador na
defesa, também em 07/12/2026 ([A10](A10-mudancas.md), M09).

| Papel | Nome | Assinatura | Data |
|---|---|---|---|
| Autor do projeto | Ronald dos Santos de Jesus | | ___/___/2026 |
| Integrante da equipe (desde 23/11/2026) | Amanda Reis Mendes | | ___/___/2026 |
| Professor da disciplina (patrocinador) | | | ___/___/2026 |
