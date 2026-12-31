Le mod compte six statistiques pour chaque joueur et les affiche sur la [carte du bilan](./summary-screen.md).

::summary-card

| Statistique | Ce qui est compté                                                                                                                   |
|-------------|-------------------------------------------------------------------------------------------------------------------------------------|
| Minés       | Blocs minés                                                                                                                         |
| Parcourus   | Distance en blocs, à pied, à la nage, en vol, avec des élytres, en bateau et en wagonnet, à dos de cheval, de cochon et d'arpenteur |
| Tués        | Créatures tuées                                                                                                                     |
| Mort        | Morts                                                                                                                               |
| Sautés      | Sauts                                                                                                                               |
| Infligés    | Dégâts infligés                                                                                                                     |

Chaque joueur a son propre compteur, qui démarre après la dernière nuit qu'il a dormie jusqu'au bout. Si les autres dorment et pas lui, il continue. Quitter le serveur ou le redémarrer ne le remet pas à zéro.

Dans un monde créé avant l'installation du mod, le comptage commence à la première connexion du joueur avec le mod.

## Points

Les statistiques sont converties en points. Le MVP et l'expérience s'en servent tous les deux.

| Dans la journée              | Points |
|------------------------------|--------|
| Tous les 100 blocs parcourus | +2     |
| Chaque bloc miné             | +3     |
| Chaque créature tuée         | +15    |
| Tous les 10 sauts            | +1     |
| Chaque mort                  | -30    |

Seules les centaines de blocs et les dizaines de sauts complètes comptent, et le score ne descend jamais sous 0.

## MVP

Le MVP est le joueur au meilleur score parmi ceux qui se sont réveillés ensemble. Il se réveille avec le [Repos](./well-rested.md) de niveau 5 quel que soit le confort, pour 21 minutes, et sa carte passe en premier sur l'écran de bilan.

La nuit n'a pas de MVP si :

- un seul joueur a dormi
- personne n'a marqué au moins 10 points
- deux joueurs ou plus partagent le meilleur score

## Expérience pour la journée

Au matin, chaque joueur qui a dormi reçoit de l'expérience pour ses propres points, en solo aussi. Être MVP n'y change rien. Un point vaut 0,03 d'expérience, et la partie décimale est supprimée.

| Dans la journée      | Points | Expérience |
|----------------------|--------|------------|
| 2000 blocs parcourus | 40     | 1          |
| 20 créatures tuées   | 300    | 9          |
| 500 blocs minés      | 1500   | 45         |
| 2000 blocs minés     | 6000   | 180        |

Dans les modpacks avec des fermes à mobs ou des outils qui minent beaucoup de blocs à la fois, une journée peut rapporter des milliers de points. **Limite d'expérience par sommeil** plafonne ce que donne un seul sommeil.

## Records

Le mod garde trois records personnels : la distance, les blocs minés et les créatures tuées. En battre un donne un succès sur la carte du bilan. La première nuit avec le mod ne donne jamais de record.

## Options

Elles se trouvent dans l'onglet « Score » du menu de configuration.

::shot{name="menu-scoring" alt="Onglet « Score » du menu de configuration"}

- Quand **Écran de bilan** est sur NON, les records et les [succès personnalisés](./custom-achievements.md) ne sont pas comptés.
- Si le bilan, le MVP et l'expérience sont tous désactivés, rien n'est compté. Quand l'un d'eux est réactivé, le comptage repart de zéro.

### Points par action

::options{section="scoring"}

### MVP de la nuit

::options{section="scoring.mvp"}

### Expérience

::options{section="scoring.experience"}

## Stockage

Les compteurs, les records et les succès obtenus sont enregistrés pour chaque monde, dans `midnightthoughts_stats.json` dans le dossier du monde.
