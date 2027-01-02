La surimpression couvre l'écran tant que le joueur est au lit. Elle montre une image, une ligne de texte appelée diapositive et une fine barre avec le temps restant de la diapositive. Le monde derrière est assombri et le viseur masqué.

::shot{name="overlay-night" alt="Surimpression de sommeil avec la pleine lune, des planètes et une diapositive"}

## Nuit ordinaire

L'image est la lune dans sa phase actuelle.

:::sprites
::sprite{name="moon_phases/full_moon" label="Pleine lune"}
::sprite{name="moon_phases/waning_gibbous" label="Gibbeuse décroissante"}
::sprite{name="moon_phases/last_quarter" label="Dernier quartier"}
::sprite{name="moon_phases/waning_crescent" label="Dernier croissant"}
::sprite{name="moon_phases/new_moon" label="Nouvelle lune"}
::sprite{name="moon_phases/waxing_crescent" label="Premier croissant"}
::sprite{name="moon_phases/first_quarter" label="Premier quartier"}
::sprite{name="moon_phases/waxing_gibbous" label="Gibbeuse croissante"}
:::

De la poussière d'étoiles dérive derrière le texte en évitant la lune et la diapositive. Au loin, des planètes et des étoiles apparaissent puis s'effacent. Les plus grandes sont plus rares et plus lentes.

## Cauchemar

Dans un endroit peu [confortable](./comfort-system.md#ce-que-change-le-confort), la nuit tourne au cauchemar. Un crâne remplace la lune, une lueur rouge palpite aux bords de l'écran, et les diapositives viennent de leur propre catégorie. La poussière d'étoiles et les objets célestes ne s'affichent pas.

::shot{name="overlay-nightmare" alt="Surimpression de sommeil pendant un cauchemar, avec un crâne et une lueur rouge"}

## Diapositives

Une nuit ordinaire, la catégorie de chaque diapositive est tirée au hasard.

| Catégorie   | Chance |
|-------------|--------|
| Faits       | 40%    |
| Lore        | 30%    |
| Surréaliste | 30%    |

Avant ce tirage, chaque diapositive a 5% de chances de venir de la catégorie rare « Spéciales ».

Une diapositive ne revient pas avant que la moitié de sa catégorie soit passée, ou un tiers pour les cauchemars.

Les diapositives s'affichent dans la langue du jeu, voir [langues](./languages.md). Un serveur peut ajouter les siennes, voir [diapositives personnalisées](./custom-facts.md).

### Temps à l'écran

Plus le texte est long, plus il reste affiché, entre la durée minimale et la durée maximale fixées dans les [options](#options) :

- le dixième des diapositives les plus courtes a la durée minimale
- le dixième des plus longues a la durée maximale
- les autres se situent entre les deux

La diapositive précédente s'efface complètement avant que la suivante apparaisse. Un texte qui dépasse de l'écran est réduit.

## Chat et messages

Tant que la surimpression est visible, le chat est masqué et ne réagit pas à la souris. Les titres et le texte de la barre d'action sont masqués aussi. Tout revient quand le joueur se lève.

Les messages vanilla sur les dormeurs sont masqués par le serveur, voir [pour les serveurs](./for-servers.md#messages-de-sommeil-vanilla).

## Options

Elles se trouvent dans l'onglet « Surimpression de sommeil » du menu de configuration, à côté d'un aperçu en direct.

::shot{name="menu-sleep-overlay" alt="Onglet « Surimpression de sommeil » du menu de configuration avec deux aperçus"}

::options{section="sleepOverlay"}
