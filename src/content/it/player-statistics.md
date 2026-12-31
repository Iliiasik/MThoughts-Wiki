La mod conta sei statistiche per ogni giocatore e le mostra sulla [scheda del riepilogo](./summary-screen.md).

::summary-card

| Statistica | Cosa si conta                                                                                                          |
|------------|------------------------------------------------------------------------------------------------------------------------|
| Scavati    | Blocchi scavati                                                                                                        |
| Percorsi   | Distanza in blocchi, a piedi, a nuoto, in volo, con le elitre, in barca e sui carrelli, a cavallo, su maiali e strider |
| Uccisi     | Mob uccisi                                                                                                             |
| Morto      | Morti                                                                                                                  |
| Saltate    | Salti                                                                                                                  |
| Inflitti   | Danni inflitti                                                                                                         |

Ogni giocatore ha il proprio contatore, che parte dopo l'ultima notte dormita per intero. Se gli altri dormono e lui no, il contatore continua. Uscire dal server o riavviarlo non lo azzera.

In un mondo che esisteva prima della mod, il conteggio parte quando il giocatore entra per la prima volta con la mod.

## Punti

Le statistiche diventano punti. Li usano sia l'MVP sia l'esperienza.

| Durante il giorno         | Punti |
|---------------------------|-------|
| Ogni 100 blocchi percorsi | +2    |
| Ogni blocco scavato       | +3    |
| Ogni mob ucciso           | +15   |
| Ogni 10 salti             | +1    |
| Ogni morte                | -30   |

Contano solo le centinaia intere di blocchi e le decine intere di salti, e il punteggio non scende mai sotto 0.

## MVP

L'MVP è il giocatore con il punteggio più alto tra quelli che si sono svegliati insieme. Si sveglia con il [Riposo](./well-rested.md) di livello 5 con qualsiasi comfort, per 21 minuti, e la sua scheda è la prima nella schermata di riepilogo.

La notte non ha un MVP quando:

- ha dormito un solo giocatore
- nessuno ha fatto almeno 10 punti
- due o più giocatori hanno lo stesso punteggio più alto

## Esperienza per la giornata

Al mattino ogni giocatore che ha dormito riceve esperienza per i propri punti, anche in giocatore singolo. Essere l'MVP non la cambia. Un punto vale 0,03 di esperienza, e la parte decimale si scarta.

| Durante il giorno     | Punti | Esperienza |
|-----------------------|-------|------------|
| 2000 blocchi percorsi | 40    | 1          |
| 20 mob uccisi         | 300   | 9          |
| 500 blocchi scavati   | 1500  | 45         |
| 2000 blocchi scavati  | 6000  | 180        |

Nei modpack con fattorie di mob o attrezzi che scavano molti blocchi insieme, un giorno può portare migliaia di punti. **Limite di esperienza per sonno** limita quanto può dare un singolo sonno.

## Record

La mod conserva tre record personali: distanza, blocchi scavati e mob uccisi. Batterne uno dà un obiettivo sulla scheda del riepilogo. La prima notte con la mod non dà mai un record.

## Opzioni

Si trovano nella scheda «Punteggio» del menu di configurazione.

::shot{name="menu-scoring" alt="Scheda «Punteggio» del menu di configurazione"}

- Con **Schermata di riepilogo** su NO, i record e gli [obiettivi personali](./custom-achievements.md) non si contano.
- Se il riepilogo, l'MVP e l'esperienza sono tutti disattivati, non si conta nulla. Quando uno di loro viene riattivato, il conteggio riparte da zero.

### Punti per azione

::options{section="scoring"}

### MVP della notte

::options{section="scoring.mvp"}

### Esperienza

::options{section="scoring.experience"}

## Dove si salvano

Contatori, record e obiettivi ottenuti si salvano separatamente per ogni mondo, in `midnightthoughts_stats.json` nella cartella del mondo.
