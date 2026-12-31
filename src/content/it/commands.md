Tutti i comandi iniziano con `/midnightthoughts` e richiedono il livello di permesso 2. In giocatore singolo i trucchi devono essere attivi.

```text no-copy
/midnightthoughts
├── reload [config | achievements | content | all]
├── config recreate
├── comfort [player]
└── wellrested
    ├── grant <players> <level>
    ├── clear <players>
    └── info [player]
```

I comandi funzionano anche nella console del server, nei blocchi di comando e nelle funzioni dei pacchetti di dati. Lì `comfort` e `wellrested info` richiedono il nome di un giocatore.

## Ricaricare

| Comando                                 | Cosa rilegge                                                              |
|-----------------------------------------|---------------------------------------------------------------------------|
| `/midnightthoughts reload config`       | [La configurazione](./config.md)                                          |
| `/midnightthoughts reload achievements` | [Gli obiettivi personali](./custom-achievements.md)                       |
| `/midnightthoughts reload content`      | [Le slide personali](./custom-facts.md). I file mancanti vengono ricreati |
| `/midnightthoughts reload all`          | Tutto quanto sopra. `reload` senza argomento fa lo stesso                 |

I nuovi dati vengono inviati subito a tutti i giocatori.

## Nuova configurazione

`/midnightthoughts config recreate` scrive una nuova configurazione con i valori predefiniti e la invia a tutti i giocatori.

Il vecchio file viene rinominato in `midnightthoughts.json.backup` e sostituisce una copia precedente. Se non è possibile rinominarlo, il comando non cambia nulla.

## Comfort

`/midnightthoughts comfort` mostra il [comfort](./comfort-system.md) intorno al giocatore, o intorno al letto se è coricato.

```text no-copy
[Midnight Thoughts] Comfort Report: Steve
  Scan radius: 5
  Adds comfort
    ● Lighting +1
    ● Carpets +1
    ○ Furniture -
    ● Decoration +1
    ○ Walls and roof -
  Takes comfort away
    ○ Macabre decor -
    ● Hostile blocks -1
    ○ Dark stone -
  Total comfort: +2
  Nightmares: no (triggers at ≤ -1)
  Sleep blocked: no (triggers at ≤ -2)
```

Un cerchio pieno indica che la categoria è stata trovata. Le categorie sono raggruppate in base al segno del loro [peso](./comfort-system.md#pesi). Quelle con peso 0 sono elencate sotto «Changes nothing».

## Riposo

| Comando                                                | Cosa fa                                              |
|--------------------------------------------------------|------------------------------------------------------|
| `/midnightthoughts wellrested grant <players> <level>` | Dà il [Riposo](./well-rested.md) di livello da 1 a 5 |
| `/midnightthoughts wellrested clear <players>`         | Rimuove l'effetto                                    |
| `/midnightthoughts wellrested info [player]`           | Mostra il livello, la fase e il tempo rimasto        |

`<players>` accetta nomi e selettori come `@a`. Se il Riposo è disattivato nella configurazione, `grant` non fa nulla e lo segnala.

```text no-copy
[Midnight Thoughts] Well Rested: Steve
  Level: 5
  Phase: 2 / 3
  Time left: 6:41 (8020 ticks)
  Duration: 15:00 (18000 ticks)
```

Per l'MVP il livello mostrato è `MVP`.
