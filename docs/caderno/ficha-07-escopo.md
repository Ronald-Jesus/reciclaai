# Ficha 7 · Escopo da evolução (MoSCoW)

Escopo da última iteração, de 25/11 a 07/12/2026. A prioridade das histórias está em
[historias-de-usuario.md](../requisitos/historias-de-usuario.md); a ordem de corte, em
[A05](../gestao/A05-estimativas.md); a previsão de datas, na seção "Previsão em 25/11/2026 (M09)"
de [A04](../gestao/A04-cronograma.md). Referência: SOMMERVILLE (2018), cap. 4 (mudança de
requisitos) e cap. 9 (evolução).

| Mudança | Prioridade | Critério de aceitação | Teste ou evidência |
|---|---|---|---|
| Publicar o site em HTTPS (#28, HU-16) | Must | O site e a lixeira pessoal abrem no celular por um link HTTPS, com a câmera funcionando | Link anotado no #28; `GET /api/status` com `model_ready: true`; câmera testada no celular |
| Release v1.0 (#29) | Must | Tag `v1.0` com notas de versão e o modelo anexado | Página do release no GitHub |
| Roteiro de retomada, aceite e lições (#30) | Must | Outra pessoa segue o roteiro e sobe o sistema sem ajuda oral | Registro do teste de retomada no #30; [A11](../gestao/A11-aceite.md) e [A12](../gestao/A12-licoes.md) preenchidos |
| Fechar a montagem da máquina (#42) | Must | Montagem ao rolar com as 9 peças e o fechamento; com menos animação, SVG e lista das peças | Commits `bd8c417`, `82baf25` e `188d825`; testes Vitest em `frontend/src/secoes/` e `frontend/src/maquina/` |
| Testes do painel e do voucher inexistente | Should | `bin_status` avisa a partir de 85%, `empty_bin` zera o nível e voucher inexistente é recusado | Novos testes em `tests/test_rvm.py` ([Ficha 3](ficha-03-matriz.md)) |
| Defeitos como issues (#25) | Should | DEF-01 a DEF-05 viram issues com o rótulo `bug`, fechadas com o commit da correção | Issues no GitHub |
| Heurísticas de Nielsen (#46, RNF-01) | Should | As 10 heurísticas avaliadas com prints | `docs/heuristicas-nielsen.md` |
| Depósito simulado no app (#47, HU-06) | Should | "Cheguei na máquina" usa as regras de `rvm.py` e gera voucher | Testes da #47 (em andamento) |
| Painel e seções de impacto (#48, HU-11) | Could | O simulador calcula o resultado mensal, e todo número tem fonte (RF-17, RF-18) | Testes da #48; a seção de dúvidas já está pronta (`e9cbd8a`) |
| Banco PostgreSQL no Neon (#52) | Could, cortado | Mesmas funções de `rvm.py` com SQLite e PostgreSQL por `DATABASE_URL` | Cortado na M10, em 02/12/2026 ([ADR-003](../adr/ADR-003-banco-sqlite.md)); o site funciona só com SQLite |

## Síntese

**Recorte da iteração.** Os quatro Must: publicar, release, retomada e fechamento da montagem.
Em seguida, os testes do painel e o #25, que são pequenos e fecham lacunas de qualidade.

**Fora do escopo.** Leitor de código de barras, balança e esteira reais; login no `/admin`; novo
treino do modelo. Estão no [README](../../README.md), em "Limitações e próximos passos". #47, a
parte do painel da #48 e o #52 saem primeiro se faltar tempo, na ordem de
[A05](../gestao/A05-estimativas.md).

**Risco técnico.** A publicação depende de uma decisão de hospedagem ainda aberta
([Ficha 8](ficha-08-release.md)) e de levar o modelo de 42,7 MB e os pesos do CLIP, de cerca
de 600 MB, para o servidor (risco R4 em [A07](../gestao/A07-riscos.md)).

**Definição de pronto.** Critério de aceitação atendido; testes novos escritos; pytest e Vitest
verdes no pipeline; PR da `develop` para a `main` com `Closes #N`, revisado pelo outro integrante;
documentação afetada atualizada.
