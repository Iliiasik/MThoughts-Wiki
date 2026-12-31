Depois de uma noite em um lugar confortável, o jogador acorda com Descanso. O efeito aumenta a velocidade, o dano, a velocidade de ataque, a velocidade de mineração e a vida máxima, e recupera a vida aos poucos.

O nível do efeito é igual ao [conforto](./comfort-system.md) medido quando o jogador se deitou, de 1 a 5. O [MVP](./player-statistics.md#mvp) recebe o nível 5 com qualquer conforto, com duração própria de 21 minutos.

O efeito começa com a vida cheia. Ele continua quando o jogador muda de dimensão ou sai do servidor e volta, e é removido na morte.

## Fases

O efeito passa por três fases de mesma duração e enfraquece a cada uma. A regeneração não depende da fase, e a vida máxima também não com os valores padrão.

::well-rested-levels

## Uma nova noite

Cada nova noite substitui o efeito em andamento, mesmo quando o novo nível é menor. Um jogador com nível 5 que dorme em um lugar de conforto 1 acorda com nível 1.

Depois de uma noite com conforto 0 ou menos, o efeito em andamento continua como estava.

## HUD

O HUD mostra o nível em número e o tempo restante em uma barra com marcas entre as fases. O MVP tem um ícone próprio.

Ele fica no canto inferior esquerdo, no inferior direito ou acima da barra de fome, onde as bolhas de ar sobem para abrir espaço. Há dois estilos:

::well-rested-hud

## Regeneração

A cada 5 segundos o efeito recupera uma parte da vida máxima do jogador:

```text no-copy
health = maximum health × regeneration bonus × 0.5
```

No nível 5 o jogador tem 30 de vida máxima e o bônus de regeneração é 0,05, então cada passo recupera 0,75 de vida.

## Opções

::options{section="wellRested"}

::options{section="ui" only="wellRestedHudPosition wellRestedHudStyle hideWellRestedHud"}

## Níveis na configuração

Os níveis são editados no [menu de configuração](./config.md#menu-de-configuração), em “Editor” e “Descanso”, ou na seção `wellRested` do arquivo, de `level1` a `level5`.

::shot{name="menu-well-rested" alt="Editor do Descanso no menu de configuração"}

| No editor                 | No arquivo        | Valores                                            |
|---------------------------|-------------------|----------------------------------------------------|
| Duração em minutos        | `durationMinutes` | 1 a 1440, a duração do efeito inteiro              |
| Bônus de regeneração em % | `regenBonus`      | 0.0 a 1.0, veja [regeneração](#regeneração)        |
| Atributos                 | `attributes`      | Uma lista de [bônus de atributos](#atributos)      |
| Efeitos                   | `effects`         | Uma lista de [efeitos de poção](#efeitos-de-poção) |

Depois de uma mudança na configuração, um efeito em andamento usa na hora a nova duração e a nova regeneração. Os novos atributos e efeitos de poção começam na fase seguinte.

### Atributos

O editor sugere atributos por nome e id:

::shot{name="menu-attribute-list" alt="Sugestões de atributos no editor do Descanso"}

```json
{
  "id": "minecraft:generic.movement_speed",
  "operation": "add_multiplied_base",
  "phase1": 0.25,
  "phase2": 0.15,
  "phase3": 0.08
}
```

- `id` pode ser qualquer atributo do jogo, inclusive de outros mods.
- `operation` define como o valor é aplicado.
- `phase1`, `phase2` e `phase3` guardam o valor de cada fase.

Se um atributo estiver na lista duas vezes, vale a primeira entrada.

| No arquivo             | No editor        | O que faz                                                                                       | Valores        |
|------------------------|------------------|-------------------------------------------------------------------------------------------------|----------------|
| `add_value`            | Bônus fixo       | Soma o número. `1.5` no dano de ataque soma 1,5 de dano a cada golpe                            | -10000 a 10000 |
| `add_multiplied_base`  | % do valor base  | Soma uma parte do valor base. `0.25` na velocidade de movimento deixa o jogador 25% mais rápido | -100 a 100     |
| `add_multiplied_total` | % do valor total | Multiplica o valor depois de todos os outros modificadores. `0.1` deixa o resultado 10% maior   | -100 a 100     |

Os nomes da 1.20.1, `addition`, `multiply_base` e `multiply_total`, funcionam em todas as versões.

Os ids dos atributos dependem da versão do Minecraft:

::::tabs{sync="version"}
:::tab{label="1.21.1"}

| Atributo                | ID                                   |
|-------------------------|--------------------------------------|
| Velocidade de movimento | `minecraft:generic.movement_speed`   |
| Dano de ataque          | `minecraft:generic.attack_damage`    |
| Velocidade de ataque    | `minecraft:generic.attack_speed`     |
| Velocidade de mineração | `minecraft:player.block_break_speed` |
| Vida máxima             | `minecraft:generic.max_health`       |

:::

:::tab{label="1.20.1"}

| Atributo                | ID                                 |
|-------------------------|------------------------------------|
| Velocidade de movimento | `minecraft:generic.movement_speed` |
| Dano de ataque          | `minecraft:generic.attack_damage`  |
| Velocidade de ataque    | `minecraft:generic.attack_speed`   |
| Vida máxima             | `minecraft:generic.max_health`     |

O Minecraft 1.20.1 não tem um atributo de velocidade de mineração, então os níveis padrão não a mudam.
:::
::::

Uma lista vazia `[]` significa nenhum bônus. Quando falta a chave `attributes`, o nível recebe de volta a lista padrão.

### Efeitos de poção

```json
{
  "id": "minecraft:night_vision",
  "phase1": 0,
  "phase2": 0,
  "phase3": -1
}
```

Os números são níveis do efeito de poção: `0` é o nível I, `1` é o nível II, até `255`. `-1` significa nenhum efeito naquela fase, então este exemplo dá visão noturna nas duas primeiras fases.

Os efeitos de poção mostram o ícone, mas não partículas, e acabam junto com o Descanso. Os níveis padrão não têm nenhum.

:::note{type="warning"}
Um efeito de poção da lista é removido pelo tipo. Se o jogador também bebeu uma poção do mesmo efeito, ela acaba junto com o Descanso.
:::

Um atributo ou efeito de poção com id desconhecido, por exemplo de um mod que não está instalado, continua no arquivo e é ignorado. O log o cita uma vez.

## Comandos e scripts

Operadores dão, removem e consultam o efeito com [`/midnightthoughts wellrested`](./commands.md#descanso). Scripts do [KubeJS](./kubejs.md) e mods que usam a [Java API](./java-api.md) podem reagir a ele.
