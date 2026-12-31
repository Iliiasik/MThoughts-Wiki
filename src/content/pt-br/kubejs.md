Com o [KubeJS](https://modrinth.com/mod/kubejs) instalado, os scripts do servidor podem reagir ao sono, dar Descanso e mudar o conforto.

| Minecraft | Loaders com suporte ao KubeJS |
|-----------|-------------------------------|
| 1.20.1    | Forge, Fabric                 |
| 1.21.1    | NeoForge                      |

Todos os eventos são do servidor, então os scripts ficam em `kubejs/server_scripts/`.

## Funções

As funções estão no objeto global `MidnightThoughts`.

| Função                           | Retorna   | O que faz                                           |
|----------------------------------|-----------|-----------------------------------------------------|
| `grantWellRested(player, level)` |           | Dá [Descanso](./well-rested.md) de nível 1 a 5      |
| `grantMvp(player)`               |           | Dá a variante de MVP                                |
| `clearWellRested(player)`        |           | Remove o efeito                                     |
| `hasWellRested(player)`          | `boolean` | Se o efeito está ativo                              |
| `getLevel(player)`               | `int`     | Nível do efeito, `0` sem ele                        |
| `getComfort(player)`             | `int`     | [Conforto](./comfort-system.md) em volta do jogador |

```js
ItemEvents.rightClicked('minecraft:clock', event => {
    const player = event.player
    player.tell('Comfort: ' + MidnightThoughts.getComfort(player))
    player.tell('Well Rested: ' + MidnightThoughts.getLevel(player))
})
```

## Eventos

Os eventos estão no grupo `MidnightThoughtsEvents`.

| Evento                | Quando dispara                                                                         | Métodos                                                                  |
|-----------------------|----------------------------------------------------------------------------------------|--------------------------------------------------------------------------|
| `comfortCalculated`   | O conforto foi medido                                                                  | `getPlayer()`, `getLevel()`, `setLevel(level)`                           |
| `sleepBlocked`        | Um lugar é desconfortável demais para dormir                                           | `getPlayer()`, `getComfortLevel()`, `isBlocked()`, `setBlocked(blocked)` |
| `nightmare`           | Um jogador dormiu e está tendo um pesadelo                                             | `getPlayer()`, `getComfortLevel()`                                       |
| `wellRestedApplied`   | O Descanso foi dado, depois do sono, por um comando ou por um script                   | `getPlayer()`, `getLevel()`, `isMvp()`, `getDurationTicks()`             |
| `wellRestedExpired`   | O Descanso acabou ou foi removido. Uma nova noite que substitui o efeito não o dispara | `getPlayer()`                                                            |
| `mvpDetermined`       | O MVP foi escolhido                                                                    | `getMvp()`                                                               |
| `recordBroken`        | Um recorde pessoal foi batido                                                          | `getPlayer()`, `getStat()`, `getValue()`                                 |
| `achievementUnlocked` | Uma conquista própria foi recebida                                                     | `getPlayer()`, `getId()`                                                 |
| `nightCompleted`      | A noite acabou para um jogador e todas as recompensas foram dadas                      | `getPlayer()` e os [resultados da noite](#resultados-da-noite)           |

### Mudar o conforto

O nível definido em `comfortCalculated` vale para tudo: o nível de Descanso, os pesadelos e o bloqueio do sono.

```js
MidnightThoughtsEvents.comfortCalculated(event => {
    const player = event.getPlayer()
    if (!player.level.isOverworld()) {
        event.setLevel(-5)
    }
})
```

O resultado é guardado por 5 segundos para cada jogador e cama, então o evento não dispara a cada tick.

A dica de conforto e `/midnightthoughts comfort` mostram o nível antes de os scripts o mudarem.

### Permitir o sono em um lugar ruim

```js
MidnightThoughtsEvents.sleepBlocked(event => {
    if (event.getPlayer().isCreative()) {
        event.setBlocked(false)
    }
})
```

### Anunciar o MVP

```js
MidnightThoughtsEvents.mvpDetermined(event => {
    const mvp = event.getMvp()
    mvp.server.tell(mvp.username + ' is the MVP of the night')
})
```

### Resultados da noite

`nightCompleted` tem um método para cada resultado.

| Método                 | Valor                                     |
|------------------------|-------------------------------------------|
| `getBlocksDestroyed()` | Blocos minerados                          |
| `getDistanceWalked()`  | Distância em centímetros                  |
| `getMobsKilled()`      | Criaturas mortas                          |
| `getDeaths()`          | Mortes                                    |
| `getJumps()`           | Pulos                                     |
| `getDamageDealt()`     | Dano causado, em décimos de ponto de vida |
| `getComfort()`         | Conforto da noite                         |
| `getWellRestedLevel()` | Nível de Descanso dado, `0` para nenhum   |
| `isMvp()`              | Se o jogador é o MVP                      |
| `isNightmare()`        | Se o jogador teve um pesadelo             |
| `getExperience()`      | Experiência pelo dia                      |

```js
MidnightThoughtsEvents.nightCompleted(event => {
    if (event.isNightmare()) {
        event.getPlayer().potionEffects.add('minecraft:weakness', 20 * 60)
    }
})
```

Em `recordBroken` a estatística é `distance`, `blocks` ou `mobs`, e a distância também é em centímetros.
