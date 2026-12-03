# Ficha 4 · Clínica de sustentação

Estado em 25/11/2026. Referência: SOMMERVILLE (2018), cap. 9 (evolução e manutenção de software)
e cap. 25 (gerenciamento de configuração: versões, construção do sistema, mudanças e releases).

| Item | Situação | Evidência |
|---|---|---|
| Clonar e executar sem apoio oral | Parcial | O [README](../../README.md) tem passo a passo, versões fixas e solução de problemas, e agora uma seção "Rodar com Docker". Mas o modelo `model/reciclaai.pth` não está no Git: quem clona precisa baixar os datasets do Kaggle e treinar antes de ver a IA. Ninguém de fora testou a retomada (#30) |
| Arquitetura e decisões documentadas | Atende | [Arquitetura](../arquitetura/arquitetura.md), [modelo de dados](../arquitetura/modelo-de-dados.md), [UML](../arquitetura/uml.md), [ADR-001](../adr/ADR-001-react-servido-pelo-flask.md), [ADR-002](../adr/ADR-002-ia-em-duas-etapas.md) e [ADR-003](../adr/ADR-003-banco-sqlite.md) (banco só SQLite) |
| Suíte verde | Atende | `venv/Scripts/python -m pytest -q`: 105 testes passando em 25/11/2026; Vitest no job `frontend` |
| Pipeline a cada push | Atende | [testes.yml](../../.github/workflows/testes.yml) roda em push na `develop` e na `main` e em todo PR, com `--cov-fail-under=70`; execuções recentes verdes no GitHub Actions |
| Configuração separada do código | Parcial | Desde `164b906`, `PORT` e `FLASK_DEBUG` vêm de variáveis de ambiente. O resto está no código: caminho do banco (`rvm.DB_PATH`), caminho do modelo, valores e limiar de 70% no topo de `rvm.py`, limiar do filtro em `filtro.py`. Não há `.env.example` |
| Release identificável | Não atende | Nenhuma tag no repositório (`git tag` vazio); release v1.0 em aberto (#29) |
| Log e verificação de saúde | Parcial | `GET /api/status` diz se o modelo e o filtro estão prontos (`model_ready`, `filtro_ready`) e serve de verificação de saúde. O log é feito com `print` na inicialização (modelo carregado, aviso sem modelo, aviso sem filtro); não há log por requisição |
| Plano de manutenção e handover | Não atende | O roteiro de retomada (#30) não existe. O [README](../../README.md), os ADRs e a [jornada](../jornada.md) ajudam, mas não dizem o que fazer para manter o sistema |

## Síntese

**Risco mais crítico.** O modelo treinado só existe no PC do autor. O `Dockerfile` copia
`model/reciclaai.pth`, que não está no Git. Se esse arquivo se perder, não há build, nem
publicação, nem demonstração da IA, e treinar de novo exige baixar os datasets e uma GPU.

**Menor ação.** Anexar `reciclaai.pth` ao release do GitHub (#29) e escrever no README, numa linha,
de onde baixá-lo. Não é preciso mudar código.

**Como provar.** Clonar o repositório numa pasta limpa, baixar o modelo pelo link do release,
rodar `pytest` e subir o servidor; `GET /api/status` deve responder `model_ready: true`. O teste
de retomada deve ser feito pela integrante que não escreveu o README (Amanda) e anotado no #30.
