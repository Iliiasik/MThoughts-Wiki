Um [tema](./themes.md) é uma pasta de texturas e algumas linhas de código. Ele entra no mod por um pull request no [repositório do GitHub](https://github.com/Iliiasik/MThoughts).

O cartão do resumo tem dois layouts: um livro, como em “Clássico” e “Mágico”, e um painel, como em “Vanilla” e “Tech”. Um tema novo usa um deles.

## Texturas

As texturas ficam em `assets/midnightthoughts/textures/gui`, em uma pasta com o nome do tema:

::::tabs
:::tab{label="Clássico"}
::theme-textures{theme="classic"}
:::

:::tab{label="Tech"}
::theme-textures{theme="tech"}
:::
::::

Os arquivos de um tema e seus tamanhos em pixels:

| Textura                                      | Tamanho        | Layout                                                      |
|----------------------------------------------|----------------|-------------------------------------------------------------|
| `frame.png`                                  | 260×200        | Ambos                                                       |
| `info.png`                                   | 220×160        | Ambos                                                       |
| `clock.png`                                  | 42×42 ou 64×42 | O primeiro tamanho para o livro, o segundo para o painel    |
| `achievement_badge.png`                      | 24×24          | Ambos                                                       |
| `button_left.png`, `button_right.png`        | 16×16          | Ambos                                                       |
| `tooltip.png`                                | 16×16          | Ambos. A borda de 2 pixels mantém o tamanho, o meio estica  |
| `comfort_achieved.png`, `comfort_locked.png` | 7×7            | Ambos                                                       |
| `sleeping_hud.png`                           | 26×16          | Ambos                                                       |
| `underline.png`                              | 32×1           | Livro                                                       |
| `badge.png`                                  | 14×14          | Painel. A borda de 2 pixels mantém o tamanho, o meio estica |
| `days.png`                                   | 64×14          | Painel                                                      |
| `stats_table.png`                            | 138×98         | Painel                                                      |

## Código

O tema é registrado em quatro lugares:

| Lugar                           | O que se adiciona                       |
|---------------------------------|-----------------------------------------|
| `MidnightThoughtsConfig.THEMES` | O id do tema                            |
| `ThemeColors`                   | A cor do texto, com ou sem sombra       |
| `SummaryLayout.View`            | O id, se o tema usar o layout de livro  |
| Arquivos de idioma              | O nome mostrado no menu de configuração |

O nome tem a chave `midnightthoughts.theme.<id>`.

## Pacotes de recursos

Um pacote de recursos pode trocar as texturas de um tema existente. Os arquivos mantêm o nome e o tamanho, e a cor do texto continua a mesma.
