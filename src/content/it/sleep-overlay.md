La sovrapposizione copre lo schermo mentre il giocatore è a letto. Mostra un'immagine, una riga di testo chiamata slide e una barra sottile con il tempo che resta alla slide. Il mondo dietro è scurito e il mirino nascosto.

::shot{name="overlay-night" alt="Sovrapposizione del sonno con la luna piena, i pianeti e una slide"}

## Notte normale

L'immagine è la luna nella sua fase attuale.

:::sprites
::sprite{name="moon_phases/full_moon" label="Luna piena"}
::sprite{name="moon_phases/waning_gibbous" label="Gibbosa calante"}
::sprite{name="moon_phases/last_quarter" label="Ultimo quarto"}
::sprite{name="moon_phases/waning_crescent" label="Falce calante"}
::sprite{name="moon_phases/new_moon" label="Luna nuova"}
::sprite{name="moon_phases/waxing_crescent" label="Falce crescente"}
::sprite{name="moon_phases/first_quarter" label="Primo quarto"}
::sprite{name="moon_phases/waxing_gibbous" label="Gibbosa crescente"}
:::

Dietro il testo scorre polvere di stelle, che evita la luna e la slide. In lontananza compaiono e svaniscono pianeti e stelle. I più grandi sono più rari e più lenti.

## Incubo

In un posto con poco [comfort](./comfort-system.md#cosa-cambia-il-comfort) la notte diventa un incubo. Un teschio prende il posto della luna, i bordi dello schermo pulsano di rosso e le slide vengono da una categoria a parte. Polvere di stelle e oggetti spaziali non compaiono.

::shot{name="overlay-nightmare" alt="Sovrapposizione del sonno durante un incubo, con un teschio e un bagliore rosso"}

## Slide

In una notte normale la categoria di ogni slide è casuale.

| Categoria | Probabilità |
|-----------|-------------|
| Fatti     | 40%         |
| Lore      | 30%         |
| Surreale  | 30%         |

Prima di questo, ogni slide ha il 5% di probabilità di venire dalla rara categoria «Speciali».

Una slide non si ripete finché non è passata metà della sua categoria, o un terzo per gli incubi.

Le slide compaiono nella lingua del gioco, vedi [lingue](./languages.md). Un server può aggiungere le proprie, vedi [slide personali](./custom-facts.md).

### Tempo sullo schermo

Più il testo è lungo, più resta sullo schermo, tra la durata minima e la durata massima delle [opzioni](#opzioni):

- il decimo più breve delle slide ha la durata minima
- il decimo più lungo ha la durata massima
- le altre stanno nel mezzo

La slide precedente svanisce del tutto prima che compaia la successiva. Il testo che non entra nello schermo viene rimpicciolito.

## Chat e messaggi

Finché la sovrapposizione è visibile, la chat è nascosta e non reagisce al mouse. Sono nascosti anche i titoli e il testo della barra delle azioni. Tutto torna quando il giocatore si alza.

I messaggi vanilla sui giocatori che dormono li nasconde il server, vedi [per i server](./for-servers.md#messaggi-vanilla-sul-sonno).

## Opzioni

Si trovano nella scheda «Sovrapposizione del sonno» del menu di configurazione, accanto a un'anteprima dal vivo.

::shot{name="menu-sleep-overlay" alt="Scheda «Sovrapposizione del sonno» del menu di configurazione con due anteprime"}

::options{section="sleepOverlay"}
