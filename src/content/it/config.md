Tutte le impostazioni sono in un solo file, `config/midnightthoughts/midnightthoughts.json`, creato al primo avvio. Il menu di configurazione modifica lo stesso file dal gioco.

Ogni opzione di questa wiki è mostrata con il suo valore predefinito. I numeri sotto il valore sono i suoi limiti.

## Menu di configurazione

| Loader          | Dove si apre                                                                                   |
|-----------------|------------------------------------------------------------------------------------------------|
| Forge, NeoForge | Mod, Midnight Thoughts, Configurazione                                                         |
| Fabric          | [Mod Menu](https://modrinth.com/mod/modmenu), Midnight Thoughts, il pulsante di configurazione |

::shot{name="menu-main" alt="Pagina principale del menu di configurazione"}

| Scheda                   | Nel file       | Cosa contiene                                                                                                                                                       |
|--------------------------|----------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Sovrapposizione          | `sleepOverlay` | Immagine, sfondo, slide e testo della [sovrapposizione del sonno](./sleep-overlay.md), chat e messaggi nascosti                                                     |
| Interfaccia              | `ui`           | [Tema](./themes.md), [schermata di riepilogo](./summary-screen.md), [HUD di riposo](./well-rested.md#hud) e [HUD dei dormienti](./for-servers.md#hud-dei-dormienti) |
| Punteggio                | `scoring`      | [Punti, MVP ed esperienza](./player-statistics.md#punti)                                                                                                            |
| Comfort                  | `comfort`      | [Comfort](./comfort-system.md), incubi, sonno vietato e pesi                                                                                                        |
| Comportamento del server | `server`       | [Phantom e messaggi vanilla](./for-servers.md#opzioni-del-server)                                                                                                   |
| Integrazioni             | `integrations` | [Mod sulle stagioni](./summary-screen.md#integrazioni)                                                                                                              |
| Editor                   |                | [Slide](./custom-facts.md), [obiettivi](./custom-achievements.md) e [livelli di Riposo](./well-rested.md#livelli-nella-configurazione)                              |
| Personale                | `personal`     | Dimensione del riepilogo e riquadro del comfort                                                                                                                     |

Le modifiche si scrivono con «Salva». Uscendo con modifiche non salvate, il menu chiede cosa farne. «Ripristina» riporta una scheda ai valori predefiniti. «Ripristina tutto» riporta tutte le impostazioni e, al salvataggio, conserva il file precedente come `midnightthoughts.json.backup`.

### Nel menu principale e in un mondo

| Dove è aperto il menu                                               | Cosa si può cambiare                                                                                                                              |
|---------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------|
| Menu principale                                                     | Il file del giocatore                                                                                                                             |
| Giocatore singolo, o un mondo che questo giocatore ha aperto in LAN | Tutto. Le modifiche valgono subito nel mondo in corso                                                                                             |
| Server, operatore con livello di permesso 2                         | Tutto. Le impostazioni del server si salvano sul server e vengono inviate a tutti i giocatori, quelle personali si salvano nel file del giocatore |
| Server, altri giocatori                                             | Impostazioni personali. Quelle del server sono di sola lettura                                                                                    |
| Server senza la mod                                                 | Impostazioni personali                                                                                                                            |

Se qualcun altro cambia le impostazioni del server mentre il menu è aperto, il menu propone di caricare i nuovi valori o di continuare.

## Impostazioni del server e personali

Su un server la sovrapposizione, il tema, gli HUD, il comfort e tutto il resto seguono le impostazioni del server. L'eccezione è la scheda «Personale»: le sue impostazioni vengono sempre dal file del giocatore.

::options{section="personal"}

## Opzioni dell'interfaccia

::shot{name="menu-interface" alt="Scheda «Interfaccia» del menu di configurazione"}

::options{section="ui"}

Le altre opzioni sono nelle pagine delle loro funzioni: [sovrapposizione del sonno](./sleep-overlay.md#opzioni), [Riposo](./well-rested.md#opzioni), [punteggio](./player-statistics.md#opzioni), [comfort](./comfort-system.md#opzioni), [server](./for-servers.md#opzioni-del-server) e [integrazioni](./summary-screen.md#opzioni).

## File

::::tabs{sync="version"}
:::tab{label="1.21.1"}
```json file=src/data/config-1.21.1.json
```
:::

:::tab{label="1.20.1"}
```json file=src/data/config-1.20.1.json
```
:::
::::

Il file conserva alcuni valori in modo diverso dal menu:

| Valore              | Nel menu | Nel file        |
|---------------------|----------|-----------------|
| Interruttore        | SÌ, NO   | `true`, `false` |
| Percentuale         | 40%      | `0.4`           |
| Durata di una slide | 6 s      | `6000`          |

- `/midnightthoughts reload config` applica un file modificato a mano, senza riavvio.
- `/midnightthoughts config recreate` scrive un nuovo file con i valori predefiniti e conserva il vecchio come `midnightthoughts.json.backup`.

Il menu riscrive l'intero file, quindi una modifica a mano non ricaricata va persa al salvataggio successivo dal menu.

## Controlli

Il file viene controllato a ogni lettura, e ogni correzione finisce nel log.

| Problema                                             | Risultato                                                                              |
|------------------------------------------------------|----------------------------------------------------------------------------------------|
| Numero fuori dai limiti                              | Portato al valore consentito più vicino                                                |
| **Durata massima** inferiore a **Durata minima**     | Alzata allo stesso valore                                                              |
| Nome sconosciuto, per esempio un tema che non esiste | Riportato al valore predefinito                                                        |
| Operazione di attributo sconosciuta                  | Riportata a un bonus fisso, `add_value`                                                |
| Opzione o sezione mancante                           | Aggiunta con il valore predefinito                                                     |
| Livello di Riposo mancante                           | Aggiunto con i valori predefiniti                                                      |
| Attributo o effetto senza `id`                       | Rimosso                                                                                |
| File con JSON non valido                             | Rinominato in `midnightthoughts.json.broken`, e viene creato un nuovo file predefinito |

La configurazione e le statistiche vengono scritte prima in un file temporaneo e poi spostate al loro posto, quindi un arresto anomalo durante il salvataggio non le danneggia.
