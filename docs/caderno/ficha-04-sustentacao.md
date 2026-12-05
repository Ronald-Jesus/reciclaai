# Ficha 4 · Clínica de sustentação

Estado em 05/12/2026 (primeira versão em 25/11/2026). Referência: SOMMERVILLE (2018), cap. 9
(evolução e manutenção de software) e cap. 25 (gerenciamento de configuração: versões, construção
do sistema, mudanças e releases).

| Item | Situação | Evidência |
|---|---|---|
| Clonar e executar sem apoio oral | Atende, com ressalva | O [README](../../README.md) tem passo a passo, versões fixas, "Rodar com Docker" e o link para baixar o modelo da release, sem precisar treinar. Em 05/12/2026 o sistema foi retomado num notebook limpo seguindo o README (teste de retomada abaixo). Ressalva: quem fez o teste foi o autor, não uma pessoa de fora |
| Arquitetura e decisões documentadas | Atende | [Arquitetura](../arquitetura/arquitetura.md), [modelo de dados](../arquitetura/modelo-de-dados.md), [UML](../arquitetura/uml.md), [ADR-001](../adr/ADR-001-react-servido-pelo-flask.md), [ADR-002](../adr/ADR-002-ia-em-duas-etapas.md) e [ADR-003](../adr/ADR-003-banco-sqlite.md) (banco só SQLite) |
| Suíte verde | Atende | 121 testes pytest e 177 Vitest passando; os dois rodam no pipeline |
| Pipeline a cada push | Atende | [testes.yml](../../.github/workflows/testes.yml) roda em push na `develop` e na `main` e em todo PR, com `--cov-fail-under=70`; execuções verdes no GitHub Actions |
| Configuração separada do código | Parcial | `PORT` e `FLASK_DEBUG` vêm de variáveis de ambiente (`164b906`). O resto está no código: caminho do banco (`rvm.DB_PATH`), caminho do modelo, valores e limiar de 70% no topo de `rvm.py`, limiar do filtro em `filtro.py`. Não há `.env.example` |
| Release identificável | Atende | Tag e [release v1.0](https://github.com/Ronald-Jesus/reciclaai/releases/tag/v1.0) de 02/12/2026, com notas de versão, link do site e o modelo anexado |
| Log e verificação de saúde | Parcial | `GET /api/status` diz se o modelo e o filtro estão prontos (`model_ready`, `filtro_ready`) e serve de verificação de saúde. O log é feito com `print` na inicialização; não há log por requisição |
| Plano de manutenção e handover | Atende | [Roteiro de retomada](../retomada.md) (02/12/2026) e, no README, a seção "Publicação na AWS", que diz como atualizar o site publicado |

## Teste de retomada (#30)

| Pergunta | Resposta |
|---|---|
| Quem devia fazer | Amanda, que não escreveu o README ([Ficha 9](ficha-09-acordo.md)) |
| O que aconteceu | Amanda não tem computador próprio. Ela tentou no computador do CEUB, que bloqueia a instalação de programas, e não conseguiu montar o ambiente |
| Quem fez | Ronald, num notebook dele, diferente do PC de mesa em que o projeto foi feito |
| Como | Clonou o repositório do GitHub, baixou o modelo pelo link do README e subiu o sistema seguindo o README |
| Resultado | Funcionou: o site abriu e a IA analisou fotos no notebook |
| Data | 05/12/2026 |

**O que isso prova e o que não prova.** Prova que o README basta para montar o sistema numa máquina
limpa, sem o PC de mesa do autor. Não prova que alguém de fora consegue sem ajuda, porque o autor
conhece o projeto. A tentativa no CEUB mostrou outro limite: em máquina sem permissão de
instalação, o caminho é usar o site publicado ou o Docker num computador próprio.

## Síntese

**Risco mais crítico (25/11).** O modelo treinado só existia no PC do autor. **Resolvido** em
02/12/2026: o modelo está anexado à release do GitHub e o README diz de onde baixá-lo.

**Risco que sobra.** A retomada não foi feita por uma pessoa de fora do projeto. A lição está em
[A12](../gestao/A12-licoes.md): testar a retomada cedo, numa máquina em que se possa instalar.

**Como provar na defesa.** Abrir o site publicado (https://18-225-94-147.sslip.io) e, se pedirem, o
notebook com o projeto clonado e rodando.
