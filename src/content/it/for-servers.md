## Installazione

La mod si installa sul server e su ogni client, nella stessa versione. Un client senza la mod o con un'altra versione viene rifiutato alla connessione, e il messaggio indica la versione del server.

## Chi riceve le ricompense del mattino

La mod segue la regola di gioco vanilla `playersSleepingPercentage`. Se è sotto 100, una parte dei giocatori può saltare la notte per tutti.

Il [riepilogo](./summary-screen.md), il [Riposo](./well-rested.md) e l'[esperienza](./player-statistics.md#esperienza-per-la-giornata) vanno solo a chi ha dormito. I temporali, le altre dimensioni e le mod sul sonno possono spostare il momento in cui arrivano, vedi [quando arriva il riepilogo](./summary-screen.md#quando-arriva-il-riepilogo).

## HUD dei dormienti

Finché almeno un giocatore dorme nel Sopramondo, una piccola targhetta mostra quanti sono a letto. Gli spettatori non contano. L'aspetto segue il [tema](./themes.md):

::sleeping-players-hud

La targhetta sta nell'angolo in alto a sinistra o in quello in alto a destra, sotto le icone degli effetti. È nascosta nella schermata `F3`, e con `F1` insieme al resto dell'interfaccia.

## Phantom

In vanilla, saltare la notte azzera il timer dei phantom solo per chi ha dormito, quindi chi è rimasto sveglio può incontrarli la notte dopo.

**Azzera il timer dei phantom per chi non ha dormito** azzera il timer per tutti i giocatori della dimensione tranne gli spettatori.

## Messaggi vanilla sul sonno

**Nascondi i messaggi di sonno originali** blocca i messaggi sul numero di giocatori che dormono e sul salto della notte. L'HUD dei dormienti mostra le stesse informazioni.

## Cambiare le impostazioni

Gli operatori con livello di permesso 2 cambiano le impostazioni del server nel [menu di configurazione](./config.md#menu-di-configurazione), senza accesso ai suoi file. I nuovi valori si salvano sul server e vengono inviati subito a tutti i giocatori.

Il file `config/midnightthoughts/midnightthoughts.json` si può anche modificare a mano e applicare con `/midnightthoughts reload config`.

I giocatori usano le impostazioni del server. Dai loro file vengono solo le [impostazioni personali](./config.md#impostazioni-del-server-e-personali).

## Opzioni del server

::shot{name="menu-server" alt="Scheda «Comportamento del server» del menu di configurazione"}

::options{section="server"}

::options{section="ui" only="hideSleepingPlayersHud sleepingPlayersHudPosition"}

## Carico

Il comfort si analizza quando un giocatore va a letto e quando guarda un letto con il riquadro del comfort. Per chi dorme il risultato viene tenuto per 5 secondi.

Il costo cresce con **Raggio di analisi del comfort**: 5 blocchi ne controllano fino a 1331, 8 blocchi fino a 4913.

Le parti disattivate non fanno alcun lavoro:

- Senza la sovrapposizione non vengono inviate slide ai giocatori.
- Per gli HUD nascosti non ci sono aggiornamenti regolari.
- Senza il riepilogo, l'MVP e l'esperienza non si contano statistiche.
