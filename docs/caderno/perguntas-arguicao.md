# Banco de perguntas de arguição

Doze perguntas prováveis, com resposta curta e a evidência que a sustenta. Serve de apoio ao
estudo (#33) e aos ensaios (#34). Cada integrante deve conseguir responder todas.

| # | Pergunta | Resposta curta | Evidência |
|---|---|---|---|
| 1 | Qual requisito este teste protege? | `test_nao_residuo_nao_vira_material` protege o RF-03: foto que não é embalagem não vira material, nem valor, nem lixeira | `tests/test_api.py`; [matriz, seção 4](../requisitos/matriz-de-rastreabilidade.md) |
| 2 | Qual decisão é a mais difícil de reverter? | A IA em duas etapas. Frases e limiar do CLIP são parte do modelo; trocar o filtro exige medir de novo com fotos reais | [ADR-002](../adr/ADR-002-ia-em-duas-etapas.md) |
| 3 | Que evidência mostra que o sistema está operável? | O site está publicado em <https://18-225-94-147.sslip.io> (AWS, M11); `GET /api/status` informa `model_ready` e `filtro_ready`; a suíte e o pipeline estão verdes | [Dockerfile](../../Dockerfile); [testes.yml](../../.github/workflows/testes.yml); [Ficha 4](ficha-04-sustentacao.md) |
| 4 | E se a implantação falhar no meio? | Proposta: guardar a imagem anterior com tag e voltar com `docker run` nessa tag. Plano B: rodar no notebook com SQLite (R13). O rollback ainda não foi ensaiado | [Ficha 8](ficha-08-release.md); R13 em [A07](../gestao/A07-riscos.md) |
| 5 | Que mudança pode quebrar o sistema? | Mudar o limiar de 70% ou os valores em `rvm.py`, ou as frases do filtro em `filtro.py`. Os testes de `rvm.decide` e de `filtro.combinar` pegam a mudança de regra | `tests/test_rvm.py`, `tests/test_filtro.py` |
| 6 | Como descobrir as configurações? | `PORT` e `FLASK_DEBUG` por ambiente; valores, limiar e capacidade no topo de `rvm.py`; limiar do filtro em `filtro.py`. Não há `.env.example` | [README](../../README.md); `app.py`, `rvm.py`, `filtro.py` |
| 7 | Que débito técnico foi assumido? | Painel e esvaziamento sem teste; `/admin` sem login; log só com `print`; modelo fora do Git; matriz desatualizada | [Ficha 3](ficha-03-matriz.md); [Ficha 4](ficha-04-sustentacao.md) |
| 8 | Que autor e capítulo fundamentam a decisão? | Sommerville, *Engenharia de software*, 10. ed., cap. 6 (projeto de arquitetura) para o ADR-002; cap. 23, seção 23.2, para o modelo híbrido | [Ficha 5](ficha-05-leitura.md); [modelo de desenvolvimento](../gestao/modelo-de-desenvolvimento.md) |
| 9 | Qual é o maior risco? | O R15: integrante nova perto da defesa, tratado com os dois estudando o projeto inteiro. E o R13: internet cair na apresentação, com os prints da demonstração nos slides e o site rodando também no notebook | [Ficha 8](ficha-08-release.md); R15 em [A07](../gestao/A07-riscos.md) |
| 10 | O que ficou fora do escopo? | Código de barras, balança e esteira reais; login do `/admin`; novo treino. Cortado: o banco PostgreSQL no Neon (#52, M10, [ADR-003](../adr/ADR-003-banco-sqlite.md)) | [Ficha 7](ficha-07-escopo.md); [README](../../README.md) |
| 11 | Como provar que não houve regressão? | O pipeline roda pytest e Vitest em todo push e PR e falha abaixo de 70% de cobertura do `rvm.py`. DEF-01 e DEF-02 têm teste que impede a volta | [testes.yml](../../.github/workflows/testes.yml); [defeitos](../qualidade/defeitos-encontrados.md) |
| 12 | Que documentação permite retomar o projeto? | README, [roteiro de retomada](../retomada.md), arquitetura, ADRs, jornada e este caderno. Retomada testada num notebook limpo em 05/12; a ressalva é que quem testou foi o autor (#30) | [README](../../README.md); [jornada](../jornada.md); [Ficha 4](ficha-04-sustentacao.md) |
