# Arquitetura do ReciclaAI

Documento da issue #12. Descreve a arquitetura **alvo** definida em `docs/visao-do-produto.md` (seções 5, 7, 8 e 8.1) e `docs/plano-de-construcao.md` (Partes 2, 7 e 12). Cada elemento indica se **já existe** no código ou **está planejado** (com a issue que o constrói).

Legenda: **[existe]** já está no repositório · **[#N]** será construído pela issue N.

## 1. Contexto (nível 1)

```mermaid
flowchart TB
    pessoa["Pessoa que devolve<br/>(usa o app e a máquina)"]
    operador["Operador do local<br/>(esvazia compartimentos, vê estatísticas)"]
    caixa["Caixa do local<br/>(resgata voucher)"]
    visitante["Professor / visitante<br/>(abre o site)"]

    subgraph reciclaai_sys["Sistema ReciclaAI"]
        sistema["ReciclaAI<br/>site B2B + app Lixeira Pessoal<br/>+ máquina simulada + painel"]
    end

    hf["Hugging Face Spaces<br/>hospedagem HTTPS (Docker) [#28]"]
    osm["Serviços OpenStreetMap<br/>OpenFreeMap (tiles)<br/>Overpass / Photon (mercados) [#45]"]
    gh["GitHub<br/>repositório, Actions, Pages (protótipo)"]

    pessoa -->|"foto, sacola, depósito"| sistema
    visitante -->|"navega no site"| sistema
    operador -->|"painel /admin"| sistema
    caixa -->|"informa código do voucher"| sistema
    sistema -->|"executa em"| hf
    sistema -->|"mapa e mercados próximos (do navegador)"| osm
    gh -->|"deploy automático a cada merge na main"| hf
```

## 2. Contêineres (nível 2)

```mermaid
flowchart LR
    usuario["Navegador<br/>(celular ou computador)"]

    subgraph hfspace["Hugging Face Space (contêiner Docker)"]
        direction TB
        subgraph flaskapp["Aplicação Flask (monolito modular)"]
            direction TB
            appPy["app.py<br/>rotas, validação, erros JSON [existe]"]
            loader["Carregador do modelo<br/>load_model + pré-processamento [existe]"]
            filtroPy["filtro.py<br/>etapa 1: CLIP zero-shot 'é resíduo?' [existe]"]
            rvmPy["rvm.py<br/>regras da máquina, voucher, estatísticas [existe]"]
        end
        pth[("model/reciclaai.pth<br/>ResNet18 de 8 classes, treinada (fora do Git) [existe: #15 #16]")]
        dist["frontend/dist<br/>build estático do React [existe: esqueleto da #38]"]
        tmpl["templates/maquina.html e admin.html<br/>telas atuais [existe]"]
    end

    spa["React SPA (Vite)<br/>App, PaginaInicial e LixeiraPessoal [existe, conteúdo provisório]<br/>Captura, Resultado, Sacola, Mapa [#43 #44 #45]"]
    db[("Banco de dados<br/>SQLite rvm.db (local/testes) [existe]<br/>servidor também (ADR-003)")]
    osm["OpenFreeMap / Overpass / Photon [#45]"]

    subgraph cicd["CI/CD no GitHub"]
        actions["GitHub Actions<br/>testes + build do front [existe, #38] + deploy [#28]"]
    end

    usuario -->|"HTTPS GET /, /lixeira"| appPy
    appPy -->|"serve_react: index.html e /assets"| dist
    dist -.->|"executa no navegador"| spa
    spa -->|"POST /predict (multipart)<br/>GET /api/status [existe: #20]"| appPy
    spa -->|"/api/session/... (depósito simulado)"| appPy
    usuario -->|"GET /maquina, /admin"| tmpl
    appPy --> loader
    loader -->|"lê pesos"| pth
    appPy --> filtroPy
    appPy --> rvmPy
    rvmPy -->|"SQL via camada de conexão"| db
    spa -->|"tiles e consultas de mercados"| osm
    actions -->|"build + push para o Space"| hfspace
```

### Fluxo da classificação (IA em duas etapas)

```mermaid
flowchart TB
    foto["Foto enviada<br/>(/predict ou /api/session/id/insert)"] --> clip["Etapa 1: filtro CLIP (filtro.py)<br/>p_residuo = soma das frases de resíduo"]
    clip -->|"p_residuo < 0,5"| nr["Não reconhecido<br/>prediction = nao_residuo, confiança (1 - p) x 100<br/>máquina recusa"]
    clip -->|"p_residuo >= 0,5"| v1["Etapa 2: ResNet18 v1<br/>tira nao_residuo e renormaliza entre os materiais"]
    v1 -->|"confiança < 70%"| nr2["Não reconhecido (rvm.nao_reconhecido)"]
    v1 -->|"confiança >= 70%"| decide["rvm.decide: aceita ou devolve com motivo"]
```

A regra das duas etapas fica em `filtro.combinar`, usada pelo `app.py` e pelo `scripts/teste_externo.py --filtro`. Sem `open_clip` ou sem os pesos, o servidor sobe sem a etapa 1 e classifica só com o v1, como antes. Decisão e números em [ADR-002](../adr/ADR-002-ia-em-duas-etapas.md).

### Elementos e estado

| Elemento | Estado | Observação |
|---|---|---|
| `app.py` (rotas `/` e `/lixeira` via `serve_react()`, `/assets/<nome>`, `/maquina`, `/admin`, `/predict`, `/api/session*`, `/api/admin*`, `/api/vouchers/<code>/redeem`) | existe | Serve o build do React (`frontend/dist`) em `/` e `/lixeira` (503 com aviso se não compilado); a simulação da máquina está em `/maquina` (`templates/maquina.html`) (#38 concluída) |
| `filtro.py` (CLIP ViT-B-32, `laion2b_s34b_b79k`, limiar 0,5) | existe (ADR-002) | Pesos de ~600 MB baixados na primeira execução; `/api/status` informa `filtro_ready` |
| `rvm.py` (decide, sessões, voucher, lixeiras, estatísticas) | existe | Só SQLite ([ADR-003](../adr/ADR-003-banco-sqlite.md)) |
| Modelo ResNet18 (`treino.py`, `scripts/preparar_dataset.py`, `model/reciclaai.pth`) | existe (8 classes, incluindo `organic` e `nao_residuo`); treinado em 08/11/2026, com 93,51% de acurácia no teste ([resultados](../modelo/resultados.md)); o `.pth` fica fora do Git | Issues #15 e #16 fechadas |
| `POST /predict` com `machine`, `low_confidence`, `nao_reconhecido`; `GET /api/status`; erros 400, 413, 503 | existe (#20, commit `b24ece7`; a issue segue aberta até o pull request) | A falta do modelo devolve 503 com mensagem em JSON; uploads acima de 5 MB devolvem 413 |
| React SPA (Vite): `App`, `PaginaInicial`, `LixeiraPessoal` | existe (esqueleto, #38) | Conteúdo provisório; compilado para `frontend/dist/` e servido pelo Flask |
| Componentes `Captura`, `Resultado`, `Sacola`, `Mapa` e seções do site | planejado (#43, #44, #45 e demais) | |
| Mapa (MapLibre GL, OpenFreeMap) e busca real de mercados (Overpass/Photon), com lista salva de Brasília como reserva | implementado (#45) | Chamado pelo navegador; se a busca falhar, usa a lista local |
| PostgreSQL no Neon | cortado (M10, [ADR-003](../adr/ADR-003-banco-sqlite.md)) | O banco é só o SQLite `rvm.db` |
| Publicação com HTTPS | existe (M11): https://18-225-94-147.sslip.io | AWS EC2 t3.small com a imagem Docker; Caddy faz o HTTPS |

## 3. Implantação

```mermaid
flowchart LR
    dev["Desenvolvedor<br/>(git push)"] --> dvl["Branch develop"]
    dvl -->|"Pull Request por issue"| main["Branch main"]
    main -->|"dispara"| act["GitHub Actions<br/>1. pytest (SQLite)<br/>2. npm ci, vitest, npm run build<br/>3. deploy"]
    act -->|"push do código"| space

    subgraph hf["Hugging Face Space (Docker, HTTPS)"]
        space["Imagem Docker<br/>Flask + PyTorch + frontend/dist"]
        sqlite[("SQLite rvm.db<br/>dentro do contêiner")]
        space --- sqlite
    end

    celular["Celular da turma<br/>(câmera exige HTTPS)"] -->|"HTTPS"| space
    main -.->|"docs/prototipo"| pages["GitHub Pages<br/>protótipo estático"]
    local["Notebook (plano B)<br/>flask run + SQLite rvm.db"] -.-> space
```

Observações:
- Testes, desenvolvimento local e o servidor usam SQLite (`rvm.db`). O Neon (#52) foi cortado na M10 ([ADR-003](../adr/ADR-003-banco-sqlite.md)). O diagrama mostra o plano da M02 para o Hugging Face; a publicação real (M11) usa a mesma imagem numa máquina AWS EC2, com o Caddy na frente fazendo o HTTPS.
- O arquivo do modelo não vai para o Git; o plano de deploy (#28) deve definir como ele chega ao Space (por exemplo, arquivo grande no repositório do Space ou download no build). **Ponto em aberto.**
- O GitHub Pages hospeda somente o protótipo estático de `docs/prototipo`; não tem backend.

## 4. Estilo arquitetural e justificativa

| Escolha | Justificativa |
|---|---|
| **Monolito modular** (um processo Flask, módulos `app.py`, `rvm.py`, carregador do modelo) | Um endereço e um deploy; menos peças para falhar na defesa. A IA fica em Python, onde foi treinada. Os módulos têm fronteiras claras (rotas, regras, modelo) e podem ser separados depois |
| **Cliente-servidor** | O navegador cuida de apresentação, câmera, sacola e mapa; o servidor cuida de IA, regras e dados |
| **REST/JSON** | Contrato simples e testável (`/predict`, `/api/session/...`); erros sempre em JSON `{error: ...}` |
| **SPA React servida pelo Flask** | Habilita React Bits e GSAP; o Vite gera arquivos estáticos simples. Evita CORS e dois deploys (ver ADR-001) |
| **Banco SQLite** | Um arquivo, sem servidor de banco, conta externa nem segredo; basta para a demonstração (ver [ADR-003](../adr/ADR-003-banco-sqlite.md)) |

## 5. Atributos de qualidade

| Atributo | Como a arquitetura atende |
|---|---|
| Usabilidade | Resposta do `/predict` com motivo e dica; erros em linguagem clara; SPA com animação de análise e botão cancelar; HTTPS para a câmera funcionar no celular |
| Manutenibilidade | Regras de negócio isoladas em `rvm.py` (constantes `ACCEPTED`, `REJECT_REASONS`, `MIN_CONFIDENCE`); rotas finas em `app.py`; componentes React pequenos por responsabilidade |
| Testabilidade | `decide()` é função pura; o modelo é substituível por função falsa nos testes (`tests/test_api.py`, #20); SQLite em testes; Vitest no front; CI roda tudo a cada PR |
| Portabilidade | Docker no Hugging Face, `flask run` no notebook; o SQLite vem junto, sem configurar banco |
| Privacidade | A foto é lida na requisição, classificada e descartada: nunca é gravada em disco nem no banco. As miniaturas da sacola ficam só na memória do navegador. O banco guarda apenas material, confiança, valor e horários, sem dados pessoais |
| Desempenho | ResNet18 leve e CLIP ViT-B-32, carregados uma vez na inicialização; o filtro soma cerca de 0,3 s por foto na CPU, o que atende a demonstração |
| Confiabilidade | Abaixo de 70% de confiança o item é recusado; o filtro CLIP (etapa 1) recusa selfies e ambientes antes do classificador; mapa cai na lista salva se a busca falhar |

## 6. Decisões arquiteturais (ADR)

- [ADR-001: React servido pelo Flask](../adr/ADR-001-react-servido-pelo-flask.md) (issue #38)
- [ADR-002: IA em duas etapas, filtro CLIP antes do classificador](../adr/ADR-002-ia-em-duas-etapas.md)
- [ADR-003: banco só SQLite, sem o PostgreSQL no Neon](../adr/ADR-003-banco-sqlite.md) (M10, issue #52 cortada)

Ver também: [modelo de dados](modelo-de-dados.md) · [diagramas UML](uml.md) · [índice](README.md).
