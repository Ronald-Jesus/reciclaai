# A07 · Registro de riscos

> Issues #7 e #26 · Referência: SOMMERVILLE, Ian. *Engenharia de software*. 10. ed. São Paulo:
> Pearson, 2018. Seção 22.1, p. 610–616: classes e tipos de risco (Fig. 22.3), probabilidade e
> efeito (Fig. 22.4), estratégias (Fig. 22.5) e indicadores (Fig. 22.6).

**Escala.** Probabilidade: Baixa = 1, Moderada = 2, Alta = 3. Efeito: Tolerável = 1, Grave = 2,
Catastrófico = 3. Exposição = P × E; nível Alto a partir de 6, Médio de 3 a 5, Baixo abaixo de 3
(mesma regra da planilha do Kit). Todos os riscos têm como responsável o autor do projeto; o
professor é informado dos riscos altos de imediato ([A08](A08-comunicacao.md)).

## Registro

| ID | Risco (causa → evento → efeito) | Classe | Tipo | Prob. | Efeito | Exp. | Nível | Estratégia | Ação | Indicador | Plano B |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R1 | Cronograma apertado e antecipado (M07), com 15 a 24/11 sem atividade registrada e defesa em 07/12 (M09): 41,5 h estimadas para 40 h disponíveis, com o trabalho encerrando em 27/11 e semana de 16 a 20/11 com 12 h → atraso no caminho crítico → marco de 27/11 perdido ou defesa sem partes essenciais | Projeto | Estimativa | Alta (3) | Grave (2) | 6 | Alto | Minimizar | Fazer o caminho crítico primeiro; reserva de 4 h por corte de escopo e colchão de calendário de 28/11 a 13/12, com a entrega no AVA (07/12) como limite dos artefatos ([A05](A05-estimativas.md)) | IDP abaixo de 0,9 em duas semanas; tarefa do caminho crítico sem terminar na data de [A04](A04-cronograma.md); horas restantes acima das horas livres no burndown | Cortar na ordem da tabela de [A05](A05-estimativas.md) |
| R2 | Fotos de bancos públicos diferem das de celular → acurácia baixa em fotos reais → demonstração errada | Produto | Tecnologia | Moderada (2) | Catastrófico (3) | 6 | Alto | Contingência | Fotos reais para teste (#17); revisar o dataset | Acurácia abaixo de 80% no teste real | Acrescentar fotos reais ao treino e subir o limite de recusa; apresentar a limitação |
| R3 | Dataset com orgânico e "não é resíduo" mal rotulado → modelo confunde pessoa ou paisagem com material → resultado absurdo | Produto | Tecnologia | Moderada (2) | Grave (2) | 4 | Médio | Minimizar | Revisar amostra de 50 imagens por classe antes de treinar | Mais de 5% de imagens erradas na amostra; selfie lida como material acima de 70% | Reequilibrar o split e treinar de novo |
| R4 | PyTorch pesado → imagem Docker grande ou memória estourada no plano gratuito → deploy falha | Produto | Tecnologia | Moderada (2) | Grave (2) | 4 | Médio | Contingência | PyTorch só para CPU, versões fixas, imagem enxuta | Build falha no Hugging Face ou imagem acima de 3 GB | Executar no notebook (localhost) na defesa |
| R5 | Overpass e OpenStreetMap sem garantia de disponibilidade → busca real falha → mapa vazio | Produto | Tecnologia | Moderada (2) | Tolerável (1) | 2 | Baixo | Minimizar | Lista salva de mercados de Brasília como reserva automática no #45 | Duas falhas seguidas da busca nos testes | Usar só a lista salva |
| R6 | Vídeo da máquina gerado por IA muda a forma das peças entre quadros → montagem inconsistente → seção principal fraca | Produto | Ferramentas | Alta (3) | Grave (2) | 6 | Alto | Contingência | Gerar poucas tentativas e escolher a melhor; manter o SVG pronto | Peça muda de forma ou posição nos quadros; mais de 2 tentativas sem vídeo aproveitável | Usar a ilustração SVG em camadas (#41) |
| R7 | Limites ou suspensão das contas do Neon e do Hugging Face → banco ou site fora do ar → demonstração indisponível | Projeto | Ferramentas | Moderada (2) | Grave (2) | 4 | Médio | Contingência | Criar contas cedo; guardar o `DATABASE_URL` em secret | Aviso de cota; serviço inacessível por mais de 1 h | SQLite local (sem `DATABASE_URL`) e execução no notebook |
| R8 | Código difícil de explicar na arguição: o autor precisa dominar todo o código → dúvida sem resposta → nota baixa na defesa | Projeto | Pessoas | Baixa (1), reavaliada em 12/11/2026 (M08) | Catastrófico (3) | 3 | Médio | Minimizar | Revisar cada PR e estudar (#33) antes de aprovar; usar a folga de 28/11 a 13/12 para o estudo e para dois ensaios (#34) | PR aprovado sem o autor conseguir explicá-lo em 1 minuto | Simplificar ou retirar o trecho que não se explica |
| R9 | Pedidos de extras sem registro → escopo cresce → atraso no caminho crítico | Projeto | Requisitos | Moderada (2) | Grave (2) | 4 | Médio | Evitar | Toda mudança passa por [A10](A10-mudancas.md); extras só depois do essencial | Horas em extras antes de #44 e #45 fecharem | Descartar o extra |
| R10 | Câmera exige HTTPS e a rede do local é instável → falha ao vivo → demonstração sem a IA | Projeto | Tecnologia | Baixa (1) | Catastrófico (3) | 3 | Médio | Contingência | Testar a câmera no celular no ensaio (#34) | Câmera falha no ensaio | Vídeo gravado da demonstração e envio de arquivo no notebook |
| R11 | Pressa na escolha de fotos e números → foto sem crédito ou número sem fonte → problema de licença e de credibilidade | Negócio | Organizacional | Baixa (1) | Grave (2) | 2 | Baixo | Evitar | Testes automáticos de crédito e fonte; revisão de cada PR | Foto sem crédito ou número sem link no site | Trocar a foto ou retirar o número |
| R12 | Projeto individual → doença ou imprevisto do autor → atraso sem substituto | Projeto | Pessoas | Baixa (1) | Catastrófico (3) | 3 | Médio | Contingência | Manter tudo no GitHub e na `develop`; documentar o passo a passo | Mais de 2 dias sem trabalho no caminho crítico | Avisar o professor cedo e reduzir o escopo ([A05](A05-estimativas.md)) |
| R13 | Internet do local cai no dia da defesa → site publicado e slides online inacessíveis → apresentação sem demonstração | Projeto | Tecnologia | Baixa (1) | Catastrófico (3) | 3 | Médio | Contingência | Levar o PDF dos slides no notebook e num pendrive; deixar o sistema pronto para rodar no notebook (localhost, SQLite e modelo em `model/`); testar o modo local num dos ensaios (#34) | Endereço público inacessível no ensaio ou na chegada à sala | Apresentar pelo PDF dos slides e demonstrar com a execução local |
| R15 | Integrante nova entra a 12 dias da defesa (M09) → pouco tempo para conhecer o projeto → resposta fraca na arguição individual | Projeto | Pessoas | Alta (3) | Catastrófico (3) | 9 | Alto | Minimizar | Tarefas pequenas e reais, guia de estudo, e cada um explicar o próprio trabalho e o do outro nos ensaios (#33, #34) | Pergunta sem resposta no primeiro ensaio | Reduzir o que cada um apresenta e deixar explícito o que cada um fez |
| R14 | Prova da disciplina em 23/11 ou 30/11 (60% a 70% de gerenciamento de projetos) → estudo disputa horas com o I3 → atraso no marco de 27/11 | Projeto | Organizacional | Moderada (2) | Tolerável (1) | 2 | Baixo | Minimizar | Estudar pelos próprios artefatos A01 a A12; manter 30/11 sem tarefa do projeto ([A04](A04-cronograma.md)) | Prova confirmada para 23/11 com tarefa do I3 atrasada no burndown | Passar #30 e #31 (fora do caminho crítico) para 30/11 a 04/12, antes da entrega no AVA |

## Matriz de exposição

Eixos: probabilidade (Baixa, Moderada, Alta) e efeito (Tolerável, Grave, Catastrófico). Pontos
com a mesma célula foram afastados um pouco para ficarem legíveis.

```mermaid
quadrantChart
  title Probabilidade e efeito dos riscos
  x-axis Probabilidade baixa --> Probabilidade alta
  y-axis Efeito tolerável --> Efeito catastrófico
  quadrant-1 Agir já
  quadrant-2 Monitorar de perto
  quadrant-3 Aceitar
  quadrant-4 Reduzir
  R1: [0.86, 0.55]
  R6: [0.80, 0.45]
  R2: [0.58, 0.85]
  R8: [0.10, 0.92]
  R3: [0.42, 0.50]
  R4: [0.58, 0.50]
  R7: [0.50, 0.42]
  R9: [0.50, 0.58]
  R5: [0.50, 0.17]
  R10: [0.17, 0.85]
  R12: [0.25, 0.80]
  R11: [0.17, 0.50]
  R13: [0.30, 0.72]
  R14: [0.58, 0.22]
  R15: [0.92, 0.95]
```

## Rotina de revisão semanal (issue #26)

Toda segunda-feira, no início do bloco de trabalho (cerca de 20 minutos):

1. Atualizar o quadro Kanban (WIP máximo de 2 em Fazendo e em Revisão) e fechar as issues entregues.
2. Atualizar o status e o valor agregado ([A09](A09-status-EVM.md)).
3. Medir o indicador de cada risco, reavaliar probabilidade e efeito e conferir os gatilhos.
4. Disparado um gatilho, executar a estratégia ou o plano B e registrar a decisão aqui.
5. Reordenar o que vem em seguida, começando pelo caminho crítico ([A04](A04-cronograma.md)).
6. Passar mudanças de escopo por [A10](A10-mudancas.md); abrir issue para defeito encontrado (#25).

| Semana | Revisão | Riscos reavaliados | Decisões |
|---|---|---|---|
| 1 | 09/11/2026 | sem registro | sem registro |
| 2 | 16/11/2026 | sem registro | sem registro |
| 3 | 23/11/2026 | sem registro | sem registro |
| 3 | 25/11/2026 | R1, R8, R12; entra o R15 (M09) | Defesa em 07/12 e previsão de término em 04/12 ([A10](A10-mudancas.md), M09) |
| 4 | 30/11/2026 | sem registro (feriado) | sem registro |
| 4 | 02/12/2026 | Todos (ver "Situação em 02/12/2026") | Gatilho do R1 disparado; local de publicação (#28) fica para decisão dos autores; o #52 foi cortado na M10, em 02/12 |
| 5 | 07/12/2026 | | |

As revisões de 09, 16 e 23/11 não deixaram registro no repositório. O ritual semanal não foi
cumprido nessas semanas.

## Situação em 02/12/2026

| ID | Situação | Evidência | Próximo passo |
|---|---|---|---|
| R1 | **Ocorreu.** Gatilho disparado: IDP de 0,81 em S2 e 0,68 em S3. Sem atividade registrada de 15 a 24/11 e de 26/11 a 01/12. Faltam 16,5 h da linha de base | [A09](A09-status-EVM.md); `git log` | Corte de escopo pela ordem de [A05](A05-estimativas.md). Proposta: cortar o #52. Pendente de decisão dos autores |
| R2 | **Ocorreu em parte.** O v1 acertou 8 de 16 fotos reais. Retreinos com mais "não resíduo" (v2 e v3) pioraram. Com a IA em 2 etapas: 12 de 16 (75%), 13 de 16 (81,3%) contando "não reconhecido" como resposta segura | #17 fechada em 14/11; [resultados.md](../modelo/resultados.md); [ADR-002](../adr/ADR-002-ia-em-duas-etapas.md) | Apresentar a limitação na defesa (plano B) |
| R3 | Controlado. Selfie lida como plástico foi corrigida (DEF-02, #62) | [defeitos-encontrados.md](../qualidade/defeitos-encontrados.md); `tests/test_filtro.py` | Nenhum |
| R4 | Controlado no local. A imagem Docker roda em `http://localhost:7860`. Tamanho da imagem: sem registro | `Dockerfile`; PR #59 | Imagem publicada na AWS EC2 (M11) |
| R5 | Controlado. Overpass instável virou DEF-04 (#64); busca cai no Photon e depois na lista salva | `frontend/src/lixeira/mercados.test.js` | Nenhum |
| R6 | **Ocorreu; plano B em uso.** Os quadros do vídeo não foram publicados; a montagem usa o SVG em camadas | Commit `37067c9` (PR #66); `frontend/src/maquina/PlayerQuadros.test.jsx` | Nenhum |
| R7 | **Ocorreu para o Hugging Face.** Spaces com Docker passou a exigir o plano PRO (US$ 9 por mês). Neon (#52) cortado na M10 ([ADR-003](../adr/ADR-003-banco-sqlite.md)) | #28 e #52 fechadas | Resolvido na M11: site publicado na AWS EC2 (plano grátis, créditos até 02/06/2027), com alerta de gasto zero |
| R8 | Aberto. Nenhum ensaio registrado | #33 e #34 abertas | Estudo e dois ensaios até 06/12 |
| R9 | Não disparou: os extras #47 e #48 começaram depois de #44 e #45 fecharem (13 e 14/11). Mas fecharam em 25/11 com #28, #29 e #52 ainda abertas | Datas das issues | Nenhum extra novo até a entrega |
| R10 | Aberto. Sem endereço público em HTTPS, a câmera só funciona em `localhost` | #28 aberta | Testar a câmera no celular no ensaio, depois da decisão sobre a publicação |
| R11 | Controlado. Testes de crédito e fonte passam | `frontend/src/dados/creditos.test.js`; `frontend/src/componentes/Rodape.test.jsx` | Nenhum |
| R12 | **Diminuiu.** Desde 23/11 a equipe tem duas pessoas (M09). O roteiro de retomada existe desde 02/12 | [retomada.md](../retomada.md) | Retomada testada num notebook limpo em 05/12, pelo autor; ninguém de fora testou ([A11](A11-aceite.md)) |
| R13 | Aberto, com plano B pronto: o sistema roda no notebook pelo `venv` ou pelo Docker, com o modelo da pré-release `modelo-v1` | README, seções "Modelo de IA pronto" e "Rodar com Docker" | Testar o modo local num ensaio (#34) |
| R14 | Data da prova: sem registro neste repositório. 30/11 foi feriado | sem registro | Nenhum |
| R15 | Aberto (Alto). Nenhum ensaio registrado para medir o indicador | #33 e #34 abertas | Cada pessoa explica o próprio trabalho e o do outro nos ensaios |
