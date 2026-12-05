# A11 · Termo de aceite e encerramento

> Referência: SOMMERVILLE, Ian. *Engenharia de software*. 10. ed. São Paulo: Pearson, 2018.
> Seção 25.4, p. 714–720 (lançamento: executável, configuração, dados, instalação e documentação).
> Encerrar é aceitar formalmente, transferir e aprender. Modelo inicializado em 08/11/2026;
> situação atualizada em 05/12/2026.

## Checklist de encerramento

| Item | Evidência | Situação em 05/12/2026 | Responsável |
|---|---|---|---|
| Critérios de aceitação atendidos | Critérios do [A01](A01-TAP.md) e checklist das histórias | **Atende, com ressalva.** Funções entregues (tabela abaixo), site publicado em HTTPS e retomada testada numa máquina limpa; a ressalva é a acurácia em fotos reais (linha seguinte) | Autores |
| Acurácia de pelo menos 80% em fotos reais | [resultados.md](../modelo/resultados.md); #16 e #17 fechadas | **Parcial.** Teste interno: 93,51%. Fotos reais do autor com a IA em 2 etapas: 12 de 16 (75%); 13 de 16 (81,3%) contando "não reconhecido" como resposta segura | Autores |
| Site e subpágina publicados em HTTPS | URL pública (#28) | **Entregue em 02/12/2026.** Site publicado em https://18-225-94-147.sslip.io na AWS (EC2 t3.small, 2 GB, us-east-2; plano grátis com créditos), com HTTPS pelo Caddy; mudança M11 | Autores |
| Release final publicado | Tag v1.0, URL e notas de versão (#29) | **Entregue em 02/12/2026.** [Release v1.0](https://github.com/Ronald-Jesus/reciclaai/releases/tag/v1.0) na `main` (PR #67), com notas de versão, o link do site e o modelo anexado | Autores |
| Arquivos de configuração e instalação | [README](../../README.md), `requirements.txt` com versões fixas, `Dockerfile` | **Entregue.** `DATABASE_URL` não existe porque o banco Neon (#52) foi cortado na M10 e não foi feito | Autores |
| Testes automatizados no pipeline | `.github/workflows/testes.yml`; PRs #51 a #66 com CI verde | **Entregue.** 121 testes pytest e 177 Vitest, todos passando | Autores |
| Defeitos registrados | Issues #61 a #65 e [defeitos-encontrados.md](../qualidade/defeitos-encontrados.md) | **Entregue.** Issue #25 fechada | Amanda Reis Mendes |
| Roteiro de retomada | [retomada.md](../retomada.md) | **Entregue** em 02/12/2026 | Autores |
| Retomada executada numa máquina limpa | Registro do teste de retomada (#30) na [Ficha 4](../caderno/ficha-04-sustentacao.md) | **Entregue com ressalva** em 05/12/2026. Amanda tentou no computador do CEUB, que bloqueia instalação. Ronald retomou o sistema num notebook limpo seguindo o README e funcionou. Ressalva: não foi uma pessoa de fora | Ronald dos Santos de Jesus |
| Heurísticas de Nielsen documentadas | [heuristicas-nielsen.md](../heuristicas-nielsen.md) (#46) | **Entregue** em 02/12/2026, com prints | Autores |
| Lições aprendidas registradas | [A12](A12-licoes.md) | **Entregue** em 02/12/2026, revisado em 05/12/2026 | Autores |
| Fluxo de branches documentado | [fluxo-git.md](fluxo-git.md) (#24) | **Entregue** em 02/12/2026 | Autores |
| Indicadores finais | [A09](A09-status-EVM.md) (#26, #31) | **Entregue.** S1 a S3 e burndown preenchidos; S4 fecha em 07/12 | Autores |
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

- Banco Neon (#52): cortado na M10, em 02/12/2026 ([ADR-003](../adr/ADR-003-banco-sqlite.md)).
- Estudo e ensaio da apresentação (#33, #34), até 06/12/2026.
- Indicadores da semana S4 e aceite do patrocinador, na defesa.

Datas previstas: artefatos entregues no AVA até 07/12/2026, às 23:59; aceite do patrocinador na
defesa, também em 07/12/2026 ([A10](A10-mudancas.md), M09).

| Papel | Nome | Assinatura | Data |
|---|---|---|---|
| Autor do projeto | Ronald dos Santos de Jesus | | ___/___/2026 |
| Integrante da equipe (desde 23/11/2026) | Amanda Reis Mendes | | ___/___/2026 |
| Professor da disciplina (patrocinador) | | | ___/___/2026 |
