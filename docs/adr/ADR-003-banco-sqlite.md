# ADR-003 · Banco de dados: só SQLite, sem o PostgreSQL no Neon

- **Status:** aceita
- **Data:** 2026-12-02
- **Mudança:** M10 em [A10](../gestao/A10-mudancas.md)
- **Issue:** #52 (fechada como cortada)

## Contexto

A mudança M02 previa publicar o site no Hugging Face Spaces e guardar os dados num PostgreSQL
gerenciado no Neon. O SQLite (`rvm.db`) ficaria só no uso local e nos testes, e a variável
`DATABASE_URL` escolheria o banco (#52, 2,5 h). O motivo era o disco do Space: ele é apagado a cada
reinício, e sem um banco externo o painel do operador perderia os dados.

Em 02/12/2026 a situação era outra:

- O Hugging Face passou a exigir o plano PRO para Spaces com Docker, e o local de publicação (#28)
  ainda não estava decidido. Sem o Space, o motivo principal do Neon deixa de existir.
- O gatilho de corte do A05 disparou: IDP de 0,81 em S2 e 0,68 em S3 ([A09](../gestao/A09-status-EVM.md)).
  O #52 estava fora do caminho crítico e era o primeiro candidato a corte.
- O site funciona inteiro com SQLite: sessões, itens, vouchers e compartimentos já estão em
  `rvm.py`, com 99% de cobertura de testes.
- Os dados são de demonstração. Não há dado pessoal nem dado que precise sobreviver à defesa.

## Decisão

O sistema usa só SQLite, em todos os ambientes. O arquivo `rvm.db` é criado por `rvm.init_db()` na
primeira execução, ao lado do `rvm.py`. O PostgreSQL no Neon e a variável `DATABASE_URL` saem do
escopo, e a issue #52 é fechada como cortada.

## Alternativas consideradas

1. **PostgreSQL no Neon com `DATABASE_URL` (plano da M02).** Dá persistência num servidor de
   disco efêmero. Custa 2,5 h, uma conta externa, um segredo para guardar e um risco a mais (R7). Sem
   o Hugging Face, o ganho não paga o custo. Descartada.
2. **SQLite num volume do Docker.** Os dados sobreviveriam até à recriação do contêiner. Exige
   mudar o caminho do banco em `rvm.py` para uma pasta montada. Fica como melhoria futura, se o
   sistema for publicado num servidor de longa duração.
3. **Só SQLite (escolhida).** Zero configuração, nenhum segredo, os mesmos testes e o mesmo código
   que já funcionam.

## Consequências

- Não há segredo no projeto: o RNF-09 fica sem objeto até existir algum.
- O RNF-11 (SQLite e PostgreSQL pela mesma interface) sai do escopo.
- Com Docker, os dados vivem enquanto o contêiner existir. `docker stop` e `docker start` mantêm os
  dados; `docker rm` apaga. Para a demonstração isso basta.
- O SQLite aceita um escritor por vez. Para uma máquina por local e a demonstração, a carga é
  pequena. Várias máquinas num mesmo banco exigiriam um servidor de banco, e esta decisão teria de
  ser revista.
- Continua valendo o alerta do [modelo de dados](../arquitetura/modelo-de-dados.md): valores em
  `float` deveriam virar centavos inteiros antes de qualquer uso real com dinheiro.

## Referências

- SOMMERVILLE, I. *Engenharia de Software*. 10. ed. São Paulo: Pearson, 2018. Cap. 6 (projeto de
  arquitetura) e cap. 22 (gerenciamento de riscos).
- SQLite. *Appropriate Uses For SQLite*. <https://www.sqlite.org/whentouse.html>
