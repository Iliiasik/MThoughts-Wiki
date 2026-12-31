Os slides próprios se juntam aos embutidos na [sobreposição do sono](./sleep-overlay.md). Eles são escritos no editor ou direto nos arquivos. Um servidor envia seus slides a todos os jogadores.

## Editor

O editor fica no [menu de configuração](./config.md#menu-de-configuração), em “Editor” e “Slides”. Cada slide tem um texto, um peso, um idioma e uma categoria.

::shot{name="menu-slides" alt="Editor de slides no menu de configuração"}

O mesmo slide no jogo:

::shot{name="overlay-custom-slide" alt="Um slide próprio na sobreposição do sono"}

## Junto com os slides embutidos

Quando uma categoria tem slides próprios, cada slide dela é próprio ou embutido com a mesma chance. Uma categoria sem slides próprios usa sempre os embutidos.

Com **Slides próprios substituem os embutidos** em SIM, essas categorias mostram só os slides próprios.

Cada idioma tem seus próprios slides. Um jogador cujo idioma não tem slides próprios vê os embutidos.

## Opções

::options{section="sleepOverlay" only="userContentReplaces specialSlideChance"}

## Arquivos

Na primeira execução o mod cria uma pasta para cada um dos 13 [idiomas](./languages.md), com um arquivo por categoria:

```text no-copy
config/midnightthoughts/dreams/
├── en_us/
│   ├── facts.json
│   ├── lore.json
│   ├── nightmares.json
│   ├── special.json
│   └── surreal.json
├── de_de/
└── ...
```

| Categoria | Arquivo           | Quando aparece               |
|-----------|-------------------|------------------------------|
| Fatos     | `facts.json`      | Em noites normais            |
| Lore      | `lore.json`       | Em noites normais            |
| Surreal   | `surreal.json`    | Em noites normais            |
| Especiais | `special.json`    | Em noites normais, raramente |
| Pesadelos | `nightmares.json` | Durante pesadelos            |

Um arquivo é uma lista de slides:

```json
{
  "entries": [
    { "text": "The moon has never seen your ceiling." },
    { "text": "A rare slide.", "rarity": 0.2 }
  ]
}
```

| No editor      | No arquivo | Valores                                                                                                                                  |
|----------------|------------|------------------------------------------------------------------------------------------------------------------------------------------|
| Texto do slide | `text`     | Até 300 caracteres. Códigos de cor e formatação são removidos                                                                            |
| Peso           | `rarity`   | 0.01 a 1.0. Com que frequência o slide é escolhido em relação aos outros da categoria: `0.5` é a metade. Sem esse campo, o valor é `1.0` |

As mudanças nos arquivos são aplicadas com `/midnightthoughts reload content`.

## Limites

| Limite                                        | O que acontece além dele                                                                                                                |
|-----------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------|
| 300 caracteres por slide                      | O slide é ignorado. O log mostra quantos foram ignorados e em qual arquivo                                                              |
| 512 KB para todos os slides próprios          | O resto não é enviado aos jogadores. O log mostra o idioma e a categoria em que o limite foi atingido                                   |
| 1 MB para slides, conquistas e ajustes juntos | Os editores de slides e conquistas são fechados. Os arquivos continuam funcionando, e os outros ajustes ainda podem ser mudados no menu |

Um arquivo com JSON quebrado é ignorado e registrado no log. Os outros arquivos são carregados.
