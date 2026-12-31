Al mattino ogni giocatore che ha dormito tutta la notte vede il riepilogo: una scheda per ciascuno di questi giocatori, con quello che ha fatto dall'ultimo sonno.

::summary-card

La scheda qui sopra funziona come nel gioco. Le frecce passano da un giocatore all'altro, e la testa, l'orologio e gli obiettivi hanno un riquadro.

## La scheda

| Parte       | Cosa mostra                                                                                              |
|-------------|----------------------------------------------------------------------------------------------------------|
| Titolo      | Di chi è la scheda, e se questo giocatore è diventato MVP                                                |
| Testa       | La testa del giocatore. Il riquadro elenca le ricompense della notte, e chi non ne ha non ha il riquadro |
| Giorno      | Il giorno del mondo                                                                                      |
| Orologio    | Il riquadro mostra la fase lunare della notte e la stagione delle [mod sulle stagioni](#integrazioni)    |
| Statistiche | Le sei [statistiche](./player-statistics.md). I numeri salgono quando la scheda si apre                  |
| Obiettivi   | Fino a tre obiettivi della notte. Il riquadro contiene il nome e la descrizione                          |

Per primo viene l'MVP, poi la propria scheda, poi tutti gli altri.

L'aspetto della scheda dipende dal [tema](./themes.md).

## Comandi

| Azione            | Mouse                           | Tastiera                          |
|-------------------|---------------------------------|-----------------------------------|
| Scheda precedente | Pulsante con freccia a sinistra | Movimento a sinistra, `A` di base |
| Scheda successiva | Pulsante con freccia a destra   | Movimento a destra, `D` di base   |
| Chiudere          |                                 | Inventario, `E` di base, o `Esc`  |

Il riepilogo non mette in pausa il gioco. Se al mattino è aperta la chat o un'altra schermata, aspetta che venga chiusa.

## Quando arriva il riepilogo

Il riepilogo va ai giocatori che hanno dormito fino alla fine della loro notte. Il Riposo, l'esperienza e l'MVP arrivano nello stesso momento.

### Sopramondo

Il riepilogo arriva quando sono vere entrambe le condizioni:

- nel Sopramondo è mattina
- tutti quelli che hanno dormito si sono alzati

Con il sonno vanilla succede quando tutti si svegliano. Better Days, Seamless Sleep e mod simili fanno passare la notte con i giocatori a letto, quindi il riepilogo aspetta che si alzino.

Il mattino è il momento in cui il gioco stesso sveglia i giocatori. Due casi lo spostano:

- Un temporale conta come notte. Dopo un risveglio durante un temporale, il riepilogo arriva quando finisce.
- Con il ciclo del giorno disattivato, il mattino arriva quando l'ora viene impostata sul giorno.

### Dormire durante un temporale

Durante un temporale il giocatore può dormire anche di giorno.

| Cosa succede                                               | Riepilogo                       |
|------------------------------------------------------------|---------------------------------|
| Il temporale viene saltato dormendo                        | Sì, quando tutti si sono alzati |
| Il giocatore resta a letto finché il temporale non finisce | Sì, quando il temporale finisce |
| Il giocatore si alza durante il temporale                  | No                              |

### Alzarsi prima

Chi lascia il letto prima del mattino non riceve né riepilogo né ricompense. Il motivo non conta: alzarsi, un letto rotto, danni, morte o un teletrasporto valgono allo stesso modo.

Se si corica di nuovo e dorme fino al mattino, riceve tutto come al solito.

### Altre dimensioni

| Dimensione                                         | Quando arriva il riepilogo                                                                                                   |
|----------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------|
| Con il tempo fermo, per esempio la Twilight Forest | Subito dopo che la dimensione sveglia il giocatore, senza aspettare il mattino del Sopramondo                                |
| Con la stessa ora del Sopramondo                   | Insieme al mattino del Sopramondo. Se la dimensione sveglia prima i giocatori, ricevono in quel momento un riepilogo a parte |

I giocatori in una dimensione con il tempo fermo non ritardano mai il riepilogo del Sopramondo. Chi si sveglia insieme condivide un riepilogo e un MVP.

## Integrazioni

Tutte queste mod sono facoltative.

| Mod                                                                 | Cosa aggiunge                                                                                             |
|---------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------|
| [MCA Reborn](https://modrinth.com/mod/minecraft-comes-alive-reborn) | I giocatori che usano il loro aspetto di MCA hanno la testa di MCA sulla scheda                           |
| [Serene Seasons](https://modrinth.com/mod/serene-seasons)           | La stagione e il suo giorno nel riquadro dell'orologio. Nei biomi tropicali compare la stagione tropicale |
| [Ecliptic Seasons](https://modrinth.com/mod/ecliptic-seasons)       | Il periodo solare e il suo giorno nel riquadro dell'orologio                                              |

Con entrambe le mod sulle stagioni installate, si mostra Serene Seasons. La stagione arriva dalla mod stessa, quindi subito dopo il risveglio può indicare per un attimo il giorno prima.

::shot{name="menu-integrations" alt="Scheda «Integrazioni» del menu di configurazione"}

## Opzioni

::options{section="ui" only="showSummary"}

::options{section="personal" only="summaryScale"}

::options{section="integrations"}

### Dimensione del riepilogo

**Dimensione del riepilogo** è un'impostazione personale. Ogni giocatore sceglie la propria, anche sui server.

| Nel menu   | Nel file     | Dimensione                                                           |
|------------|--------------|----------------------------------------------------------------------|
| Auto       | `0`          | La dimensione più grande che entra nello schermo                     |
| 1x         | `1`          | Segue la scala dell'interfaccia del gioco, come le schermate vanilla |
| Da 2x a 4x | Da `2` a `4` | Due, tre e quattro volte più grande di 1x                            |

Se la dimensione scelta non entra nello schermo, si usa la più grande che ci sta.
