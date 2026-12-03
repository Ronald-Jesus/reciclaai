# Ficha 2 · Radar de domínio técnico

> O radar é autoavaliação. A parte de Ronald foi respondida por ele em 02/12/2026; as frases
> entre aspas são dele. A parte de Amanda é preenchida por ela.

Escala: **0** não sei fazer · **1** faço com ajuda · **2** faço sozinho(a) · **3** faço e
consigo explicar e ensinar.

## Ronald dos Santos de Jesus (confirmado em 02/12/2026)

| Dimensão | Nota | Por quê, nas palavras dele | Evidência ou ação de melhoria |
|---|---|---|---|
| Método e processo | 2 | "Sei explicar, mas faltou registrar as revisões semanais." | [Modelo híbrido](../gestao/modelo-de-desenvolvimento.md); mudanças M01 a M11 em [A10](../gestao/A10-mudancas.md). Melhoria: registrar a revisão semanal mesmo sem avanço (#26) |
| Requisitos e rastreabilidade | 3 | "Consigo mostrar o requisito chegando até o teste: é só abrir o sistema e testar o não resíduo." | RF-03 na [matriz](../requisitos/matriz-de-rastreabilidade.md), protegido pelo teste automático `test_nao_residuo_nao_vira_material` |
| Projeto e arquitetura | 3 | "Sei explicar como as partes conversam e por que a IA foi separada. React é para ter as animações; Flask é um framework para fazer site em Python, usado por causa da IA em Python; SQLite guarda os dados que o painel mostra." | [Arquitetura](../arquitetura/arquitetura.md), [ADR-001](../adr/ADR-001-react-servido-pelo-flask.md), [ADR-002](../adr/ADR-002-ia-em-duas-etapas.md) e [ADR-003](../adr/ADR-003-banco-sqlite.md) |
| Implementação e Git | 3 | "Sei explicar o caminho da develop até a main. A main fica estável: se der problema numa mudança, dá para voltar usando a main." | PRs #51 a #69 da `develop` para a `main` com CI verde; release [v1.0](https://github.com/Ronald-Jesus/reciclaai/releases/tag/v1.0) |
| Qualidade e testes | 2 | "Não sei ao certo como funcionam os testes; sei que os defeitos viravam issues." | 121 testes pytest e 177 Vitest; defeitos #61 a #65. Melhoria: estudar como os testes funcionam (ver síntese) |
| Ambiente e integração contínua | 2 | "Sei Docker e AWS; o CI aprendi agora." | [Dockerfile](../../Dockerfile), site publicado na AWS (M11), [pipeline](../../.github/workflows/testes.yml) |

## Amanda Reis Mendes (a preencher por ela)

Atividades desde 25/11/2026. Só entram aqui as contribuições com o nome dela.

| Dimensão | Nota | Evidência ou ação de melhoria |
|---|---|---|
| Método e processo | | |
| Requisitos e rastreabilidade | | |
| Projeto e arquitetura | | Decisão do encaixe das peças da máquina, comentário de 25/11/2026 na issue #42 |
| Implementação e Git | | Commits `e9cbd8a` (dúvidas frequentes, #48) e `188d825` (silhueta e "Role para montar", #42) |
| Qualidade e testes | | |
| Ambiente e integração contínua | | Commits `164b906` (imagem Docker do site e da IA, sem debug, #28) e `846dd20` (fim de linha LF no `Dockerfile`) |

## Síntese de Ronald (02/12/2026)

- **Competência mais consolidada:** a IA (projeto e arquitetura). **Prova:** "mostraria o teste da
  IA": uma garrafa aceita e uma selfie recusada, no site publicado.
- **Competência prioritária:** qualidade e testes. "Preciso entender melhor esses testes."
- **Ação:** "ler os testes e tentar explicar", começando por um teste de cada arquivo.
  **Responsável:** Ronald. **Prazo:** 05/12/2026.

## Síntese de Amanda

A preencher por ela: competência mais consolidada e a prova, competência prioritária, ação,
responsável e prazo.
