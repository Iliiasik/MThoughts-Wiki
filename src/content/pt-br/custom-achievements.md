Uma conquista própria é dada pela manhã quando as [estatísticas](./player-statistics.md) desde o último sono cumprem suas condições. Ela aparece no [cartão do resumo](./summary-screen.md#o-cartão). Cada jogador a recebe uma vez por mundo.

## Editor

O editor fica no [menu de configuração](./config.md#menu-de-configuração), em “Editor” e “Conquistas”. O nome e a descrição podem ser escritos separadamente para cada idioma.

::shot{name="menu-achievements" alt="Editor de conquistas no menu de configuração"}

## Arquivo

As conquistas ficam em `config/midnightthoughts/achievements.json`. As mudanças no arquivo são aplicadas com `/midnightthoughts reload achievements`, que também mostra quantas foram carregadas.

```json
{
  "achievements": [
    {
      "id": "quiet_day",
      "name": {
        "en_us": "Quiet day",
        "de_de": "Ruhiger Tag"
      },
      "tooltip": "No deaths and no more than 10 mobs killed",
      "conditions": {
        "deathsEq": 0,
        "mobsKilledMax": 10
      }
    }
  ]
}
```

| Campo        | Valores                               | Significado                                  |
|--------------|---------------------------------------|----------------------------------------------|
| `id`         | `a-z`, `0-9` e `_`, até 64 caracteres | Nome interno. Precisa ser único              |
| `name`       | até 48 caracteres                     | Nome no cartão do resumo                     |
| `tooltip`    | até 160 caracteres                    | Descrição abaixo do nome. Pode ficar de fora |
| `conditions` | veja abaixo                           | O que o jogador precisa fazer                |

`name` e `tooltip` são um texto para todos os idiomas ou uma lista de textos por código de idioma. Um idioma fora da lista usa `en_us`.

## Condições

Todas as condições de uma conquista precisam ser cumpridas no mesmo dia. Uma conquista sem condições é dada na primeira noite.

Cada estatística tem três condições, e o final do nome define a comparação:

- `Eq` é exatamente
- `Min` é no mínimo
- `Max` é no máximo

| Estatística      | Condições                                                       |
|------------------|-----------------------------------------------------------------|
| Mortes           | `deathsEq`, `deathsMin`, `deathsMax`                            |
| Criaturas mortas | `mobsKilledEq`, `mobsKilledMin`, `mobsKilledMax`                |
| Blocos minerados | `blocksDestroyedEq`, `blocksDestroyedMin`, `blocksDestroyedMax` |
| Distância        | `distanceWalkedEq`, `distanceWalkedMin`, `distanceWalkedMax`    |
| Pulos            | `jumpsEq`, `jumpsMin`, `jumpsMax`                               |
| Dano causado     | `damageDealtEq`, `damageDealtMin`, `damageDealtMax`             |

Os valores vão de 0 a 1000000000.

:::note{type="warning" title="Unidades de distância e dano"}
A distância e o dano usam as unidades das estatísticas vanilla. A distância é em centímetros, então 1000 blocos são `100000`. O dano é em décimos de ponto de vida, então 50 pontos de dano são `500`.
:::

## Conquistas inválidas

Uma conquista é ignorada, e o log diz o motivo, quando tem:

- um id errado
- um nome vazio
- um texto longo demais
- um mínimo acima do máximo

Quando duas conquistas têm o mesmo id, fica a primeira.
