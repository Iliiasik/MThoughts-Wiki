O conforto é uma nota para o lugar onde o jogador dorme. Quando ele se deita, o mod analisa os blocos num raio de 5 blocos a partir da cabeceira da cama e soma os pontos. O resultado decide:

- o nível de [Descanso](./well-rested.md) pela manhã
- se a noite traz um pesadelo
- [se o jogador pode dormir ali](#sono-bloqueado)

O conforto é medido uma vez, quando o jogador se deita, e fica igual a noite toda.

## Conferir uma cama

Agachar olhando para uma cama abre a dica de conforto.

::comfort-tooltip{found="lighting carpet furniture structure"}

::comfort-tooltip{found="macabre"}

A dica mostra:

- o nível em cinco marcadores
- todas as categorias que aumentam o conforto, apagadas quando faltam
- as categorias que diminuem o conforto, se houver alguma perto da cama
- o resultado: sono tranquilo, pesadelos ou cama bloqueada

## Categorias

Os blocos se dividem em oito categorias. Cada categoria encontrada perto da cama soma seu peso uma vez, então um quarto com uma lanterna é tão confortável quanto um com vinte.

| Categoria         | Blocos                                             | Peso |
|-------------------|----------------------------------------------------|------|
| Iluminação        | Tochas, lanternas, velas e outras fontes de luz    | +1   |
| Tapetes           | Tapetes de todas as cores, tapete de musgo         | +1   |
| Móveis            | Estantes, baús, bancadas, caldeirões               | +1   |
| Decoração         | Vasos com e sem plantas                            | +1   |
| Paredes e teto    | Vidro, portas, alçapões                            | +1   |
| Decoração macabra | Crânios, blocos de osso, teias, rosas do Wither    | -1   |
| Blocos hostis     | Geradores de monstros, areia das almas, netherrack | -1   |
| Pedra escura      | Ardósia profunda, obsidiana, sculk                 | -1   |

Com esses pesos o conforto vai de -3 a +5. Todos os blocos de cada categoria estão nas [listas de blocos](#listas-de-blocos).

## O que o conforto muda

| Conforto   | Noite                                         |
|------------|-----------------------------------------------|
| 1 a 5      | Noite normal e depois Descanso do mesmo nível |
| 0          | Noite normal sem Descanso                     |
| -1         | Pesadelo                                      |
| -2 e menos | O jogador não consegue dormir                 |

Se os pesos levarem o conforto acima de 5, o Descanso ainda para no nível 5.

### Sono bloqueado

Quando o sono é recusado, o jogador vê a mensagem “Você não consegue dormir em um lugar tão terrível...”. A dica de conforto avisa antes:

::comfort-tooltip{found="macabre hostile"}

O bloqueio é verificado antes dos pesadelos, então um lugar que atinge os dois limites só impede o sono.

## Opções

Elas ficam na aba “Conforto” do menu de configuração.

::shot{name="menu-comfort" alt="Aba “Conforto” do menu de configuração"}

- Com **Impedir o sono em lugares horríveis** em NÃO, o jogador pode dormir em qualquer lugar, e os piores lugares dão um pesadelo no lugar do bloqueio.
- Com **Pesadelos** em NÃO, uma noite com pouco conforto é normal, mas sem Descanso.
- Com **Avaliação de conforto** em NÃO, o conforto é sempre 0. Não há pesadelos nem camas bloqueadas, e só o [MVP](./player-statistics.md#mvp) recebe Descanso.

::options{section="comfort"}

::options{section="personal" only="showComfortTooltip"}

### Pesos

Um peso pode ser negativo ou positivo. Uma categoria com peso 0 não muda nada.

::options{section="comfort.weights"}

## Adicionar blocos

Cada categoria é uma tag de blocos, então um pacote de dados pode adicionar blocos do jogo ou de outros mods.

| Categoria         | Tag                                   |
|-------------------|---------------------------------------|
| Iluminação        | `midnightthoughts:comfort_lighting`   |
| Tapetes           | `midnightthoughts:comfort_carpet`     |
| Móveis            | `midnightthoughts:comfort_furniture`  |
| Decoração         | `midnightthoughts:comfort_decoration` |
| Paredes e teto    | `midnightthoughts:comfort_structure`  |
| Decoração macabra | `midnightthoughts:comfort_macabre`    |
| Blocos hostis     | `midnightthoughts:comfort_hostile`    |
| Pedra escura      | `midnightthoughts:comfort_dark`       |

O nome da pasta depende da versão do Minecraft:

::::tabs{sync="version"}
:::tab{label="1.21.1"}
```
data/midnightthoughts/tags/block/comfort_furniture.json
```
:::

:::tab{label="1.20.1"}
```
data/midnightthoughts/tags/blocks/comfort_furniture.json
```
:::
::::

```json
{
  "replace": false,
  "values": [
    "minecraft:composter",
    { "id": "examplemod:oak_chair", "required": false }
  ]
}
```

- Com `"replace": false` os blocos entram na lista do mod. Com `true` eles a substituem.
- Uma entrada com `"required": false` é ignorada quando o mod dela não está instalado. Sem esse campo, a tag inteira não carrega.

O comando [`/midnightthoughts comfort`](./commands.md#conforto) mostra o resultado aos operadores dentro do jogo.

## Listas de blocos

::::tabs
:::tab{label="Iluminação"}
::blocks{category="lighting"}
:::

:::tab{label="Tapetes"}
::blocks{category="carpet"}
:::

:::tab{label="Móveis"}
::blocks{category="furniture"}
:::

:::tab{label="Decoração"}
::blocks{category="decoration"}
:::

:::tab{label="Paredes e teto"}
::blocks{category="structure"}
:::

:::tab{label="Decoração macabra"}
::blocks{category="macabre"}
:::

:::tab{label="Blocos hostis"}
::blocks{category="hostile"}
:::

:::tab{label="Pedra escura"}
::blocks{category="dark"}
:::
::::
