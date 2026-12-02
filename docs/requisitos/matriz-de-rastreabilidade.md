# Matriz de rastreabilidade (issue #14, Ficha 3)

**Versão de 02/12/2026** (#43 a #48 e testes novos). Atualizada a cada fechamento de issue; a data acima muda junto.

## Para que serve e como ler

A matriz acompanha cada requisito da [lista de requisitos](requisitos.md) da necessidade até a
verificação: **necessidade (visão) → requisito → história de usuário → caso de uso → issue →
artefato de projeto → código → teste**. Com ela dá para responder, para qualquer linha, "por que
isto existe?" (da direita para a esquerda) e "isto já foi verificado?" (da esquerda para a direita).

- **HU** vem de [historias-de-usuario.md](historias-de-usuario.md); **UC** de
  [uml.md](../arquitetura/uml.md) (seção 1.1); **Issue** do [plano de construção](../plano-de-construcao.md)
  e do [cronograma](../gestao/A04-cronograma.md).
- **Artefato de projeto** é a tarefa do BPMN ([processo-com-rvm.bpmn](../processo/processo-com-rvm.bpmn)),
  o diagrama UML ou a tabela do [modelo de dados](../arquitetura/modelo-de-dados.md).
- **Código** e **Teste** só citam o que existe hoje no repositório; o que falta aparece como
  "a implementar em #N" ou "a escrever em #N".
- **Status:** *Implementado* (código existe), *Em andamento* (parte pronta, issue aberta),
  *Planejado* (nada de código ainda).

## 1. Requisitos funcionais

Siglas dos testes: `tests/...` é pytest; `frontend/src/...` é Vitest, com o nome do teste (`it`)
entre aspas.

| RF | Descrição curta | HU | UC | Issue(s) | Artefato de projeto | Código | Teste | Status |
|---|---|---|---|---|---|---|---|---|
| RF-01 | Foto por câmera, arrastar, colar ou arquivo, enviada à IA | HU-01 | UC2 | #20, #43 | BPMN "Fotografar a embalagem no app"; sequência 2 (uml.md) | `POST /predict` e `classify_upload` em `app.py`; `frontend/src/lixeira/Captura.jsx`, `api.js` e `validarArquivo.js` | `test_predict_diz_valor_na_maquina` (`tests/test_api.py`); `frontend/src/lixeira/Captura.test.jsx` › "colar uma imagem (Ctrl+V) vira a foto escolhida", "soltar um arquivo na área vira a foto escolhida", "abrir foca Tirar foto; fechar desliga e foca Usar câmera"; `api.test.js` › "analisarFoto envia a foto no campo image e devolve o JSON" | Implementado |
| RF-02 | Mostra material, lixeira (CONAMA 275), confiança e valor | HU-01 | UC4 | #44 | BPMN "Mostrar o resultado na tela", "Orientar a lixeira certa"; classe `Resultado` | `MATERIALS`, `display` e `/predict` em `app.py`; `frontend/src/lixeira/Resultado.jsx` e `Legenda.jsx` | `test_predict_diz_valor_na_maquina`, `test_organico_vai_para_lixeira_marrom` (`tests/test_api.py`); `frontend/src/paginas/LixeiraPessoal.test.jsx` › "mostra o material e a confiança", "aceito mostra lixeira, top 3, valor e dica", "legenda diz quanto a máquina paga por lixeira" | Implementado |
| RF-03 | `nao_residuo` ou confiança < 70%: "Não reconheci uma embalagem" com dicas | HU-02 | UC12, UC3 | #15, #16, #17, #20, #44 | BPMN "É resíduo e confiança ≥ 70%?" e "Avisar que não reconheceu"; sequência 2; [ADR-002](../adr/ADR-002-ia-em-duas-etapas.md) | Filtro CLIP em `filtro.py` (etapa 1) e classe `nao_residuo` no modelo (etapa 2); regra `nao_reconhecido` no `/predict`; mensagem em `Resultado.jsx` | `test_nao_residuo_nao_vira_material`, `test_confianca_baixa_vira_nao_reconhecido`, `test_filtro_reprova_vira_nao_reconhecido` (`tests/test_api.py`); `tests/test_filtro.py`; `LixeiraPessoal.test.jsx` › "nao_reconhecido mostra a mensagem certa, sem material", "confiança baixa mostra dicas de foto" | Implementado |
| RF-04 | Recusa > 5 MB (413), não imagem (400), modelo ausente (503), com mensagem em JSON | HU-03 | UC2, UC3 | #20, #43 | Sequência 2; classes `BadImage` e `SessionError` (uml.md 4.1) | `BadImage` (400), `handle_too_large` (413) e `ensure_model` (503) em `app.py`; checagem no navegador em `validarArquivo.js` | `test_upload_acima_de_5mb_da_413`, `test_arquivo_que_nao_e_imagem_da_400`, `test_sem_arquivo_da_400`, `test_sem_modelo_da_503_com_mensagem` (`tests/test_api.py`); `validarArquivo.test.js` › "recusa 5 MB + 1 byte", "recusa HEIC do iPhone dizendo o que fazer"; `Captura.test.jsx` › "mensagens de 400 e 413 vêm do servidor; erro de rede tem texto próprio" | Implementado |
| RF-05 | Sacola só com itens aceitos, total, remover e desfazer | HU-04 | UC5 | #44 | BPMN "Adicionar à sacola (valor estimado)", "Mais embalagens na sacola?"; classe `Sacola` | `frontend/src/lixeira/sacola.js` e `Sacola.jsx` | `frontend/src/lixeira/sacola.test.js` › "só material aceito pode ir para a sacola", "total soma os valores", "desfazer devolve o item removido no mesmo lugar"; `LixeiraPessoal.test.jsx` › "sacola soma, remove com desfazer e guarda a foto", "recusado mostra o motivo e não deixa colocar na sacola" | Implementado |
| RF-06 | Mapa: mercado mais próximo, distância, tempo a pé, centro de Brasília, aviso e crédito OSM | HU-05 | UC6 | #45 | BPMN "Ir ao mercado mais próximo (mapa)"; classe `Mapa` | `frontend/src/lixeira/Mapa.jsx` e `geo.js` | `frontend/src/lixeira/Mapa.test.jsx` › "aviso de demonstração sempre visível", "sem localização usa o centro de Brasília", "cada mercado da lista tem o link Como chegar"; `geo.test.js` › "maisProximo escolhe o menor", "minutosAPe(1.2) === 15 (5 km/h, arredondado para cima)" | Implementado |
| RF-07 | Busca real de mercados no OpenStreetMap, com lista salva se falhar | HU-12 | UC6 | #45 (absorve #49) | Classe `Mapa` (uml.md 4.2) | `frontend/src/lixeira/mercados.js` (Overpass, depois Photon, depois `dados/mercados-brasilia.json`) | `frontend/src/lixeira/mercados.test.js` › "usa o Overpass quando ele responde, sem tentar o 2º raio", "Overpass falha: usa o Photon", "se a busca falhar, usa a lista salva"; `Mapa.test.jsx` › "se a busca falhar, usa a lista salva sem erro na tela" | Implementado |
| RF-08 | "Cheguei na máquina" simula o depósito e gera voucher | HU-06 | UC7, UC8 | #47 | BPMN "Ir até a máquina"; sequência 3; tabelas `sessions`, `items`, `vouchers` | `frontend/src/lixeira/Deposito.jsx`; rotas `/api/session`, `/insert`, `/finish` e `/cancel` em `app.py`; `rvm.cancel_session` | `LixeiraPessoal.test.jsx` › "confere item a item no servidor, mostra o voucher e esvazia a sacola", "a máquina pode devolver um item que a lixeira estimou como aceito", "cancelar no meio para a conferência e mantém a sacola"; `test_cancel_encerra_sem_voucher_e_devolve_o_espaco` (`tests/test_api.py`); `test_cancel_desconta_compartimento_e_nao_gera_voucher` (`tests/test_rvm.py`) | Implementado |
| RF-09 | Máquina aceita plástico, metal, vidro com ≥ 70% (R$ 0,10, 0,15, 0,25); devolve o resto com orientação | HU-07 | UC7 | #21, #22, #23 | BPMN "Aceita?", "Devolver a embalagem e informar o motivo"; `items.accepted`, `items.value`, `items.reason` | `rvm.decide`, `rvm.insert_item` e `POST /api/session/<id>/insert` | `test_decide_aceita_plastico_com_confianca`, `test_decide_recusa_abaixo_de_70`, `test_decide_recusa_papel_com_orientacao` (`tests/test_rvm.py`); `test_insert_aceito_tem_nao_reconhecido_falso` (`tests/test_api.py`) | Implementado |
| RF-10 | Recusa material com compartimento cheio; balança só representada na simulação | HU-07, HU-09 | UC7 | #21, #22, #23 | BPMN "Balança confere o peso (*)"; tabela `bins` | `rvm.decide` (parâmetro `bin_full`) e `rvm.insert_item` | `test_decide_recusa_compartimento_cheio` (`tests/test_rvm.py`); a balança não mede peso, por decisão do projeto | Implementado |
| RF-11 | Finalizar com saldo emite voucher de uso único; sem saldo, nenhum | HU-07 | UC8 | #21, #22, #23 | BPMN "Saldo > 0?", "Gerar e imprimir o voucher de uso único"; estados de sessão e voucher (uml.md 5); tabela `vouchers` | `rvm.finish_session` e `POST /api/session/<id>/finish` | `test_finish_gera_voucher_so_com_saldo`, `test_sessao_finalizada_recusa_insercao` (`tests/test_rvm.py`); `test_finish_devolve_voucher_e_itens`, `test_sessao_finalizada_da_409_no_insert_e_no_finish`, `test_insert_em_sessao_inexistente_da_409` (`tests/test_api.py`) | Implementado |
| RF-12 | Crédito só existe quando a embalagem entra na máquina; o app apenas estima | HU-04, HU-07 | UC5, UC7 | #21, #44 | BPMN "Adicionar à sacola (valor estimado)" x "Compactar, separar e somar o valor"; `sessions.total` | `rvm.insert_item` (soma só itens aceitos); `/predict` não grava item | `test_insert_soma_saldo` (`tests/test_rvm.py`); `test_predict_nao_gera_credito` (`tests/test_api.py`); `LixeiraPessoal.test.jsx` › "a máquina pode devolver um item que a lixeira estimou como aceito" | Implementado |
| RF-13 | Caixa resgata voucher; usado ou inexistente é recusado | HU-08 | UC9 | #21, #22, #23 | BPMN "Voucher válido e ainda não usado?", "Recusar o voucher"; `vouchers.redeemed_at` | `rvm.redeem_voucher` e `POST /api/vouchers/<code>/redeem` | `test_voucher_so_resgata_uma_vez` (`tests/test_rvm.py`); `test_voucher_inexistente_da_400`, `test_voucher_resgatado_duas_vezes_falha_na_segunda` (`tests/test_api.py`) | Implementado |
| RF-14 | Painel mostra nível dos compartimentos e avisa a partir de 85% | HU-09 | UC10 | #21, #48 | BPMN "Compartimento chegou a 85%?", "Painel avisa ≥ 85%"; tabela `bins` | `rvm.bin_status`, `FULL_WARNING_PCT`, `GET /api/admin/status`, página `/admin`; seção `frontend/src/secoes/Painel.jsx` | `test_admin_status_mostra_compartimentos_e_estatisticas`, `test_admin_status_avisa_compartimento_quase_cheio` (`tests/test_api.py`); `test_admin_continua_funcionando` (`tests/test_rotas.py`); `Painel.test.jsx` › "avisa em texto quando um compartimento está quase cheio ou cheio" | Implementado |
| RF-15 | Operador registra o esvaziamento e o nível volta a 0% | HU-10 | UC11 | #21 | BPMN "Esvaziar o compartimento", "Registrar o esvaziamento no painel" | `rvm.empty_bin` e `POST /api/admin/bins/<material>/empty` | `test_admin_esvazia_compartimento`, `test_admin_esvaziar_material_inexistente_da_404` (`tests/test_api.py`) | Implementado |
| RF-16 | Montagem da máquina em 9 peças ao rolar, com "por que existe" e progresso | HU-13 | UC1 | #41, #42 | Caso de uso UC1; plano, Partes 5 e 6 | `frontend/src/secoes/Montagem.jsx`; `frontend/src/maquina/MaquinaSVG.jsx`, `pecas.js` e `PlayerQuadros.jsx` | `Montagem.test.jsx` › "cada trecho da rolagem encaixa uma peça e a tela liga no fim", "rotuloProgresso(3, 9)"; `maquina.test.jsx` › "PECAS tem 9 itens na ordem da visão"; `PlayerQuadros.test.jsx` › "sem quadros usa o SVG" | Implementado |
| RF-17 | Simulador calcula o resultado mensal (pessoas, quem traz, embalagens) | HU-11 | UC13 | #48 | Caso de uso UC13 | `frontend/src/dados/simulador.js` e `frontend/src/secoes/Simulador.jsx` | `simulador.test.js` › "com os valores iniciais do protótipo: 45.000 por mês, R$ 5.850, 540.000 no ano", "nos limites dos controles"; `Simulador.test.jsx` › "mexer num controle muda o resultado" | Implementado |
| RF-18 | Todo número de impacto traz a fonte | HU-11, HU-13 | UC1, UC13 | #40, #48 | Visão do produto (regra "nenhum número sem fonte") | `frontend/src/secoes/Contraste.jsx`, `frontend/src/dados/fontes.js` e rodapé; o simulador mostra a nota com os valores usados na conta | `Contraste.test.jsx` › "os números do contraste mostram a fonte"; `Rodape.test.jsx` › "mostra as fontes dos números com link"; `Simulador.test.jsx` › "começa com a conta do protótipo e mostra a nota com os valores pagos" | Implementado |

Sobre o treino do modelo (#15, #16 e #17, fechadas): `split_dataset.py`, `treino.py`,
`scripts/preparar_dataset.py` e `scripts/teste_externo.py` sustentam RF-01 a RF-03 e têm testes em
`tests/test_dataset.py`, `tests/test_treino.py` e `tests/test_teste_externo.py`. Os resultados
(93,51% no teste interno; 12 de 16 fotos reais com a IA em 2 etapas) estão em
[resultados.md](../modelo/resultados.md). As rotas do React e da máquina (`/`, `/lixeira`,
`/maquina`, `/admin`) têm `tests/test_rotas.py` (#38).

## 2. Requisitos não funcionais

| RNF | Como é verificado | Issue | Status |
|---|---|---|---|
| RNF-01 Nielsen | [Avaliação heurística](../heuristicas-nielsen.md) de 02/12/2026: as 10 heurísticas com local, print (`docs/prints/`) e arquivo do código; 3 problemas registrados (P1 e P2 pequenos, P3 cosmético) | #46 | Implementado |
| RNF-02 Mensagens claras | Testes de API com o texto da mensagem (`test_upload_acima_de_5mb_da_413`, `test_arquivo_que_nao_e_imagem_da_400`, `test_sem_modelo_da_503_com_mensagem`); `Captura.test.jsx` › "mensagens de 400 e 413 vêm do servidor; erro de rede tem texto próprio"; `validarArquivo.test.js` › "recusa HEIC do iPhone dizendo o que fazer"; H9 da [avaliação heurística](../heuristicas-nielsen.md) | #20, #43, #46 | Implementado |
| RNF-03 Cor por material | `materiais.test.js` › "todo material tem cor e lixeira", "todo material tem a tag do sistema (rc-tag)"; `LixeiraPessoal.test.jsx` › "sacola: item com tag e valor; vazia com ícone; Fotografar mais volta para a captura" | #39, #44 | Implementado |
| RNF-04 `prefers-reduced-motion` | `useMenosAnimacao.test.jsx`, `useRolagemSuave.test.jsx`, `FundoVanta.test.jsx`; `Montagem.test.jsx` › "com menos animação mostra a máquina pronta (SVG) e a lista das 9 peças"; testes "com menos animação" em `Painel`, `ParaQuem`, `Simulador`, `Problema`, `Fechamento`, `PaginaInicial` e `Captura` | #39, #40, #42, #48 | Implementado |
| RNF-05 Teclado, alt e contraste | `Topo.test.jsx` (Esc, foco, pular ao conteúdo, `aria-current`); `ParaQuem.test.jsx` › "setas, Home e End trocam a aba e movem o foco"; `LixeiraPessoal.test.jsx` › "o foco vai para o resultado e depois volta para a área da foto"; falta o checklist de Nielsen (#46) e o Lighthouse na página publicada (#28) | #28, #46 | Em andamento |
| RNF-06 Desempenho no celular | `Captura.test.jsx` › "cancelar interrompe a análise", "analisando: textos se alternam, com mira e barra de progresso"; `FundoVanta.test.jsx` › "Vanta não é criado em tela pequena"; falta o Lighthouse (#28) e o teste manual no celular | #28, #42, #43 | Em andamento |
| RNF-07 Fotos não gravadas | `test_predict_nao_gera_credito` (`/predict` lê a imagem na memória e não grava); `Captura.test.jsx` › "desmontar revoga a URL da foto"; revisão de PR | #20, #43, #47 | Implementado |
| RNF-08 Upload de 5 MB e voucher de uso único | `test_upload_acima_de_5mb_da_413`, `test_arquivo_que_nao_e_imagem_da_400`, `test_voucher_so_resgata_uma_vez`, `test_voucher_resgatado_duas_vezes_falha_na_segunda`; `test_path_traversal_nao_vaza_arquivos` | #20, #21 | Implementado |
| RNF-09 Segredos em secrets | Não há segredo no código nem no deploy. Com o Neon cortado (M10), o único segredo previsto (`DATABASE_URL`) deixou de existir. A publicação na AWS (M11) também não usa segredo | #28 | Implementado |
| RNF-10 Ambiente reproduzível | `requirements.txt` com versões fixas; o pipeline instala do zero; `Dockerfile`; [roteiro de retomada](../retomada.md) | #23, #30 | Implementado |
| RNF-11 SQLite e PostgreSQL | Cortado na M10 ([ADR-003](../adr/ADR-003-banco-sqlite.md)): só SQLite, testado com banco temporário (`tests/conftest.py`) | #52 | Cortado |
| RNF-12 Testes no pipeline | `.github/workflows/testes.yml` roda pytest (com `--cov-fail-under=70`) e Vitest a cada push e PR; todos os PRs de #51 a #66 com CI verde ([fluxo-git.md](../gestao/fluxo-git.md)) | #22 | Implementado |
| RNF-13 HTTPS e deploy | Site em https://18-225-94-147.sslip.io (AWS EC2 com a imagem Docker e HTTPS pelo Caddy, M11), testado em 02/12/2026 | #28 | Implementado |
| RNF-14 Créditos e licenças | `creditos.test.js` › "toda foto tem texto alternativo e crédito"; `Rodape.test.jsx` › "mostra as fontes dos números com link"; revisão de PR (sem marcas) | #40, #41 | Implementado |

## 3. Resumo de cobertura

| Status | RF | RNF |
|---|---|---|
| Implementado | 18 (RF-01 a RF-18) | 11 (RNF-01, RNF-02, RNF-03, RNF-04, RNF-07, RNF-08, RNF-09, RNF-10, RNF-12, RNF-13, RNF-14) |
| Em andamento | 0 | 2 (RNF-05, RNF-06) |
| Planejado | 0 | 0 |
| Cortado | 0 | 1 (RNF-11, M10) |
| **Total** | **18** | **14** |

Contagem em 02/12/2026: 119 testes pytest (cobertura de 97% em `app.py` e `rvm.py`) e 175 testes
Vitest, todos passando.

**Lacunas que restam e a issue que as fecha:**

- RNF-01 e RNF-05 (checklist de usabilidade e acessibilidade): #46.
- RNF-05 e RNF-06 (Lighthouse e celular): o site já está publicado (M11); falta medir o Lighthouse e registrar o teste no celular.
- RNF-11 (PostgreSQL): cortado na M10. RNF-09 (secrets): depende da publicação (#28).

As lacunas da versão de 12/11 (telas da lixeira, sacola, mapa, depósito, montagem, simulador,
voucher inexistente, painel e esvaziamento) foram fechadas por #41 a #48 e pelos testes de API do
PR #66.

## 4. Exemplo da cadeia completa: "não é resíduo" (RF-03)

```mermaid
flowchart LR
    N["Necessidade (visão do produto):<br/>não dar resposta errada<br/>para foto que não é embalagem"]
    R["RF-03<br/>Não reconheci uma embalagem"]
    H["HU-02<br/>Aviso quando a foto<br/>não é de embalagem"]
    U["UC12 Receber dicas de foto melhor<br/>UC3 Analisar material com a IA"]
    I["Issues #15, #16, #17, #20, #44"]
    C["Código:<br/>filtro CLIP (filtro.py) e classe nao_residuo;<br/>regra no servidor; mensagem em Resultado.jsx"]
    T["Teste:<br/>test_nao_residuo_nao_vira_material,<br/>tests/test_filtro.py e LixeiraPessoal.test.jsx"]
    N --> R --> H --> U --> I --> C --> T
```

## 5. Observação sobre o formato

O layout segue o conceito da Ficha 3 do curso (requisito → história → verificação). Quando o modelo
oficial da ficha estiver disponível, a matriz será alinhada a ele, sem perder as colunas atuais.
