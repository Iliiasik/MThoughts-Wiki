The overlay covers the screen while the player is in bed. It shows an image, a line of text called a slide, and a thin bar with the time the slide has left. The world behind it is dimmed, and the crosshair is hidden.

::shot{name="overlay-night" alt="Sleep overlay with the full moon, planets and a slide"}

## Ordinary night

The image is the moon in its current phase.

:::sprites
::sprite{name="moon_phases/full_moon" label="Full moon"}
::sprite{name="moon_phases/waning_gibbous" label="Waning gibbous"}
::sprite{name="moon_phases/last_quarter" label="Last quarter"}
::sprite{name="moon_phases/waning_crescent" label="Waning crescent"}
::sprite{name="moon_phases/new_moon" label="New moon"}
::sprite{name="moon_phases/waxing_crescent" label="Waxing crescent"}
::sprite{name="moon_phases/first_quarter" label="First quarter"}
::sprite{name="moon_phases/waxing_gibbous" label="Waxing gibbous"}
:::

Stardust drifts behind the text and keeps clear of the moon and the slide. Distant planets and stars fade in and out. The larger ones are rarer and slower.

## Nightmare

In a place with low [comfort](./comfort-system.md#what-comfort-changes) the night turns into a nightmare. A skull replaces the moon, the edges of the screen pulse with a red glow, and the slides come from their own category. Stardust and space objects are not shown.

::shot{name="overlay-nightmare" alt="Sleep overlay during a nightmare with a skull and a red glow"}

## Slides

On an ordinary night the category of each slide is random.

| Category | Chance |
|----------|--------|
| Facts    | 40%    |
| Lore     | 30%    |
| Surreal  | 30%    |

Before that, each slide has a 5% chance to come from the rare Special category.

A slide does not repeat until half of its category has been shown, or a third for nightmares.

Slides are shown in the language of the game, see [languages](./languages.md). A server can add its own, see [custom slides](./custom-facts.md).

### Time on screen

The longer the text, the longer it stays, within the shortest and the longest slide time from the [options](#options):

- the shortest tenth of the slides gets the shortest time
- the longest tenth gets the longest time
- the rest fall in between

The previous slide fades out completely before the next one fades in. Text that does not fit the screen is shrunk.

## Chat and messages

While the overlay is visible, the chat is hidden and does not react to the mouse. Titles and action bar text are hidden as well. Everything comes back when the player gets up.

The vanilla messages about sleeping players are hidden by the server, see [for servers](./for-servers.md#vanilla-sleep-messages).

## Options

The options are on the Sleep overlay tab of the config menu, with a live preview next to them.

::shot{name="menu-sleep-overlay" alt="Sleep overlay tab of the config menu with two previews"}

::options{section="sleepOverlay"}
