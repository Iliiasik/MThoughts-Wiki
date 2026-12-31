Dopo una notte in un posto comodo il giocatore si sveglia con il Riposo. L'effetto aumenta velocità, danni, velocità d'attacco, velocità di scavo e salute massima, e fa recuperare lentamente la salute.

Il livello dell'effetto è uguale al [comfort](./comfort-system.md) misurato quando il giocatore si è coricato, da 1 a 5. L'[MVP](./player-statistics.md#mvp) riceve il livello 5 con qualsiasi comfort, con una durata propria di 21 minuti.

L'effetto comincia con la salute piena. Resta quando il giocatore cambia dimensione o esce dal server e rientra, e si perde alla morte.

## Fasi

L'effetto attraversa tre fasi di uguale durata e si indebolisce a ogni fase. La rigenerazione non dipende dalla fase, e con i valori predefiniti nemmeno la salute massima.

::well-rested-levels

## Una nuova notte

Ogni nuova notte sostituisce l'effetto in corso, anche se il nuovo livello è più basso. Un giocatore di livello 5 che dorme in un posto con comfort 1 si sveglia con il livello 1.

Dopo una notte con comfort 0 o meno, l'effetto in corso resta com'era.

## HUD

L'HUD mostra il livello con una cifra e il tempo rimasto con una barra che ha dei segni tra le fasi. L'MVP ha un'icona a parte.

Sta nell'angolo in basso a sinistra, in quello in basso a destra o sopra la barra della fame, dove le bolle d'aria si spostano in alto per fargli posto. Ci sono due stili:

::well-rested-hud

## Rigenerazione

Ogni 5 secondi l'effetto ripristina una parte della salute massima del giocatore:

```text no-copy
health = maximum health × regeneration bonus × 0.5
```

Al livello 5 il giocatore ha 30 di salute massima e il bonus di rigenerazione è 0,05, quindi ogni volta recupera 0,75 di salute.

## Opzioni

::options{section="wellRested"}

::options{section="ui" only="wellRestedHudPosition wellRestedHudStyle hideWellRestedHud"}

## Livelli nella configurazione

I livelli si modificano nel [menu di configurazione](./config.md#menu-di-configurazione), in «Editor» e «Riposo», o nella sezione `wellRested` del file, da `level1` a `level5`.

::shot{name="menu-well-rested" alt="Editor del Riposo nel menu di configurazione"}

| Nell'editor                 | Nel file          | Valori                                                       |
|-----------------------------|-------------------|--------------------------------------------------------------|
| Durata in minuti            | `durationMinutes` | Da 1 a 1440, la durata dell'intero effetto                   |
| Bonus di rigenerazione in % | `regenBonus`      | Da 0.0 a 1.0, vedi [rigenerazione](#rigenerazione)           |
| Attributi                   | `attributes`      | Un elenco di [bonus agli attributi](#attributi)              |
| Effetti                     | `effects`         | Un elenco di [effetti delle pozioni](#effetti-delle-pozioni) |

Dopo una modifica alla configurazione, un effetto in corso usa subito la nuova durata e la nuova rigenerazione. I nuovi attributi ed effetti delle pozioni partono dalla fase successiva.

### Attributi

L'editor suggerisce gli attributi per nome e id:

::shot{name="menu-attribute-list" alt="Suggerimenti degli attributi nell'editor del Riposo"}

```json
{
  "id": "minecraft:generic.movement_speed",
  "operation": "add_multiplied_base",
  "phase1": 0.25,
  "phase2": 0.15,
  "phase3": 0.08
}
```

- `id` può essere qualsiasi attributo del gioco, anche di altre mod.
- `operation` stabilisce come si applica il valore.
- `phase1`, `phase2` e `phase3` contengono il valore di ogni fase.

Se un attributo è due volte nell'elenco, si usa la prima voce.

| Nel file               | Nell'editor         | Cosa fa                                                                                                       | Valori            |
|------------------------|---------------------|---------------------------------------------------------------------------------------------------------------|-------------------|
| `add_value`            | Bonus fisso         | Aggiunge il numero. `1.5` per il danno d'attacco aggiunge 1,5 danni a ogni colpo                              | Da -10000 a 10000 |
| `add_multiplied_base`  | % del valore base   | Aggiunge una parte del valore base. `0.25` per la velocità di movimento rende il giocatore più veloce del 25% | Da -100 a 100     |
| `add_multiplied_total` | % del valore totale | Moltiplica il valore dopo tutti gli altri modificatori. `0.1` aumenta il risultato del 10%                    | Da -100 a 100     |

I nomi della 1.20.1, `addition`, `multiply_base` e `multiply_total`, funzionano in ogni versione.

Gli id degli attributi dipendono dalla versione di Minecraft:

::::tabs{sync="version"}
:::tab{label="1.21.1"}

| Attributo             | ID                                   |
|-----------------------|--------------------------------------|
| Velocità di movimento | `minecraft:generic.movement_speed`   |
| Danno d'attacco       | `minecraft:generic.attack_damage`    |
| Velocità d'attacco    | `minecraft:generic.attack_speed`     |
| Velocità di scavo     | `minecraft:player.block_break_speed` |
| Salute massima        | `minecraft:generic.max_health`       |

:::

:::tab{label="1.20.1"}

| Attributo             | ID                                 |
|-----------------------|------------------------------------|
| Velocità di movimento | `minecraft:generic.movement_speed` |
| Danno d'attacco       | `minecraft:generic.attack_damage`  |
| Velocità d'attacco    | `minecraft:generic.attack_speed`   |
| Salute massima        | `minecraft:generic.max_health`     |

Minecraft 1.20.1 non ha un attributo per la velocità di scavo, quindi i livelli predefiniti non la cambiano.
:::
::::

Un elenco vuoto `[]` significa nessun bonus. Se manca la chiave `attributes`, il livello riprende il suo elenco predefinito.

### Effetti delle pozioni

```json
{
  "id": "minecraft:night_vision",
  "phase1": 0,
  "phase2": 0,
  "phase3": -1
}
```

I numeri sono livelli dell'effetto della pozione: `0` è il livello I, `1` è il livello II, fino a `255`. `-1` significa nessun effetto in quella fase, quindi questo esempio dà la visione notturna nelle prime due fasi.

Gli effetti delle pozioni mostrano la loro icona ma nessuna particella, e finiscono insieme al Riposo. I livelli predefiniti non ne hanno.

:::note{type="warning"}
Un effetto dell'elenco viene rimosso in base al suo tipo. Se il giocatore ha bevuto anche una pozione dello stesso effetto, la pozione finisce insieme al Riposo.
:::

Un attributo o un effetto con un id sconosciuto, per esempio di una mod non installata, resta nel file e viene saltato. Il log lo nomina una volta.

## Comandi e script

Gli operatori danno, tolgono e controllano l'effetto con [`/midnightthoughts wellrested`](./commands.md#riposo). Gli script di [KubeJS](./kubejs.md) e le mod che usano la [Java API](./java-api.md) possono reagire all'effetto.
