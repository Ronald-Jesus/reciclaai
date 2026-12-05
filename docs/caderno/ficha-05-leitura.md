# Ficha 5 · Leitura orientada por decisão

> O campo "conceito com minhas palavras" foi escrito por Ronald em 02/12/2026.

A decisão escolhida é a IA em duas etapas ([ADR-002](../adr/ADR-002-ia-em-duas-etapas.md)), a de
maior impacto no produto.

| Campo | Resposta |
|---|---|
| Autor | Ian Sommerville |
| Obra | *Engenharia de software*, 10. ed., Pearson, 2018 |
| Capítulo | Cap. 6, Projeto de arquitetura (decisões de projeto de arquitetura e padrões de arquitetura) |
| Conceito | Decisões de arquitetura organizam o sistema em componentes com responsabilidades separadas, escolhidos pelos atributos de qualidade que o sistema precisa ter, como confiabilidade, desempenho e manutenibilidade |
| Conceito com minhas palavras | "Separar o problema em partes antes de escolher a tecnologia. Na IA do ReciclaAI, isso aparece quando separamos em 'é resíduo?' e 'qual material?'." |
| Decisão | Dividir a classificação em duas etapas: um filtro CLIP zero-shot responde "é resíduo?" e só depois a ResNet18 v1 escolhe o material. A regra fica em uma função, `filtro.combinar` |
| Alternativa descartada | Retreinar a ResNet18 com mais fotos de "não resíduo" (versões v2 e v3). A acurácia no conjunto externo subiu de 46% para 64%, mas a v3 recusou as 16 fotos reais, inclusive as embalagens |
| Critério | Comportamento no mundo real, nas 16 fotos do autor que nunca entram no treino, acima da acurácia num conjunto de teste. Critério secundário: o servidor continua funcionando se o filtro não carregar |
| Evidência esperada | Selfies em "não reconhecido" e embalagens da máquina continuando certas. Obtida em 13/11/2026: 12/16 com duas etapas contra 8/16 do v1 sozinho ([resultados.md](../modelo/resultados.md)); testes `test_filtro_reprova_vira_nao_reconhecido` e `test_sem_open_clip_devolve_none` (`tests/test_api.py`, `tests/test_filtro.py`) |

## Leitura complementar

A mesma ideia de separar responsabilidades aparece na arquitetura do sistema: `app.py` (rotas e
modelo), `rvm.py` (regras da máquina) e o front-end em React
([arquitetura, seção 4](../arquitetura/arquitetura.md)). Por isso a regra dos 70% e o valor de cada
material ficam num só lugar, `rvm.py`, e mudam sem mexer nas rotas nem nas telas.
