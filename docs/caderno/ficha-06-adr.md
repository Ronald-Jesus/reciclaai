# Ficha 6 · ADR

Os ADRs completos estão em [docs/adr/](../adr/). Esta ficha põe o principal deles, o
[ADR-002](../adr/ADR-002-ia-em-duas-etapas.md), no formato do caderno. Referência: SOMMERVILLE
(2018), cap. 6 (projeto de arquitetura).

| Campo | ADR-002 · IA em duas etapas: filtro CLIP antes do classificador |
|---|---|
| Status | Aceita, em 13/11/2026 |
| Contexto | A ResNet18 v1 (8 classes, 93,51% no teste interno) acertava embalagens reais, mas chamava uma selfie de "papel" com 97% de confiança. A classe `nao_residuo` só conhece as fotos do treino. Duas tentativas de retreino (v2 e v3) pioraram o uso real: a v3 recusou as 16 fotos do autor |
| Decisão | Etapa 1: filtro CLIP zero-shot (OpenCLIP ViT-B-32, `laion2b_s34b_b79k`) com 12 frases de resíduo e 10 de não resíduo; abaixo de `p_residuo` 0,5 a foto é "não reconhecida". Etapa 2: a v1 escolhe o material, sem a classe `nao_residuo`, com a regra dos 70% mantida. A regra fica em `filtro.combinar` |
| Alternativas | (1) Retreinar com mais "não resíduo": tentado duas vezes, ensinou atalhos. (2) Treinar com fotos próprias: exige centenas por classe e acaba com o único teste do mundo real |
| Justificativa | SOMMERVILLE (2018), cap. 6: a arquitetura separa responsabilidades em componentes escolhidos pelos atributos de qualidade. Aqui o atributo é a confiabilidade da resposta: cada etapa faz uma pergunta só, e cada uma pode ser medida e trocada sem mexer na outra |
| Consequências (+) | As 4 selfies passaram a "não reconhecido"; as embalagens da máquina continuaram certas; fotos reais do autor de 8/16 para 12/16; o servidor sobe sem o filtro se ele faltar |
| Consequências (−) | Nova dependência (`open_clip_torch`); cerca de 600 MB de pesos baixados na primeira execução; cerca de 0,3 s a mais por foto na CPU; frases e limiar viram parte do modelo e exigem nova medição a cada mudança; comida passa no filtro por desenho (milho e ovo saem como papelão) |
| Verificação | Testes `tests/test_filtro.py` (6) e os testes de filtro em `tests/test_api.py`, como `test_filtro_reprova_vira_nao_reconhecido` e `test_insert_com_filtro_reprovado_nao_credita`; medição com `scripts/teste_externo.py --filtro`, registrada em [resultados.md](../modelo/resultados.md); commit `f77775e` (PR #58) |

## Outros ADRs

| ADR | Status | Resumo |
|---|---|---|
| [ADR-001 · React servido pelo Flask](../adr/ADR-001-react-servido-pelo-flask.md) | Aceita, 08/11/2026 | Um servidor, um endereço e um deploy, sem CORS. Verificação: `tests/test_rotas.py` |
| ADR-003 · Banco só SQLite, sem o PostgreSQL no Neon | Aceita em 02/12/2026 | [ADR-003](../adr/ADR-003-banco-sqlite.md): o #52 foi cortado na M10; o sistema usa só SQLite em todos os ambientes |
| Hospedagem | A decidir | Ainda não há decisão sobre onde publicar ([Ficha 8](ficha-08-release.md)). Quando a equipe decidir, a escolha merece um ADR próprio |
