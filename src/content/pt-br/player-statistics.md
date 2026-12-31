O mod conta seis estatísticas de cada jogador e as mostra no [cartão do resumo](./summary-screen.md).

::summary-card

| Estatística | O que é contado                                                                                               |
|-------------|---------------------------------------------------------------------------------------------------------------|
| Minerados   | Blocos minerados                                                                                              |
| Andados     | Distância em blocos, a pé, nadando, voando, com élitros, em barcos e carrinhos, em cavalos, porcos e striders |
| Mortos      | Criaturas mortas                                                                                              |
| Morreu      | Mortes                                                                                                        |
| Pulados     | Pulos                                                                                                         |
| Causado     | Dano causado                                                                                                  |

Cada jogador tem seu próprio contador, que começa depois da última noite que ele dormiu inteira. Quando os outros dormem e ele não, o contador continua. Sair do servidor ou reiniciá-lo não o zera.

Em um mundo que já existia antes do mod, a contagem começa quando o jogador entra pela primeira vez com o mod.

## Pontos

As estatísticas viram pontos. Tanto o MVP quanto a experiência usam esses pontos.

| Durante o dia                 | Pontos |
|-------------------------------|--------|
| A cada 100 blocos percorridos | +2     |
| Cada bloco minerado           | +3     |
| Cada criatura morta           | +15    |
| A cada 10 pulos               | +1     |
| Cada morte                    | -30    |

Só contam centenas completas de blocos e dezenas completas de pulos, e a pontuação nunca fica abaixo de 0.

## MVP

O MVP é o jogador com mais pontos entre os que acordaram juntos. Ele acorda com [Descanso](./well-rested.md) de nível 5 com qualquer conforto, por 21 minutos, e o cartão dele vem primeiro na tela de resumo.

A noite não tem MVP quando:

- só um jogador dormiu
- ninguém fez pelo menos 10 pontos
- dois ou mais jogadores dividem a maior pontuação

## Experiência pelo dia

Pela manhã, cada jogador que dormiu recebe experiência pelos próprios pontos, também no modo um jogador. Ser o MVP não muda isso. Um ponto vale 0,03 de experiência, e a parte decimal é descartada.

| Durante o dia           | Pontos | Experiência |
|-------------------------|--------|-------------|
| 2000 blocos percorridos | 40     | 1           |
| 20 criaturas mortas     | 300    | 9           |
| 500 blocos minerados    | 1500   | 45          |
| 2000 blocos minerados   | 6000   | 180         |

Em modpacks com fazendas de mobs ou ferramentas que mineram muitos blocos de uma vez, um dia pode render milhares de pontos. **Limite de experiência por sono** limita o que um único sono pode dar.

## Recordes

O mod guarda três recordes pessoais: distância, blocos minerados e criaturas mortas. Bater um deles dá uma conquista no cartão do resumo. A primeira noite com o mod nunca dá um recorde.

## Opções

Elas ficam na aba “Pontuação” do menu de configuração.

::shot{name="menu-scoring" alt="Aba “Pontuação” do menu de configuração"}

- Com **Tela de resumo** em NÃO, os recordes e as [conquistas próprias](./custom-achievements.md) não são contados.
- Com o resumo, o MVP e a experiência desligados ao mesmo tempo, nada é contado. Quando um deles é ligado de novo, a contagem começa do zero.

### Pontos por ação

::options{section="scoring"}

### MVP da noite

::options{section="scoring.mvp"}

### Experiência

::options{section="scoring.experience"}

## Armazenamento

Contadores, recordes e conquistas recebidas são salvos por mundo, em `midnightthoughts_stats.json` na pasta do mundo.
