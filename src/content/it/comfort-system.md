Il comfort è un voto al posto in cui dorme il giocatore. Quando si corica, la mod analizza i blocchi entro 5 blocchi dalla testata del letto e somma i punti. Dal risultato dipende:

- il livello di [Riposo](./well-rested.md) al mattino
- se la notte porta un incubo
- [se il giocatore può dormire lì](#sonno-vietato)

Il comfort si misura una volta sola, quando il giocatore si corica, e non cambia per tutta la notte.

## Controllare un letto

Accovacciandosi mentre si guarda un letto compare il riquadro del comfort.

::comfort-tooltip{found="lighting carpet furniture structure"}

::comfort-tooltip{found="macabre"}

Il riquadro mostra:

- il livello con cinque caselle
- tutte le categorie che alzano il comfort, attenuate se mancano
- le categorie che lo abbassano, se ce ne sono vicino al letto
- il risultato: sonno tranquillo, incubi o letto bloccato

## Categorie

I blocchi sono divisi in otto categorie. Ogni categoria trovata vicino al letto aggiunge il suo peso una volta sola, quindi una stanza con una lanterna è comoda quanto una con venti.

| Categoria           | Blocchi                                              | Peso |
|---------------------|------------------------------------------------------|------|
| Illuminazione       | Torce, lanterne, candele e altre fonti di luce       | +1   |
| Tappeti             | Tappeti di ogni colore, tappeto di muschio           | +1   |
| Mobili              | Librerie, casse, blocchi di lavoro, calderoni        | +1   |
| Decorazioni         | Vasi con e senza piante                              | +1   |
| Muri e tetto        | Vetro, porte, botole                                 | +1   |
| Decorazioni macabre | Teschi, blocchi d'ossa, ragnatele, rose del Wither   | -1   |
| Blocchi ostili      | Generatori di mostri, sabbia delle anime, netherrack | -1   |
| Pietra scura        | Ardesia profonda, ossidiana, sculk                   | -1   |

Con questi pesi il comfort va da -3 a +5. Tutti i blocchi di ogni categoria sono negli [elenchi dei blocchi](#elenchi-dei-blocchi).

## Cosa cambia il comfort

| Comfort   | Notte                                          |
|-----------|------------------------------------------------|
| Da 1 a 5  | Notte normale, poi Riposo dello stesso livello |
| 0         | Notte normale senza Riposo                     |
| -1        | Incubo                                         |
| -2 e meno | Il giocatore non può dormire                   |

Se i pesi portano il comfort oltre 5, il Riposo si ferma comunque al livello 5.

### Sonno vietato

Quando il sonno è vietato, il giocatore vede il messaggio «Non puoi dormire in un luogo così spaventoso...». Il riquadro del comfort avvisa in anticipo:

::comfort-tooltip{found="macabre hostile"}

Il divieto si controlla prima degli incubi, quindi un posto che raggiunge entrambe le soglie si limita a vietare il sonno.

## Opzioni

Si trovano nella scheda «Comfort» del menu di configurazione.

::shot{name="menu-comfort" alt="Scheda «Comfort» del menu di configurazione"}

- Con **Impedisci il sonno nei luoghi orribili** su NO, il giocatore può dormire ovunque, e i posti peggiori danno invece un incubo.
- Con **Incubi** su NO, una notte con poco comfort è normale, ma senza Riposo.
- Con **Valutazione del comfort** su NO, il comfort è sempre 0. Non ci sono incubi né letti bloccati, e solo l'[MVP](./player-statistics.md#mvp) riceve il Riposo.

::options{section="comfort"}

::options{section="personal" only="showComfortTooltip"}

### Pesi

Un peso può essere negativo o positivo. Una categoria con peso 0 non cambia nulla.

::options{section="comfort.weights"}

## Aggiungere blocchi

Ogni categoria è un tag di blocchi, quindi un pacchetto di dati può aggiungere blocchi del gioco o di altre mod.

| Categoria           | Tag                                   |
|---------------------|---------------------------------------|
| Illuminazione       | `midnightthoughts:comfort_lighting`   |
| Tappeti             | `midnightthoughts:comfort_carpet`     |
| Mobili              | `midnightthoughts:comfort_furniture`  |
| Decorazioni         | `midnightthoughts:comfort_decoration` |
| Muri e tetto        | `midnightthoughts:comfort_structure`  |
| Decorazioni macabre | `midnightthoughts:comfort_macabre`    |
| Blocchi ostili      | `midnightthoughts:comfort_hostile`    |
| Pietra scura        | `midnightthoughts:comfort_dark`       |

Il nome della cartella dipende dalla versione di Minecraft:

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

- Con `"replace": false` i blocchi si aggiungono all'elenco della mod. Con `true` lo sostituiscono.
- Una voce con `"required": false` viene saltata se la sua mod non è installata. Senza questo campo non si carica l'intero tag.

Il comando [`/midnightthoughts comfort`](./commands.md#comfort) mostra il risultato agli operatori nel gioco.

## Elenchi dei blocchi

::::tabs
:::tab{label="Illuminazione"}
::blocks{category="lighting"}
:::

:::tab{label="Tappeti"}
::blocks{category="carpet"}
:::

:::tab{label="Mobili"}
::blocks{category="furniture"}
:::

:::tab{label="Decorazioni"}
::blocks{category="decoration"}
:::

:::tab{label="Muri e tetto"}
::blocks{category="structure"}
:::

:::tab{label="Decorazioni macabre"}
::blocks{category="macabre"}
:::

:::tab{label="Blocchi ostili"}
::blocks{category="hostile"}
:::

:::tab{label="Pietra scura"}
::blocks{category="dark"}
:::
::::
