# Ficha 8 · Prontidão para release

Estado em 02/12/2026 (a primeira versão desta ficha é de 25/11). Referência: SOMMERVILLE (2018), cap. 25 (gerenciamento de configuração),
em especial o gerenciamento de releases: o que vai no release, como ele é identificado e como se
volta atrás.

| Item | Situação em 02/12/2026 |
|---|---|
| Ambiente de publicação | **Decidido e feito (M11).** AWS EC2 t3.small (2 GB, us-east-2), no plano grátis da AWS, com a imagem Docker e HTTPS pelo Caddy em <https://18-225-94-147.sslip.io>. O plano previa o Hugging Face Spaces, mas Spaces com Docker passou a exigir o plano PRO (US$ 9 por mês). A IA usa cerca de 1 GB de memória, então Render grátis (512 MB) e Vercel não serviam |
| Versão e tag | [Release v1.0](https://github.com/Ronald-Jesus/reciclaai/releases/tag/v1.0) na `main` (PR #67), com notas de versão e o modelo anexado (#29) |
| Configurações e segredos | `PORT` e `FLASK_DEBUG` por variável de ambiente (`164b906`); o debug fica desligado por padrão. Não há segredo hoje: o único previsto era o `DATABASE_URL` do Neon (RNF-09) |
| Banco e dados iniciais | SQLite (`rvm.db`), criado automaticamente por `rvm.py` na primeira execução, com os compartimentos zerados. O #52 (PostgreSQL no Neon) foi cortado na M10, porque o site não precisa de outro banco ([ADR-003](../adr/ADR-003-banco-sqlite.md)). Com o container, o `rvm.db` some quando o container é recriado |
| Pipeline de implantação | O pipeline roda os testes ([testes.yml](../../.github/workflows/testes.yml)). A implantação é manual: no servidor, `git pull`, `docker build` e `docker run` (passo a passo no [README](../../README.md), seção "Publicação na AWS"). Não há deploy automático |
| Log e saúde | `GET /api/status` (`model_ready`, `filtro_ready`); mensagens de inicialização com `print` e `PYTHONUNBUFFERED=1` no container, para aparecerem em `docker logs` |
| Rollback | Proposta: guardar a imagem anterior com uma tag (`reciclaai:v0.9`) e voltar com `docker run` nessa tag; no código, `git checkout` da tag anterior. Ainda não ensaiado |
| Riscos | R4 (PyTorch pesado: imagem grande), R7 (limite ou custo do serviço), R10 (câmera exige HTTPS) e R13 (internet cai na defesa) em [A07](../gestao/A07-riscos.md). Novo: o modelo não está no Git, e o `Dockerfile` precisa dele na pasta para o build |
| Roteiro mínimo | 1. Merge da `develop` na `main` com o pipeline verde. 2. `docker build -t reciclaai .` numa máquina com `model/reciclaai.pth`. 3. `docker run -d -p 7860:7860 reciclaai`. 4. `GET /api/status` com `model_ready: true` e `filtro_ready: true`. 5. Publicar pelo serviço escolhido e abrir o link HTTPS no celular, com a câmera. 6. Criar a tag `v1.0` e o release com o modelo anexado |
| Critério de release disponível (atendido em 02/12/2026) | O link HTTPS abre o site e a lixeira pessoal no celular; uma foto de garrafa PET sai como plástico e uma selfie sai como "não reconhecido"; o release `v1.0` existe no GitHub com notas e modelo |

## Lacuna: a Iteração 1 do caderno pede o sistema implantado

A Ficha 9 do caderno define a Iteração 1 como "sistema implantado e acessível". No projeto, a
publicação (#28) ficou no fim e só aconteceu em 02/12/2026, na AWS (M11). Desde então o site é
testado no link público, inclusive pelo celular com a câmera, e um depósito feito num aparelho
aparece no painel do operador aberto em outro computador.
