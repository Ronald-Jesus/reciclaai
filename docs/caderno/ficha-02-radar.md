# Ficha 2 · Radar de domínio técnico

> O radar é autoavaliação. A parte de Ronald foi respondida por ele em 02/12/2026; as frases
> entre aspas são dele. A parte de Amanda foi respondida por ela em 05/12/2026.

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

## Amanda Reis Mendes (respondido em 05/12/2026)

Atividades desde 25/11/2026. As frases entre aspas são dela, do questionário respondido em
05/12/2026. Só entram como evidência as contribuições com o nome dela.

| Dimensão | Nota | Por quê, nas palavras dela | Evidência ou ação de melhoria |
|---|---|---|---|
| Método e processo | 2 | "Consigo explicar o modelo híbrido, que combina planejamento e prazos definidos com práticas ágeis, como o Kanban." | [Modelo híbrido](../gestao/modelo-de-desenvolvimento.md) |
| Requisitos e rastreabilidade | 2 | "Consigo explicar a priorização dos requisitos pelo MoSCoW e a relação entre requisitos, código e testes." | [Histórias com MoSCoW](../requisitos/historias-de-usuario.md) e [matriz](../requisitos/matriz-de-rastreabilidade.md) |
| Projeto e arquitetura | 0 | "Ainda não tenho domínio suficiente sobre a arquitetura do sistema e o funcionamento da IA." | Decisão do encaixe das peças da máquina, comentário de 25/11/2026 na issue #42. Melhoria: estudar a arquitetura (ver síntese) |
| Implementação e Git | 1 | "Entendo o funcionamento das branches, commits e pull requests e já utilizei essas ferramentas no projeto." | Commits `e9cbd8a` (dúvidas frequentes, #48) e `188d825` (silhueta e "Role para montar", #42); PR #59 |
| Qualidade e testes | 2 | "Entendo a função dos testes automatizados e das heurísticas de Nielsen na qualidade do software." | [Heurísticas de Nielsen](../heuristicas-nielsen.md) (#46) |
| Ambiente e integração contínua | 0 | "Não sei." | Commits `164b906` (imagem Docker do site e da IA, sem debug, #28) e `846dd20` (fim de linha LF no `Dockerfile`). A nota baixa mostra que ela fez o commit mas ainda não explica o Docker; entra no estudo para a arguição (#33) |

## Síntese de Ronald (02/12/2026)

- **Competência mais consolidada:** a IA (projeto e arquitetura). **Prova:** "mostraria o teste da
  IA": uma garrafa aceita e uma selfie recusada, no site publicado.
- **Competência prioritária:** qualidade e testes. "Preciso entender melhor esses testes."
- **Ação:** "ler os testes e tentar explicar", começando por um teste de cada arquivo.
  **Responsável:** Ronald. **Prazo:** 05/12/2026.

## Síntese de Amanda (05/12/2026)

- **Competência mais consolidada:** qualidade e testes, "principalmente as heurísticas de
  Nielsen". **Prova:** apresentar a avaliação de usabilidade do site
  ([heuristicas-nielsen.md](../heuristicas-nielsen.md)).
- **Competência prioritária:** projeto e arquitetura.
- **Ação:** "revisar o funcionamento e a comunicação entre os componentes do sistema".
  **Responsável:** Amanda. **Prazo:** 06/12/2026.
