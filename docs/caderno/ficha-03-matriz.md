# Ficha 3 · Matriz requisito-teste

A matriz completa, com necessidade, história, caso de uso, issue, artefato, código e teste, está
em [matriz-de-rastreabilidade.md](../requisitos/matriz-de-rastreabilidade.md) (issue #14). Os
casos de teste estão em [casos-de-teste.md](../qualidade/casos-de-teste.md). Referência:
SOMMERVILLE (2018), cap. 4 (requisitos e sua validação) e cap. 8 (testes).

A matriz completa está na versão de 12/11/2026. A tabela abaixo mostra o estado em 25/11/2026 dos
requisitos mais importantes, já com as entregas de #43, #44 e #45. Resultado: "verde" significa
que o teste passa no pipeline.

| ID | História ou regra | Código | Teste automatizado | Resultado |
|---|---|---|---|---|
| RF-01 | HU-01: foto por câmera, arrastar, colar ou arquivo | `POST /predict` em `app.py`; `frontend/src/lixeira/Captura.jsx` | `test_predict_diz_valor_na_maquina` (`tests/test_api.py`); "colar uma imagem (Ctrl+V)…" e "soltar um arquivo…" (`Captura.test.jsx`) | Verde |
| RF-02 | HU-01: material, lixeira, confiança e valor | `MATERIALS` e `/predict` em `app.py`; `frontend/src/lixeira/Resultado.jsx` | `test_organico_vai_para_lixeira_marrom`; "aceito mostra lixeira, top 3, valor e dica" (`LixeiraPessoal.test.jsx`) | Verde |
| RF-03 | HU-02: "não reconheci uma embalagem" | Filtro CLIP (`filtro.combinar`) e regra dos 70% (`rvm.nao_reconhecido`) | `test_nao_residuo_nao_vira_material`, `test_filtro_reprova_vira_nao_reconhecido` (`tests/test_api.py`); tela em `LixeiraPessoal.test.jsx` | Verde |
| RF-04 | HU-03: recusa > 5 MB, não imagem, modelo ausente | `BadImage`, `handle_too_large`, `ensure_model` em `app.py`; `validarArquivo.js` | `test_upload_acima_de_5mb_da_413`, `test_arquivo_que_nao_e_imagem_da_400`, `test_sem_modelo_da_503_com_mensagem`; `validarArquivo.test.js` | Verde |
| RF-05 | HU-04: sacola com total, remover e desfazer | `frontend/src/lixeira/sacola.js` | "desfazer devolve o item removido no mesmo lugar" e outros em `sacola.test.js` | Verde |
| RF-06, RF-07 | HU-05, HU-12: mercado mais próximo, busca real e lista salva | `Mapa.jsx`, `mercados.js`, `geo.js` | "se a busca falhar, usa a lista salva" (`mercados.test.js`); "sem localização usa o centro de Brasília" (`Mapa.test.jsx`) | Verde |
| RF-09 | HU-07: aceita plástico, metal e vidro com 70% ou mais | `rvm.decide` | `test_decide_aceita_plastico_com_confianca`, `test_decide_recusa_abaixo_de_70` (`tests/test_rvm.py`) | Verde |
| RF-11 | HU-07: voucher só com saldo | `rvm.finish_session` | `test_finish_gera_voucher_so_com_saldo` | Verde |
| RF-12 | Crédito só na máquina; o app só estima | `rvm.insert_item`; texto "total estimado" em `Sacola.jsx` | `test_predict_nao_gera_credito`, `test_insert_soma_saldo`; "sacola soma, remove com desfazer…" | Verde |
| RF-13 | HU-08: voucher de uso único | `rvm.redeem_voucher` | `test_voucher_so_resgata_uma_vez`; código inexistente sem teste | Parcial |
| RF-14, RF-15 | HU-09, HU-10: nível, aviso de 85% e esvaziamento | `rvm.bin_status`, `rvm.empty_bin`, rotas do `/admin` | Só a página: `test_admin_continua_funcionando` | Sem teste da regra |
| RF-08 | HU-06: depósito simulado no app | Em andamento (#47) | A escrever em #47 | Pendente |

## Síntese

**Requisito crítico sem teste.** RF-14 e RF-15: o aviso de 85% e o esvaziamento são o que o
operador usa para manter a máquina funcionando, e as funções `bin_status` e `empty_bin` não têm
teste (aparecem como não cobertas no relatório de [casos de teste](../qualidade/casos-de-teste.md)).
O resgate de voucher inexistente (RF-13) também não tem teste.

**Teste sem requisito.** Os testes do filtro CLIP (`tests/test_filtro.py`, 6 testes) e do script
de teste externo (`tests/test_teste_externo.py`) não aparecem na matriz nem nos requisitos. O
filtro nasceu da decisão do [ADR-002](../adr/ADR-002-ia-em-duas-etapas.md), depois que os
requisitos foram escritos.

**Correção.**

1. Escrever `test_bin_status_avisa_a_partir_de_85` e `test_empty_bin_zera_o_nivel` em
   `tests/test_rvm.py`, e um teste de resgate de código inexistente. Esses testes não dependem do
   banco PostgreSQL; se o #52 for cortado, eles saem do #52 e entram no #25.
2. Ligar `tests/test_filtro.py` ao RF-03 na matriz, citando o ADR-002 como origem.
3. Atualizar a matriz completa com #43, #44, #45 e #42 e mudar a data da versão.
