A sobreposição cobre a tela enquanto o jogador está na cama. Ela mostra uma imagem, uma linha de texto chamada slide e uma barra fina com o tempo que resta ao slide. O mundo atrás dela fica escurecido, e a mira some.

::shot{name="overlay-night" alt="Sobreposição do sono com a lua cheia, planetas e um slide"}

## Noite comum

A imagem é a lua na fase atual.

:::sprites
::sprite{name="moon_phases/full_moon" label="Lua cheia"}
::sprite{name="moon_phases/waning_gibbous" label="Gibosa minguante"}
::sprite{name="moon_phases/last_quarter" label="Quarto minguante"}
::sprite{name="moon_phases/waning_crescent" label="Lua minguante"}
::sprite{name="moon_phases/new_moon" label="Lua nova"}
::sprite{name="moon_phases/waxing_crescent" label="Lua crescente"}
::sprite{name="moon_phases/first_quarter" label="Quarto crescente"}
::sprite{name="moon_phases/waxing_gibbous" label="Gibosa crescente"}
:::

Poeira estelar flutua atrás do texto e desvia da lua e do slide. Planetas e estrelas distantes surgem e somem. Os maiores são mais raros e mais lentos.

## Pesadelo

Em um lugar com pouco [conforto](./comfort-system.md#o-que-o-conforto-muda) a noite vira um pesadelo. Um crânio toma o lugar da lua, as bordas da tela pulsam com um brilho vermelho e os slides vêm de uma categoria própria. A poeira estelar e os objetos espaciais não aparecem.

::shot{name="overlay-nightmare" alt="Sobreposição do sono durante um pesadelo, com um crânio e um brilho vermelho"}

## Slides

Em uma noite normal, a categoria de cada slide é aleatória.

| Categoria | Chance |
|-----------|--------|
| Fatos     | 40%    |
| Lore      | 30%    |
| Surreal   | 30%    |

Antes disso, cada slide tem 5% de chance de vir da categoria rara “Especiais”.

Um slide só se repete depois que metade da categoria dele foi mostrada, ou um terço nos pesadelos.

Os slides aparecem no idioma do jogo, veja [idiomas](./languages.md). Um servidor pode adicionar os seus, veja [slides próprios](./custom-facts.md).

### Tempo na tela

Quanto mais longo o texto, mais ele fica na tela, entre a duração mínima e a máxima das [opções](#opções):

- o décimo mais curto dos slides fica com a duração mínima
- o décimo mais longo fica com a duração máxima
- os outros ficam entre as duas

O slide anterior some por completo antes de o próximo aparecer. Um texto que não cabe na tela é reduzido.

## Chat e mensagens

Enquanto a sobreposição está visível, o chat fica oculto e não reage ao mouse. Títulos e o texto da barra de ação também ficam ocultos. Tudo volta quando o jogador se levanta.

As mensagens vanilla sobre jogadores dormindo são ocultadas pelo servidor, veja [para servidores](./for-servers.md#mensagens-de-sono-vanilla).

## Opções

Elas ficam na aba “Sobreposição do sono” do menu de configuração, ao lado de uma prévia ao vivo.

::shot{name="menu-sleep-overlay" alt="Aba “Sobreposição do sono” do menu de configuração com duas prévias"}

::options{section="sleepOverlay"}
