# Roteiro de retomada

> Issue #30 · Versão de 02/12/2026. Para quem vai assumir o ReciclaAI sem ajuda dos autores.
> Comandos conferidos no [README](../README.md), que traz os detalhes e a solução de problemas.

## 1. O que é o sistema

Um servidor Flask (`app.py`) que serve:

- o site em React (`/`) e a lixeira pessoal (`/lixeira`), compilados em `frontend/dist/`;
- a IA em 2 etapas: filtro CLIP (`filtro.py`) e classificador ResNet18 (`model/reciclaai.pth`);
- a simulação da máquina (`/maquina`) e o painel do operador (`/admin`), com as regras em
  `rvm.py` e os dados em SQLite (`rvm.db`).

Visão do produto em [visao-do-produto.md](visao-do-produto.md); arquitetura em
[arquitetura.md](arquitetura/arquitetura.md).

## 2. Clonar e preparar o ambiente

Pré-requisitos: Python 3.12, Node.js 24 e Git.

```bash
git clone https://github.com/Ronald-Jesus/reciclaai.git
cd reciclaai
git checkout develop
python -m venv venv
venv\Scripts\activate            # Windows (PowerShell)
# source venv/bin/activate       # Linux e macOS
pip install torch==2.14.1 torchvision==0.29.1 --index-url https://download.pytorch.org/whl/cpu
pip install -r requirements.txt
```

Com GPU NVIDIA, troque o índice por `https://download.pytorch.org/whl/cu130` (README, passo 3).

## 3. Baixar o modelo da pré-release

O modelo (43 MB) não está no Git. Ele está na pré-release
[`modelo-v1`](https://github.com/Ronald-Jesus/reciclaai/releases/tag/modelo-v1).

```bash
mkdir model
curl -L -o model/reciclaai.pth https://github.com/Ronald-Jesus/reciclaai/releases/download/modelo-v1/reciclaai.pth
```

Confira o SHA-256: `c5f57cf9e5587af4ad6bfce21af77a6789095818e13cdf2c505c96d32b756c59`
(`certutil -hashfile model\reciclaai.pth SHA256` no Windows, `sha256sum model/reciclaai.pth` no
Linux e macOS).

Para treinar do zero, siga os passos 4 e 5 do README (dataset do Kaggle e `treino.py`).

## 4. Rodar os testes

```bash
venv/Scripts/python -m pytest -q                              # 119 testes em 02/12/2026
venv/Scripts/python -m pytest --cov=rvm --cov=app --cov-report=term   # 97% em 02/12/2026
cd frontend && npm ci && npm test -- --run                    # Vitest
```

Os testes do Python usam um banco SQLite temporário e um modelo falso: não precisam do
`model/reciclaai.pth`. O mesmo conjunto roda no GitHub Actions a cada push e pull request
([testes.yml](../.github/workflows/testes.yml)).

## 5. Rodar localmente

```bash
cd frontend
npm ci
npm run build
cd ..
python app.py
```

- <http://localhost:5000>: site; <http://localhost:5000/lixeira>: lixeira pessoal.
- <http://localhost:5000/maquina>: máquina; <http://localhost:5000/admin>: painel do operador.
- Na primeira execução, o filtro CLIP baixa cerca de 600 MB de pesos para o cache do Hugging Face.
  Se o filtro não carregar, o servidor segue só com o classificador (`_filtro = None` em `app.py`).
- A câmera só funciona em `localhost` ou em HTTPS. De outro aparelho na rede, use "Enviar foto".

## 6. Rodar com Docker

O modelo precisa estar em `model/reciclaai.pth` antes do build (seção 3).

```bash
docker build -t reciclaai .
docker run -d --name reciclaai -p 7860:7860 reciclaai
```

Abra <http://localhost:7860>. Para parar e remover só este container: `docker rm -f reciclaai`.
A imagem já traz o site compilado e os pesos do CLIP. O modo debug do Flask só liga com
`FLASK_DEBUG=1`.

## 7. Mapa das pastas

| Caminho | O que tem |
|---|---|
| `app.py` | Servidor Flask: rotas do site, `/predict`, `/api/...`, `/maquina` e `/admin` |
| `rvm.py` | Regras da máquina: aceite, valores, compartimentos, sessão e voucher (SQLite) |
| `filtro.py` | Etapa 1 da IA: filtro CLIP "é resíduo?" |
| `treino.py`, `split_dataset.py` | Treino da ResNet18 e divisão do dataset |
| `scripts/` | `preparar_dataset.py` (monta as 8 classes), `teste_externo.py` (teste com fotos reais), `github_setup.sh` (quadro e issues) |
| `templates/` | Telas Jinja da máquina (`maquina.html`) e do painel (`admin.html`) |
| `frontend/src/paginas/` | Página inicial e lixeira pessoal |
| `frontend/src/secoes/` | Seções da página inicial (problema, contraste, montagem, simulador, para quem, painel, dúvidas, fechamento) |
| `frontend/src/lixeira/` | Captura da foto, resultado, sacola, mapa e depósito |
| `frontend/src/maquina/` | Desenho da máquina em 9 peças (SVG) e player de quadros |
| `frontend/src/componentes/`, `hooks/`, `dados/`, `estilo/`, `animacao/` | Topo, rodapé, rolagem suave, dados de materiais e fotos, estilos |
| `tests/` | Testes pytest (`test_api.py`, `test_rvm.py`, `test_rotas.py`, `test_filtro.py`, `test_dataset.py`, `test_treino.py`, `test_teste_externo.py`) |
| `Dockerfile` | Imagem com o site e a IA, porta 7860 |
| `.github/workflows/` | Pipeline de testes |
| `docs/gestao/` | Artefatos A01 a A12, Kit em planilha e [fluxo de branches](gestao/fluxo-git.md) |
| `docs/requisitos/` | Requisitos, histórias e [matriz de rastreabilidade](requisitos/matriz-de-rastreabilidade.md) |
| `docs/qualidade/` | [Casos de teste](qualidade/casos-de-teste.md) e [defeitos encontrados](qualidade/defeitos-encontrados.md) |
| `docs/arquitetura/` | Arquitetura, modelo de dados e UML |
| `docs/modelo/` | [Resultados do treino](modelo/resultados.md) e teste com fotos reais |
| `docs/processo/` | BPMN atual e com a máquina |
| `docs/prototipo/` | Protótipo de interface (referência de toda tela) |
| `docs/adr/` | Decisões de arquitetura |

Ficam fora do Git: `venv/`, `model/`, `dataset/`, `dataset_raw/`, `frontend/node_modules/`,
`frontend/dist/` e `rvm.db`.

## 8. Decisões registradas (ADRs)

| ADR | Decisão |
|---|---|
| [ADR-001](adr/ADR-001-react-servido-pelo-flask.md) | React (Vite) compilado e servido pelo próprio Flask: um servidor, um endereço, sem CORS |
| [ADR-002](adr/ADR-002-ia-em-duas-etapas.md) | IA em 2 etapas: filtro CLIP antes do classificador v1, porque retreinar (v2 e v3) ensinou atalhos |
| [ADR-003](adr/ADR-003-banco-sqlite.md) | Banco só SQLite: o PostgreSQL no Neon (#52) foi cortado na M10 |

## 9. Como trabalhar no repositório

Tudo na `develop`; ao fim de cada issue, PR `develop` → `main` com `Closes #N`, merge só com o CI
verde. Detalhes e exemplos em [fluxo-git.md](gestao/fluxo-git.md).

## 10. Pendências conhecidas (05/12/2026)

| Pendência | Issue | Situação |
|---|---|---|
| Publicar o site em HTTPS | #28 | Feito (M11): https://18-225-94-147.sslip.io na AWS EC2. Como atualizar: README, seção "Publicação na AWS" |
| Release v1.0 do sistema | #29 | Feito: [v1.0](https://github.com/Ronald-Jesus/reciclaai/releases/tag/v1.0), com o modelo anexado |
| Banco PostgreSQL (Neon) com SQLite local | #52 | Cortado na M10 ([ADR-003](adr/ADR-003-banco-sqlite.md)). O sistema usa só SQLite |
| Heurísticas de Nielsen | #46 | Feito: [heuristicas-nielsen.md](heuristicas-nielsen.md) |
| Linha do tempo da jornada e fichas do caderno | #8, #27 | Feito: [jornada.md](jornada.md) e [caderno](caderno/README.md) |
| Registro de defeitos | #25 | Feito: defeitos #61 a #65 |
| Indicadores, burndown e retomada | #26, #30, #31 | Feito; a semana S4 do [A09](gestao/A09-status-EVM.md) fecha em 07/12 |
| Slides, estudo e ensaio | #32, #33, #34 | Slides prontos; estudo e ensaio até 06/12; defesa em 07/12/2026 |
| Teste de retomada | #30 | Feito em 05/12/2026 por Ronald, num notebook limpo ([Ficha 4](caderno/ficha-04-sustentacao.md)). Ainda não foi executado por alguém de fora |
| Limites da IA | — | 12 de 16 fotos reais certas com as 2 etapas; comida pode sair como papelão e sacos como papel ([resultados.md](modelo/resultados.md)) |
