Pela manhã, cada jogador que dormiu a noite toda vê o resumo: um cartão para cada um desses jogadores, com o que ele fez desde o último sono.

::summary-card

O cartão acima funciona como no jogo. As setas alternam entre dois jogadores, e a cabeça, o relógio e as conquistas têm dicas.

## O cartão

| Parte        | O que mostra                                                                                       |
|--------------|----------------------------------------------------------------------------------------------------|
| Título       | De quem é o cartão e se esse jogador virou o MVP                                                   |
| Cabeça       | A cabeça do jogador. A dica lista as recompensas da noite, e quem não tem recompensas não tem dica |
| Dia          | O dia do mundo                                                                                     |
| Relógio      | A dica mostra a fase da lua daquela noite e a estação dos [mods de estações](#integrações)         |
| Estatísticas | As seis [estatísticas](./player-statistics.md). Os números sobem quando o cartão abre              |
| Conquistas   | Até três conquistas da noite. A dica tem o nome e a descrição                                      |

O MVP vem primeiro, depois o cartão do próprio jogador, depois todos os outros.

A aparência do cartão depende do [tema](./themes.md).

## Controles

| Ação            | Mouse                         | Teclado                               |
|-----------------|-------------------------------|---------------------------------------|
| Cartão anterior | Botão de seta para a esquerda | Mover para a esquerda, `A` por padrão |
| Próximo cartão  | Botão de seta para a direita  | Mover para a direita, `D` por padrão  |
| Fechar          |                               | Inventário, `E` por padrão, ou `Esc`  |

O resumo não pausa o jogo. Se o chat ou outra tela estiver aberta pela manhã, ele espera até que seja fechada.

## Quando o resumo chega

O resumo vai para os jogadores que dormiram até o fim da noite deles. O Descanso, a experiência e o MVP chegam no mesmo momento.

### Mundo Superior

O resumo chega quando as duas condições são verdadeiras:

- é manhã no Mundo Superior
- todos os que dormiram saíram da cama

Com o sono vanilla, isso acontece quando todos acordam. Better Days, Seamless Sleep e mods parecidos deixam a noite passar com os jogadores na cama, então o resumo espera que eles se levantem.

A manhã é a hora em que o próprio jogo acorda os jogadores. Dois casos a mudam:

- Uma tempestade com raios conta como noite. Depois de acordar no meio dela, o resumo chega quando ela acaba.
- Com o ciclo do dia desligado, a manhã chega quando o horário é definido como dia.

### Dormir durante uma tempestade

Durante uma tempestade com raios, o jogador pode dormir de dia também.

| O que acontece                                 | Resumo                         |
|------------------------------------------------|--------------------------------|
| A tempestade é pulada com o sono               | Sim, quando todos se levantam  |
| O jogador fica na cama até a tempestade acabar | Sim, quando a tempestade acaba |
| O jogador se levanta durante a tempestade      | Não                            |

### Sair da cama antes da hora

Quem sai da cama antes da manhã não recebe resumo nem recompensas. O motivo não importa: levantar, cama quebrada, dano, morte ou teleporte contam do mesmo jeito.

Se o jogador se deitar de novo e dormir até a manhã, recebe tudo como sempre.

### Outras dimensões

| Dimensão                                          | Quando o resumo chega                                                                                                      |
|---------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------|
| Com o tempo parado, por exemplo a Twilight Forest | Logo depois que a dimensão acorda o jogador, sem esperar a manhã do Mundo Superior                                         |
| Com o mesmo horário do Mundo Superior             | Junto com a manhã do Mundo Superior. Se a dimensão acordar os jogadores antes, eles recebem o próprio resumo nesse momento |

Jogadores em uma dimensão com o tempo parado nunca atrasam o resumo do Mundo Superior. Quem acorda junto divide um resumo e um MVP.

## Integrações

Todos esses mods são opcionais.

| Mod                                                                 | O que adiciona                                                                            |
|---------------------------------------------------------------------|-------------------------------------------------------------------------------------------|
| [MCA Reborn](https://modrinth.com/mod/minecraft-comes-alive-reborn) | Jogadores que usam a aparência do MCA ficam com a cabeça do MCA no cartão                 |
| [Serene Seasons](https://modrinth.com/mod/serene-seasons)           | A estação e o dia dela na dica do relógio. Em biomas tropicais aparece a estação tropical |
| [Ecliptic Seasons](https://modrinth.com/mod/ecliptic-seasons)       | O período solar e o dia dele na dica do relógio                                           |

Com os dois mods de estações instalados, aparece o Serene Seasons. A estação vem do próprio mod, então logo após acordar ela ainda pode mostrar o dia anterior por um instante.

::shot{name="menu-integrations" alt="Aba “Integrações” do menu de configuração"}

## Opções

::options{section="ui" only="showSummary"}

::options{section="personal" only="summaryScale"}

::options{section="integrations"}

### Tamanho do resumo

**Tamanho do resumo** é um ajuste pessoal. Cada jogador escolhe o seu, também em servidores.

| No menu    | No arquivo | Tamanho                                                    |
|------------|------------|------------------------------------------------------------|
| Automático | `0`        | O maior tamanho que cabe na tela                           |
| 1x         | `1`        | Segue a escala da interface do jogo, como as telas vanilla |
| 2x a 4x    | `2` a `4`  | Duas, três e quatro vezes maior que 1x                     |

Quando o tamanho escolhido não cabe na tela, é usado o maior que couber.
