# A09 · Relatório de status e valor agregado (EVM)

> Referência: SOMMERVILLE, Ian. *Engenharia de software*. 10. ed. São Paulo: Pearson, 2018.
> Seção 23.2.2, p. 638 (rever o progresso e anotar discrepâncias).

## Definições (em horas de trabalho)

| Sigla | Nome | Como se calcula neste projeto |
|---|---|---|
| **VP** | Valor planejado | Horas da linha de base que deveriam estar concluídas até a data (acumulado da [A04](A04-cronograma.md)) |
| **VA** | Valor agregado | Horas estimadas das issues realmente concluídas (fechadas) até a data |
| **CR** | Custo real | Horas efetivamente trabalhadas até a data |
| **IDP** | Índice de desempenho de prazo | IDP = VA / VP |
| **IDC** | Índice de desempenho de custo | IDC = VA / CR |
| Variação de prazo | | VA − VP |
| Variação de custo | | VA − CR |

Índices menores que 1,0 indicam desvio desfavorável. Gatilho do projeto: IDP abaixo de 0,9 em duas
semanas seguidas inicia os cortes de [A05](A05-estimativas.md).

## Linha de base de VP (acumulado)

Linha de base **revisada em 08/11/2026 pela mudança M07** ([A10](A10-mudancas.md)): as 41,5 h
continuam, mas o trabalho termina em 27/11. O VP de S0 conta o que já estava concluído (8,0 h).
A mudança M08 (12/11/2026) só moveu o fim de S4 de 03/12 para 14/12, data da defesa na época. A
M09 (25/11/2026) traz o fim de S4 para 07/12, nova data da defesa; S4 vai de 30/11 a 07/12 e soma
as 5 h de preparo (#32 a #34). Os valores de VP não mudam.

| Semana | Fim | VP (h), linha de base revisada | VP (h), linha de base anterior |
|---|---|---|---|
| S0 | 08/11/2026 | 8,0 | 0 |
| S1 | 13/11/2026 | 17,0 | 10 |
| S2 | 20/11/2026 | 29,0 | 20 |
| S3 | 27/11/2026 | 36,5 | 31 |
| S4 | 07/12/2026 | 41,5 | 41,5 |

## Registro semanal

| Semana | Data | VP (h) | VA (h) | CR (h) | IDP | IDC | Variação de prazo (h) | Variação de custo (h) | Leitura |
|---|---|---|---|---|---|---|---|---|---|
| S0 | 08/11/2026 | 8,0 | 8,0 | n/d | 1,00 | n/d | 0 | n/d | Linha de base revisada (M07). Concluídos: #4 a #7, #9 a #12 e #38 (8,0 h). Trabalho anterior (Parte 1 e protótipo, 07/11) fora da conta |
| S1 | 13/11/2026 | 17,0 | 20,5 | n/d | 1,21 | n/d | +3,5 | n/d | À frente do plano. Fecharam #14, #20, #39, #40, #41, #43 e #44 (13/11), além de #15 e #16 (08/11, depois do registro de S0) |
| S2 | 20/11/2026 | 29,0 | 23,5 | n/d | 0,81 | n/d | −5,5 | n/d | Atrás do plano. Fecharam só #17 e #45 (14/11). Sem atividade registrada de 15 a 20/11; #24 a #27 e #42 não fecharam |
| S3 | 27/11/2026 | 36,5 | 25,0 | n/d | 0,68 | n/d | −11,5 | n/d | Segunda semana com IDP abaixo de 0,9: gatilho de corte disparado. Fechou #42 (25/11). #47 e #48 (extras) e os defeitos #61 a #65 fecharam, mas valem 0 h na linha de base |
| S4 | 07/12/2026 | 41,5 | | | | | | | A preencher na entrega |

**Como o VA foi calculado.** Datas de fechamento das issues no GitHub
(`gh issue list --state closed --json number,closedAt`), convertidas para o horário de Brasília
(UTC−3), somadas pelas horas estimadas da tabela de atividades de [A04](A04-cronograma.md). Issues
fora da linha de base valem 0 h: trabalho anterior (#2, #3, #13, #18, #19, #21 a #23, #50), extras
(#47, #48, #49) e defeitos (#61 a #65). O CR não foi medido em nenhuma semana, por isso IDC e
variação de custo ficam n/d.

**Status de 02/12/2026.** VP = 36,5 h (S4 ainda não terminou), **VA = 25,0 h**, **IDP = 0,68**,
variação de prazo = −11,5 h. Nenhuma issue da linha de base fechou depois de 25/11. Sem atividade
registrada no repositório de 26/11 a 01/12 (30/11 foi feriado). Faltam 16,5 h da linha de base, em
14 issues abertas: #8, #24, #25, #26, #27, #28, #29, #30, #31, #46, #52 (11,5 h) e o preparo da
defesa #32, #33, #34 (5 h). Os documentos de #24, #26, #30 e #31 foram atualizados em 02/12; as
issues continuam abertas até a revisão dos autores. O gatilho de [A05](A05-estimativas.md) (IDP
abaixo de 0,9 em S2 e S3) pede corte de escopo. O #52 (Neon) foi cortado na M10, em 02/12/2026 ([ADR-003](../adr/ADR-003-banco-sqlite.md)). Antes disso estava sem
decisão. A publicação (#28) foi feita em 02/12: publicado em https://18-225-94-147.sslip.io na AWS (EC2 t3.small, 2 GB, us-east-2; plano grátis com créditos), com HTTPS pelo Caddy; mudança M11. A
defesa e a entrega no AVA são em 07/12 (M09). Riscos em [A07](A07-riscos.md).

## Burndown (horas restantes da linha de base)

Horas restantes = 41,5 h − horas acumuladas. A linha de base é a revisada pela M07 e não muda. A
linha real usa o VA de cada semana.

| Ponto | Data | Restante na linha de base (h) | Restante real (h) |
|---|---|---|---|
| S0 | 08/11/2026 | 33,5 | 33,5 |
| S1 | 13/11/2026 | 24,5 | 21,0 |
| S2 | 20/11/2026 | 12,5 | 18,0 |
| S3 | 27/11/2026 | 5,0 | 16,5 |
| Status | 02/12/2026 | 5,0 | 16,5 |
| S4 | 07/12/2026 | 0 | a medir |

```mermaid
xychart-beta
  title "Burndown: horas restantes (linha de base x real)"
  x-axis ["S0 08/11", "S1 13/11", "S2 20/11", "S3 27/11", "02/12"]
  y-axis "Horas restantes" 0 --> 36
  line [33.5, 24.5, 12.5, 5.0, 5.0]
  line [33.5, 21.0, 18.0, 16.5, 16.5]
```

A primeira linha é a linha de base; a segunda é a real. Até S1 a linha real ficou abaixo da linha
de base (à frente). De S2 em diante ficou acima e parou de cair: a semana de 16 a 20/11, a mais
carregada do plano, ficou sem atividade registrada.

**Status de 25/11/2026.** Sem atividade registrada no repositório de 15 a 24/11, e o marco I2 (20/11)
não foi fechado: #42, #24 a #27 e #8 seguem abertas. Os valores de VA de S1 e S2 ainda precisam ser
calculados (#26). A previsão de término passa a 04/12 e a defesa a 07/12 (M09,
[A10](A10-mudancas.md)); a linha de base não muda.

**Primeiro status (08/11/2026).** Início do período de execução. As issues #21, #22, #23 e #13
estão concluídas, mas pertencem ao trabalho anterior à linha de base. O caminho crítico começa em
12/11 com o dataset (#15). Riscos altos em observação: R1, R2, R6 e R8 ([A07](A07-riscos.md)).

**Status de 08/11/2026 (após a M07).** Concluídos em 07/11: #2, #3, #13, #21, #22 e #23 (fora da
linha de base). Concluídos em 08/11: documentação do I1 e Parte 2, ou seja, #4, #5, #6, #7, #9,
#10, #11 e #12, mais o esqueleto React (#38): **VA = 8,0 h**. Contra a linha de base anterior, o
VP em 08/11 era zero (o período começava em 09/11), então o IDP não se define (divisão por
zero); em termos de avanço, 8,0 h equivalem a 80% do que se planejava para a primeira semana
(10 h). Contra a linha de base revisada, VP = 8,0 h e **IDP = 1,00**. O custo real (CR) não foi
cronometrado, por isso IDC e variação de custo ficam como n/d; a partir de S1 as horas
trabalhadas passam a ser anotadas. Pendentes do I1: #8 (linha do tempo) e #14 (matriz de
rastreabilidade), em 12 e 13/11. O caminho crítico começa em 09/11 com o dataset (#15) e termina
em 26/11 com o release (#29). Riscos altos em observação: R1, R2, R6 e R8 ([A07](A07-riscos.md)).
