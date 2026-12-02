# Avaliação heurística (Nielsen)

Avaliação do site e da Lixeira Pessoal pelas 10 heurísticas de usabilidade de Nielsen (NIELSEN,
1994). Para cada heurística: onde ela aparece, o print e o arquivo do código. No fim estão os
problemas encontrados, com a gravidade na escala de Nielsen (0 a 4).

- **Data:** 02/12/2026.
- **Versão avaliada:** branch `develop`, rodando local em `http://localhost:5000` (Flask servindo o
  build do React), navegador desktop.
- **Avaliadores:** Ronald dos Santos de Jesus e Amanda Reis Mendes.
- **Prints:** pasta [`docs/prints/`](prints/).

Escala de gravidade: 0 não é problema · 1 cosmético · 2 pequeno · 3 grande · 4 catástrofe.

## Resumo

| # | Heurística | Onde aparece | Situação |
|---|---|---|---|
| H1 | Visibilidade do estado do sistema | Análise da foto, conferência na máquina, mapa | Atende |
| H2 | Correspondência com o mundo real | Cores das lixeiras (CONAMA), valores em reais | Atende |
| H3 | Controle e liberdade do usuário | Desfazer, cancelar análise, cancelar depósito | Atende em parte (problema P1) |
| H4 | Consistência e padrões | Mesmos botões, cartões e cores nas duas telas | Atende |
| H5 | Prevenção de erros | Formatos e limite de 5 MB avisados antes; regra dos 70% | Atende em parte (problema P1) |
| H6 | Reconhecer em vez de lembrar | Legenda, fotos de exemplo, rótulos com texto | Atende |
| H7 | Flexibilidade e eficiência | Câmera, arrastar, Ctrl+V, localização, teclado | Atende |
| H8 | Estética e design minimalista | Uma mensagem e uma ação por seção | Atende (problema P3, cosmético) |
| H9 | Ajudar a reconhecer e corrigir erros | "Não reconheci uma embalagem", erros do servidor | Atende |
| H10 | Ajuda e documentação | Dicas para uma boa foto, "Por que a IA decidiu isso?", Dúvidas | Atende |

## H1 · Visibilidade do estado do sistema

O sistema mostra o que está fazendo enquanto faz.

- **Análise da foto:** linha de varredura sobre a foto, "Analisando…", textos que mudam ("Lendo a
  imagem…", "Reconhecendo o material…", "Conferindo a lixeira certa…") e barra de progresso.
- **Conferência na máquina:** "Conferindo na máquina", contador "3 de 3", cada embalagem marcada
  como "Aceito" e o voucher no fim.
- **Mapa:** "Atualizando com o OpenStreetMap…" enquanto busca mercados e "Mais perto: …" quando
  termina.
- As mensagens ficam em regiões `role="status"` ou `aria-live`, e o leitor de tela também as anuncia.

![Análise em andamento](prints/h1-analisando.jpg)
![Conferência na máquina com voucher](prints/h1-deposito.jpg)

**Código:** [`Captura.jsx`](../frontend/src/lixeira/Captura.jsx) (`TEXTOS_ANALISE`, varredura e
barra), [`Deposito.jsx`](../frontend/src/lixeira/Deposito.jsx) (etapas e contador),
[`Mapa.jsx`](../frontend/src/lixeira/Mapa.jsx) (status da busca).

## H2 · Correspondência entre o sistema e o mundo real

A linguagem e as cores são as do dia a dia de quem separa lixo no Brasil.

- O resultado diz "Plástico · lixeira vermelha", nas cores da Resolução CONAMA nº 275/2001.
- Os valores aparecem em reais, como no caixa: "Vale R$ 0,10".
- O crédito vem como "voucher" com código, para mostrar no caixa, como um cupom de desconto.
- Não aparecem termos técnicos da IA ("classe", "softmax"). A confiança aparece como porcentagem.

![Resultado: plástico, lixeira vermelha, vale R$ 0,10](prints/h2-resultado.jpg)

**Código:** [`app.py`](../app.py) (`MATERIALS`, com rótulo, lixeira, cor e dica de cada
material), [`Resultado.jsx`](../frontend/src/lixeira/Resultado.jsx) (`TagMaterial`).

## H3 · Controle e liberdade do usuário

O usuário tem saída para o que fez sem querer.

- Remover um item da sacola mostra "Item removido: Plástico" com o botão **Desfazer**.
- **Cancelar análise** interrompe a análise da foto.
- **Trocar foto** e **Remover foto** antes de analisar.
- **Cancelar** durante a conferência na máquina devolve as embalagens: o servidor desfaz a sessão
  (`POST /api/session/<id>/cancel`).
- A legenda é um `<dialog>` que fecha com o botão "Fechar" ou com Esc.

![Desfazer depois de remover um item](prints/h3-desfazer.jpg)

**Código:** [`Sacola.jsx`](../frontend/src/lixeira/Sacola.jsx) e
[`sacola.js`](../frontend/src/lixeira/sacola.js) (ação `desfazer`),
[`Captura.jsx`](../frontend/src/lixeira/Captura.jsx), [`Deposito.jsx`](../frontend/src/lixeira/Deposito.jsx),
[`rvm.py`](../rvm.py) (`cancel_session`).

**Falha:** "Esvaziar sacola" apaga tudo sem confirmação e sem "Desfazer" (problema P1).

## H4 · Consistência e padrões

As duas telas usam os mesmos componentes e tokens: cartões com borda preta grossa e sombra dura,
botões em pílula, o verde-limão para a ação principal e as mesmas cores de material na sacola, na
legenda, no resultado e na máquina.

- O botão principal de cada etapa é sempre o preenchido em verde-limão ("Analisar foto",
  "Adicionar à sacola", "Cheguei na máquina").
- A cor de cada material é a mesma em todas as telas, porque vem de um lugar só (`MATERIAIS`).

![Topo do site, com os mesmos cartões e botões da Lixeira Pessoal](prints/h4-topo.jpg)

**Código:** [`tokens.css`](../frontend/src/estilo/tokens.css),
[`componentes.css`](../frontend/src/estilo/componentes.css),
[`Botao.jsx`](../frontend/src/componentes/Botao.jsx),
[`materiais.js`](../frontend/src/dados/materiais.js).

## H5 · Prevenção de erros

- Antes do envio, a tela avisa "Fotos em JPG, PNG ou WEBP, até 5 MB". O arquivo é conferido no
  navegador antes de subir, e o servidor confere de novo (413 acima de 5 MB).
- "Analisar foto" fica desabilitado até existir uma foto.
- "Cheguei na máquina" só aparece com a sacola cheia ("Adicione ao menos uma embalagem para usar
  a máquina").
- A máquina só aceita um item com 70% de confiança ou mais e só paga por PET, lata e vidro. Assim um
  erro da IA não vira crédito.
- Avisos que evitam expectativa errada: "É só uma estimativa. O crédito só existe quando você
  deposita as embalagens na máquina" e "Os mercados aparecem só para demonstração; não são
  parceiros".

![Envio com formatos e limite avisados](prints/h5-envio.jpg)

**Código:** [`validarArquivo.js`](../frontend/src/lixeira/validarArquivo.js) (`LIMITE_BYTES`),
[`app.py`](../app.py) (`MAX_UPLOAD_BYTES`), [`rvm.py`](../rvm.py) (`MIN_CONFIDENCE`,
`nao_reconhecido`).

## H6 · Reconhecer em vez de lembrar

- A **Legenda** mostra todas as cores de lixeira e o que a máquina aceita, sem o usuário decorar.
- O nome aparece escrito junto da cor, em todo lugar ("Plástico", "Lixeira vermelha"). A cor nunca
  é a única informação.
- **Fotos de exemplo** (Garrafa, Casca, Foto tremida) mostram o uso sem o usuário precisar de uma
  foto.
- Ícones sempre têm texto ao lado.

![Legenda das cores das lixeiras](prints/h6-legenda.jpg)

**Código:** [`Legenda.jsx`](../frontend/src/lixeira/Legenda.jsx),
[`Captura.jsx`](../frontend/src/lixeira/Captura.jsx) (fotos de exemplo).

## H7 · Flexibilidade e eficiência de uso

- Quatro formas de mandar a foto: câmera, escolher arquivo, arrastar ou colar com Ctrl + V em
  qualquer lugar da página.
- **Usar minha localização** troca o ponto de partida do mapa. A lista de mercados também funciona
  sem o mapa.
- "Adicionar mais um" e os botões + e − somam unidades iguais sem fotografar de novo.
- O site respeita a preferência do sistema por menos movimento: as animações param e a máquina
  aparece montada.
- As abas de "Onde a máquina se paga" respondem às setas, Home e End.

![Mapa com localização e lista de mercados](prints/h7-mapa.jpg)

**Código:** [`Captura.jsx`](../frontend/src/lixeira/Captura.jsx) (colar, arrastar e câmera),
[`Mapa.jsx`](../frontend/src/lixeira/Mapa.jsx) e [`mercados.js`](../frontend/src/lixeira/mercados.js),
[`useMenosAnimacao.js`](../frontend/src/hooks/useMenosAnimacao.js),
[`ParaQuem.jsx`](../frontend/src/secoes/ParaQuem.jsx).

## H8 · Estética e design minimalista

Cada seção tem uma mensagem e uma ação principal. O topo do site tem a frase, um parágrafo curto e
um botão. Detalhes ficam escondidos até serem pedidos: "Dicas para uma boa foto" e "Por que a IA
decidiu isso?" abrem e fecham.

Print: o mesmo de H4 ([topo do site](prints/h4-topo.jpg)).

**Código:** [`PaginaInicial.jsx`](../frontend/src/paginas/PaginaInicial.jsx),
[`DicasDeFoto.jsx`](../frontend/src/lixeira/DicasDeFoto.jsx),
[`Resultado.jsx`](../frontend/src/lixeira/Resultado.jsx).

**Falha cosmética:** o título do resultado repete o que a etiqueta logo abaixo já diz (problema P3).

## H9 · Ajudar a reconhecer, diagnosticar e corrigir erros

As mensagens dizem o que houve, em português, e o que fazer:

- Foto ruim: "Não reconheci uma embalagem nesta foto. A IA ficou com 62,6% de certeza. Abaixo de
  70% o item é devolvido. Reposicione a embalagem e tente de novo." Logo abaixo aparecem as dicas e
  o botão "Tentar outra foto".
- Arquivo inválido: "Não consegui ler o arquivo como imagem. Envie JPG, PNG ou WEBP (fotos HEIC do
  iPhone não são suportadas: converta para JPG)."
- Arquivo grande: "A imagem passa de 5 MB. Reduza o tamanho da foto (ou envie em JPG) e tente de
  novo."
- Se a busca de mercados falhar, o mapa usa a lista salva, sem erro na tela.

![Foto não reconhecida, com motivo e solução](prints/h9-nao-reconhecido.jpg)

**Código:** [`Resultado.jsx`](../frontend/src/lixeira/Resultado.jsx),
[`app.py`](../app.py) (`BadImage`, erro 413), [`mercados.js`](../frontend/src/lixeira/mercados.js)
(Overpass, depois Photon, depois a lista salva).

## H10 · Ajuda e documentação

- **Dicas para uma boa foto:** quatro dicas curtas, que abrem sozinhas quando a foto não é
  reconhecida (print de H9).
- **Por que a IA decidiu isso?** mostra as 3 classes mais prováveis com a porcentagem.
- **Dúvidas frequentes** na página inicial: seis perguntas de quem compra a máquina.
- A dica de descarte de cada material aparece no resultado ("Esvazie e enxágue a garrafa").

**Código:** [`DicasDeFoto.jsx`](../frontend/src/lixeira/DicasDeFoto.jsx),
[`Resultado.jsx`](../frontend/src/lixeira/Resultado.jsx),
[`Duvidas.jsx`](../frontend/src/secoes/Duvidas.jsx).

## Problemas encontrados

| ID | Heurística | Problema | Gravidade | Proposta |
|---|---|---|---|---|
| P1 | H3, H5 | "Esvaziar sacola" apaga todos os itens de uma vez, sem confirmação e sem "Desfazer". O "Desfazer" só existe para um item | 2 (pequeno) | Reaproveitar o snackbar de "Desfazer" para a sacola inteira |
| P2 | H3 | A sacola some se a página recarregar. A miniatura usa uma URL `blob:` que morre com a página (comentário `shortcut:` em `LixeiraPessoal.jsx`) | 2 (pequeno) | Guardar itens e miniaturas no IndexedDB |
| P3 | H8 | O título do resultado ("Plástico · lixeira vermelha · 99%") repete a etiqueta logo abaixo e a barra de confiança | 1 (cosmético) | Deixar no título só o material e a confiança |

Fora das heurísticas, a revisão também registrou: o painel `/admin` abre sem senha. Os dados são
de demonstração, mas qualquer pessoa com o link pode esvaziar compartimentos e resgatar vouchers.
Isso entra como risco de segurança, não de usabilidade.

## Referência

NIELSEN, J. Enhancing the explanatory power of usability heuristics. In: *Proceedings of the
SIGCHI Conference on Human Factors in Computing Systems (CHI '94)*. ACM, 1994. p. 152-158.
